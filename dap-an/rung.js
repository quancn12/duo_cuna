'use strict';
const samples=window.DUO_PULSES, $=id=>document.getElementById(id);
const canVibrate=typeof navigator.vibrate==='function';
const hint=canVibrate
  ? 'Web chỉ mô phỏng nhịp bật và nghỉ. Chế độ Im lặng hoặc Không làm phiền có thể chặn rung.'
  : 'Trình duyệt này không hỗ trợ rung. Thử mở bằng Chrome trên Android hoặc chọn Xem nhịp.';
let probeTimer=0,boostTimer=0;
function requestVibration(value){
  let accepted=false;
  try{accepted=navigator.vibrate(value)}catch{}
  motorActive=accepted;
  const message=accepted
    ? (value===500?'Trình duyệt đã nhận lệnh thử 500 ms.':'Trình duyệt đã nhận mẫu rung.')+' Nếu máy không rung, kiểm tra Im lặng và Không làm phiền.'
    : 'Trình duyệt từ chối yêu cầu rung. Mở trực tiếp trang này trong Chrome trên Android rồi thử lại.';
  $('status').textContent=message;
  if(!accepted)$('help').open=true;
  return accepted;
}
let cursor,frame=0,pattern=[],total=0,playing=false,motorActive=false;
function stop(message=hint){
  clearTimeout(probeTimer);
  clearTimeout(boostTimer);
  probeTimer=0;
  $('probe').textContent='Kiểm tra rung 500 ms';
  cancelAnimationFrame(frame);
  cursor?.remove();
  if(motorActive&&canVibrate){try{navigator.vibrate(0)}catch{}}
  motorActive=false;
  playing=false;
  $('play').textContent='▶ Xem nhịp';
  $('status').textContent=message;
}
function play(motor){
  const wasPlaying=playing;
  stop();
  if(wasPlaying&&!motor)return;
  cursor=document.createElement('i');
  $('plot').append(cursor);
  playing=true;
  $('play').textContent='■ Dừng';
  const speed=motor?1:4;
  if(motor){
    requestVibration(pattern);
  }else $('status').textContent='Đang xem chậm 4 lần. Chế độ này không kích hoạt rung.';
  const start=performance.now();
  function tick(t){
    const progress=Math.max(0,(t-start)/(total*speed));
    if(progress>=1){motorActive=false;stop(motor?$('status').textContent:hint);return}
    cursor.style.left=progress*100+'%';
    frame=requestAnimationFrame(tick);
  }
  frame=requestAnimationFrame(tick);
}
samples.forEach(item=>{
  const b=document.createElement('button');
  b.textContent=item.title;b.dataset.key=item.id;
  if(item.source==='Chỉ APK')b.className='apk';
  b.onclick=()=>{location.hash=item.id};
  $('buttons').append(b);
});
function render(){
  stop();
  const [id,level]=location.hash.slice(1).split('/');
  const x=samples.find(s=>s.id===id)||samples[0];
  const basic=!!x.level1&&level==='l1';
  const [times,values]=basic?x.level1:[x.ms,x.amp];
  const clipped=!!x.cut&&level==='cut';
  $('clip').hidden=!x.cut||basic;
  $('clip').setAttribute('aria-pressed',clipped);
  $('clip').textContent=clipped?'Xem đủ 531 ms':'Thử ngắt sau 315 ms';
  $('clip').onclick=()=>{location.hash=x.id+(clipped?'':'/cut')};
  for(const a of document.querySelectorAll('.quick a'))a.setAttribute('aria-current',a.hash==='#'+x.id);
  const ms=clipped?[times[0],times[1],x.cut-times[0]-times[1]]:x.initialClick?[...x.initialClick,...times]:times;
  const amp=x.initialClick?['CLICK',0,...values]:values;
  $('levels').hidden=!x.level1;
  $('levels').style.display=x.level1?'flex':'none';
  $('l1').setAttribute('aria-pressed',basic);
  $('l2').setAttribute('aria-pressed',!basic);
  $('l1').onclick=()=>{location.hash=x.id+'/l1'};
  $('l2').onclick=()=>{location.hash=x.id};
  for(const b of $('buttons').children){
    const current=b.dataset.key===x.id;
    b.setAttribute('aria-pressed',current);
    if(current&&$('buttons').scrollWidth>$('buttons').clientWidth)
      $('buttons').scrollLeft=b.offsetLeft-$('buttons').offsetLeft-12;
  }
  $('evidence').textContent=basic?'Chỉ APK · L1':x.source;
  $('evidence').classList.toggle('apk',basic||x.source==='Chỉ APK');
  $('number').textContent=(samples.indexOf(x)+1)+' / '+samples.length;
  $('title').textContent=x.title;
  $('desc').textContent=basic?'Đây là bản L1 trong tài nguyên của ứng dụng. Các đoạn có rung đều dùng biên độ 255.':x.desc;
  $('note').textContent=basic?'L1 chỉ được đối chiếu trong APK. Chuyển sang L2 để xem thông số còn lại.':x.note;
  $('unit').textContent=amp?'Biên độ yêu cầu · 0–255':'Thời gian sự kiện · ms';
  $('col').textContent=amp?'Biên độ':'Trạng thái';
  $('source').textContent=x.level1?x.key+(basic?'_l1.hla':'_l2.hla'):x.key;
  total=ms.reduce((a,b)=>a+b,0);
  $('total').textContent=total+' ms';
  const aria=[],bars=[],rows=[];
  let t=0,last=false;
  pattern=[];
  ms.forEach((m,i)=>{
    const isClick=amp?.[i]==='CLICK';
    const on=amp?isClick||amp[i]>0:i%2===0;
    const y=amp&&!isClick?amp[i]/255:0.78;
    if(i===0){pattern=on?[m]:[0,m]}
    else if(on===last)pattern[pattern.length-1]+=m;
    else pattern.push(m);
    const field=on?(amp?amp[i]:i===2&&['finish','grade'].includes(x.id)?'HEAVY_CLICK':'CLICK'):'Nghỉ';
    const label=field+' · '+m+' ms';
    aria.push(label);
    const pct=m*100/total;
    bars.push('<span title="'+label+'" class="'+(!on?'off':amp&&y<.5?'light':'')+'" style="width:'+pct+'%;height:'+100*y+'%">'+
      (on&&amp&&pct>14&&y>.24?'<b>'+field+'</b>':'')+'</span>');
    rows.push('<tr><td>'+t+' ms</td><td>'+m+' ms</td><td>'+field+'</td></tr>');
    last=on;t+=m;
  });
  $('plot').innerHTML=bars.join('');
  $('plot').setAttribute('aria-label',aria.join(', '));
  $('data').innerHTML=rows.join('');
  const levels=[...new Set((amp||[]).filter(n=>typeof n==='number'&&n>0))].sort((a,b)=>b-a);
  $('summary').textContent=amp?('Biên độ '+levels.join(' · ')+' / 255  —  Tổng mẫu '+total+' ms'+(x.measured&&!basic?' · Dịch vụ ghi '+x.measured+' ms':'')):'Hai lệnh cách nhau '+(ms[0]+ms[1])+' ms · Chiều cao chỉ minh họa';
  if(x.initialClick)$('summary').textContent='CLICK 33 ms · Lệnh thứ hai sau 52 ms · Chuỗi 530 ms · Nhật ký riêng chuỗi này ghi 576 ms';
  if(x.id==='release'&&!basic&&!clipped)$('summary').textContent='Mẫu đủ 531 ms · Hai lần bị ngắt ở 314 và 316 ms';
  if(clipped){
    $('evidence').textContent='Mô phỏng · 315 ms';
    $('summary').textContent='Thử ngắt ở 315 ms · Đo được 314 và 316 ms';
    $('source').textContent+=' · rút gọn để thử trên web';
    $('desc').textContent='Rút ngắn đoạn cuối để mô phỏng chuỗi nhả nút bị ngắt. Thời gian thực tế có thể khác tùy trình duyệt.';
  }
  $('try').disabled=$('probe').disabled=$('boost').disabled=!canVibrate;
}
$('play').onclick=()=>play(false);
$('try').onclick=()=>play(true);
$('boost').onclick=()=>{
  stop();
  const longer=pattern.map((n,i)=>n===0?0:Math.max(n,i%2?55:90));
  if(!requestVibration(longer))return;
  $('status').textContent='Trình duyệt đã nhận bản kéo dài '+longer.reduce((a,b)=>a+b,0)+' ms. Biểu đồ vẫn hiển thị mẫu gốc. Nếu máy im, kiểm tra Không làm phiền.';
  playing=true;
  $('play').textContent='■ Dừng';
  boostTimer=setTimeout(()=>{
    motorActive=false;
    stop($('status').textContent);
  },longer.reduce((a,b)=>a+b,0));
};
window.addEventListener('hashchange',render);
document.querySelectorAll('.steps a,.quick a').forEach(a=>a.addEventListener('click',event=>{
  if(event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return;
  event.preventDefault();
  location.hash=a.hash;
  document.querySelector('.work').scrollIntoView({block:'start'});
}));
$('probe').onclick=()=>{
  const cancel=!!probeTimer;
  stop();
  if(cancel||!requestVibration(500))return;
  $('probe').textContent='Dừng kiểm tra';
  probeTimer=setTimeout(()=>{
    motorActive=false;
    probeTimer=0;
    $('probe').textContent='Kiểm tra rung 500 ms';
  },500);
};
window.addEventListener('pagehide',()=>stop());
document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
render();
