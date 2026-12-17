package com.lasertag.lightwars;

import android.Manifest;
import android.annotation.SuppressLint;
import android.app.Activity;
import android.content.ClipData;
import android.content.ClipboardManager;
import android.content.Context;
import android.content.Intent;
import android.content.pm.ActivityInfo;
import android.content.pm.PackageManager;
import android.graphics.Color;
import android.os.Build;
import android.os.Bundle;
import android.view.TextureView;
import android.view.View;
import android.view.WindowManager;
import android.webkit.ConsoleMessage;
import android.webkit.JavascriptInterface;
import android.webkit.PermissionRequest;
import android.webkit.WebChromeClient;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.FrameLayout;
import android.widget.Toast;

import java.io.IOException;
import java.util.Locale;

/**
 * Light Wars AR Native Android MainActivity.
 *
 * Layered architecture:
 *  Layer 0 (Bottom): Hardware TextureView running native Camera2 rear feed
 *  Layer 1 (Top):    Transparent hardware-accelerated WebView running our bundled
 *                    Three.js PBR 3D weapons/drones/bosses + Light Wars AR HUD & menus
 *  Native Bridges:   60Hz SensorManager IMU, 15fps On-Device VisionTracker,
 *                    Per-Weapon Haptics, UDP LAN Nearby Squad Discovery, Local Asset HTTP.
 */
public class MainActivity extends Activity {
    private static final int PERM_REQUEST_CODE = 1042;

    private TextureView cameraTexture;
    private WebView webView;
    private LocalAssetServer assetServer;
    private VisionTracker visionTracker;
    private CameraController cameraController;
    private SensorBridge sensorBridge;
    private HapticsBridge hapticsBridge;
    private NearbySquadManager nearbyManager;
    private volatile LanSession lan = new LanSession();
    private boolean cameraRequestedByUi = false;

    @SuppressLint({"SetJavaScriptEnabled", "SourceLockedOrientationActivity"})
    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        setRequestedOrientation(ActivityInfo.SCREEN_ORIENTATION_SENSOR_LANDSCAPE);
        getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
        applyImmersiveFullscreen();

        FrameLayout root = new FrameLayout(this);
        root.setBackgroundColor(Color.parseColor("#101E36"));

        // Layer 0: Native Camera2 TextureView
        cameraTexture = new TextureView(this);
        cameraTexture.setLayoutParams(new FrameLayout.LayoutParams(
                FrameLayout.LayoutParams.MATCH_PARENT, FrameLayout.LayoutParams.MATCH_PARENT));
        cameraTexture.setVisibility(View.INVISIBLE);
        root.addView(cameraTexture);

        // Layer 1: Transparent Hardware-Accelerated WebView
        webView = new WebView(this);
        webView.setLayoutParams(new FrameLayout.LayoutParams(
                FrameLayout.LayoutParams.MATCH_PARENT, FrameLayout.LayoutParams.MATCH_PARENT));
        webView.setBackgroundColor(Color.TRANSPARENT);
        webView.setLayerType(View.LAYER_TYPE_HARDWARE, null);
        webView.setOverScrollMode(View.OVER_SCROLL_NEVER);
        webView.setVerticalScrollBarEnabled(false);
        webView.setHorizontalScrollBarEnabled(false);

        WebSettings ws = webView.getSettings();
        ws.setJavaScriptEnabled(true);
        ws.setDomStorageEnabled(true);
        ws.setDatabaseEnabled(true);
        ws.setMediaPlaybackRequiresUserGesture(false);
        ws.setAllowFileAccess(false);
        ws.setAllowContentAccess(false);
        ws.setUseWideViewPort(true);
        ws.setLoadWithOverviewMode(true);
        ws.setCacheMode(WebSettings.LOAD_NO_CACHE);
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.LOLLIPOP) {
            ws.setMixedContentMode(WebSettings.MIXED_CONTENT_ALWAYS_ALLOW);
        }

        webView.setWebViewClient(new WebViewClient() {
            @Override
            public boolean shouldOverrideUrlLoading(WebView view, android.webkit.WebResourceRequest request) {
                // Navigation is internal to the bundled React application.
                return true;
            }
        });
        webView.setWebChromeClient(new WebChromeClient() {
            @Override
            public void onPermissionRequest(final PermissionRequest request) {
                runOnUiThread(request::deny); // Camera2 handles the native preview.
            }

            @Override
            public boolean onConsoleMessage(ConsoleMessage consoleMessage) {
                return super.onConsoleMessage(consoleMessage);
            }
        });

        root.addView(webView);
        setContentView(root);

        // Initialize native subsystems
        visionTracker = new VisionTracker();
        cameraController = new CameraController(this, cameraTexture, visionTracker);
        sensorBridge = new SensorBridge(this);
        hapticsBridge = new HapticsBridge(this);
        nearbyManager = new NearbySquadManager(this);

        webView.addJavascriptInterface(new NativeBridge(), "LightWarsNative");
        webView.addJavascriptInterface(new UpdateBridge(this), "LightWarsUpdates");

        // Start local 127.0.0.1 asset server and boot the app
        assetServer = new LocalAssetServer(getAssets());
        try {
            int port = assetServer.start();
            webView.loadUrl("http://127.0.0.1:" + port + "/index.html");
        } catch (IOException e) {
            Toast.makeText(this, "Failed to start Light Wars AR engine: " + e.getMessage(), Toast.LENGTH_LONG).show();
        }

    }

    private void requestAppPermissions() {
        String[] perms = new String[]{
                Manifest.permission.CAMERA
        };
        boolean need = false;
        for (String p : perms) {
            if (checkSelfPermission(p) != PackageManager.PERMISSION_GRANTED) {
                need = true;
                break;
            }
        }
        if (need) {
            requestPermissions(perms, PERM_REQUEST_CODE);
        }
    }

    @Override
    public void onRequestPermissionsResult(int requestCode, String[] permissions, int[] grantResults) {
        super.onRequestPermissionsResult(requestCode, permissions, grantResults);
        if (requestCode == PERM_REQUEST_CODE && cameraRequestedByUi) {
            if (checkSelfPermission(Manifest.permission.CAMERA) == PackageManager.PERMISSION_GRANTED) {
                cameraTexture.setVisibility(View.VISIBLE);
                cameraController.start();
            }
        }
    }

    @Override
    protected void onResume() {
        super.onResume();
        applyImmersiveFullscreen();
        if (sensorBridge != null) sensorBridge.start();
        if (cameraRequestedByUi && cameraController != null && checkSelfPermission(Manifest.permission.CAMERA)==PackageManager.PERMISSION_GRANTED) {
            cameraController.start();
        }
        if (webView != null) webView.onResume();
    }

    @Override
    protected void onPause() {
        if (webView != null) webView.onPause();
        if (cameraController != null) cameraController.stop();
        if (sensorBridge != null) sensorBridge.stop();
        super.onPause();
    }

    @Override
    protected void onDestroy() {
        lan.close();
        if (nearbyManager != null) nearbyManager.stopAll();
        if (cameraController != null) cameraController.stop();
        if (sensorBridge != null) sensorBridge.stop();
        if (assetServer != null) assetServer.stop();
        super.onDestroy();
    }

    @Override
    public void onWindowFocusChanged(boolean hasFocus) {
        super.onWindowFocusChanged(hasFocus);
        if (hasFocus) applyImmersiveFullscreen();
    }

    @Override
    public void onBackPressed() {
        if (webView != null) {
            webView.evaluateJavascript("window.__lwBackPressed && window.__lwBackPressed()", null);
        }
    }

    private void applyImmersiveFullscreen() {
        View decor = getWindow().getDecorView();
        decor.setSystemUiVisibility(
                View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY
                        | View.SYSTEM_UI_FLAG_LAYOUT_STABLE
                        | View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION
                        | View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN
                        | View.SYSTEM_UI_FLAG_HIDE_NAVIGATION
                        | View.SYSTEM_UI_FLAG_FULLSCREEN);
    }

    /**
     * Native Bridge exposed as window.LightWarsNative in JavaScript.
     */
    private class NativeBridge {
        @JavascriptInterface
        public void stopLan() {
            nearbyManager.stopAll();
            lan.close();
            lan = new LanSession();
        }

        @JavascriptInterface
        public int hostLan() {
            stopLan();
            try { return lan.host(); } catch (IOException e) { return 0; }
        }

        @JavascriptInterface
        public void joinLan(String address, int port) {
            stopLan();
            lan.join(address, port);
        }

        @JavascriptInterface
        public String pollLan() { return lan.poll(); }

        @JavascriptInterface
        public String pollLanBatch() {
            java.util.List<String> frames = lan.pollBatch();
            return frames == null ? null : new org.json.JSONArray(frames).toString();
        }

        @JavascriptInterface
        public void leaveLan() {
            nearbyManager.stopAll();
            lan.leave();
            lan = new LanSession();
        }

        @JavascriptInterface
        public void sendLan(int id, String json) { lan.send(id, json); }

        // WebView localStorage is scoped to the random loopback port.
        @JavascriptInterface
        public String loadProfile() {
            return getSharedPreferences("game", MODE_PRIVATE).getString("profile", "");
        }

        @JavascriptInterface
        public void saveProfile(String json) {
            if (json != null && json.length() <= 262144) {
                getSharedPreferences("game", MODE_PRIVATE).edit().putString("profile", json).apply();
            }
        }

        @JavascriptInterface
        public boolean isNativeAndroid() {
            return true;
        }

        @JavascriptInterface
        public boolean hasCameraPermission() {
            return checkSelfPermission(Manifest.permission.CAMERA) == PackageManager.PERMISSION_GRANTED;
        }

        @JavascriptInterface
        public void requestPermissions() {
            runOnUiThread(MainActivity.this::requestAppPermissions);
        }

        @JavascriptInterface
        public void setCameraActive(final boolean active) {
            cameraRequestedByUi = active;
            runOnUiThread(() -> {
                if (active) {
                    if (checkSelfPermission(Manifest.permission.CAMERA) != PackageManager.PERMISSION_GRANTED) {
                        requestAppPermissions();
                        return;
                    }
                    cameraTexture.setVisibility(View.VISIBLE);
                    cameraController.start();
                } else {
                    cameraController.stop();
                    cameraTexture.setVisibility(View.INVISIBLE);
                }
            });
        }

        @JavascriptInterface
        public String getSensorData() {
            return sensorBridge != null ? sensorBridge.getSnapshotJson() : "{\"active\":false}";
        }

        @JavascriptInterface
        public String getLatestVision() {
            return visionTracker != null ? visionTracker.getLatestJson() : "{\"people\":[]}";
        }

        @JavascriptInterface
        public String sampleShirtColor() {
            return visionTracker != null ? visionTracker.sampleCenterShirtJson() : "null";
        }

        @JavascriptInterface
        public void setVisionOpponents(String json) {
            if (visionTracker != null) {
                visionTracker.setOpponentsJson(json);
            }
        }

        @JavascriptInterface
        public void vibrate(String pattern) {
            if (hapticsBridge != null) {
                hapticsBridge.trigger(pattern);
            }
        }

        @JavascriptInterface
        public void setHapticsEnabled(boolean enabled) {
            if (hapticsBridge != null) {
                hapticsBridge.setEnabled(enabled);
            }
        }

        @JavascriptInterface
        public void startNearbyBeacon(String json) {
            if (nearbyManager != null) {
                nearbyManager.startBeacon(json);
            }
        }

        @JavascriptInterface
        public void stopNearbyBeacon() {
            if (nearbyManager != null) {
                nearbyManager.stopBeacon();
            }
        }

        @JavascriptInterface
        public String getNearbySquads() {
            if (nearbyManager == null) return "[]";
            nearbyManager.startListening();
            return nearbyManager.getNearbySquadsJson();
        }

        @JavascriptInterface
        public String getLocalIp() {
            return NearbySquadManager.getLocalIpAddress();
        }

        @JavascriptInterface
        public void copyToClipboard(final String text) {
            runOnUiThread(() -> {
                ClipboardManager cm = (ClipboardManager) getSystemService(Context.CLIPBOARD_SERVICE);
                if (cm != null) {
                    cm.setPrimaryClip(ClipData.newPlainText("Light Wars AR", text));
                    Toast.makeText(MainActivity.this, "Copied: " + text, Toast.LENGTH_SHORT).show();
                }
            });
        }

        @JavascriptInterface
        public void shareSquadCode(final String code, final String serverUrl) {
            runOnUiThread(() -> {
                Intent intent = new Intent(Intent.ACTION_SEND);
                intent.setType("text/plain");
                String body = "Join my Light Wars AR squad! Code: " + code
                        + (serverUrl != null && !serverUrl.isEmpty() ? "\nServer: " + serverUrl : "");
                intent.putExtra(Intent.EXTRA_SUBJECT, "Light Wars AR Squad " + code);
                intent.putExtra(Intent.EXTRA_TEXT, body);
                startActivity(Intent.createChooser(intent, "Share Squad Code"));
            });
        }

        @JavascriptInterface
        public String getDeviceInfo() {
            return String.format(Locale.US,
                    "{\"model\":\"%s\",\"sdk\":%d,\"ip\":\"%s\"}",
                    Build.MODEL.replace("\"", ""), Build.VERSION.SDK_INT, NearbySquadManager.getLocalIpAddress());
        }
    }
}
