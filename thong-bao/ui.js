'use strict';
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const escapeTxt = s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const plain=s=>s.normalize('NFD').replace(/\p{M}/gu,'').toLowerCase().replaceAll('đ','d');
const dec=(n,d=2)=>n.toLocaleString('vi-VN',{maximumFractionDigits:d,minimumFractionDigits:d});
const pct=n=>n>0&&n<.00005?'<0,01%':dec(n*100)+'%';
const get=async f=>{let r=await fetch(f+'.json');if(!r.ok)throw Error(r.status);return r.json()};
function opts(q,values) {for(const s of [...new Set(values)].sort((a,b)=>a.localeCompare(b,'vi')))$(q).add(new Option(s,s))}
let letters=[],sounds=[],chan='',current='E35',playing=null,btn=null;
function route(){
 const hash=location.hash.slice(1),to=$$('.view').find(s=>s.id===hash)||$('#thu-vien');
 $$('.view').forEach(s=>s.hidden=s!==to);
 $$('#tabs a').forEach(a=>{if(a.hash==='#'+to.id)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
 if(to.id!=='am-thanh')stop();
 if(hash&&letters.some(x=>x.id===hash)){current=hash;reset();$('#reader').scrollIntoView({block:'center'})}
 if(hash && hash===to.id)$('#tabs').scrollIntoView({block:'start'});
}
function fill(){
 let needle=plain($('#search').value.trim()),cat=$('#category').value;
 const entries=letters.filter(x=>(!chan||x.channel===chan)&&(!cat||x.cat===cat)&&(!needle||x.norm.includes(needle)));
 $('#count').textContent=entries.length+' / '+letters.length+' mục';
 if(!entries.some(x=>x.id===current))current=entries[0]?.id;
 let root=$('#letters');root.innerHTML='';
 for(const x of entries){
  const el=document.createElement('button');el.dataset.id=x.id;
  el.innerHTML='<span class="badge '+(x.channel==='Email'?'':'push')+'">'+(x.channel==='Email'?'Email':'Thông báo')+'</span> <small>'+x.id+' · '+escapeTxt(x.cat)+'</small><strong>'+escapeTxt(x.vi)+'</strong>';
  el.onclick=()=>{current=x.id;show();if(matchMedia('(max-width:760px)').matches)$('#reader').scrollIntoView({block:'start'})};
  root.append(el)
 }
 root.scrollTop=0;const active=root.querySelector('[data-id="'+current+'"]');if(active)root.scrollTop=active.offsetTop-root.querySelector('button').offsetTop;
 if(!entries.length)root.innerHTML='<p class="empty">Không có mục phù hợp. Thử bỏ một bộ lọc.</p>';
 show();
}
function show(){
 const x=letters.find(x=>x.id===current);
 $$('#letters button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.id===current)));
 const panel=$('#reader');
 if(!x){panel.innerHTML='<h3>Chưa chọn thư</h3>';return}
 const push=x.channel!=='Email';
 panel.innerHTML='<div class="titleline"><span class="kicker">'+x.id+' &nbsp; / &nbsp; '+escapeTxt(x.cat)+'</span><span class="badge '+(push?'push':'')+'">'+escapeTxt(x.kind)+'</span></div>'+
 '<h3>'+escapeTxt(x.vi)+'</h3>'+
 (x.original?'<div class="subject" lang="'+(push&&['P22','P41'].includes(x.id)?'vi':'en')+'">'+escapeTxt(x.original)+'</div>':'')+
 '<p>'+escapeTxt(x.summary)+'</p><p class="muted">Hành động gợi ý · <b>'+escapeTxt(x.action)+'</b></p>'+
 '<div class="sources"><h4>Nguồn đối chiếu</h4>'+
 x.sources.map(s=>'<a href="'+escapeTxt(s.link)+'" target="_blank" rel="noopener noreferrer">'+escapeTxt(s.site)+(s.date?' · '+s.date.split('-').reverse().join('/'):'')+' ↗</a>').join('')+'</div>'+
 '<div class="actions">'+(push?'':'<a class="primary" href="gmail.html#'+x.id+'">Mở mẫu Gmail</a>')+'<button id="copy" class="outline">Sao chép ghi chú</button><button id="share" class="text">Chép liên kết</button></div><small class="copymsg" role="status"></small>';
 const note=[x.id+' · '+x.vi,x.original,x.summary,'Gợi ý · '+x.action,...x.sources.map(s=>new URL(s.link,location.href).href)].filter(Boolean).join('\n');
 $('#copy').onclick=()=>copy(note);$('#share').onclick=()=>copy(location.href.split('#')[0]+'#'+x.id)
}
async function copy(text){
 try{await navigator.clipboard.writeText(text);$('.copymsg').textContent='Đã sao chép.'}
 catch{let area=document.createElement('textarea');area.value=text;$('.copymsg').replaceChildren(area);area.select()}
}
function reset(){
 chan='';$('#search').value='';$('#category').value='';
 $$('#channels button').forEach(b=>b.setAttribute('aria-pressed',String(!b.dataset.chan)));fill()
}
$('#channels').onclick=e=>{
 const b=e.target.closest('button');if(!b)return;chan=b.dataset.chan;
 $$('#channels button').forEach(k=>k.setAttribute('aria-pressed',String(b===k)));fill()
}
$('#clear').onclick=reset;
$('#search').oninput=fill;$('#category').onchange=fill;
function stop(){
 if(playing){playing.pause();playing.removeAttribute('src');playing=null}
 if(btn){btn.setAttribute('aria-pressed','false');btn.querySelector('.symbol').textContent='▶';btn=null}
 $('#status').textContent=''
}
const volume=s=>$('#vol').checked&&s.vol!=null?s.vol:1;
function play(s,b){
 const same=b===btn;stop();if(same)return;
 const a=playing=new Audio('am/'+s.file);a.volume=volume(s);btn=b;b.setAttribute('aria-pressed','true');
 b.querySelector('.symbol').textContent='Ⅱ';$('#status').textContent='Đang phát '+s.title;
 a.onended=()=>{if(a===playing)stop()};
 a.play().catch(()=>{if(a===playing){stop();$('#status').textContent='Không phát được trong trình duyệt này. Thử tải tệp ở bên dưới.'}})
}
function renderSounds(){
 stop();const group=$('#group').value,sys=$('#system').value;
 const rows=sounds.filter(s=>(!sys||s.system===sys)&&(!group||s.group===group||group==='Thông báo'&&s.key==='right_answer'));
 $('#nSound').textContent=rows.length+' / '+sounds.length+' bản ghi';
 const box=$('#sounds');box.innerHTML=rows.length?'':'<p>Không có âm nào trong kết hợp này. Chọn lại nền tảng hoặc nhóm âm.</p>';
 for(const s of rows){
  const item=document.createElement('article');
  const bars=s.wave.map((v,i)=>{let h=Math.max(1.7,Math.sqrt(v/1000)*48);return '<rect x="'+(i*3)+'" width="2" height="'+h+'" y="'+(25-h/2)+'" rx="1"/>'}).join('');
  item.className='clip '+(/incorrect|wrong|failed/i.test(s.key)?'bad':/correct|right/i.test(s.key)?'good':'');
  item.innerHTML='<small>'+s.system+' · '+s.group+'</small><h3>'+s.title+'</h3>'+
   '<button class="listen" aria-label="Nghe '+s.title+' '+s.system+'" aria-pressed="false"><span class="symbol">▶</span><svg aria-hidden="true" viewBox="0 0 252 50">'+bars+'</svg></button>'+
   '<code>'+s.key+'</code><div class="titleline"><small>'+dec(s.decoded/1000,3)+' s · '+(s.channels===1?'mono':'stereo')+'</small><span>'+
   (s.url?'<a target="_blank" rel="noopener" href="'+s.url+'">CDN</a> · ':'')+'<a download href="am/'+s.file+'">Tải '+s.file.split('.').at(-1).toUpperCase()+'</a></span></div>';
  const b=item.querySelector('button');b.onclick=()=>play(s,b);box.append(item)
 }
}
$('#vol').onchange=renderSounds;$('#group').onchange=renderSounds;$('#system').onchange=renderSounds;$('#stop').onclick=stop;
document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
const M=ReminderModel;
const estimated=M.estimate(M.example);
let live=[];
function simulate(){
 const sc=$('#scenario').value,days=$('#never').checked?null:Number($('#days').value),streak=Number($('#streak').value),temp=Number($('#temp').value);
 $('#personal').hidden=sc!=='habits';$('#days').disabled=days===null;
 $('#daysN').textContent=days===null?'Chưa gửi':days+' ngày';
 $('#tempN').textContent=dec(temp,4);$('#streakN').textContent=streak+' ngày';
 const mk=(name,score,eligible=true,why='')=>({name,score,eligible,why,days:null});
 let picks;
 if(sc==='habits'){
  picks=[mk('Giữ chuỗi '+streak+' ngày',.014,streak>=3,'Cần chuỗi từ 3 ngày'),mk('Ôn nhanh một từ',.003),mk('Sẵn sàng đi du lịch?',.0065,$('#trip').checked,'Cần mục tiêu du lịch'),mk('Cam kết 7 ngày',.008,$('#wager').checked,'Cần cam kết đang diễn ra')];
  $('#context').textContent='Điểm cơ sở là số minh họa. Điều kiện phỏng theo bảng 1. Chỉ mẫu đầu có lịch sử gửi trong ví dụ này.'
 }else if(sc==='xy'){
  picks=[mk('X · đã có lịch sử',estimated.score),mk('Y · mẫu mới',0)];
  $('#context').textContent='Điểm X được tính từ 200.000 lượt giả định bằng trọng số và hiệu chỉnh như mục 2 của báo cáo. Mẫu Y chưa có dữ liệu.'
 }else{
  picks=({en:[.0013,-.016,.0113],es:[-.0074,.0062,.0298],pt:[-.0177,.0019,.0217]})[sc].map((s,i)=>mk('Mẫu '+['A','F','L'][i],s));
  $('#context').textContent='Điểm gốc trích từ bảng 4 trong nghiên cứu. Giả định cả ba mẫu đủ điều kiện. Tác giả ẩn nội dung A, F, L. Chỉ mẫu A bị thay đổi số ngày.'
 }
 picks[0].days=days;
 const skip=$('#done').checked;
 live=M.policy(picks,{temp,skip});
 const n=live.filter(x=>x.active).length;
 $('#eligible').textContent=n+' / '+live.length+' hợp lệ';
 $('#plot').innerHTML=skip?'<p class="subject">Đã xong bài hôm nay. Mô phỏng bỏ lượt nhắc học theo quy tắc hủy lịch, trước bước chọn nội dung.</p>':live.map(a=>'<div class="prob '+(a.active?'':'sleep')+'"><div class="titleline"><b>'+a.name+'</b><strong>'+(a.active?escapeTxt(pct(a.prob)):'Ngủ')+'</strong></div><div class="track"><i style="width:'+(100*a.prob)+'%"></i></div><small>'+(a.active?'Điểm '+dec(100*a.score,3)+'% − '+dec(100*a.cost,3)+' điểm % = '+dec(100*a.adjusted,3)+'%':a.why)+'</small></div>').join('');
 $('#draw').disabled=$('#many').disabled=!n;$('#picked').textContent='';
}
$('#config').oninput=simulate;$('#config').onchange=simulate;$('#config').onreset=()=>setTimeout(simulate);
$('#config').onsubmit=e=>e.preventDefault();
$('#draw').onclick=()=>{$('#picked').textContent='Đã chọn “'+M.draw(live).name+'”. Lịch sử giữ nguyên để thử lại.'};
$('#many').onclick=()=>{
 const counts=new Map(live.filter(a=>a.active).map(a=>[a.name,0]));
 for(let i=0;i<1000;i++){const a=M.draw(live);counts.set(a.name,1+counts.get(a.name))}
 $('#picked').textContent='1.000 lần bốc độc lập, cùng lịch sử. '+[...counts].map(([k,v])=>k+' · '+v+' lần').join(' / ')
};
window.addEventListener('hashchange',route);simulate();
Promise.all([get('thu-vien'),get('am-thanh')]).then(([lib,aud])=>{
 letters=lib.map(x=>({...x,norm:plain([x.id,x.cat,x.channel,x.kind,x.vi,x.original,x.summary,x.action,...x.sources.map(s=>s.site+' '+s.date)].join(' '))}));
 const byId=['E35','E56','E17','E29','E10','E47','E24','P01','P02','P03','P04','P05','P06','P41'];
 letters.sort((x,y)=>(byId.includes(x.id)?byId.indexOf(x.id):100)-(byId.includes(y.id)?byId.indexOf(y.id):100));
 for(const [i,id] of ['E47','E46','E45','E44','E43','E42','E41','E17'].entries()){
  const item=document.createElement('a');item.href='#'+id;item.className='outline';item.textContent=(i+18)+'/01';item.title=letters.find(x=>x.id===id).vi;item.onclick=()=>{if(location.hash==='#'+id)route()};$('#daysEmail').append(item)
 }
 const first=['CORRECT','INCORRECT','right_answer','wrong_answer','tongue_wobble','wobble_ding','stranger_ding'];
 sounds=aud.sort((x,y)=>(first.includes(x.key)?first.indexOf(x.key):100)-(first.includes(y.key)?first.indexOf(y.key):100));opts('#category',letters.map(x=>x.cat));opts('#group',sounds.map(s=>s.group));
 fill();renderSounds();route()
}).catch(e=>{console.error(e);$('#err').hidden=false;$('#err').innerHTML='Chưa tải được dữ liệu trang. <a href="thu-vien.csv">Mở bản CSV</a>.'});
