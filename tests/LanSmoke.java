import com.lasertag.lightwars.LanSession;
public class LanSmoke {
    static String event(LanSession s) throws Exception {
        for (int i = 0; i < 300; ++i) {
            String frame = s.poll();
            if (frame != null) return frame;
            Thread.sleep(10);
        }
        throw new AssertionError("Event missing");
    }
    public static void main(String[] args) throws Exception {
        try (LanSession host = new LanSession(); LanSession guest = new LanSession()) {
            guest.join("127.0.0.1", host.host());
            int a = Integer.parseInt(event(host).substring(1));
            int b = Integer.parseInt(event(guest).substring(1));
            guest.send(b, "register 🎮");
            if (!event(host).equals(a+":register 🎮")) throw new AssertionError();
            host.send(a, "joined");
            if (!event(guest).equals(b+":joined")) throw new AssertionError();
            guest.close();
            if (!event(host).equals("-"+a)) throw new AssertionError();
            System.out.println("Passed Java LAN socket roundtrip and disconnect");
        }
    }
}
