'use strict';
const $=s=>document.querySelector(s);
const all=window.COMMUNITY;
const groups=[
 ['N','Năn nỉ & níu kéo','11 ảnh thư, 5 lời kể về email và 4 lời nhắc chưa rõ kênh. Chọn từng mục để xem mức độ xác thực.'],
 ['A','Ảnh cộng đồng','24 ảnh đối chiếu, gồm ảnh chụp hộp thư, trích đoạn và portfolio của người phát triển email. Có mẫu trùng chủ đề với kho trước.'],
 ['H','Đọc HTML','23 bản HTML công khai. So H05–H11 để xem cách đổi tiêu đề. H04, H13 và H17 lại giữ tiêu đề nhưng đổi phần thân.'],
 ['K','Lời kể','8 phân tích và trải nghiệm người nhận. Các trường hợp riêng lẻ không xác định lịch gửi chung.'],
 ['','Tất cả','75 ghi nhận từ 67 trang nguồn trên 28 tên miền. Các bản trùng được giữ để so sánh.']
];
const query='in:anywhere from:duolingo.com {begging "all I ask" "my heart at ease" "try anything" "very impatient" "nobody ignores" "give a green owl" "năn nỉ" "cầu xin" "van xin" "xin bạn" "xin cậu" "làm ơn"}';
$('#gmail').href='https://mail.google.com/mail/u/0/#search/'+encodeURIComponent(query);
$('#query').textContent=query;
const txt=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const plain=s=>s.normalize('NFD').replace(/\p{M}/gu,'').replaceAll('’',"'").toLowerCase().replaceAll('đ','d');
const link=(u,t)=>'<a href="'+txt(u)+'" target="_blank" rel="noreferrer">'+txt(t)+' ↗</a>';
const go=(id,t)=>'<a href="#'+id+'">'+txt(t)+'</a>';
const date=x=>x?x.split('-').reverse().join('/'):'';
const aliases={N18:'năn nỉ cau xin xin ban khoc',N19:'co don',N20:'khoc cau xin',N01:'cau xin van xin nan ni beg xin ban xin cau',N02:'cau xin chi mot bai',N03:'cau xin van xin',N04:'khoc di ung',N09:'cau xin van xin',N12:'cau xin',N13:'cau xin van xin',N14:'cau xin'};
const search=all.map(x=>plain([x.id,x.group,x.note,x.title,x.orig,x.body,x.related,x.kind,aliases[x.id],...x.refs.map(z=>z.name)].join(' ')));
const comparisons={
 N01:['Câu kể thêm trên Mumsnet','Muốn bạn chịu luyện thì mình làm gì cũng được.'],
 N02:['Câu kể thêm trên Mumsnet','Nhưng mai mình vẫn sẽ hỏi lại đấy.'],
 N04:['Câu kể thêm trên Mumsnet','Hôm nay bạn vẫn chưa học bài nào.']
};
const clusters=[['N01','N02','N03','N04','N18','N19','N20','N09','N10','N13','N14'],['N05','N06','N07','N08','A01','A02'],['N18','N19','N20','N01','N08'],['N11','N15','N16','N17'],['H05','H06','H07','H08','H09','H10','H11','H20'],['H04','H13','H17','A04','A05','N08'],['H15','A09','A10','A11','K06','N07'],['H16','H21','A18','A19']];
let group='N',current=all[0],rows=[],index=0;
const matches=(x,k)=>!k||k==='image'&&x.photo||k==='html'&&x.tech||k==='told'&&['Người nhận kể','Tiêu đề được kể'].includes(x.kind)||k==='unsure'&&x.kind==='Chưa rõ kênh';
function toggle(show){
 $('#library').classList.toggle('open',show);$('#browse').setAttribute('aria-expanded',String(show));
 $('#browse').textContent=show?'× Đóng':'☰ Danh sách';
}
function visibility(){
 const list=$('#list'),item=list.querySelector('[aria-current]');
 if(!item)return;
 const a=item.getBoundingClientRect(),b=list.getBoundingClientRect();
 if(a.top<b.top||a.bottom>b.bottom)list.scrollTop+=a.top-b.top;
}
function displayImg(x){
 const v=$('#visual'),a=x.photo;
 v.innerHTML='';
 $('#reader').classList.toggle('noPhoto',!a);
 if(!a)return;
 const source=document.createElement('div');
 source.className='credit';
 source.innerHTML='<span>'+txt(a.name)+(a.date?' · '+date(a.date):'')+'</span>'+link(a.src,'Phóng to');
 const frame=document.createElement('div');
 frame.className='frame';frame.setAttribute('role','status');frame.textContent='Đang mở ảnh từ nguồn…';
 v.append(source,frame);
 const image=new Image();image.alt='Ảnh minh họa tại nguồn. '+x.title+'. '+x.body;
 image.referrerPolicy='no-referrer';
 image.onload=()=>frame.replaceChildren(image);
 image.onerror=()=>{frame.innerHTML='<p>Ảnh nguồn chưa tải được. Bạn vẫn có thể đọc bản tiếng Việt.</p>'+link(a.link,'Mở trang nguồn')};
 image.src=a.src;
}
function render(x){
 $('#tags').innerHTML='<b>'+txt(x.kind)+'</b>'+(x.photo?.date?'<span>'+date(x.photo.date)+'</span>':'');
 $('#title').textContent=x.title;
 $('#original').textContent=x.orig;
 $('#original').lang=/[ぁ-んァ-ヶ一-龯]/.test(x.orig)?'ja':'en';
 $('#type').textContent=x.photo?'Diễn ý từ ảnh':x.tech?'Diễn ý từ mã thư':'Tóm ý nguồn';
 $('#body').textContent=x.body;
 const comp=comparisons[x.id];
 $('#compare').innerHTML=comp?'<b>'+comp[0]+' · diễn ý</b><p>'+comp[1]+'</p>':'';
 $('#note').textContent=x.note;
 const k=x.tech;
 $('#tech').innerHTML=k?'<div class="facts">'+[[k.tables,'Bảng HTML'],[k.imgs,'Thẻ ảnh'],[k.media,'@media']].map(([n,l])=>'<span><b>'+n+'</b>'+l+'</span>').join('')+'</div>'+
  '<p>Chiều rộng tối đa của bảng theo CSS · '+k.widths.join(' / ')+' px<br>Đoạn chữ ẩn · '+(k.hidden?'Có':'Chưa thấy')+'<br>Điểm ngắt max-width · '+(k.sizes.length?k.sizes.join(' / ')+' px':'Chưa thấy')+'</p>'+
  (k.textHash===all.find(z=>z.id==='H05').tech.textHash?'<div class="match">H05–H11 · 6 tiêu đề, 1 phần chữ<br><small>Cùng nút mở bài và lời mời luyện tiếng Tây Ban Nha.</small></div>':'')+
  '<details><summary>Đối chiếu SHA-256</summary>Phần chữ chuẩn hóa<code>'+k.textHash+'</code>HTML kho cung cấp<code>'+k.sha+'</code></details>':'';
 $('#refs').innerHTML='<h3>Nguồn đối chiếu</h3>'+x.refs.map(r=>link(r.url,r.name)).join(' ');
 const near=clusters.find(g=>g.includes(x.id));
 $('#linked').innerHTML=(x.related?'<a class="existing" href="gmail.html#'+x.related+'">Mở bản Việt '+x.related+' trong kho Gmail →</a>':'')+(near?'<h3>Đọc cùng chủ đề</h3><div class="near">'+near.filter(id=>id!==x.id).map(id=>go(id,id)).join('')+'</div>':'');
 displayImg(x);
 document.title=x.title+' · Duo Cuna';
}
function draw(x,scroll=false){
 const q=plain($('#search').value.trim()),f=$('#filter').value;
 rows=all.filter((a,i)=>a.id.startsWith(group)&&search[i].includes(q)&&matches(a,f));
 current=rows.includes(x)?x:rows[0];
 index=rows.indexOf(current);
 $('#categories').innerHTML=groups.map(([key,name])=>'<button data-key="'+key+'" aria-pressed="'+(key===group)+'">'+name+' <span>'+all.filter(t=>t.id.startsWith(key)).length+'</span></button>').join('');
 $('#intro').textContent=groups.find(g=>g[0]===group)[2];
 $('#list').innerHTML=rows.map(t=>'<button data-id="'+t.id+'"'+(current===t?' aria-current="true"':'')+'><small>'+t.id+' · '+txt(t.kind)+'</small><strong>'+txt(t.title)+'</strong><span>'+txt(t.orig||t.refs[0].name)+'</span></button>').join('');
 $('#count').textContent=rows.length+' mục';
 $('#num').textContent=current?current.id+'  ·  '+(index+1)+' / '+rows.length:'0 mục';
 $('#prev').disabled=index<=0;$('#next').disabled=index<0||index===rows.length-1;
 $('#empty').hidden=!!current;$('#reader').hidden=!current;
 if(!current){$('#list').innerHTML='<button data-reset>Bỏ bộ lọc để xem lại tất cả</button>';return}
 if(scroll)toggle(false);
 render(current);
 visibility();
 if(location.hash!=='#'+current.id)history.replaceState(null,'','#'+current.id);
 if(scroll&&($('article').getBoundingClientRect().top<0||$('article').getBoundingClientRect().top>innerHeight/2))$('article').scrollIntoView();
}
function reset(g,x,scroll=false){
 $('#search').value=$('#filter').value='';group=g;$('#list').scrollTop=0;draw(x,scroll);
}
function deep(initial=false){
 const x=all.find(t=>t.id===location.hash.slice(1))||all[0];
 reset(x.id[0],x,!initial);
}
$('#categories').onclick=e=>{const k=e.target.closest('button')?.dataset.key;if(k!==undefined){toggle(false);reset(k)}};
$('#list').onclick=e=>{const el=e.target.closest('button');if(!el)return;if(el.hasAttribute('data-reset'))reset('');else draw(all.find(x=>x.id===el.dataset.id),true)};
$('#prev').onclick=()=>draw(rows[index-1],true);
$('#next').onclick=()=>draw(rows[index+1],true);
$('#reset').onclick=()=>reset('');
$('#browse').onclick=()=>{
 const show=!$('#library').classList.contains('open');toggle(show);
 if(show){$('#library').scrollIntoView();visibility()}
};
$('#search').oninput=()=>{group='';draw()};
$('#filter').onchange=()=>{if($('#filter').value)group='';draw()};
$('#how').onclick=()=>{
 const show=$('#method').hidden;
 $('#method').hidden=!show;$('#how').textContent=show?'Thu gọn ↑':'Cách kiểm chứng ↓';$('#how').setAttribute('aria-expanded',String(show))
};
window.addEventListener('hashchange',()=>deep());
deep(true);
