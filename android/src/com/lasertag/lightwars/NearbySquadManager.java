package com.lasertag.lightwars;

import android.content.Context;
import android.net.wifi.WifiManager;
import android.util.Log;

import org.json.JSONArray;
import org.json.JSONObject;

import java.net.DatagramPacket;
import java.net.DatagramSocket;
import java.net.Inet4Address;
import java.net.InetAddress;
import java.net.NetworkInterface;
import java.nio.charset.StandardCharsets;
import java.util.Collections;
import java.util.Enumeration;
import java.util.Iterator;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;

/**
 * UDP LAN broadcast discovery for "Nearby Squads" so friends on the same Wi-Fi
 * or mobile hotspot automatically see open Light Wars AR rooms without typing codes.
 */
public class NearbySquadManager {
    private static final String TAG = "NearbySquadManager";
    private static final int DISCOVERY_PORT = 45991;
    private static final long STALE_MS = 7000;

    private final WifiManager wifiManager;
    private WifiManager.MulticastLock multicastLock;
    private volatile boolean listening = false;
    private volatile boolean broadcasting = false;
    private volatile long generation;
    private volatile String beaconPayload = null;
    private DatagramSocket listenSocket;
    private volatile long listenerGeneration;

    private static class DiscoveredSquad {
        JSONObject data;
        long lastSeen;
    }

    private final ConcurrentHashMap<String, DiscoveredSquad> squads = new ConcurrentHashMap<>();

    public NearbySquadManager(Context context) {
        this.wifiManager = (WifiManager) context.getApplicationContext().getSystemService(Context.WIFI_SERVICE);
    }

    public synchronized void startListening() {
        if (listening) return;
        listening = true;
        long token = ++listenerGeneration;
        try {
            if (wifiManager != null) {
                multicastLock = wifiManager.createMulticastLock("LightWarsNearby");
                multicastLock.setReferenceCounted(true);
                multicastLock.acquire();
            }
        } catch (Exception ignored) {}

        Thread t = new Thread(() -> {
            try (DatagramSocket socket = new DatagramSocket(null)) {
                synchronized (this) {
                    if (token != listenerGeneration) return;
                    listenSocket = socket;
                }
                socket.setBroadcast(true);
                socket.setReuseAddress(true);
                socket.bind(new java.net.InetSocketAddress(DISCOVERY_PORT));
                byte[] buf = new byte[2048];
                while (listening && token == listenerGeneration) {
                    DatagramPacket packet = new DatagramPacket(buf, buf.length);
                    socket.receive(packet);
                    String msg = new String(packet.getData(), 0, packet.getLength(), StandardCharsets.UTF_8);
                    try {
                        JSONObject obj = new JSONObject(msg);
                        if ("LIGHTWARS_SQUAD".equals(obj.optString("type"))) {
                            String code = obj.optString("code", "");
                            if (code.matches("[A-Z0-9]{4}") && "lw303".equals(obj.optString("protocol")) &&
                                    (squads.size() < 64 || squads.containsKey(code))) {
                                obj.put("senderIp", packet.getAddress().getHostAddress());
                                DiscoveredSquad ds = new DiscoveredSquad();
                                ds.data = obj;
                                ds.lastSeen = android.os.SystemClock.elapsedRealtime();
                                synchronized (this) {
                                    if (token == listenerGeneration) squads.put(code, ds);
                                }
                            }
                        }
                    } catch (Exception ignored) {}
                }
            } catch (Exception e) {
                if (token == listenerGeneration) Log.w(TAG, "Discovery listener stopped", e);
            } finally {
                synchronized (this) { if (token == listenerGeneration) stopListening(); }
            }
        }, "LW-NearbyListen");
        t.setDaemon(true);
        t.start();
    }

    public synchronized void startBeacon(String jsonPayload) {
        this.beaconPayload = jsonPayload;
        if (broadcasting) return;
        broadcasting = true;
        long run = ++generation;
        Thread t = new Thread(() -> {
            try (DatagramSocket sock = new DatagramSocket()) {
                sock.setBroadcast(true);
                // Directed broadcast also covers hotspots when mobile data owns the default route.
                java.util.Set<InetAddress> targets = new java.util.HashSet<>();
                targets.add(InetAddress.getByName("255.255.255.255"));
                try {
                    for (NetworkInterface iface : Collections.list(NetworkInterface.getNetworkInterfaces())) {
                        if (!iface.isUp() || iface.isLoopback() || iface.isPointToPoint()) continue;
                        for (java.net.InterfaceAddress a : iface.getInterfaceAddresses()) {
                            if (a.getBroadcast() != null && a.getAddress().isSiteLocalAddress()) targets.add(a.getBroadcast());
                        }
                    }
                } catch (Exception ignored) {}
                while (broadcasting && generation == run) {
                    String payload = beaconPayload;
                    if (payload != null && !payload.isEmpty()) {
                        byte[] bytes = payload.getBytes(StandardCharsets.UTF_8);
                        for (InetAddress target : targets) {
                            try { sock.send(new DatagramPacket(bytes, bytes.length, target, DISCOVERY_PORT)); }
                            catch (Exception ignored) {}
                        }
                    }
                    Thread.sleep(800);
                }
            } catch (Exception e) {
                Log.w(TAG, "Beacon stopped", e);
            }
        }, "LW-NearbyBeacon");
        t.setDaemon(true);
        t.start();
    }

    public synchronized void stopBeacon() {
        broadcasting = false;
        beaconPayload = null;
    }

    public synchronized void stopAll() {
        stopBeacon();
        stopListening();
    }
    private void stopListening() {
        listenerGeneration++;
        squads.clear();
        listening = false;
        try {
            if (listenSocket != null) listenSocket.close();
        } catch (Exception ignored) {}
        try {
            if (multicastLock != null && multicastLock.isHeld()) multicastLock.release();
        } catch (Exception ignored) {}
    }

    public String getNearbySquadsJson() {
        long now = android.os.SystemClock.elapsedRealtime();
        JSONArray arr = new JSONArray();
        Iterator<Map.Entry<String, DiscoveredSquad>> it = squads.entrySet().iterator();
        while (it.hasNext()) {
            Map.Entry<String, DiscoveredSquad> entry = it.next();
            if (now - entry.getValue().lastSeen > STALE_MS) {
                it.remove();
            } else {
                arr.put(entry.getValue().data);
            }
        }
        return arr.toString();
    }

    public static String getLocalIpAddress() {
        try {
            Enumeration<NetworkInterface> ifaces = NetworkInterface.getNetworkInterfaces();
            for (NetworkInterface iface : Collections.list(ifaces)) {
                if (!iface.isUp() || iface.isLoopback()) continue;
                Enumeration<InetAddress> addrs = iface.getInetAddresses();
                for (InetAddress addr : Collections.list(addrs)) {
                    if (addr instanceof Inet4Address && !addr.isLoopbackAddress()) {
                        return addr.getHostAddress();
                    }
                }
            }
        } catch (Exception ignored) {}
        return "127.0.0.1";
    }
}
