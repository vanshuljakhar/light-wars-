import com.lasertag.lightwars.LanSession;
import java.util.*;
public class LanCapacity {
    static String receive(LanSession s) throws Exception {
        for(int i=0;i<300;i++) {
            String e=s.poll();
            if(e!=null)return e;
            Thread.sleep(10);
        }
        throw new AssertionError("Frame timeout");
    }
    public static void main(String[] args) throws Exception {
        List<LanSession> guests=new ArrayList<>();
        try(LanSession host=new LanSession()) {
            int port=host.host();
            // Nine active guests and a tenth connection for the room-full reply.
            for(int i=0;i<10;i++) {
                LanSession guest=new LanSession();
                guests.add(guest);
                guest.join("127.0.0.1",port);
                int id=Integer.parseInt(receive(host).substring(1));
                if(!receive(guest).equals("+1"))throw new AssertionError();
                host.send(id,"welcome-"+i);
                if(!receive(guest).equals("1:welcome-"+i))throw new AssertionError();
            }
            for(LanSession guest:guests)guest.send(1,"ready");
            Set<String> replies=new HashSet<>();
            for(LanSession guest:guests)replies.add(receive(host));
            if(replies.size()!=10)throw new AssertionError();
            System.out.println("Native LAN transport passed 10 simultaneous guest connections");
        } finally { for(LanSession guest:guests)guest.close(); }
    }
}
