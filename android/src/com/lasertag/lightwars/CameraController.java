package com.lasertag.lightwars;

import android.Manifest;
import android.content.Context;
import android.content.pm.PackageManager;
import android.graphics.ImageFormat;
import android.graphics.Matrix;
import android.graphics.RectF;
import android.graphics.SurfaceTexture;
import android.hardware.camera2.CameraAccessException;
import android.hardware.camera2.CameraCaptureSession;
import android.hardware.camera2.CameraCharacteristics;
import android.hardware.camera2.CameraDevice;
import android.hardware.camera2.CameraManager;
import android.hardware.camera2.CaptureRequest;
import android.hardware.camera2.params.StreamConfigurationMap;
import android.media.Image;
import android.media.ImageReader;
import android.os.Handler;
import android.os.HandlerThread;
import android.util.Log;
import android.util.Size;
import android.view.Surface;
import android.view.TextureView;
import android.view.WindowManager;

import java.util.Arrays;

/**
 * Hardware-accelerated native Camera2 controller rendering the live AR world feed
 * directly behind the transparent 3D WebGL overlay while streaming low-res YUV frames
 * to VisionTracker on a background thread.
 */
public class CameraController {
    private static final String TAG = "CameraController";

    private final Context context;
    private final TextureView textureView;
    private final VisionTracker visionTracker;
    private final WindowManager windowManager;

    private CameraDevice cameraDevice;
    private CameraCaptureSession captureSession;
    private ImageReader visionReader;
    private HandlerThread bgThread;
    private Handler bgHandler;
    private Size previewSize = new Size(1280, 720);
    private int sensorOrientation = 90;
    private volatile boolean wantRunning = false;
    private volatile boolean opening = false;

    public CameraController(Context context, TextureView textureView, VisionTracker visionTracker) {
        this.context = context;
        this.textureView = textureView;
        this.visionTracker = visionTracker;
        this.windowManager = (WindowManager) context.getSystemService(Context.WINDOW_SERVICE);

        textureView.setSurfaceTextureListener(new TextureView.SurfaceTextureListener() {
            @Override
            public void onSurfaceTextureAvailable(SurfaceTexture surface, int width, int height) {
                configureTransform(width, height);
                if (wantRunning) openCamera();
            }

            @Override
            public void onSurfaceTextureSizeChanged(SurfaceTexture surface, int width, int height) {
                configureTransform(width, height);
            }

            @Override
            public boolean onSurfaceTextureDestroyed(SurfaceTexture surface) {
                closeCameraInternal();
                return true;
            }

            @Override
            public void onSurfaceTextureUpdated(SurfaceTexture surface) {}
        });
    }

    public void start() {
        wantRunning = true;
        startBgThread();
        if (textureView.isAvailable()) {
            openCamera();
        }
    }

    public void stop() {
        wantRunning = false;
        closeCameraInternal();
        stopBgThread();
    }

    private void startBgThread() {
        if (bgThread != null) return;
        bgThread = new HandlerThread("LW-CameraBg");
        bgThread.start();
        bgHandler = new Handler(bgThread.getLooper());
    }

    private void stopBgThread() {
        if (bgThread == null) return;
        try {
            bgThread.quitSafely();
            bgThread.join(500);
        } catch (Exception ignored) {}
        bgThread = null;
        bgHandler = null;
    }

    private void openCamera() {
        if (opening || cameraDevice != null) return;
        if (context.checkSelfPermission(Manifest.permission.CAMERA) != PackageManager.PERMISSION_GRANTED) {
            return;
        }
        opening = true;
        try {
            CameraManager manager = (CameraManager) context.getSystemService(Context.CAMERA_SERVICE);
            String cameraId = chooseRearCamera(manager);
            if (cameraId == null) {
                opening = false;
                return;
            }

            CameraCharacteristics chars = manager.getCameraCharacteristics(cameraId);
            Integer orient = chars.get(CameraCharacteristics.SENSOR_ORIENTATION);
            sensorOrientation = orient != null ? orient : 90;

            StreamConfigurationMap map = chars.get(CameraCharacteristics.SCALER_STREAM_CONFIGURATION_MAP);
            if (map != null) {
                Size[] choices = map.getOutputSizes(SurfaceTexture.class);
                previewSize = pickBestPreviewSize(choices, 1280, 720);
            }

            textureView.post(() -> configureTransform(textureView.getWidth(), textureView.getHeight()));

            manager.openCamera(cameraId, new CameraDevice.StateCallback() {
                @Override
                public void onOpened(CameraDevice camera) {
                    opening = false;
                    cameraDevice = camera;
                    if (!wantRunning) {
                        closeCameraInternal();
                        return;
                    }
                    startPreviewSession();
                }

                @Override
                public void onDisconnected(CameraDevice camera) {
                    opening = false;
                    closeCameraInternal();
                }

                @Override
                public void onError(CameraDevice camera, int error) {
                    opening = false;
                    Log.e(TAG, "Camera2 error: " + error);
                    closeCameraInternal();
                }
            }, bgHandler);
        } catch (Exception e) {
            opening = false;
            Log.e(TAG, "Failed to open Camera2", e);
        }
    }

    private void startPreviewSession() {
        try {
            SurfaceTexture st = textureView.getSurfaceTexture();
            if (st == null || cameraDevice == null) return;
            st.setDefaultBufferSize(previewSize.getWidth(), previewSize.getHeight());
            Surface previewSurface = new Surface(st);

            visionReader = ImageReader.newInstance(160, 90, ImageFormat.YUV_420_888, 2);
            visionReader.setOnImageAvailableListener(reader -> {
                Image img = null;
                try {
                    img = reader.acquireLatestImage();
                    if (img != null && visionTracker != null) {
                        int rot = getDisplayRotation();
                        boolean flip180 = (rot == Surface.ROTATION_270);
                        visionTracker.processYuvImage(img, flip180);
                    }
                } catch (Exception ignored) {
                } finally {
                    if (img != null) img.close();
                }
            }, bgHandler);

            CaptureRequest.Builder reqBuilder = cameraDevice.createCaptureRequest(CameraDevice.TEMPLATE_PREVIEW);
            reqBuilder.addTarget(previewSurface);
            reqBuilder.addTarget(visionReader.getSurface());
            reqBuilder.set(CaptureRequest.CONTROL_AF_MODE, CaptureRequest.CONTROL_AF_MODE_CONTINUOUS_VIDEO);
            reqBuilder.set(CaptureRequest.CONTROL_AE_MODE, CaptureRequest.CONTROL_AE_MODE_ON);

            cameraDevice.createCaptureSession(
                    Arrays.asList(previewSurface, visionReader.getSurface()),
                    new CameraCaptureSession.StateCallback() {
                        @Override
                        public void onConfigured(CameraCaptureSession session) {
                            if (cameraDevice == null || !wantRunning) return;
                            captureSession = session;
                            try {
                                session.setRepeatingRequest(reqBuilder.build(), null, bgHandler);
                            } catch (CameraAccessException e) {
                                Log.e(TAG, "Repeating request failed", e);
                            }
                        }

                        @Override
                        public void onConfigureFailed(CameraCaptureSession session) {
                            Log.e(TAG, "Capture session configure failed");
                        }
                    }, bgHandler);
        } catch (Exception e) {
            Log.e(TAG, "startPreviewSession failed", e);
        }
    }

    private void closeCameraInternal() {
        opening = false;
        try {
            if (captureSession != null) {
                captureSession.close();
                captureSession = null;
            }
        } catch (Exception ignored) {}
        try {
            if (cameraDevice != null) {
                cameraDevice.close();
                cameraDevice = null;
            }
        } catch (Exception ignored) {}
        try {
            if (visionReader != null) {
                visionReader.close();
                visionReader = null;
            }
        } catch (Exception ignored) {}
    }

    public void configureTransform(int viewWidth, int viewHeight) {
        if (viewWidth <= 0 || viewHeight <= 0 || previewSize == null) return;
        int rotation = getDisplayRotation();
        Matrix matrix = new Matrix();
        RectF viewRect = new RectF(0, 0, viewWidth, viewHeight);
        RectF bufferRect = new RectF(0, 0, previewSize.getHeight(), previewSize.getWidth());
        float centerX = viewRect.centerX();
        float centerY = viewRect.centerY();

        if (rotation == Surface.ROTATION_90 || rotation == Surface.ROTATION_270) {
            bufferRect.offset(centerX - bufferRect.centerX(), centerY - bufferRect.centerY());
            matrix.setRectToRect(viewRect, bufferRect, Matrix.ScaleToFit.FILL);
            float scale = Math.max(
                    (float) viewHeight / previewSize.getHeight(),
                    (float) viewWidth / previewSize.getWidth());
            matrix.postScale(scale, scale, centerX, centerY);
            matrix.postRotate(90 * (rotation - 2), centerX, centerY);
        } else if (rotation == Surface.ROTATION_180) {
            matrix.postRotate(180, centerX, centerY);
        }
        textureView.setTransform(matrix);
    }

    private int getDisplayRotation() {
        try {
            if (windowManager != null && windowManager.getDefaultDisplay() != null) {
                return windowManager.getDefaultDisplay().getRotation();
            }
        } catch (Exception ignored) {}
        return Surface.ROTATION_90;
    }

    private String chooseRearCamera(CameraManager manager) throws CameraAccessException {
        for (String id : manager.getCameraIdList()) {
            CameraCharacteristics c = manager.getCameraCharacteristics(id);
            Integer facing = c.get(CameraCharacteristics.LENS_FACING);
            if (facing != null && facing == CameraCharacteristics.LENS_FACING_BACK) {
                return id;
            }
        }
        String[] list = manager.getCameraIdList();
        return list.length > 0 ? list[0] : null;
    }

    private Size pickBestPreviewSize(Size[] choices, int targetW, int targetH) {
        if (choices == null || choices.length == 0) return new Size(1280, 720);
        Size best = choices[0];
        int bestDiff = Integer.MAX_VALUE;
        for (Size s : choices) {
            if (s.getWidth() > 1920 || s.getHeight() > 1080) continue;
            int diff = Math.abs(s.getWidth() - targetW) + Math.abs(s.getHeight() - targetH);
            if (diff < bestDiff) {
                bestDiff = diff;
                best = s;
            }
        }
        return best;
    }
}
