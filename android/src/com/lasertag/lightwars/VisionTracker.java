package com.lasertag.lightwars;

import android.graphics.Color;
import android.media.Image;

import org.json.JSONArray;
import org.json.JSONObject;

import java.nio.ByteBuffer;
import java.util.ArrayList;
import java.util.List;
import java.util.Locale;

/**
 * Real-time On-Device Person/Body Pose & Clothing-Color Vision Engine.
 *
 * Mirrors Light Wars AR's privacy-preserving on-device detection:
 * - Camera frames NEVER leave the device.
 * - Samples dominant torso/shirt HSV color during Squad Room 2-second calibration.
 * - Detects human targets via multi-cue clothing-color blob clustering + vertical
 *   torso/head proportion analysis + motion foreground contrast.
 * - Estimates anatomical body keypoints (shoulders, elbows, hips, knees; never face
 *   biometrics) and evaluates crosshair hit zones (HEAD 1.5x, TORSO 1.0x, LIMB 0.75x).
 */
public class VisionTracker {
    public static class OpponentProfile {
        public String id;
        public String callsign;
        public String team;
        public float h; // 0..360
        public float s; // 0..1
        public float v; // 0..1
        public boolean calibrated;
    }

    private volatile List<OpponentProfile> opponents = new ArrayList<>();
    private volatile String latestJson = "{\"people\":[],\"centerColor\":{\"h\":210,\"s\":0.5,\"v\":0.5,\"hex\":\"#406080\"},\"crosshairTarget\":null,\"luma\":128}";
    private volatile float centerH = 210f, centerS = 0.5f, centerV = 0.5f;
    private volatile String centerHex = "#406080";
    private volatile int avgLuma = 128;

    // Lightweight downsampled working grid (64x36 = 2,304 cells -> <3ms on ARM64)
    private static final int GW = 64;
    private static final int GH = 36;
    private final float[] gridH = new float[GW * GH];
    private final float[] gridS = new float[GW * GH];
    private final float[] gridV = new float[GW * GH];
    private final int[] gridY = new int[GW * GH];
    private final int[] prevY = new int[GW * GH];
    private boolean hasPrevFrame = false;
    private final float[] hsvTmp = new float[3];
    private final boolean[] visited = new boolean[GW * GH];
    private final int[] queue = new int[GW * GH];
    private long lastProcessTime = 0;
    private volatile long lastResultTime = 0;

    public void setOpponentsJson(String json) {
        List<OpponentProfile> list = new ArrayList<>();
        try {
            JSONArray arr = new JSONArray(json);
            for (int i = 0; i < arr.length(); i++) {
                JSONObject o = arr.getJSONObject(i);
                OpponentProfile p = new OpponentProfile();
                p.id = o.optString("id", "p" + i);
                p.callsign = o.optString("callsign", "PLAYER");
                p.team = o.optString("team", "ffa");
                p.h = (float) o.optDouble("h", -1);
                p.s = (float) o.optDouble("s", 0.5);
                p.v = (float) o.optDouble("v", 0.5);
                p.calibrated = o.optBoolean("calibrated", p.h >= 0);
                list.add(p);
            }
        } catch (Exception ignored) {}
        this.opponents = list;
    }

    public String sampleCenterShirtJson() {
        if (lastResultTime == 0 || android.os.SystemClock.elapsedRealtime() - lastResultTime > 500) return "null";
        return String.format(Locale.US,
                "{\"h\":%.1f,\"s\":%.3f,\"v\":%.3f,\"hex\":\"%s\",\"luma\":%d}",
                centerH, centerS, centerV, centerHex, avgLuma);
    }

    public String getLatestJson() {
        if (android.os.SystemClock.elapsedRealtime() - lastResultTime > 500) {
            return "{\"people\":[],\"crosshairTarget\":null}";
        }
        return latestJson;
    }

    /**
     * Process a YUV_420_888 camera frame on the camera background thread.
     * @param image YUV_420_888 image from ImageReader
     * @param flip180 true when device is in reverse-landscape (ROTATION_270)
     */
    public void processYuvImage(Image image, boolean flip180) {
        long now = System.currentTimeMillis();
        if (now - lastProcessTime < 65) { // ~15 FPS vision cadence
            return;
        }
        lastProcessTime = now;

        int width = image.getWidth();
        int height = image.getHeight();
        Image.Plane[] planes = image.getPlanes();
        if (planes == null || planes.length < 3) return;

        ByteBuffer yBuf = planes[0].getBuffer();
        ByteBuffer uBuf = planes[1].getBuffer();
        ByteBuffer vBuf = planes[2].getBuffer();
        int yRowStride = planes[0].getRowStride();
        int yPixelStride = planes[0].getPixelStride();
        int uvRowStride = planes[1].getRowStride();
        int uvPixelStride = planes[1].getPixelStride();

        long lumaSum = 0;
        double sumSinH = 0, sumCosH = 0, sumS = 0, sumV = 0;
        int sumR = 0, sumG = 0, sumB = 0, centerCount = 0;

        for (int gy = 0; gy < GH; gy++) {
            float ny = (gy + 0.5f) / GH;
            int srcY = Math.min(height - 1, Math.max(0, (int) ((flip180 ? (1f - ny) : ny) * height)));
            int uvY = srcY >> 1;

            for (int gx = 0; gx < GW; gx++) {
                float nx = (gx + 0.5f) / GW;
                int srcX = Math.min(width - 1, Math.max(0, (int) ((flip180 ? (1f - nx) : nx) * width)));
                int uvX = srcX >> 1;

                int yIdx = srcY * yRowStride + srcX * yPixelStride;
                int uvIdx = uvY * uvRowStride + uvX * uvPixelStride;

                int Y = (yBuf.get(yIdx) & 0xFF);
                int U = (uBuf.get(uvIdx) & 0xFF) - 128;
                int V = (vBuf.get(uvIdx) & 0xFF) - 128;

                int R = clamp255((int) (Y + 1.402f * V));
                int G = clamp255((int) (Y - 0.344136f * U - 0.714136f * V));
                int B = clamp255((int) (Y + 1.772f * U));

                Color.RGBToHSV(R, G, B, hsvTmp);
                int idx = gy * GW + gx;
                gridH[idx] = hsvTmp[0];
                gridS[idx] = hsvTmp[1];
                gridV[idx] = hsvTmp[2];
                gridY[idx] = Y;
                lumaSum += Y;

                // Center calibration box (torso region when pointing at a player's shirt)
                if (nx >= 0.42f && nx <= 0.58f && ny >= 0.38f && ny <= 0.62f) {
                    double rad = Math.toRadians(hsvTmp[0]);
                    sumSinH += Math.sin(rad) * (0.2 + hsvTmp[1]);
                    sumCosH += Math.cos(rad) * (0.2 + hsvTmp[1]);
                    sumS += hsvTmp[1];
                    sumV += hsvTmp[2];
                    sumR += R;
                    sumG += G;
                    sumB += B;
                    centerCount++;
                }
            }
        }

        avgLuma = (int) (lumaSum / (GW * GH));
        if (centerCount > 0) {
            float avgH = (float) Math.toDegrees(Math.atan2(sumSinH, sumCosH));
            if (avgH < 0) avgH += 360f;
            centerH = avgH;
            centerS = (float) (sumS / centerCount);
            centerV = (float) (sumV / centerCount);
            int mr = clamp255(sumR / centerCount);
            int mg = clamp255(sumG / centerCount);
            int mb = clamp255(sumB / centerCount);
            centerHex = String.format(Locale.US, "#%02X%02X%02X", mr, mg, mb);
        }

        try {
            JSONArray peopleArr = new JSONArray();
            JSONObject bestCrosshairTarget = null;
            float bestCrosshairScore = 0f;

            List<OpponentProfile> activeOps = this.opponents;

            // 1. Detect calibrated opponents via clothing-color HSV clustering + torso geometry
            for (OpponentProfile op : activeOps) {
                if (!op.calibrated) continue;
                Blob bestBlob = findBestShirtBlob(op.h, op.s, op.v);
                if (bestBlob != null && bestBlob.cellCount >= 14) {
                    JSONObject person = buildPersonObject(op.id, op.callsign, op.team, bestBlob, 0.92f);
                    peopleArr.put(person);

                    JSONObject hitCheck = checkCrosshairHit(op.id, op.callsign, op.team, person);
                    if (hitCheck != null) {
                        float sc = (float) hitCheck.optDouble("confidence", 0.5);
                        if (sc > bestCrosshairScore) {
                            bestCrosshairScore = sc;
                            bestCrosshairTarget = hitCheck;
                        }
                    }
                }
            }

            // 2. Generic human silhouette / motion + skin-crown detector for uncalibrated players
            if (peopleArr.length() == 0 && hasPrevFrame) {
                Blob genericPerson = findGenericPersonBlob();
                if (genericPerson != null && genericPerson.cellCount >= 18) {
                    String fallbackId = activeOps.size() != 1 ? "detected_person" : activeOps.get(0).id;
                    String fallbackName = activeOps.size() != 1 ? "TARGET" : activeOps.get(0).callsign;
                    String fallbackTeam = activeOps.size() != 1 ? "ffa" : activeOps.get(0).team;
                    JSONObject person = buildPersonObject(fallbackId, fallbackName, fallbackTeam, genericPerson, 0.72f);
                    peopleArr.put(person);
                    JSONObject hitCheck = checkCrosshairHit(fallbackId, fallbackName, fallbackTeam, person);
                    if (hitCheck != null) {
                        bestCrosshairTarget = hitCheck;
                    }
                }
            }

            System.arraycopy(gridY, 0, prevY, 0, GW * GH);
            hasPrevFrame = true;

            JSONObject root = new JSONObject();
            root.put("people", peopleArr);
            JSONObject cc = new JSONObject();
            cc.put("h", Math.round(centerH * 10f) / 10.0);
            cc.put("s", Math.round(centerS * 1000f) / 1000.0);
            cc.put("v", Math.round(centerV * 1000f) / 1000.0);
            cc.put("hex", centerHex);
            root.put("centerColor", cc);
            root.put("crosshairTarget", bestCrosshairTarget != null ? bestCrosshairTarget : JSONObject.NULL);
            root.put("luma", avgLuma);
            latestJson = root.toString();
            lastResultTime = android.os.SystemClock.elapsedRealtime();
        } catch (Exception ignored) {}
    }

    private static class Blob {
        int minX, maxX, minY, maxY, cellCount;
        float cx, cy;
    }

    private Blob findBestShirtBlob(float targetH, float targetS, float targetV) {
        java.util.Arrays.fill(visited, false);
        boolean isAchromatic = targetS < 0.22f;
        Blob best = null;
        float bestRank = 0f;

        for (int gy = 4; gy < GH - 2; gy++) {
            for (int gx = 2; gx < GW - 2; gx++) {
                int idx = gy * GW + gx;
                if (visited[idx]) continue;
                if (!matchesClothing(idx, targetH, targetS, targetV, isAchromatic)) continue;

                // Flood-fill connected clothing region
                int head = 0, tail = 0;
                queue[tail++] = idx;
                visited[idx] = true;
                int minX = gx, maxX = gx, minY = gy, maxY = gy, count = 0;
                float sumX = 0, sumY = 0;

                while (head < tail) {
                    int cur = queue[head++];
                    int cx = cur % GW;
                    int cy = cur / GW;
                    count++;
                    sumX += cx;
                    sumY += cy;
                    if (cx < minX) minX = cx;
                    if (cx > maxX) maxX = cx;
                    if (cy < minY) minY = cy;
                    if (cy > maxY) maxY = cy;

                    // 4-neighbors
                    if (cx > 0) {
                        int n = cur - 1;
                        if (!visited[n] && matchesClothing(n, targetH, targetS, targetV, isAchromatic)) {
                            visited[n] = true;
                            queue[tail++] = n;
                        }
                    }
                    if (cx < GW - 1) {
                        int n = cur + 1;
                        if (!visited[n] && matchesClothing(n, targetH, targetS, targetV, isAchromatic)) {
                            visited[n] = true;
                            queue[tail++] = n;
                        }
                    }
                    if (cy > 0) {
                        int n = cur - GW;
                        if (!visited[n] && matchesClothing(n, targetH, targetS, targetV, isAchromatic)) {
                            visited[n] = true;
                            queue[tail++] = n;
                        }
                    }
                    if (cy < GH - 1) {
                        int n = cur + GW;
                        if (!visited[n] && matchesClothing(n, targetH, targetS, targetV, isAchromatic)) {
                            visited[n] = true;
                            queue[tail++] = n;
                        }
                    }
                }

                // Filter out flat ceiling/floor strips; favor human torso proportions
                int bw = maxX - minX + 1;
                int bh = maxY - minY + 1;
                float aspect = (float) bh / Math.max(1, bw);
                if (count >= 12 && count < (GW * GH * 0.45f) && aspect >= 0.45f && aspect <= 3.6f) {
                    float ncx = (sumX / count) / GW;
                    float ncy = (sumY / count) / GH;
                    float centerBonus = 1.4f - (float) Math.hypot(ncx - 0.5f, ncy - 0.5f);
                    float rank = count * Math.max(0.4f, centerBonus);
                    if (rank > bestRank) {
                        bestRank = rank;
                        Blob b = new Blob();
                        b.minX = minX;
                        b.maxX = maxX;
                        b.minY = minY;
                        b.maxY = maxY;
                        b.cellCount = count;
                        b.cx = ncx;
                        b.cy = ncy;
                        best = b;
                    }
                }
            }
        }
        return best;
    }

    private boolean matchesClothing(int idx, float th, float ts, float tv, boolean achromatic) {
        float h = gridH[idx];
        float s = gridS[idx];
        float v = gridV[idx];
        if (achromatic) {
            return s < 0.32f && Math.abs(v - tv) < 0.22f;
        }
        if (s < 0.16f || v < 0.12f) return false;
        float dh = Math.abs(h - th);
        if (dh > 180f) dh = 360f - dh;
        return dh <= 24f && Math.abs(s - ts) <= 0.42f && Math.abs(v - tv) <= 0.45f;
    }

    private Blob findGenericPersonBlob() {
        // Look for vertical moving foreground + head/skin cue near center view
        int minX = GW, maxX = -1, minY = GH, maxY = -1, count = 0;
        float sumX = 0, sumY = 0;
        for (int gy = 4; gy < GH - 2; gy++) {
            for (int gx = 10; gx < GW - 10; gx++) {
                int idx = gy * GW + gx;
                int diff = Math.abs(gridY[idx] - prevY[idx]);
                boolean isSkinHead = (gy < GH * 0.48f) && (gridH[idx] >= 5f && gridH[idx] <= 42f && gridS[idx] >= 0.18f && gridS[idx] <= 0.68f && gridV[idx] >= 0.25f);
                if (diff > 24 || isSkinHead) {
                    count++;
                    sumX += gx;
                    sumY += gy;
                    if (gx < minX) minX = gx;
                    if (gx > maxX) maxX = gx;
                    if (gy < minY) minY = gy;
                    if (gy > maxY) maxY = gy;
                }
            }
        }
        if (count < 18 || count > GW * GH * 0.40f) return null;
        int bw = maxX - minX + 1;
        int bh = maxY - minY + 1;
        if (bw < 3 || bh < 5) return null;
        Blob b = new Blob();
        b.minX = minX;
        b.maxX = maxX;
        b.minY = minY;
        b.maxY = maxY;
        b.cellCount = count;
        b.cx = (sumX / count) / GW;
        b.cy = (sumY / count) / GH;
        return b;
    }

    /**
     * Expands detected torso blob into full anatomical body box + keypoints
     * (shoulders, elbows, hips, knees — never facial biometrics).
     */
    private JSONObject buildPersonObject(String id, String callsign, String team, Blob torso, float conf) throws Exception {
        float tx1 = (float) torso.minX / GW;
        float tx2 = (float) (torso.maxX + 1) / GW;
        float ty1 = (float) torso.minY / GH;
        float ty2 = (float) (torso.maxY + 1) / GH;
        float tw = Math.max(0.06f, tx2 - tx1);
        float th = Math.max(0.10f, ty2 - ty1);

        // Estimate head above torso and legs below torso
        float headH = Math.min(0.18f, th * 0.42f);
        float headY1 = Math.max(0.02f, ty1 - headH);
        float hipY = Math.min(0.96f, ty2);
        float kneeY = Math.min(0.98f, ty2 + th * 0.55f);
        float centerX = (tx1 + tx2) * 0.5f;

        // Rough distance estimate from torso height (in meters)
        float distMeters = Math.max(1.2f, Math.min(28f, 1.35f / Math.max(0.05f, th)));

        JSONObject obj = new JSONObject();
        obj.put("id", id);
        obj.put("callsign", callsign);
        obj.put("team", team);
        obj.put("confidence", conf);
        obj.put("distMeters", Math.round(distMeters * 10f) / 10.0);

        // Full body box
        obj.put("x", round3(tx1));
        obj.put("y", round3(headY1));
        obj.put("w", round3(tw));
        obj.put("h", round3(Math.min(0.98f - headY1, kneeY - headY1)));

        // Torso & head bounds for hit zone scoring
        obj.put("headY1", round3(headY1));
        obj.put("headY2", round3(ty1));
        obj.put("torsoY2", round3(hipY));

        // Privacy-safe skeletal body points (shoulders, elbows, hips, knees)
        JSONObject kp = new JSONObject();
        kp.put("lShoulder", pt(centerX - tw * 0.44f, ty1 + th * 0.14f));
        kp.put("rShoulder", pt(centerX + tw * 0.44f, ty1 + th * 0.14f));
        kp.put("lElbow", pt(centerX - tw * 0.56f, ty1 + th * 0.52f));
        kp.put("rElbow", pt(centerX + tw * 0.56f, ty1 + th * 0.52f));
        kp.put("lHip", pt(centerX - tw * 0.34f, hipY));
        kp.put("rHip", pt(centerX + tw * 0.34f, hipY));
        kp.put("lKnee", pt(centerX - tw * 0.30f, kneeY));
        kp.put("rKnee", pt(centerX + tw * 0.30f, kneeY));
        obj.put("keypoints", kp);
        return obj;
    }

    private JSONObject checkCrosshairHit(String id, String callsign, String team, JSONObject person) throws Exception {
        double x = person.getDouble("x");
        double y = person.getDouble("y");
        double w = person.getDouble("w");
        double h = person.getDouble("h");
        double headY1 = person.getDouble("headY1");
        double headY2 = person.getDouble("headY2");
        double torsoY2 = person.getDouble("torsoY2");

        // Slight generous laser-tag hit tolerance margin around crosshair (0.5, 0.5)
        double margin = 0.045;
        if (0.5 >= x - margin && 0.5 <= x + w + margin && 0.5 >= y - margin && 0.5 <= y + h + margin) {
            String zone = "TORSO";
            double mult = 1.0;
            if (0.5 >= headY1 - 0.03 && 0.5 <= headY2 + 0.01) {
                zone = "HEAD";
                mult = 1.5;
            } else if (0.5 > torsoY2) {
                zone = "LIMB";
                mult = 0.75;
            }
            JSONObject hit = new JSONObject();
            hit.put("id", id);
            hit.put("callsign", callsign);
            hit.put("team", team);
            hit.put("zone", zone);
            hit.put("multiplier", mult);
            hit.put("confidence", person.getDouble("confidence"));
            hit.put("distMeters", person.getDouble("distMeters"));
            return hit;
        }
        return null;
    }

    private JSONArray pt(float x, float y) throws Exception {
        JSONArray a = new JSONArray();
        a.put(round3(Math.max(0f, Math.min(1f, x))));
        a.put(round3(Math.max(0f, Math.min(1f, y))));
        return a;
    }

    private double round3(float v) {
        return Math.round(v * 1000.0) / 1000.0;
    }

    private int clamp255(int v) {
        return v < 0 ? 0 : (v > 255 ? 255 : v);
    }
}
