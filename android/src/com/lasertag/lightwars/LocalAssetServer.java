package com.lasertag.lightwars;

import android.content.res.AssetManager;
import android.util.Log;

import java.io.BufferedReader;
import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.io.InputStreamReader;
import java.io.OutputStream;
import java.net.InetAddress;
import java.net.ServerSocket;
import java.net.Socket;
import java.net.URLDecoder;
import java.nio.charset.StandardCharsets;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;

/**
 * Lightweight embedded HTTP server bound strictly to 127.0.0.1 that serves
 * bundled APK assets from assets/www/ so WebGL, ES modules, WebAudio, and
 * localStorage work seamlessly offline without file:// CORS limitations.
 */
public class LocalAssetServer {
    private static final String TAG = "LocalAssetServer";
    private final AssetManager assets;
    private ServerSocket serverSocket;
    private ExecutorService executor;
    private volatile boolean running = false;
    private int port = 0;

    public LocalAssetServer(AssetManager assets) {
        this.assets = assets;
    }

    public int start() throws IOException {
        if (running) return port;
        serverSocket = new ServerSocket(0, 32, InetAddress.getByName("127.0.0.1"));
        port = serverSocket.getLocalPort();
        running = true;
        executor = Executors.newFixedThreadPool(6);

        Thread acceptThread = new Thread(() -> {
            while (running) {
                try {
                    Socket client = serverSocket.accept();
                    executor.execute(() -> handleClient(client));
                } catch (IOException e) {
                    if (running) {
                        Log.w(TAG, "Accept error", e);
                    }
                }
            }
        }, "LW-AssetServer");
        acceptThread.setDaemon(true);
        acceptThread.start();
        Log.i(TAG, "Serving bundled Light Wars AR assets at http://127.0.0.1:" + port);
        return port;
    }

    public int getPort() {
        return port;
    }

    public void stop() {
        running = false;
        try {
            if (serverSocket != null) serverSocket.close();
        } catch (IOException ignored) {}
        if (executor != null) executor.shutdownNow();
    }

    private void handleClient(Socket socket) {
        try (Socket s = socket) {
            s.setSoTimeout(4000);
            BufferedReader reader = new BufferedReader(
                    new InputStreamReader(s.getInputStream(), StandardCharsets.UTF_8));
            String requestLine = reader.readLine();
            if (requestLine == null || requestLine.isEmpty()) return;

            String[] parts = requestLine.split(" ");
            if (parts.length < 2) return;
            String rawPath = parts[1];

            // Drain HTTP headers
            String line;
            while ((line = reader.readLine()) != null && !line.isEmpty()) {
                // skip
            }

            int qIdx = rawPath.indexOf('?');
            if (qIdx >= 0) rawPath = rawPath.substring(0, qIdx);
            String path = URLDecoder.decode(rawPath, "UTF-8");
            if (path.equals("/") || path.isEmpty()) path = "/index.html";
            if (path.contains("..")) {
                writeResponse(s.getOutputStream(), 403, "text/plain", "Forbidden".getBytes(StandardCharsets.UTF_8));
                return;
            }

            String assetPath = "www" + (path.startsWith("/") ? path : "/" + path);
            byte[] data = readAsset(assetPath);
            if (data == null && !path.contains(".")) {
                // SPA fallback
                assetPath = "www/index.html";
                data = readAsset(assetPath);
            }

            if (data == null) {
                writeResponse(s.getOutputStream(), 404, "text/plain", "Not Found".getBytes(StandardCharsets.UTF_8));
            } else {
                writeResponse(s.getOutputStream(), 200, guessMimeType(assetPath), data);
            }
        } catch (Exception e) {
            // Connection closed by WebView
        }
    }

    private byte[] readAsset(String assetPath) {
        try (InputStream is = assets.open(assetPath);
             ByteArrayOutputStream bos = new ByteArrayOutputStream()) {
            byte[] buf = new byte[16384];
            int n;
            while ((n = is.read(buf)) != -1) {
                bos.write(buf, 0, n);
            }
            return bos.toByteArray();
        } catch (IOException e) {
            return null;
        }
    }

    private void writeResponse(OutputStream out, int code, String mime, byte[] body) throws IOException {
        String statusText = code == 200 ? "OK" : (code == 404 ? "Not Found" : "Forbidden");
        String header = "HTTP/1.1 " + code + " " + statusText + "\r\n"
                + "Content-Type: " + mime + "\r\n"
                + "Content-Length: " + body.length + "\r\n"
                + "Cache-Control: no-cache\r\n"
                + "Access-Control-Allow-Origin: *\r\n"
                + "Connection: close\r\n\r\n";
        out.write(header.getBytes(StandardCharsets.UTF_8));
        out.write(body);
        out.flush();
    }

    private String guessMimeType(String path) {
        String lower = path.toLowerCase();
        if (lower.endsWith(".html")) return "text/html; charset=utf-8";
        if (lower.endsWith(".js") || lower.endsWith(".mjs")) return "application/javascript; charset=utf-8";
        if (lower.endsWith(".css")) return "text/css; charset=utf-8";
        if (lower.endsWith(".json")) return "application/json; charset=utf-8";
        if (lower.endsWith(".svg")) return "image/svg+xml";
        if (lower.endsWith(".png")) return "image/png";
        if (lower.endsWith(".webp")) return "image/webp";
        if (lower.endsWith(".jpg") || lower.endsWith(".jpeg")) return "image/jpeg";
        if (lower.endsWith(".woff2")) return "font/woff2";
        if (lower.endsWith(".wasm")) return "application/wasm";
        if (lower.endsWith(".wav")) return "audio/wav";
        if (lower.endsWith(".mp3")) return "audio/mpeg";
        return "application/octet-stream";
    }
}
