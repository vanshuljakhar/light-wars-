import com.lasertag.lightwars.LanSession;
import java.util.List;

public class LanBatch {
    public static void main(String[] args) throws Exception {
        try(LanSession host=new LanSession()){
            int port=host.host();
            for(int i=1;i<=16;i++){
                try(LanSession guest=new LanSession()){
                    guest.join("127.0.0.1",port);
                    String prefix=LanSmoke.event(host).substring(1);
                    int id=Integer.parseInt(LanSmoke.event(guest).substring(1));
                    for(int n=0;n<75;n++)guest.send(id,"check "+n);
                    int total=0;
                    for(int j=0;j<500&&total<75;j++){
                        List<String> batch=host.pollBatch();
                        if(batch==null){Thread.sleep(5);continue;}
                        if(batch.size()>64)throw new AssertionError("Batch exceeded limit");
                        for(String event:batch){
                            if(!event.equals(prefix+":check "+total++))throw new AssertionError(event);
                        }
                    }
                    if(total!=75)throw new AssertionError("Missing frames");
                    guest.leave();
                    if(!LanSmoke.event(host).equals(prefix+":{\"type\":\"leave_room\"}"))throw new AssertionError("Leave missing");
                    if(!LanSmoke.event(host).equals("-"+prefix))throw new AssertionError("Disconnect missing");
                }
            }
            System.out.println("Passed 16 native TCP joins, 1,200 ordered frames and graceful leave before disconnect");
        }
    }
}
