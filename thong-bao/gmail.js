'use strict';
const $=s=>document.querySelector(s);
const archive=window.MAILS;
const viMail=window.VIET_MAILS.map(m=>{
  const ref=archive.find(x=>x.id===m.related);
  return {...m,local:true,pics:ref?.pics||[],original:ref?.original||'',sources:ref?.sources||[],note:'Mở bài học từ thư mẫu.'};
});
const bilingual=window.EML_MAILS.map(m=>({...m,pics:[],original:m.english[0]}));
const mail=[...viMail,...bilingual,...archive];
let english=false;
function contentFor(x){
  if(!english||!x.english)return x;
  const [vi,preview,heading,body,action]=x.english;
  return {...x,vi,preview,heading,body,action};
}
const hasAbsence=x=>['waiting','comeback','break','milestone'].includes(x.layout);
const hasRun=x=>x.layout==='freeze'||x.layout==='rescue'||x.vi.includes('{chuỗi}');
const series=['E47','E46','E45','E44','E43','E42','E41','E17'];
const labels=['Chào mừng','Bỏ một ngày','Một bài thôi','Năn nỉ','Ba phút','Còn muốn học?','Nhắc nhẹ','Tạm ngừng'];
const art={
  heart:'GIF_Rive_bo_sung/duo-tim-dap.gif',whistle:'GIF_ban_do/duo_whistling.gif',
  freeze:'GIF_Lottie_web_moi/ruong_streak_freeze.gif',streak:'GIF_chinh_thuc/duo-keo-dai-streak.gif',
  winter:'GIF_ban_do/falstaff_sneezing.gif',potion:'GIF_ban_do/duo_potion.gif',
  books:'GIF_ban_do/duo_books.gif',cool:'GIF_ban_do/duo_sunglasses.gif',globe:'GIF_ban_do/duo_globe.gif',
  cheer:'GIF_lo_trinh/duo_co_vu.gif',butterfly:'GIF_lo_trinh/duo_va_buom.gif',music:'GIF_lo_trinh/duo_deo_tai_nghe.gif',
  sad:'GIF_hieu_ung_bai_hoc/giua_bai_duo_buon.gif',star:'GIF_Rive_bo_sung/duo-mat-sao.gif',
  flame:'GIF_phan_ung/streak-ngon-lua.gif',chess:'GIF_Rive_bo_sung/duo-giai-bai-co-vua-kho.gif'
};
const imagesRoot=location.protocol==='file:'?'./':'../';
const escape=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const personalize=s=>s.replaceAll('{nghỉ}',$('#away').value).replaceAll('{chuỗi}',$('#run').value).replaceAll('{tiếp}',String(Number($('#run').value)+1))
  .replaceAll('{môn}',$('#course').value).replaceAll('{bạn}','An').replaceAll('{tên}',()=>$('#name').value.trim()||'Minh');
const preview=x=>personalize(x.preview||x.body);
const heading=x=>personalize(x.id==='E04'&&$('#streak').value!=='6'?'Hôm nay mình cùng học tiếp nhé!':x.heading);
function message(x){
  if(x.course&&$('#course').value==='tiếng Anh')return 'Hôm nay mình học một câu tiếng Anh mới nhé? Một bài thôi cũng được!';
  if(x.id==='E04'&&$('#streak').value!=='6')return 'Mở bài tiếng Tây Ban Nha để đánh dấu thêm một ngày luyện tập cùng Duo.';
  if(x.id==='V03'&&$('#away').value==='1')return 'Hôm qua bạn nghỉ học. Mình quay lại bằng một bài ngắn nhé!';
  return personalize(x.body);
}
const plain=s=>s.replace(/[‘’]/g,"'").normalize('NFD').replace(/\p{M}/gu,'').toLowerCase().replaceAll('đ','d');
const byId=id=>mail.find(x=>x.id===id);
const date=s=>s?s.split('-').reverse().join('/'):'';
const href=r=>'<a href="'+escape(r.link)+'" target="_blank" rel="noreferrer">'+escape(r.site)+(r.date?' · '+date(r.date):'')+' ↗</a>';
const order=['E10','E12','E29','E17','E47','E46','E35','E18','E26','E56'];
const sorted=[...viMail,...bilingual,...order.map(byId),...archive.filter(x=>!order.includes(x.id))];
let selected,results=[],picture=-1;

for(const c of [...new Set(mail.map(x=>x.cat))].sort((a,b)=>a.localeCompare(b,'vi')))$('#filter').add(new Option(c,c));

const keywords={V01:'van xin cầu xin năn nỉ học đi mà begging',V02:'nặng lời',V03:'chờ đến già đợi',V09:'tạm dừng nhắc',E44:'năn nỉ cầu xin van xin begging xin bạn',E45:'cầu xin năn nỉ',E42:'van xin cầu xin năn nỉ lý do để sống',E46:'năn nỉ khóc dị ứng'};
function inbox(){
  const query=plain($('#q').value.trim()),tag=$('#filter').value;
  const pool=tag==='series'?series.map(byId):sorted;
  for(const btn of document.querySelectorAll('#shortcuts button'))btn.setAttribute('aria-pressed',String(btn.dataset.set===tag));
  results=pool.filter(x=>(!tag||tag==='series'||tag===x.cat||tag==='local'&&x.local||tag==='eml'&&x.english||tag==='archive'&&archive.includes(x)||tag==='image'&&!x.local&&x.pics.length||tag==='pair'&&!x.local&&x.pics.length===2)
    &&plain([x.id,x.cat,personalize(x.vi),x.original,x.english?.map(personalize).join(' '),preview(x),heading(x),message(x),x.local?'tiếng Việt':x.note,x.course?'tiếng Anh cờ vua':'',keywords[x.id]].join(' ')).includes(query));
  $('#count').textContent=results.length+' / '+mail.length;
  $('#list').innerHTML=results.map(x=>'<button data-id="'+x.id+'"'+(x===selected?' aria-current="true"':'')+'>'+
    '<span class="row"><b>'+x.cat+'</b><small>'+(x.english?'VI / EN · ':x.local?'VI · ':x.pics.length?x.pics.length+' ảnh · ':'')+x.id+'</small></span>'+
    '<strong>'+escape(personalize(contentFor(x).vi))+'</strong><span class="teaser">'+escape(preview(contentFor(x)))+'</span></button>').join('')
    ||'<p class="empty">Không tìm thấy thư phù hợp.</p>';
  $('#reset').hidden=!!results.length;
  $('#timeline').hidden=tag!=='series';
  $('#series').innerHTML=tag==='series'?'← Xem tất cả thư':'Xem chuỗi 8 ngày <span>→</span>';
  $('#days').innerHTML=series.map((id,i)=>'<button data-id="'+id+'"'+(selected.id===id?' aria-current="true"':'')+'><b>'+(18+i)+'/01</b>'+labels[i]+'</button>').join('');
  const pos=results.indexOf(selected);
  $('#number').textContent=selected.id+(pos>=0?'  ·  '+(pos+1)+' / '+results.length:'  ·  ngoài bộ lọc');
  $('#prev').disabled=pos<=0;$('#next').disabled=pos<0||pos===results.length-1;
}
function showList(show){
  $('#inbox').classList.toggle('open',show);
  $('#browse').setAttribute('aria-expanded',String(show));
  $('#browse').textContent=show?'× Đóng':'☰ Hộp thư';
}
function bringIntoView(){
  const list=$('#list'),item=$('#list [aria-current]');
  if(!item)return;
  const a=item.getBoundingClientRect(),b=list.getBoundingClientRect();
  if(a.top<b.top||a.bottom>b.bottom)list.scrollTop+=a.top-b.top;
}
function calendar(n,weekly=false){
  const dow=['T2','T3','T4','T5','T6','T7','CN'];
  const start=!weekly&&series.includes(selected.id)?series.indexOf(selected.id)%7:0;
  const filled=weekly?(n===4?[0,1,3,5]:n===5?[0,1,3,4,6]:[0,1,2,3,4,5,6]):[];
  return '<div class="calendar" aria-label="Lịch học minh họa">'+dow.map((_,i)=>{
    const done=weekly?filled.includes(i):i<6&&i>=6-n;
    return '<div>'+dow[(start+i)%7]+'<span class="'+(done?'tick':!weekly&&i===6?'today':'')+'">'+(done?'✓':!weekly&&i===6?'?':'')+'</span></div>';
  }).join('')+'</div>';
}
function numbers(items){
  return '<div class="stats">'+items.map(([n,key])=>'<div><strong>'+n+'</strong>'+key+'</div>').join('')+'</div>';
}
const steps=items=>'<ol>'+items.map(k=>'<li>'+k+'</li>').join('')+'</ol>';
function extra(x){
  const id=x.id;
  switch(x.layout){
    case 'waiting':return $('#away').value==='1'?'':numbers([[$('#away').value,'Ngày vắng học'],['16','Bài trung bình của người khác']]);
    case 'freeze':return numbers([[$('#run').value,'Ngày liên tiếp'],id==='V20'?['0','Lượt bảo vệ']:['🧊','Đang đóng băng']]);
    case 'winter':return '<div class="puzzle" aria-label="Đã thu thập 4 trên 6 mảnh ghép">'+['❄','❄','❄','❄','?','?'].map(v=>'<span>'+v+'</span>').join('')+'</div><small>4 / 6 mảnh ghép</small>';
    case 'progress': {
      const unit=id==='V30'?' XP':' bài',max=Math.max(...x.stats);
      return '<div class="bars">'+x.stats.map((v,i)=>'<div><b>'+v+unit+'</b><span style="height:'+Math.round(100*v/max)+'px"></span>'+['Hai tuần trước','Tuần trước','Tuần này'][i]+'</div>').join('')+'</div>';
    }
    case 'daily': {
      const n=Number($('#streak').value);
      return '<div class="streak"><b>🔥 '+n+' ngày liên tiếp</b>'+calendar(n)+'<small>'+(n?'Học hôm nay để nối dài chuỗi ngày.':'Bài hôm nay sẽ mở đầu một chuỗi mới.')+'</small></div>';
    }
    case 'week': {
      const [days,xp,time,words,phrases,perfect]=id==='E12'?[5,'542','1 giờ 51','207','354','28']:id==='E18'?[7,'2.238','5 giờ 18','33','1.303','103']:[4,'320','48 phút','52','124','9'];
      return calendar(days,true)+numbers([[xp,'XP'],[time,'Thời gian'],[words,'Từ'],[phrases,'Câu'],[perfect,'Bài hoàn hảo'],[days+'/7','Ngày học']]);
    }
    case 'compare':return '<div class="bars">'+[180,240,320].map((n,i)=>'<div><b>'+n+' XP</b><span style="height:'+n/3+'px"></span>'+['Hai tuần trước','Tuần trước','Tuần này'][i]+'</div>').join('')+'</div>'+calendar(4,true)+numbers([['12','Bài học'],['48','Phút']]);
    case 'anniversary':return id==='E26'?numbers([['11.648','XP'],['713','Từ'],['40.019','Câu']]):numbers([[id==='E09'?'2 năm':'1 năm','Cùng Duolingo']]);
    case 'welcome':return '<div class="streak"><b>Thử thách 7 ngày</b>'+calendar(0)+'<small>Một ngày, một bài học.</small></div>'+steps(['Chọn một giờ học cố định.','Thử học trên điện thoại khi bạn đi xa.']);
    case 'absent':return '<div class="month" aria-label="Lịch 30 ngày vắng học">'+Array.from({length:30},(_,i)=>'<span>'+(i+1)+'</span>').join('')+'</div>'+numbers([['30','Ngày qua'],['0','Bài học']]);
    case 'return':return '<b>Ví dụ tiến bộ của một người học</b>'+numbers([['265','Từ'],['3.450','Câu']]);
    case 'friend':return numbers([['An','Bạn học'],['1 ngày','Chuỗi học'],['25','XP']]);
    case 'quest':return numbers([['6 bài','Bạn'],['4 bài','An'],['10 / 15','Cả đội']]);
    case 'rank':return numbers([['Top 28%','Người học']]);
    case 'away':return numbers([['9','Ngày nghỉ'],['16','Bài của bạn bè']]);
    case 'list':return steps(['🇯🇵  Tiếng Nhật','🇪🇸  Tiếng Tây Ban Nha','🇫🇷  Tiếng Pháp']);
    case 'chess':return steps(['Làm quen với từng quân cờ.','Giải một thế cờ ngắn.','Chơi một ván cùng bạn.']);
    case 'plus':case 'family':case 'gift':return steps(['Học liền mạch, không quảng cáo.','Thử lại với trái tim vô hạn.','Khôi phục chuỗi ngày học.']);
    case 'annual':return numbers([['2025','Năm học'],['184','Ngày học'],['32','Tuần hoạt động']]);
    case 'event':return id==='E01'?steps(['Hoàn thành nhiệm vụ.','Mở khóa phần thưởng.','Xem quà trong trò chơi.']):'';
    default:return '';
  }
}
// The new messages use only selected text. Artwork comes from the existing local library.
function renderBilingual(x){
  const tr=(vi,en)=>english?en:vi;
  const button=label=>'<button class="cta" aria-haspopup="dialog">'+escape(label)+'</button>';
  const cta=button(x.action);
  const artTag=matchMedia('(prefers-reduced-motion: reduce)').matches?'':'<img class="owl" src="'+imagesRoot+art[x.art]+'" alt="">';
  const title='<h3>'+escape(heading(x))+'</h3>';
  const body='<p>'+escape(message(x))+'</p>';
  const illustration=artTag+title+body;
  const run=Number($('#run').value);
  const week=(n,freeze=false)=>{
    const days=english?['Mo','Tu','We','Th','Fr','Sa','Su']:['T2','T3','T4','T5','T6','T7','CN'];
    return '<div class="calendar" aria-label="'+tr('Lịch minh họa','Sample calendar')+'">'+days.map((d,i)=>{
      const done=freeze?i<2:i>=6-n&&i<6;
      const ice=freeze&&i>1&&i<4;
      const state=done?'tick':ice?'ice':i===6?'today':'';
      return '<div>'+d+'<span class="'+state+'">'+(done?'✓':ice?'❄':i===6?'?':'–')+'</span></div>';
    }).join('')+'</div>';
  };
  const streak=(n,freeze=false)=>'<div class="streak"><b>🔥 '+tr('Chuỗi hiện tại · ','Current streak · ')+n+'</b>'+week(n,freeze)+'</div>';
  let content=illustration+cta;
  switch(x.layout){
    case 'reminder': {
      const n=x.id==='G11'?0:hasRun(x)?run:5;
      content=cta+illustration+streak(n);
      break;
    }
    case 'rescue':content=cta+illustration+streak(0,true);break;
    case 'comeback':content=artTag+title+cta+body;break;
    case 'milestone':content+=numbers([[95,tr('Phút','Minutes')],[12,tr('Chuỗi dài nhất','Longest streak')],[32,tr('Bài học','Lessons')]]);break;
    case 'report':{
      const restart=['G25','G28'].includes(x.id);
      const [xp,minutes,lessons]=restart?[40,8,3]:[360,54,24];
      content=artTag+title+cta+'<b>'+tr('Tiến bộ trong tuần','Your weekly progress')+'</b>'+week(restart?1:6)+
        '<p>'+(restart?tr('Học một bài để bắt đầu lại chuỗi!','Restart your streak with a lesson!'):tr('Tuần sau bạn có thể học đủ cả 7 ngày không?','Can you keep a Perfect Streak next week?'))+'</p>'+
        numbers([[xp,'XP'],[minutes,tr('Phút','Minutes')],[lessons,tr('Bài học','Lessons')]])+body+button(tr('Học một bài','DO A LESSON'));
      break;
    }
    case 'restart':
      content+='<b>'+tr('Trong lúc bạn vắng, trung bình mỗi người đã học','Average learners learned a lot since you’ve been away')+'</b>'+
        numbers([['265',tr('Từ','Words')],['3450',tr('Cụm từ','Phrases')]])+'<p>'+tr('Vẫn còn kịp để bắt nhịp lại!','There’s still time to catch up!')+'</p>'+cta;
      break;
    case 'plan':content+='<b>'+tr('Kế hoạch quay lại học','Your plan to get back on track')+'</b>'+numbers([[7,tr('Ngày liên tiếp','Day streak')],[30,tr('Phút mỗi ngày','Minutes a day')]]);break;
    case 'math':content+=steps(english?['Step-by-step help','Game-like lessons','Hints along the way']:['Giải từng bước','Bài học như trò chơi','Gợi ý khi bạn gặp khó'])+cta;break;
    case 'cup':content+=steps(english?['Do a lesson','Earn a suit','Show it off']:['Hoàn thành một bài học','Nhận trang phục đội tuyển','Khoe với những người hâm mộ khác'])+button(tr('Vào thôi','LET’S GOOOO'));break;
    case 'conference':content+=steps(english?['Chess!','Duolingo Score','Video Call with Lily']:['Khóa học cờ vua','Điểm Duolingo','Gọi video với Lily'])+button(tr('Tìm hiểu thêm','LEARN MORE'));break;
  }
  $('#view').innerHTML='<div class="paper bilingual '+x.layout+'" lang="'+tr('vi','en')+'"><div class="mast">duolingo</div>'+content+
    '<div class="foot">'+tr('Bản dịch minh họa · Tên, lịch và thành tích là ví dụ.','English excerpt · Sample name, calendar and learning stats.')+'</div></div>';
}
function renderView(){
  const x=contentFor(selected),r=x.pics[picture],has=x.pics.length>0;
  const paired=!!x.english;
  for(const s of ['#subject','#preheader','#snippet','#titlePreview'])$(s).lang=paired&&english?'en':'vi';
  $('#en').hidden=!paired;
  $('#en').setAttribute('aria-pressed',String(paired&&english));
  $('#editions').hidden=x.layout!=='year';
  for(const b of document.querySelectorAll('#editions button'))b.setAttribute('aria-pressed',String(b.dataset.id===x.id));
  $('#vi').setAttribute('aria-pressed',String(!r&&!(paired&&english)));$('#photo').setAttribute('aria-pressed',String(!!r));
  $('#photo').disabled=!has;
  $('#photo').hidden=paired||!!x.local&&!has;
  $('.switch').hidden=!!x.local&&!has;
  $('#vi').textContent=paired?'Tiếng Việt':x.local?'Thư tiếng Việt · bản dựng':'Bản dựng tiếng Việt';
  $('#personal').hidden=!!r||!hasAbsence(x)&&!hasRun(x)&&!x.course;
  $('#awayLabel').hidden=!hasAbsence(x);
  $('#runLabel').hidden=!hasRun(x);
  $('#courseLabel').hidden=!x.course;
  $('#awayDays').textContent=$('#away').value+' ngày';
  $('#runDays').textContent=$('#run').value+' ngày';
  $('#photo').textContent=x.local?'Ảnh thư cùng chủ đề':has?'Ảnh thư gốc ('+x.pics.length+')':'Chưa có ảnh nhúng';
  $('#variants').innerHTML=r&&x.pics.length>1?x.pics.map((v,i)=>'<button data-v="'+i+'" aria-pressed="'+(i===picture)+'">'+v.site+'</button>').join(''):'';
  $('#streakBox').hidden=x.layout!=='daily'||!!r;
  $('#n').textContent=$('#streak').value+' ngày';
  const view=$('#view');
  if(paired){
    renderBilingual(x);
    return;
  }
  if(r){
    view.innerHTML='<div class="caption">'+(x.local?'Thư tham khảo '+x.related+' · ':'Nguồn ')+href(r)+'</div><div id="imageFrame"><small role="status">Đang tải ảnh thư…</small></div>';
    const img=new Image(r.w,r.h),box=$('#imageFrame');
    img.referrerPolicy='no-referrer';img.alt='Ảnh thư '+(x.related||x.id)+' từ '+r.site;
    img.onload=()=>box.replaceChildren(img);
    img.onerror=()=>{box.innerHTML='<p>Không tải được ảnh. Hãy mở trang nguồn hoặc xem bản dựng tiếng Việt.</p>'+href(r)};
    img.src=r.src;
    return;
  }
  const button='<button class="cta" aria-haspopup="dialog">'+escape(x.action)+'</button>';
  const top=['daily','week','return','welcome','progress','letter'].includes(x.layout);
  const artwork=matchMedia('(prefers-reduced-motion: reduce)').matches?'':'<img class="owl" src="'+imagesRoot+art[x.course&&$('#course').value==='tiếng Anh'?'books':x.art]+'" alt="">';
  view.innerHTML='<div class="paper '+x.layout+'"><div class="mast">duolingo</div>'+
    (top?button:'')+artwork+'<h3>'+escape(heading(x))+'</h3><p>'+escape(message(x))+'</p>'+
    extra(x)+(!top||['return','welcome'].includes(x.layout)?button:'')+
    '<div class="foot">Bản minh họa của Duo Cuna · Dữ liệu mẫu<br>Các nút chỉ mô phỏng hành động trong thư.</div></div>';
}
function render(){
  const x=contentFor(selected);
  const subject=personalize(x.vi);
  $('#subject').textContent=subject;
  $('#recipient').textContent='tới '+($('#name').value.trim()||'Minh')+' · bản mẫu';
  $('#type').textContent=x.cat;
  $('#titlePreview').textContent=subject;
  $('#snippet').textContent=preview(x);
  $('#preheader').hidden=!x.local&&!x.english;
  $('#preheader').textContent=x.local||x.english?preview(x):'';
  $('#copy').textContent='Sao chép';
  $('#asideTitle').textContent=x.local?'Thư cùng chủ đề':'Đối chiếu';
  $('#code').textContent=x.id;
  $('#similar').replaceChildren();
  $('#record').hidden=!!x.local&&!x.related;
  if(x.english){
    $('#asideTitle').textContent='Đối chiếu thư';
    $('#evidence').innerHTML='<b class="tag">'+x.seen+' thư trong bộ 50</b><p lang="'+(english?'vi':'en')+'">'+
      escape(personalize(english?selected.vi:x.original))+'</p><p>'+escape(x.note)+'</p>'+
      '<small>Trích nội dung chính từ thư tiếng Anh. Duo Cuna dịch và dựng lại bố cục. Hình chỉ để minh họa. Tên, lịch và thành tích là dữ liệu mẫu.</small>';
    const variants=bilingual.filter(v=>v.cat===x.cat&&v.id!==x.id&&v.id!==x.related);
    const i=variants.findIndex(v=>v.id>x.id);
    const start=i===-1?0:i;
    $('#similar').innerHTML=variants.slice(start).concat(variants.slice(0,start)).slice(0,3).map(v=>
      '<button data-id="'+v.id+'">'+escape(personalize(contentFor(v).vi))+'</button>').join('');
    $('#record').href='#'+x.related;
    $('#record').textContent='Xem '+x.related+' · '+personalize(contentFor(byId(x.related)).vi)+' →';
    renderView();return;
  }
  if(x.local){
    const like=viMail.filter(v=>v.cat===x.cat&&v!==x);
    const options=like.length?like:viMail.filter(v=>v!==x&&Number(v.id.slice(1))>=32);
    const pos=viMail.indexOf(x);
    const rank=v=>(viMail.indexOf(v)-pos+viMail.length)%viMail.length;
    $('#similar').innerHTML=options.sort((a,b)=>rank(a)-rank(b)).slice(0,3).map(v=>'<button data-id="'+v.id+'">'+escape(personalize(v.vi))+'</button>').join('');
    $('#evidence').innerHTML='<small>Tiêu đề và dòng xem trước theo thư tiếng Việt. Nội dung và số liệu minh họa.</small>';
    if(x.related){
      $('#record').href='#'+x.related;
      $('#record').textContent='Thư quốc tế liên quan · '+x.related+' →';
    }
    renderView();return;
  }
  const viRelated=viMail.find(v=>v.related===x.id);
  if(viRelated)$('#similar').innerHTML='<button data-id="'+viRelated.id+'">Mở bản tiếng Việt · '+escape(personalize(viRelated.vi))+' →</button>';
  const key={E44:'N01',E45:'N02',E42:'N03',E46:'N04',E43:'N05',E41:'N06',E17:'N07',E29:'N08',E28:'H15',E12:'A11',E10:'K01',E18:'A10',E33:'A06',E04:'A22',E47:'H16',E21:'H21',E26:'A23',E52:'H05'}[x.id];
  $('#record').href=key?'cong-dong.html#'+key:'./index.html#'+x.id;
  $('#record').textContent=key?'Đối chiếu thêm · '+key+' →':'Xem ghi chú thư viện →';
  const label=x.pics.length?(x.pics.length===2?'Hai bản thư công khai':'Có ảnh thư công khai'):x.id==='E56'?'Ảnh trong tài liệu · trang 8':x.kind==='Ví dụ thử nghiệm'?'Ví dụ thử nghiệm · chưa xác nhận gửi':'Chỉ đối chiếu tiêu đề';
  $('#evidence').innerHTML='<b class="tag">'+label+'</b><p lang="en">'+escape(x.original)+'</p><p>'+escape(x.note)+'</p>'+
    (!x.pics.length?'<p class="warn">Nội dung dựng lại có thể khác thư thực tế.</p>':'')+
    x.sources.map(href).join('');
  renderView();
}
function choose(id,variant=-1,scroll=false){
  const x=byId(id)||byId('V01');
  selected=x;if(!x.english)english=false;picture=x.pics[variant]?variant:-1;
  if(scroll)showList(false);
  if(x.layout==='daily')$('#streak').value=x.id==='E04'?6:x.id==='E10'?2:x.id==='V23'?5:0;
  inbox();render();bringIntoView();
  const key='#'+x.id+(picture>=0?'-anh'+(picture+1):'');
  if(location.hash!==key)history.replaceState(null,'',key);
  if(scroll&&$('article').getBoundingClientRect().top<0)$('article').scrollIntoView();
}
function openHash(){
  const journal=location.hash.match(/^#thuc-te-([1-6])$/);
  showJournal(!!journal);
  if(journal){openCase(Number(journal[1])-1);return}
  const m=location.hash.match(/^#([EVG]\d\d)(?:-anh([12]))?$/);
  if(!results.some(x=>x.id===m?.[1]))$('#filter').value=$('#q').value='';
  if(m?.[1].startsWith('G')&&!$('#filter').value&&!$('#q').value)$('#filter').value='eml';
  showList(false);
  choose(m?.[1],Number(m?.[2]||0)-1);
}
window.addEventListener('hashchange',openHash);
function mode(v){
  picture=v;renderView();
  history.replaceState(null,'','#'+selected.id+(v<0?'':'-anh'+(v+1)));
}
function filter(){
  inbox();
  if(results.length&&!results.includes(selected))choose(results[0].id);
  $('#list').scrollTop=0;
}
$('#shortcuts').onclick=e=>{
  const b=e.target.closest('button[data-set]');if(!b)return;
  showJournal(false);showList(false);
  $('#q').value='';$('#filter').value=b.dataset.set;
  inbox();choose(results[0].id);$('#list').scrollTop=0;
};
$('#similar').onclick=e=>{
  const id=e.target.closest('button')?.dataset.id;if(!id)return;
  if(!results.some(x=>x.id===id))$('#filter').value=$('#q').value='';
  choose(id,-1,true);$('article').scrollIntoView();
};
for(const id of ['#away','#run','#course'])$(id).oninput=()=>{inbox();render()};
$('#copy').onclick=async()=>{
  const x=contentFor(selected);
  const data=[personalize(x.vi),...(x.preview?[preview(x)]:[]),'',heading(x),message(x),'',x.action].join('\n');
  try{
    await navigator.clipboard.writeText(data);
    if(selected.id===x.id&&contentFor(selected).vi===x.vi)$('#copy').textContent='Đã chép';
  }catch{
    const box=document.createElement('dialog');
    box.innerHTML='<form method="dialog"><h2>Nội dung thư</h2><textarea aria-label="Nội dung thư" readonly rows="10"></textarea><button>Đóng</button></form>';
    const area=box.querySelector('textarea');area.value=data;
    box.onclose=()=>box.remove();document.body.append(box);box.showModal();area.select();
  }
};
$('#q').oninput=filter;
$('#filter').onchange=filter;
$('#reset').onclick=()=>{$('#q').value=$('#filter').value='';filter()};
$('#series').onclick=()=>{
  if(!$('#journal').hidden){showJournal(false);$('#filter').value=''}
  const start=$('#filter').value!=='series';
  $('#filter').value=start?'series':'';
  $('#q').value='';
  choose(start?series[0]:selected.id,start&&picture>=0?0:-1);
  showList(false);
};
for(const sel of ['#list','#days'])$(sel).onclick=e=>{
  const id=e.target.closest('button')?.dataset.id;
  if(id)choose(id,picture>=0?0:-1,true);
};
$('#prev').onclick=()=>choose(results[results.indexOf(selected)-1].id,picture>=0?0:-1,true);
$('#next').onclick=()=>choose(results[results.indexOf(selected)+1].id,picture>=0?0:-1,true);
$('#browse').onclick=()=>{
  const open=!$('#inbox').classList.contains('open');
  showList(open);
  if(open){$('#inbox').scrollIntoView();bringIntoView()}
};
function setLanguage(en){english=en;inbox();render();bringIntoView()}
$('#vi').onclick=()=>selected.english?setLanguage(false):mode(-1);
$('#en').onclick=()=>setLanguage(true);
$('#editions').onclick=e=>{
  const id=e.target.closest('button')?.dataset.id;
  if(!id)return;
  if(!results.some(v=>v.id===id))$('#filter').value=$('#q').value='';
  choose(id);
};
$('#photo').onclick=()=>mode(0);
$('#variants').onclick=e=>{const v=e.target.closest('button')?.dataset.v;if(v!==undefined)mode(Number(v))};
$('#name').oninput=()=>{inbox();render()};
$('#streak').oninput=()=>{renderView();$('#copy').textContent='Sao chép'};
$('#alert').onclick=()=>{mode(-1);$('article').scrollIntoView();($('#vi').offsetParent?$('#vi'):$('#copy')).focus({preventScroll:true})};
$('#view').onclick=e=>{
  if(!e.target.closest('.cta'))return;
  const d=document.createElement('dialog');
  d.innerHTML='<form method="dialog"><small>ĐÍCH ĐẾN MÔ PHỎNG</small><h2>'+escape(e.target.closest('.cta').textContent)+'</h2><p>'+escape(selected.local||selected.english?message(contentFor(selected)):selected.note)+'</p><p>Bản mẫu dừng ở đây. Không có dữ liệu nào được gửi tới Duolingo.</p><button>Quay lại thư</button></form>';
  d.onclose=()=>d.remove();document.body.append(d);d.showModal();
};


const cases=window.CASES;
let caseIndex=0;
function showJournal(active){
  $('#journal').hidden=!active;
  $('#shortcuts').hidden=active;
  $('.workspace').hidden=active;
  $('#timeline').hidden=active||$('#filter').value!=='series';
  $('#real').setAttribute('aria-pressed',String(active));
  $('#real').textContent=active?'← Hộp thư mẫu':'Ảnh chụp Gmail · 6';
  if(active)$('#series').innerHTML='Xem chuỗi 8 ngày →';
}
function openCase(i){
  const c=cases[i];caseIndex=i;
  $('#caseTabs').innerHTML=cases.map((v,j)=>'<button data-case="'+j+'" aria-pressed="'+(i===j)+'">'+v.tab+'</button>').join('');
  $('#before').disabled=i===0;$('#after').disabled=i===cases.length-1;
  $('#caseNumber').textContent='GMAIL  /  0'+(i+1)+'  ·  '+c.tab.toUpperCase();
  $('#caseTitle').textContent=c.title;
  const [subject,preview]=[
    ['Chào bạn, mình là Duo!', 'Thử một bài mỗi ngày trong bảy ngày. Mình đã chuẩn bị kế hoạch đầu tiên cho bạn rồi.'],
    ['Đến giờ luyện tiếng Swahili rồi!', 'Bạn còn nhớ cách chào hôm qua không? Cùng Duo ôn lại một câu nhé.'],
    ['Bạn có vài phút cho tiếng Swahili chứ?', 'Duo đây. Mở bài hôm nay và thử nói thêm một câu nào.'],
    ['Chuỗi của bạn được cứu rồi! 🧊', 'Hôm qua bạn lỡ một ngày. Một lượt bảo vệ đã được dùng để giữ nguyên chuỗi của bạn.'],
    ['Bạn đã hoàn thành tuần đầu tiên!', 'Bạn học 1 trong 7 ngày. Xem lại ngày đã học và ngày được bảo vệ nhé.'],
    ['Tuần này Duo nhớ bạn lắm', 'Bảy ngày vừa rồi hơi bận nhỉ? Mình quay lại bằng một bài ngắn thôi.']
  ][i];
  $('#caseSubject').textContent=subject;
  $('#caseBody').textContent=preview;
  $('#caseDesc').textContent=c.desc;
  $('#casePattern').textContent=c.pattern;
  $('#related').textContent='Mở mẫu Việt cùng chủ đề · '+c.related+' →';
  $('#caseCredit').innerHTML='Ảnh từ iDevie · <a href="'+c.src+'" rel="noreferrer" target="_blank">Xem kích thước gốc ↗</a>';
  const box=document.createElement('div');
  $('#caseImage').replaceChildren(box);
  box.textContent='Đang tải ảnh…';
  const img=new Image(c.w,c.h);
  img.alt=c.title+'. '+c.desc;img.referrerPolicy='no-referrer';
  img.onload=()=>box.replaceChildren(img);
  img.onerror=()=>{box.textContent='Cần kết nối mạng và truy cập được kho ảnh để xem. Bạn vẫn có thể đọc phần phân tích hoặc mở bản tiếng Việt.'};
  img.src=c.src;
  history.replaceState(null,'','#thuc-te-'+(i+1));
}
function leaveJournal(id){
  showJournal(false);
  if(id){$('#filter').value='';$('#q').value=''}
  choose(id||selected?.id||'V01',id?-1:picture);
  window.scrollTo(0,0);
}
$('#caseTabs').onclick=e=>{const i=e.target.closest('button')?.dataset.case;if(i!==undefined)openCase(Number(i))};
$('#before').onclick=()=>openCase(caseIndex-1);
$('#after').onclick=()=>openCase(caseIndex+1);
$('#related').onclick=()=>leaveJournal(cases[caseIndex].related);

$('#real').onclick=()=>{
  if(!$('#journal').hidden){leaveJournal();return}
  showJournal(true);openCase(caseIndex);
};
openHash();
