'use strict';
const el=id=>document.getElementById(id);
const format=(x,n=2)=>Number(x.toFixed(n)).toLocaleString('vi-VN',{maximumFractionDigits:n});
function cubic(t,a,b){const k=1-t;return 3*t*k*k*a+3*t*t*k*b+t*t*t}
function sampleAt(track,t){
  if(t<=0)return track[0][0];
  for(const [a,b,ms,x1,y1,x2,y2] of track){
    if(t>=ms){t-=ms;continue}
    if(a===b)return a;
    const r=t/ms;
    if(x1===y1&&x2===y2)return a+(b-a)*r;
    let l=0,h=1;
    for(let i=0;i<16;i++){
      const u=(l+h)*.5;
      if(cubic(u,x1,x2)<r)l=u;else h=u;
    }
    return a+(b-a)*cubic((l+h)*.5,y1,y2);
  }
  return track.at(-1)[1];
}
let kind='wide',units=1,cells=[],lengthMs=650,ms=0,anim=0,vertical=segments,outputCSS='';
function perCell(node,time,index){
  const token=kind!=='wide',raw=time-index*50,t=Math.max(0,Math.min(650,raw));
  const y=sampleAt(vertical,t)*units;
  const transform=el('deform').checked;
  const wide=transform?sampleAt(token?layers.token.w:layers.width,t)*units:0;
  const tall=transform?sampleAt(token?layers.token.h:layers.height,t)*units:0;
  const cast=el('shadow').checked&&t>=100&&t<650;
  const sh=t-100;
  const sy=token?sampleAt(tokenShadow.y,sh)*units:sampleAt(layers.shadowY,sh);
  const sw=token?-sampleAt(tokenShadow.w,sh)*units:sampleAt(layers.shadowW,sh);
  const syh=token?-sampleAt(tokenShadow.h,sh)*units:sampleAt(layers.shadowH,sh);
  const [shadow,face,label,glint,starA,starB]=node.nodes;
  node.classList.toggle('ok',t>=100);
  shadow.hidden=!cast;
  if(cast)shadow.style.transform='translateY('+sy+'px) scale('+(1+2*sw/node.w)+','+(1+2*syh/node.h)+')';
  face.style.transform='translateY('+y+'px) scale('+(1+2*wide/node.w)+','+(1+2*tall/node.h)+')';
  label.style.transform='translateY('+y+'px)';
  glint.hidden=!el('light').checked||t<105||t>=455;
  if(!glint.hidden){
    const shift=sampleAt(layers.shine,t-105);
    glint.style.transform='translateX('+((node.w+node.stripe+node.h/2)*shift-node.stripe)+'px) skewX(-26.565deg)';
  }
  const size=el('spark').checked&&t>=100?sampleAt(layers.stars,t-100):0;
  const rotation=39.05*Math.min(1,(token?Math.max(0,t-100):t)/400);
  starA.style.transform=starB.style.transform='translateY('+y+'px) scale('+size+') rotate('+rotation+'deg)';
  return y;
}
const tokenShadow={
  y:[[4.5,5,133,.1,.53,0,.92],[5,4.3,217,1,-.05,.95,.65],[4.3,4.57,117,.09,.75,.41,1.08],[4.57,3.64,83,.89,.02,.95,.79]],
  w:[[5.9,7.1,133,.1,.53,0,.92],[7.1,1.27,217,1,-.03,.95,.65],[1.27,4.72,117,.09,.75,.4,.95],[4.72,3.64,83,.89,-.08,.95,.79]],
  h:[[4.78,6.36,133,.1,.53,0,.92],[6.36,4.78,217,1,-.12,.95,.65],[4.78,5.45,117,.09,.75,.4,.95],[5.45,3.64,83,.89,-.08,.95,.79]]
};
function updateTime(t){
  ms=Math.min(lengthMs,Math.max(0,t));
  let firstY=0;
  cells.forEach((c,i)=>{const y=perCell(c,ms,i);if(!i)firstY=y});
  el('modelScrub').value=Math.round(ms);
  el('modelTime').textContent=Math.round(ms)+' ms · Y '+format(firstY,1)+' px';
  for(const b of document.querySelectorAll('.waypoints button'))b.setAttribute('aria-pressed',String(+b.value===Math.round(ms)));
}
function pause(){cancelAnimationFrame(anim);anim=0;el('try').textContent='▶ Chọn đúng'}
function jump(t){pause();updateTime(t)}
function play(){
  pause();
  if(matchMedia('(prefers-reduced-motion: reduce)').matches){updateTime(ms===lengthMs?0:lengthMs);return}
  const start=performance.now(),factor=Number(el('scale').value);
  el('try').textContent='Ⅱ Tạm dừng';
  updateTime(0);
  function step(now){
    updateTime((now-start)/factor);
    if(ms<lengthMs)anim=requestAnimationFrame(step);else pause();
  }
  anim=requestAnimationFrame(step);
}
function tableAndCSS(){
  const tbody=document.querySelector('.model tbody');
  const timing=Number(el('scale').value);
  let at=0;
  const px=x=>Number((units*x).toFixed(3));
  tbody.replaceChildren();
  const entries=vertical.map(([from,to,dt,...curve])=>{
    const row=document.createElement('tr');
    row.innerHTML='<td>'+at+'–'+(at+dt)+' ms</td><td>'+format(px(from),3)+' → '+format(px(to),3)+'</td><td>'+curve.join(' · ')+'</td>';
    tbody.append(row);
    const k='  '+Number((at/6.5).toFixed(4))+'% { transform: translateY('+px(from)+'px); animation-timing-function: cubic-bezier('+curve.join(', ')+'); }';
    at+=dt;return k;
  });
  outputCSS='.answer.correct { animation: answer-up '+650*timing+'ms linear both; }'+(kind==='row'?'\n.answer.correct:nth-child(2) { animation-delay: '+50*timing+'ms; }\n.answer.correct:nth-child(3) { animation-delay: '+100*timing+'ms; }':'')+'\n@keyframes answer-up {\n'+entries.join('\n')+'\n  100% { transform: translateY(0); }\n}\n@media (prefers-reduced-motion: reduce) { .answer.correct { animation: none; } }';
  el('css').textContent=outputCSS;el('codeBtn').textContent='Sao chép CSS bật lên';
}
function geometry(){
  cells.forEach(c=>{
    c.w=c.offsetWidth;c.h=c.offsetHeight;
    c.stripe=kind==='wide'?Math.min(100,c.w*.16):c.w*.3;
    c.nodes[3].style.width=c.stripe+'px';
  });
  updateTime(ms);
}
function setKind(v,reset=false){
  pause();kind=v;
  if(reset)el('density').value='240';
  const token=kind!=='wide',row=kind==='row';
  el('kind').value=kind;el('densityLabel').hidden=!token;
  units=token?Number(el('density').value)/160:1;
  vertical=token?layers.token.y:segments;
  lengthMs=row?750:650;
  el('modelScrub').max=lengthMs;
  el('tiles').className=kind;
  cells=(row?['I','often','cook']:token?['cook']:['Yes, I can!']).map((text,i)=>{
    const b=document.createElement('button');b.className='tokenCell';b.id=i?'tile'+i:'tile';
    b.setAttribute('aria-label','Chọn đáp án '+text);
    b.innerHTML='<span class="cast"></span><span class="face"><i></i></span><strong>'+text+'</strong><span class="spark s1"></span><span class="spark s2"></span>';
    b.nodes=[b.children[0],b.children[1],b.children[2],b.querySelector('i'),b.children[3],b.children[4]];
    b.onclick=play;return b;
  });
  el('tiles').replaceChildren(...cells);
  const ticks=[[0,'Gốc'],[83,'Nhún'],[100,'Bật'],[233,'Đỉnh đầu'],[450,'Chạm đáy'],[567,'Nảy lại'],[650,'Về chỗ']];
  if(row)ticks.push([750,'Hết dãy']);
  document.querySelector('.waypoints').replaceChildren(...ticks.map(([t,title])=>{
    const b=document.createElement('button');b.textContent=title;b.value=t;b.onclick=()=>jump(t);return b;
  }));
  el('why').textContent=token?'Ô từ · '+el('density').value+' dpi. Hai đỉnh tính theo mật độ là '+format(units*23.6,2)+' và '+format(units*7.3,2)+' px. '+(row?'Các từ bắt đầu ở 0, 50 và 100 ms. Đồng hồ Y theo từ đầu. ':'')+'MuMu ở 240 dpi đo khoảng 35 và 11 px.':'Ô lớn · Hai đỉnh cách vị trí nghỉ 65 và 20 px. Khi chạm đáy, chữ xuống 12 px, mỗi cạnh ngang mở rộng 5,4 px và mỗi mép trên dưới thu vào 8 px theo tham số gốc.';
  if(reset)ms=0;
  geometry();tableAndCSS();
}
el('kind').onchange=e=>{setKind(e.target.value);play()};
el('density').onchange=()=>setKind(kind);
el('scale').onchange=()=>{pause();tableAndCSS()};
el('modelScrub').oninput=e=>jump(+e.target.value);
for(const id of ['deform','shadow','light','spark'])el(id).onchange=()=>updateTime(ms);
el('try').onclick=()=>anim?pause():play();
el('codeBtn').onclick=async()=>{
  try{await navigator.clipboard.writeText(outputCSS);el('codeBtn').textContent='Đã chép CSS'}
  catch{el('css').hidden=false;el('css').parentElement.open=true;el('css').scrollIntoView()}
};
window.addEventListener('resize',geometry);
