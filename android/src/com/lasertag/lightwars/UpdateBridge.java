package com.lasertag.lightwars;

import android.app.Activity;
import android.content.Intent;
import android.content.pm.*;
import android.net.ConnectivityManager;
import android.net.Uri;
import android.os.Build;
import android.provider.Settings;
import android.webkit.JavascriptInterface;
import java.io.*;
import java.net.*;
import java.security.MessageDigest;
import java.util.Arrays;
import java.util.Locale;

public final class UpdateBridge {
    private final Activity app;
    private volatile String status="idle";
    private volatile String verified="";
    private final File apk;
    private final PackageManager pm;
    UpdateBridge(Activity app){
        this.app=app;
        pm=app.getPackageManager();
        apk=new File(app.getCacheDir(),"update.apk");
    }
    @JavascriptInterface public String packageId(){return app.getPackageName();}
    @JavascriptInterface public int version(){
        try{return pm.getPackageInfo(packageId(),0).versionCode;}
        catch(Exception ignored){return Integer.MAX_VALUE;}
    }
    @JavascriptInterface public boolean unmetered(){
        ConnectivityManager cm=app.getSystemService(ConnectivityManager.class);
        return cm!=null&&!cm.isActiveNetworkMetered();
    }
    @JavascriptInterface public String state(){return status;}
    private Signature[] signers(PackageInfo p){
        return Build.VERSION.SDK_INT>=28?p.signingInfo.getApkContentsSigners():p.signatures;
    }
    private void verify(int code) throws Exception {
        int flags=Build.VERSION.SDK_INT>=28?PackageManager.GET_SIGNING_CERTIFICATES:PackageManager.GET_SIGNATURES;
        PackageInfo own=pm.getPackageInfo(packageId(),flags);
        PackageInfo update=pm.getPackageArchiveInfo(apk.getAbsolutePath(),flags);
        if(update==null || !packageId().equals(update.packageName) || code<=own.versionCode || update.versionCode!=code)
            throw new IOException("Wrong build");
        Signature[] current=signers(own);
        if(current==null||current.length==0||!Arrays.equals(current,signers(update)))throw new IOException("Signature mismatch");
    }
    @JavascriptInterface public synchronized void download(String base,int code,int length,String sha){
        if(status.equals("downloading"))return;
        verified="";
        status="downloading";
        new Thread(()->{
            HttpURLConnection connection=null;
            try{
                URI uri=URI.create(base);
                String host=uri.getHost();
                if(host==null||uri.getUserInfo()!=null||uri.getQuery()!=null||uri.getFragment()!=null||
                   !uri.getPath().isEmpty()||code<=version()||length<=0||length>134217728||
                   !sha.matches("[a-f0-9]{64}"))throw new IOException();
                if(!"https".equals(uri.getScheme())&&!("http".equals(uri.getScheme())&&host.matches("[0-9.]+")&&
                        InetAddress.getByName(host).isSiteLocalAddress()))throw new IOException();
                connection=(HttpURLConnection)new URL(base+"/api/update/"+packageId()+"/apk").openConnection();
                connection.setConnectTimeout(9000);connection.setReadTimeout(18000);
                connection.setInstanceFollowRedirects(false);
                if(connection.getResponseCode()!=200)throw new IOException();
                MessageDigest md=MessageDigest.getInstance("SHA-256");
                int total=0;
                try(InputStream in=connection.getInputStream();OutputStream out=new FileOutputStream(apk)){
                    byte[] buf=new byte[32768];
                    int n;
                    while((n=in.read(buf))!=-1){
                        total+=n;
                        if(total>length)throw new IOException();
                        out.write(buf,0,n);md.update(buf,0,n);
                    }
                }
                StringBuilder hash=new StringBuilder();
                for(byte b:md.digest())hash.append(String.format(Locale.US,"%02x",b&255));
                if(total!=length||!sha.equals(hash.toString()))throw new IOException();
                verify(code);
                verified=sha;
                status="ready";
            }catch(Exception e){
                apk.delete();status="failed";
            }finally{if(connection!=null)connection.disconnect();}
        },"LW-Update").start();
    }
    @JavascriptInterface public void install(String sha){
        if(!status.equals("ready")||!verified.equals(sha)||!apk.isFile())return;
        app.runOnUiThread(()->{
            try{
                if(!pm.canRequestPackageInstalls()){
                    app.startActivity(new Intent(Settings.ACTION_MANAGE_UNKNOWN_APP_SOURCES,Uri.parse("package:"+packageId())));
                    return;
                }
                Uri uri=Uri.parse("content://"+packageId()+".updates/update.apk");
                app.startActivity(new Intent(Intent.ACTION_VIEW).setDataAndType(uri,"application/vnd.android.package-archive")
                  .addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION));
            }catch(Exception e){status="failed";}
        });
    }
}
