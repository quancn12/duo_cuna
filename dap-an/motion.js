'use strict';
const $=id=>document.getElementById(id);
let sample,index,sheet,raf=0;
const ctx=$('film').getContext('2d');
const px=v=>v===0?'Vị trí nghỉ':(v>0?'Dưới ':'Trên ')+Math.abs(v)+' px';
const position=i=>{
  const [t,y]=sample.items[i];
  return [10+300*(t-sample.items[0][0])/(sample.items.at(-1)[0]-sample.items[0][0]),105+y*1.32];
};
function draw(i){
  const {items,w,h,marks}=sample;
  index=i;
  if(sheet.naturalWidth)ctx.drawImage(sheet,(i%3)*w,Math.floor(i/3)*h,w,h,0,0,w,h);
  $('scrub').value=i;
  const [t,y]=items[i];
  $('stamp').textContent=t+' ms';
  $('pos').textContent=px(y);
  $('scrub').setAttribute('aria-valuetext',t+' mili giây, '+px(y));
  $('frame').textContent='Khung '+(i+1)+' / '+items.length;
  $('prev').disabled=i===0;
  $('next').disabled=i===items.length-1;
  const [cx,cy]=position(i);
  $('dot').setAttribute('cx',cx);$('dot').setAttribute('cy',cy);
  [...$('marks').children].forEach((btn,j)=>btn.setAttribute('aria-pressed',String(marks[j]===i)));
}
function stop(){
  cancelAnimationFrame(raf);raf=0;
  $('play').textContent='▶ Phát lại';
}
function select(n){
  stop();
  sample=clips[n];
  const {name,label,scale,w,h,items,marks}=sample;
  [...$('samples').children].forEach((b,j)=>b.setAttribute('aria-pressed',String(j===n)));
  $('type').textContent=label+' · Android '+String(scale).replace('.',',')+'×';
  $('film').width=w;$('film').height=h;
  $('scrub').max=items.length-1;
  $('actual').setAttribute('points',items.map((_,i)=>position(i).join(',')).join(' '));
  $('points').innerHTML=items.map((_,i)=>{const [x,y]=position(i);return '<circle cx="'+x+'" cy="'+y+'" r="2.1" fill="#07845b"/>'}).join('');
  $('marks').replaceChildren(...marks.map((i,j)=>{
    const b=document.createElement('button');
    b.innerHTML=['Đỉnh đầu',n===0?'Chạm đáy':'Gần đáy nhất','Đỉnh sau','Đứng yên'][j]+'<strong>'+px(items[i][1])+'</strong>';
    b.onclick=()=>{stop();draw(i)};return b;
  }));
  $('hint').textContent=n===0?'Ô lún xuống 12 px khi chạm đáy rồi bật lên 20 px. Mốc này dễ bị bỏ qua khi xem nhanh.':n===3?'Từ “cook” đã nằm trong câu trước khi bấm kiểm tra. Chuyển động ở đây chỉ tính lần chấm đúng.':'Các khung ghi được ở 0,5× bỏ qua đáy thật của cú rơi. Mốc chạm xuống là khung gần đáy nhất đã ghi.';
  const result=fit(sample);
  $('fit').textContent='Độ lệch trung bình '+format(result.mae,1)+' px · '+result.n+' khung · căn '+result.delta+' ms';
  $('predicted').setAttribute('points',result.line);
  $('overlay').onchange=()=>$('predicted').style.display=$('overlay').checked?'':'none';
  $('sync').onclick=()=>{
    setKind(name==='fill'?'token':'wide',true);
    jump((items[index][0]+result.delta)/scale);
  };
  setKind(name==='fill'?'token':'wide',true);
  const img=new Image();sheet=img;
  img.onload=()=>{if(sheet===img)draw(index)};
  img.onerror=()=>{if(sheet===img)$('frame').textContent='Lỗi tải khung hình'};
  img.src=name+'.webp';draw(marks[0]);
}
clips.forEach((c,i)=>{
  const b=document.createElement('button');b.textContent=c.label;b.onclick=()=>select(i);$('samples').append(b);
});
$('scrub').oninput=e=>{stop();draw(Number(e.target.value))};
$('prev').onclick=()=>{stop();draw(Math.max(0,index-1))};
$('next').onclick=()=>{stop();draw(Math.min(sample.items.length-1,index+1))};
$('play').onclick=()=>{
  if(raf){stop();$('play').textContent='▶ Tiếp tục';return}
  const items=sample.items;
  if(!$('play').textContent.includes('Tiếp tục')||index===items.length-1)draw(0);
  $('play').textContent='Ⅱ Tạm dừng';
  let prev=performance.now(),time=items[index][0];
  function tick(now){
    time+=(now-prev)*Number($('speed').value);prev=now;
    let i=index;
    while(i+1<items.length&&items[i+1][0]<=time)i++;
    if(i!==index)draw(i);
    if(i===items.length-1)stop();else raf=requestAnimationFrame(tick);
  }
  raf=requestAnimationFrame(tick);
};

function fit(clip){
  const spec=clip.name==='fill'?layers.token.y:segments,ratio=clip.name==='fill'?1.5:1;
  const samples=clip.items.filter(([ms])=>ms>=0);
  const yAt=(t,d)=>sampleAt(spec,(t+d)/clip.scale)*ratio;
  let best=Infinity,delta=0;
  for(let d=0;d<=125;d++){
    const error=samples.reduce((sum,[t,y])=>sum+Math.abs(y-yAt(t,d)),0)/samples.length;
    if(error<best){best=error;delta=d}
  }
  const first=clip.items[0][0],last=clip.items.at(-1)[0];
  const line=Array.from({length:161},(_,i)=>{
    const t=i*last/160;
    return (10+300*(t-first)/(last-first))+','+(105+yAt(t,delta)*1.32);
  }).join(' ');
  return {mae:best,delta,n:samples.length,line};
}
select(0);
