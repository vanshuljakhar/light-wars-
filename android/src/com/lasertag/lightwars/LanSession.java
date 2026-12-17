package com.lasertag.lightwars;

import java.io.*;
import java.net.*;
import java.util.concurrent.*;
import java.util.ArrayList;
import java.util.List;
import java.util.concurrent.atomic.AtomicInteger;

/** One bounded, length-prefixed channel per player. Socket IO stays off the UI thread. */
public final class LanSession implements Closeable {
    private final BlockingQueue<String> events = new ArrayBlockingQueue<>(512);
    private final ConcurrentMap<Integer, Peer> peers = new ConcurrentHashMap<>();
    private final AtomicInteger ids = new AtomicInteger();
    private volatile boolean closed;
    // The host plays locally. Allow nine guests and spare connections so
    // additional joiners receive a room-full reply from the room engine.
    private static final int MAX_CONNECTIONS = 12;
    private ServerSocket server;

    public int host() throws IOException {
        server = new ServerSocket(0, MAX_CONNECTIONS);
        new Thread(() -> {
            try {
                while (!closed) {
                    Socket s = server.accept();
                    if (closed || peers.size() >= MAX_CONNECTIONS || !local(s.getInetAddress())) s.close();
                    else try { attach(s); }
                    catch (IOException ignored) { try { s.close(); } catch (IOException ignoredClose) {} }
                }
            } catch (IOException e) { if (!closed) events.offer("!"); }
        }, "LW-accept").start();
        return server.getLocalPort();
    }

    private boolean local(InetAddress a) {
        return a.isSiteLocalAddress() || a.isLinkLocalAddress() || a.isLoopbackAddress();
    }

    public void join(String address, int port) {
        new Thread(() -> {
            Socket s = new Socket();
            try {
                if (!address.matches("[0-9.]{7,15}")) throw new IOException();
                InetAddress ip = InetAddress.getByName(address);
                if (!local(ip) || port < 1024 || port > 65535) throw new IOException();
                s.connect(new InetSocketAddress(ip, port), 3200);
                attach(s);
            } catch (Exception e) {
                try { s.close(); } catch (IOException ignored) {}
                events.offer("!");
            }
        }, "LW-join").start();
    }

    private synchronized void attach(Socket socket) throws IOException {
        if (closed || events.remainingCapacity() < MAX_CONNECTIONS + 2) { socket.close(); return; }
        socket.setTcpNoDelay(true);
        socket.setSoTimeout(16000);
        Peer peer = new Peer(socket);
        peers.put(peer.id, peer);
        events.offer("+" + peer.id);
        peer.writer.start();
        new Thread(peer::read, "LW-reader").start();
    }

    public String poll() { return events.poll(); }

    public List<String> pollBatch() {
        if (events.isEmpty()) return null;
        List<String> result = new ArrayList<>(32);
        events.drainTo(result, 64);
        return result;
    }

    // Flush explicit departures on the socket writer. A lost TCP link is resumable.
    public synchronized void leave() {
        if (server != null || peers.isEmpty()) { close(); return; }
        for (Peer peer : peers.values()) {
            peer.out.clear();
            if (!peer.out.offer(LEAVE)) peer.close();
        }
    }
    private static final String LEAVE = "{\"type\":\"leave_room\"}";

    public void send(int id, String json) {
        Peer p = peers.get(id);
        if (p == null || json == null) return;
        if (p.out.size() > 12 && (json.startsWith("{\"type\":\"headings\"") ||
                json.startsWith("{\"type\":\"player_telemetry\""))) return;
        if (!p.out.offer(json)) p.close();
    }

    private class Peer {
        final int id = ids.incrementAndGet();
        final Socket socket;
        final BlockingQueue<String> out = new ArrayBlockingQueue<>(96);
        final Thread writer = new Thread(this::write, "LW-writer");

        Peer(Socket socket) { this.socket = socket; }

        void write() {
            try {
                DataOutputStream stream = new DataOutputStream(socket.getOutputStream());
                while (!closed && !socket.isClosed()) {
                    String frame = out.poll(4, TimeUnit.SECONDS);
                    stream.writeUTF(frame == null ? "" : frame);
                    if (LEAVE.equals(frame)) break;
                }
            } catch (IOException | InterruptedException ignored) {}
            finally { close(); }
        }

        void read() {
            try {
                DataInputStream stream = new DataInputStream(new BufferedInputStream(socket.getInputStream()));
                while (!closed) {
                    String frame = stream.readUTF();
                    if (frame.length() > 16384) break;
                    // Reserve control slots so an overloaded peer cannot lose a disconnect.
                    if (!frame.isEmpty() && (events.remainingCapacity() <= MAX_CONNECTIONS + 1 ||
                            !events.offer(id + ":" + frame))) break;
                }
            } catch (IOException ignored) {}
            finally { close(); }
        }

        void close() {
            if (peers.remove(id) == null) return;
            try { socket.close(); } catch (IOException ignored) {}
            writer.interrupt();
            if (!closed) events.offer("-" + id);
        }
    }

    public synchronized void close() {
        closed = true;
        try { if (server != null) server.close(); } catch (IOException ignored) {}
        for (Peer peer : peers.values()) peer.close();
    }
}
