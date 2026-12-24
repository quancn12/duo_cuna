package vn.duocuna.pulse;

import android.app.Activity;
import android.os.*;
import android.graphics.*;
import android.graphics.drawable.GradientDrawable;
import android.graphics.drawable.RippleDrawable;
import android.content.res.ColorStateList;
import android.provider.Settings;
import android.view.*;
import android.widget.*;
import org.json.*;
import java.io.*;
import java.util.*;

public final class MainActivity extends Activity {
    static final int INK=0xff162842, MUTED=0xff4e627a, VIOLET=0xff5138bd,
        TEAL=0xff067558, WHITE=0xffffffff, BG=0xfff4f6fc, LINE=0xffdbe2ef, TINT=0xffeeeaff;
    final Handler ui=new Handler(Looper.getMainLooper());
    ArrayList<Sample> list=new ArrayList<>();
    ArrayList<TextView> cells=new ArrayList<>();
    TextView title,meta,info,status,version,level,scene,detail;
    Vibrator motor;
    int selected;
    boolean basic,running;
    // Calibrated from completed and cancelled requests on the tested vivo only.
    final int stopLatency = "V2419A".equals(Build.MODEL) && Build.VERSION.SDK_INT==37 ? 40 : 0;
    boolean strongFinish(Sample s){return s.id.equals("grade")||s.id.equals("finish");}
    Plot plot;
    ScrollView scroll;
    static final class Sample {
        String id,name,origin,desc;
        long[] ms,low;
        int[] amp,soft;
        int cut;
        static long[] times(JSONArray a) throws Exception {
            long[] r=new long[a.length()];
            for(int i=0;i<r.length;i++)r[i]=a.getLong(i);
            return r;
        }
        static int[] amps(JSONArray a) throws Exception {
            if(a==null)return null;
            int[] r=new int[a.length()];
            for(int i=0;i<r.length;i++)r[i]=a.getInt(i);
            return r;
        }
        Sample(JSONObject o) throws Exception {
            cut=o.optInt("cut",0);id=o.getString("id");name=o.getString("title");origin=o.getString("source");desc=o.getString("note");
            ms=times(o.getJSONArray("ms"));amp=amps(o.optJSONArray("amp"));
            JSONArray l1=o.optJSONArray("level1");
            if(l1!=null){low=times(l1.getJSONArray(0));soft=amps(l1.getJSONArray(1));}
        }
    }
    int dp(int n){return Math.round(n*getResources().getDisplayMetrics().density);}
    LinearLayout box(boolean row){
        LinearLayout v=new LinearLayout(this);v.setOrientation(row?0:1);v.setGravity(Gravity.CENTER_VERTICAL);return v;
    }
    GradientDrawable panel(int fill,int stroke,int radius){
        GradientDrawable g=new GradientDrawable();g.setColor(fill);g.setCornerRadius(dp(radius));
        if(stroke!=0)g.setStroke(dp(1),stroke);return g;
    }
    TextView txt(String s,int size,int color,boolean bold){
        TextView v=new TextView(this);v.setText(s);v.setTextSize(size);v.setTextColor(color);
        v.setTypeface(Typeface.create("sans-serif",bold?Typeface.BOLD:Typeface.NORMAL));
        v.setIncludeFontPadding(false);v.setLineSpacing(dp(2),1);return v;
    }
    void style(TextView b,int fill,int text){
        b.setTextColor(text);
        b.setBackground(new RippleDrawable(ColorStateList.valueOf(0x225138bd),panel(fill,fill==WHITE?LINE:0,13),null));
    }
    TextView button(String name,int fill,int text,View.OnClickListener action){
        TextView v=txt(name,14,text,true);style(v,fill,text);v.setGravity(Gravity.CENTER);
        v.setMinHeight(dp(47));v.setPadding(dp(5),dp(8),dp(5),dp(8));
        v.setSoundEffectsEnabled(false);v.setOnClickListener(action);v.setFocusable(true);
        v.setAccessibilityDelegate(new View.AccessibilityDelegate(){
            public void onInitializeAccessibilityNodeInfo(View host,android.view.accessibility.AccessibilityNodeInfo a){
                super.onInitializeAccessibilityNodeInfo(host,a);a.setClassName("android.widget.Button");
            }
        });
        return v;
    }
    void add(LinearLayout layout,View child,int margin){
        LinearLayout.LayoutParams lp=new LinearLayout.LayoutParams(-1,-2);lp.topMargin=dp(margin);layout.addView(child,lp);
    }
    LinearLayout row(View... children){
        LinearLayout r=box(true);
        for(View v:children){
            LinearLayout.LayoutParams p=new LinearLayout.LayoutParams(0,-2,1f);
            if(r.getChildCount()>0)p.leftMargin=dp(8);r.addView(v,p);
        }
        return r;
    }
    long sum(long[] ms){long n=0;for(long t:ms)n+=t;return n;}
    final class Plot extends View {
        long[] ms={1};int[] amp;
        Paint p=new Paint(Paint.ANTI_ALIAS_FLAG);
        Plot(){super(MainActivity.this);setBackground(panel(BG,0,12));}
        void drawData(long[] t,int[] a){ms=t;amp=a;invalidate();}
        protected void onDraw(Canvas c){
            float step=(getWidth()-dp(20))/(float)sum(ms),bottom=getHeight()-dp(8);
            float left=dp(10);
            p.setColor(LINE);c.drawRect(left,bottom,getWidth()-left,bottom+dp(1),p);
            for(int i=0;i<ms.length;i++){
                int val=amp!=null?amp[i]:(i%2==0?200:0);
                float right=left+ms[i]*step;
                if(val>0){
                    p.setColor(val>125?VIOLET:TEAL);
                    c.drawRoundRect(left,bottom-(bottom-dp(8))*val/255f,right,bottom,dp(2),dp(2),p);
                }
                left=right;
            }
        }
    }
    public void onCreate(Bundle state){
        super.onCreate(state);
        motor=Build.VERSION.SDK_INT>=31?getSystemService(VibratorManager.class).getDefaultVibrator():(Vibrator)getSystemService(VIBRATOR_SERVICE);
        try(BufferedReader r=new BufferedReader(new InputStreamReader(getAssets().open("patterns.json"),"UTF-8"))){
            StringBuilder s=new StringBuilder();String line;
            while((line=r.readLine())!=null)s.append(line);
            JSONArray data=new JSONArray(s.toString());
            for(int i=0;i<data.length();i++)list.add(new Sample(data.getJSONObject(i)));
        }catch(Exception e){throw new IllegalStateException(e);}
        if(state!=null){selected=state.getInt("sample");basic=state.getBoolean("basic");}
        scroll=new ScrollView(this);scroll.setBackgroundColor(BG);
        scroll.setOnApplyWindowInsetsListener((v,in)->{
            v.setPadding(0,in.getSystemWindowInsetTop(),0,in.getSystemWindowInsetBottom());return in;
        });
        getWindow().getDecorView().setSystemUiVisibility(View.SYSTEM_UI_FLAG_LIGHT_STATUS_BAR|View.SYSTEM_UI_FLAG_LIGHT_NAVIGATION_BAR);
        LinearLayout root=box(false);root.setPadding(dp(16),dp(18),dp(16),dp(24));scroll.addView(root);
        add(root,txt("DUO CUNA     /     ANDROID",12,VIOLET,true),0);
        add(root,txt("Thử nhịp rung",27,INK,true),4);
        LinearLayout card=box(false);card.setPadding(dp(15),dp(15),dp(15),dp(15));card.setBackground(panel(WHITE,LINE,20));add(root,card,14);
        title=txt("",21,INK,true);add(card,title,0);
        meta=txt("",13,MUTED,false);add(card,meta,4);
        plot=new Plot();LinearLayout.LayoutParams pp=new LinearLayout.LayoutParams(-1,dp(73));pp.topMargin=dp(11);card.addView(plot,pp);
        info=txt("",13,MUTED,false);add(card,info,8);
        add(card,row(button("Phát gốc",VIOLET,WHITE,v->play(false,false)),button("Rõ hơn",TEAL,WHITE,v->play(true,false))),12);
        level=button("",TINT,VIOLET,v->{basic=!basic;refresh();});
        add(card,row(level,button("Dừng",WHITE,INK,v->{cancel();status.setText("Đã dừng.");})),8);
        scene=button("Chạm ô + Combo 10",TINT,VIOLET,v->contextSample());add(card,scene,8);
        status=txt("",13,MUTED,false);status.setAccessibilityLiveRegion(View.ACCESSIBILITY_LIVE_REGION_POLITE);add(card,status,10);
        add(root,txt("Chọn mẫu",19,INK,true),18);
        for(int i=0;i<list.size();i++){
            final int k=i;
            TextView b=button(list.get(i).name,WHITE,INK,v->{selected=k;basic=false;refresh();scroll.post(()->scroll.scrollTo(0,0));});
            cells.add(b);
            if(i%2==1)add(root,row(cells.get(i-1),b),8);
        }
        detail=txt("",14,MUTED,false);add(root,detail,16);
        add(root,txt("Gốc dùng lệnh Android hoặc dữ liệu trong APK. Rõ hơn tăng lực và kéo dài xung ngắn để so sánh. Mỗi máy có thể rung khác nhau.",13,MUTED,false),10);
        version=txt("Duo Cuna Rung 1.2   ·   Ngoại tuyến",12,VIOLET,true);add(root,version,16);
        setContentView(scroll);
        if(!motor.hasAmplitudeControl()&&list.get(selected).low!=null)basic=true;
        refresh();
    }
    void refresh(){
        cancel();
        Sample s=list.get(selected);
        if(s.low==null)basic=false;
        else if(!motor.hasAmplitudeControl())basic=true;
        for(int i=0;i<cells.size();i++){
            style(cells.get(i),i==selected?TINT:WHITE,i==selected?VIOLET:INK);
            cells.get(i).setSelected(i==selected);
        }
        title.setText(s.name);
        long[] t=basic?s.low:s.ms;int[] a=basic?s.soft:s.amp;
        String timing=(sum(t)+(s.id.equals("next")?52:0))+" ms";
        meta.setText((basic?"Chỉ APK":s.origin)+(s.low==null?"":basic?"   ·   L1":"   ·   L2")+"   ·   "+timing);
        plot.drawData(t,a);
        info.setText(a==null?(strongFinish(s)?"CLICK  →  HEAVY_CLICK":"CLICK  →  CLICK"):(s.id.equals("next")?"CLICK + 52 ms tới chuỗi 530 ms":"Biên độ đỉnh   "+max(a)+" / 255"));
        level.setVisibility(s.low==null?View.GONE:View.VISIBLE);
        level.setText(basic?"Chuyển L2":"Chuyển L1");level.setEnabled(motor.hasAmplitudeControl());
        if(!level.isEnabled())level.setText("Chỉ hỗ trợ L1");
        boolean release=s.cut>0&&!basic;
        boolean combo=s.id.equals("combo10");
        boolean tile=a==null;
        boolean perfect=s.id.equals("perfect")&&!basic;
        boolean transition=(s.id.equals("transition")||s.id.equals("end"))&&!basic;
        scene.setVisibility(combo||release||tile||perfect||transition?View.VISIBLE:View.GONE);
        scene.setText(release?"Nhấn + nhả · mục tiêu "+s.cut+" ms":
            tile?"Chạm một ô":perfect?"Kiểm tra + Hoàn hảo":transition?"Tiếp tục → Tổng kết":"Chạm ô + Combo 10");
        detail.setText(basic?"Mẫu L1 dùng biên độ 255 ở từng đoạn rung.":s.desc);
        status.setText(motor.hasAmplitudeControl()?"Máy hỗ trợ điều khiển biên độ.":"Máy chỉ hỗ trợ bật và nghỉ.");
    }
    int max(int[] a){int m=0;for(int x:a)m=Math.max(m,x);return m;}
    void cancel(){
        ui.removeCallbacksAndMessages(null);
        if(running&&motor!=null)motor.cancel();
        running=false;
    }
    boolean click(boolean heavy){
        boolean ok=title.performHapticFeedback(heavy?HapticFeedbackConstants.LONG_PRESS:HapticFeedbackConstants.KEYBOARD_TAP);
        if(!ok)status.setText("Android đã từ chối phản hồi chạm.");
        return ok;
    }
    void wave(long[] t,int[] a){
        motor.vibrate(VibrationEffect.createWaveform(t,a,-1));
    }
    boolean ready(){
        cancel();
        if(!motor.hasVibrator()||Settings.System.getInt(getContentResolver(),Settings.System.HAPTIC_FEEDBACK_ENABLED,1)==0){
            status.setText("Kiểm tra phản hồi rung khi chạm trong cài đặt máy.");return false;
        }
        return true;
    }
    Sample named(String name){
        for(Sample item:list)if(item.id.equals(name))return item;
        throw new IllegalArgumentException(name);
    }
    void replayExit(){
        Sample transition=named("transition"),end=named("end");
        long start=SystemClock.uptimeMillis();
        if(!click(false))return;
        running=true;
        ui.postAtTime(()->wave(transition.ms,transition.amp),start+219);
        ui.postAtTime(()->wave(transition.ms,transition.amp),start+318);
        ui.postAtTime(()->motor.cancel(),start+318+239-stopLatency);
        ui.postAtTime(()->wave(end.ms,end.amp),start+2591);
        ui.postAtTime(()->running=false,start+2591+sum(end.ms)+500);
        status.setText("Đã gửi cú chạm · hai lệnh ngắn rồi tổng kết sau 2.591 ms.");
    }
    void contextSample(){
        Sample s=list.get(selected);
        if(s.id.equals("combo10")||s.id.equals("perfect")){play(false,true);return;}
        if(!ready())return;
        if(s.id.equals("end")||s.id.equals("transition")){replayExit();return;}
        if(s.amp==null){
            if(click(false))status.setText("Đã gửi một CLICK khi chạm ô.");
            return;
        }
        if(s.cut==0||basic)return;
        Sample press=named("press");
        running=true;
        // Reconstruct the two Android requests from observed ADB timings.
        // The cutoff is a test setting, not an inferred Duolingo constant.
        long start=SystemClock.uptimeMillis();
        wave(press.ms,press.amp);
        ui.postAtTime(()->{
            long release=SystemClock.uptimeMillis();
            wave(s.ms,s.amp);
            ui.postAtTime(()->{
                motor.cancel();
                running=false;
                status.setText("Đã gửi lệnh ngắt · mục tiêu "+s.cut+" ms.");
            },release+s.cut-stopLatency);
        },start+11);
        status.setText("Nhấn rồi nhả · mô phỏng lần mở bài");
    }
    void play(boolean boost,boolean together){
        if(!ready())return;
        Sample s=list.get(selected);
        long[] t=(basic?s.low:s.ms).clone();
        int[] a=basic?s.soft:s.amp;
        int delay=together?(s.id.equals("perfect")?27:571):(s.id.equals("next")?52:0);
        running=true;
        if(a==null&&!boost){
            if(!click(false)){running=false;return;}
            ui.postDelayed(()->click(strongFinish(s)),t[0]+t[1]);
        }else{
            int[] out=new int[t.length];
            for(int i=0;i<t.length;i++){
                int v=a==null?((i%2==0)?255:0):a[i];
                out[i]=boost&&v>0?Math.min(255,100+v):v;
                if(boost)t[i]=Math.max(t[i],v==0?55:90);
            }
            if(delay==0)wave(t,out);
            else{
                long start=SystemClock.uptimeMillis();
                if(!click(false)){running=false;return;}
                ui.postAtTime(()->wave(t,out),start+delay);
            }
        }
        status.setText((boost?"Bản tăng cường":"Đã gửi mẫu gốc")+(together?" + chạm":"")+"   ·   "+(sum(t)+delay)+" ms");
        ui.postDelayed(()->running=false,sum(t)+delay+500);
    }
    protected void onSaveInstanceState(Bundle b){super.onSaveInstanceState(b);b.putInt("sample",selected);b.putBoolean("basic",basic);}
    protected void onPause(){cancel();super.onPause();}
}
