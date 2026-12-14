'use strict';
(()=>{
  const texts=[
 [
  "abandoned",
  "bị bỏ rơi",
  "abandoned"
 ],
 [
  "ahhhh_name",
  "Ối {tên} ơii!",
  "AHHHH {tên}!"
 ],
 [
  "ahhhhhhh",
  "Áaaaaaaaaaa!",
  "AHHHHHHH!"
 ],
 [
  "betrayal",
  "Đồ phản bội!",
  "Betrayal!"
 ],
 [
  "come_back_soon",
  "Nhớ trở lại sớm nhé!",
  "Come back soon!"
 ],
 [
  "come_back_to_course",
  "Hãy trở lại học {môn} đi!",
  "Come back to {môn}!"
 ],
 [
  "come_back_to_duo",
  "Trở về bên Duo đi mà!",
  "Come back to Duo!"
 ],
 [
  "course_now",
  "Học {môn} ngay nhé?",
  "{môn} now?"
 ],
 [
  "do_a_lesson_offline",
  "Học ngoại tuyến!",
  "Do a lesson offline!"
 ],
 [
  "dont_forget_me",
  "Đừng có lơ tui…",
  "Don’t forget me…"
 ],
 [
  "dont_let_it_break",
  "Đừng đánh mất streak!",
  "Don’t let it break!"
 ],
 [
  "duo_dreams_of_course",
  "Duo đang mơ về {môn}…",
  "Duo dreams of {môn}…"
 ],
 [
  "duo_is_bored_without_you",
  "Duo đang buồn vì vắng bạn!",
  "Duo is bored without you!"
 ],
 [
  "duo_misses_you",
  "Cú Duo nhớ bạn!",
  "Duo misses you!"
 ],
 [
  "duo_needs_you",
  "Duo cần bạn!",
  "Duo needs you!"
 ],
 [
  "duos_dreaming_of_you",
  "Duo đang mơ thấy bạn!",
  "Duo’s dreaming of you!"
 ],
 [
  "duos_waiting",
  "Duo đang đợi nè!",
  "Duo’s waiting!"
 ],
 [
  "dying_to_practice",
  "Thèm học…",
  "Dying to practice…"
 ],
 [
  "early_lesson",
  "Học sớm?",
  "Early lesson?"
 ],
 [
  "extend_your_streak",
  "Nối dài streak!",
  "Extend your streak!"
 ],
 [
  "get_started_early",
  "Mau học nào!",
  "Get started early!"
 ],
 [
  "ghosted_by_you",
  "mòn mỏi vì bạn",
  "ghosted by you"
 ],
 [
  "ghosting_me",
  "Lẽ nào tớ chỉ là hồn ma vô hình?",
  "Ghosting me?"
 ],
 [
  "ghosting_me_learnername",
  "Bạn bơ tớ à {tên}?",
  "Ghosting me, {tên}?"
 ],
 [
  "hello",
  "Có ai đấy không?",
  "Hello?"
 ],
 [
  "i_miss_you",
  "Nhớ bạn lắm rồi…",
  "I miss you…"
 ],
 [
  "i_need_course",
  "Tớ cần {môn}…",
  "I need {môn}…"
 ],
 [
  "i_see_you",
  "Tìm thấy bạn rồi…",
  "I see you…"
 ],
 [
  "i_see_you_learnername",
  "Tớ thấy bạn rồi {tên} ạ…",
  "I see you {tên}…"
 ],
 [
  "ignoring_course",
  "Không màng học {môn} nữa sao?",
  "Ignoring {môn}?"
 ],
 [
  "ignoring_course_name",
  "Bạn không màng học {môn} nữa à {tên}?",
  "Ignoring {môn}, {tên}?"
 ],
 [
  "ignoring_me",
  "Bơ tui à?",
  "Ignoring me?"
 ],
 [
  "im_begging_you",
  "Xin bạn đó…",
  "I’m begging you…"
 ],
 [
  "im_waiting",
  "Đang đợi người…",
  "I’m waiting…"
 ],
 [
  "im_waiting_for_you",
  "Vẫn đang ngóng trông…",
  "I’m waiting for you…"
 ],
 [
  "im_waiting_for_you_name",
  "Tớ vẫn chờ bạn đấy {tên} ạ…",
  "I’m waiting for you, {tên}…"
 ],
 [
  "its_been_years",
  "Đã bao năm trôi qua…",
  "It’s been years…"
 ],
 [
  "its_been_years_learnername",
  "{tên} ơi, lâu gì mà lâu thế",
  "It’s been years, {tên}"
 ],
 [
  "its_cold_learnername",
  "Lạnh quá {tên} ơi…",
  "It’s cold {tên}…"
 ],
 [
  "its_getting_late_1",
  "Sắp trễ rồi!",
  "It’s getting late!"
 ],
 [
  "its_late",
  "Đã quá muộn!",
  "It’s late!"
 ],
 [
  "its_so_cold",
  "Lạnh quá…",
  "It’s so cold…"
 ],
 [
  "keep_it_up",
  "Cố gắng lên!",
  "Keep it up!"
 ],
 [
  "last_chance_3",
  "Cơ hội cuối cùng!",
  "Last chance!"
 ],
 [
  "late_night_lesson",
  "Học khuya?",
  "Late night lesson?"
 ],
 [
  "learnername_come_back_to_course",
  "{tên} ơi, hãy trở lại học {môn} đi!",
  "{tên}, come back to {môn}!"
 ],
 [
  "learnername_i_need_course",
  "{tên} ơi, cho tớ chút {môn}…",
  "{tên}, I need {môn}…"
 ],
 [
  "learnername_im_begging_you",
  "{tên} ơi, xin bạn đấy",
  "{tên}, I’m begging you"
 ],
 [
  "learnername_no_streak_freezes_left",
  "{tên} ơi! Bạn hết streak freeze rồi!",
  "{tên}! No streak freezes left!"
 ],
 [
  "learnername_unfreeze",
  "{tên} ơi phá băng cho tớ!",
  "{tên}! Unfreeze!"
 ],
 [
  "learning_time",
  "Học đi chứ nhỉ?",
  "Learning time?"
 ],
 [
  "lets_get_started",
  "Cùng bắt đầu nào!",
  "Let’s get started!"
 ],
 [
  "milestone_achieved",
  "Đã đạt mốc mục tiêu!",
  "Milestone achieved!"
 ],
 [
  "miss_you_already",
  "Nhớ bạn quá à!",
  "Miss you already!"
 ],
 [
  "missing_you",
  "nhớ bạn",
  "missing you"
 ],
 [
  "n3_minutes_of_course",
  "Học {môn} 3 phút nhé?",
  "3 minutes of {môn}?"
 ],
 [
  "n3_minutes_of_learning",
  "Vào học 3 phút được hông?",
  "3 minutes of learning?"
 ],
 [
  "name",
  "{tên} ới ời ơiii",
  "{tên}???"
 ],
 [
  "name_2",
  "{tên} ơi?",
  "{tên}?"
 ],
 [
  "name_3",
  "{tên} ơi…",
  "{tên}…"
 ],
 [
  "name_4",
  "{tên}.",
  "{tên}."
 ],
 [
  "name_its_late",
  "{tên}! Muộn rồi!",
  "{tên}! It’s late!"
 ],
 [
  "name_noooo",
  "{tên}, HUHU!",
  "{tên} NOOOO!"
 ],
 [
  "name_practice",
  "{tên}! Học nhé?",
  "{tên}! Practice?"
 ],
 [
  "no_more_course",
  "Bạn không học {môn} nữa à?",
  "No more {môn}?"
 ],
 [
  "no_streak_freezes",
  "Hết streak freeze!",
  "No streak freezes!"
 ],
 [
  "nooooo",
  "Khônggggggg!",
  "Nooooo!"
 ],
 [
  "now_or_never",
  "Bây giờ hay không bao giờ!",
  "Now or never!"
 ],
 [
  "please",
  "Xin bạn đấy…",
  "Please…"
 ],
 [
  "please_1",
  "Làm ơn…",
  "Please…"
 ],
 [
  "please_name",
  "Xin bạn đấy {tên} ơi…",
  "Please {tên}…"
 ],
 [
  "please_practice",
  "Học đi mà!",
  "Please practice!"
 ],
 [
  "practice_time",
  "Tới lúc luyện tập rồi nhỉ?",
  "Practice time?"
 ],
 [
  "practice_today",
  "Học đi mà?",
  "Practice today?"
 ],
 [
  "question_marks",
  "???",
  "???"
 ],
 [
  "ready_to_come_back",
  "Trở lại học đi chứ nhỉ?",
  "Ready to come back?"
 ],
 [
  "ready_to_start_learning",
  "Sẵn sàng học chưa bạn ơi?",
  "Ready to start learning?"
 ],
 [
  "remember_your_powers",
  "Đánh thức nội lực trong bạn!",
  "Remember your powers!"
 ],
 [
  "repair_your_streak",
  "Khôi phục streak!",
  "Repair your streak!"
 ],
 [
  "revive_your_learning_habit",
  "Khôi phục thói quen học tập!",
  "Revive your learning habit!"
 ],
 [
  "save_your_streak",
  "Giữ streak nào bạn ơi!",
  "Save your streak!"
 ],
 [
  "see_you_again",
  "Hẹn gặp lại?",
  "See you again?"
 ],
 [
  "see_you_later",
  "Hẹn gặp lại bạn nhé!",
  "See you later!"
 ],
 [
  "since_last_lesson",
  "từ lần học cuối của bạn",
  "since last lesson"
 ],
 [
  "since_you_left_me",
  "từ ngày bạn rời xa",
  "since you left me"
 ],
 [
  "start_a_lesson_1",
  "Bắt đầu bài học!",
  "Start a lesson!"
 ],
 [
  "streaks_in_danger",
  "Streak đang gặp nguy!",
  "Streak’s in danger!"
 ],
 [
  "tap_to_revive",
  "Hãy nhấn để hồi sinh!",
  "Tap to revive!"
 ],
 [
  "this_widget_isnt_working",
  "Widget này hổng ăn thua nhỉ…",
  "This widget isn’t working…"
 ],
 [
  "till_next_time",
  "Hẹn sớm gặp lại!",
  "Till next time!"
 ],
 [
  "time_to_practice",
  "Đến lúc luyện tập rồi!",
  "Time to practice!"
 ],
 [
  "times_almost_up",
  "Sắp hết thời gian rồi!",
  "Time’s almost up!"
 ],
 [
  "times_up_name",
  "Nhanh {tên} ơi",
  "Time’s up {tên}!"
 ],
 [
  "try_chess",
  "Cờ vua không bạn?",
  "Try Chess!"
 ],
 [
  "unfreeze_your_streak",
  "Tan băng streak!",
  "Unfreeze your streak!"
 ],
 [
  "waiting_for_you",
  "chờ bạn",
  "waiting for you"
 ],
 [
  "wake_duo_up_with_a_lesson",
  "Học một bài để giúp Duo tỉnh táo nào!",
  "Wake Duo up with a lesson!"
 ],
 [
  "way_to_go",
  "Tiến lên nào!",
  "Way to go!"
 ],
 [
  "without_course",
  "nghỉ học {môn}",
  "without {môn}"
 ],
 [
  "without_you",
  "không có bạn",
  "without you"
 ],
 [
  "you_came_back",
  "Bạn đã trở về!",
  "You came back!"
 ],
 [
  "youre_logged_out_1",
  "Bạn đã đăng xuất!",
  "You’re logged out!"
 ],
 [
  "youve_got_energy",
  "Bạn đã có thêm năng lượng!",
  "You’ve got energy!"
 ],
 [
  "zero_freezes_left",
  "Còn lại 0 streak freeze!",
  "Zero freezes left!"
 ]
];
  const priority=['im_begging_you','learnername_im_begging_you','please_practice','please_name','come_back_to_duo','please','please_1','practice_today','learnername_come_back_to_course','i_miss_you','duos_waiting','no_streak_freezes'];
  const rank=([k])=>priority.includes(k)?priority.indexOf(k):priority.length;
  texts.sort((a,b)=>rank(a)-rank(b));
  const get=id=>document.getElementById('wg-'+id);
  const plain=s=>s.normalize('NFD').replace(/\p{M}/gu,'').toLowerCase().replaceAll('đ','d');
  const courses=['English','Chinese','Japanese','French'];
  const show=(s,en=false)=>s.replaceAll('{môn}',en?courses[get('lang').selectedIndex]:get('lang').value.toLowerCase())
    .replaceAll('{tên}',()=>get('name').value.trim()||'Minh');
  const streak=/streak|freeze/;
  const matches={
    all:()=>true,person:([k,v])=>v.includes('{tên}'),course:([k,v])=>v.includes('{môn}'),
    plead:([k])=>/begging|^please|come_back_to_duo/.test(k),
    miss:([k])=>/wait|miss|dream|ghost|without|ignore|ignoring|since_you_left|dont_forget/.test(k),
    streak:([k])=>streak.test(k)
  };
  let group=[],idx=0,loaded=false;
  const root=location.protocol==='file:'?'./':'../';
  const images={heart:'GIF_Rive_bo_sung/duo-tim-dap.gif',time:'GIF_ban_do/duo_whistling.gif',fire:'GIF_phan_ung/streak-ngon-lua.gif',book:'GIF_ban_do/duo_books.gif',star:'GIF_Rive_bo_sung/duo-mat-sao.gif'};
  function draw(focus=false){
    const row=group[idx];
    get('result').hidden=!row;get('clear').hidden=!!row;
    get('prev').disabled=!row||idx===0;get('next').disabled=!row||idx===group.length-1;
    get('count').textContent=row?(idx+1)+' / '+group.length:'Không có kết quả';
    if(!row)return;
    const [key,vi,en]=row;
    get('vi').textContent=show(vi);get('en').textContent=show(en,true);
    get('name-label').hidden=!vi.includes('{tên}');get('lang-label').hidden=!vi.includes('{môn}');
    get('fields').hidden=get('name-label').hidden&&get('lang-label').hidden;
    get('copy').textContent='Sao chép lời nhắc';
    const pic=streak.test(key)?'fire':matches.plead(row)?'heart':matches.miss(row)?'time':vi.includes('{môn}')?'book':'star';
    const img=get('img');
    if(!matchMedia('(prefers-reduced-motion: reduce)').matches&&img.dataset.pic!==pic){
      img.src=root+images[pic];img.dataset.pic=pic;
    }
    get('demo').dataset.tone=pic;
    const list=get('list');
    list.querySelector('[aria-current]')?.removeAttribute('aria-current');
    const active=list.children[idx];active.setAttribute('aria-current','true');
    if(focus){
      const a=active.getBoundingClientRect(),b=list.getBoundingClientRect();
      if(a.top<b.top||a.bottom>b.bottom)list.scrollTop+=a.top-b.top;
    }
  }
  function filter(){
    const q=plain(get('query').value.trim());
    group=texts.filter(row=>matches[get('kind').value](row)&&plain(row.join(' ')+' '+show(row[1])).includes(q));
    idx=0;
    const list=get('list');
    list.replaceChildren(...group.map(([k,v,en],i)=>{
      const el=document.createElement('button'),title=document.createElement('b'),small=document.createElement('small');
      el.dataset.index=i;title.textContent=v;small.textContent=en.replaceAll('{môn}','{course}').replaceAll('{tên}','{name}');
      el.append(title,small);return el;
    }));
    list.scrollTop=0;draw();
  }
  function mount(){
    if(location.hash==='#widget'&&!loaded){loaded=true;filter()}
  }
  get('list').onclick=e=>{
    const b=e.target.closest('button');if(!b)return;
    idx=Number(b.dataset.index);draw(true);
  };
  get('prev').onclick=()=>{if(idx>0){idx--;draw(true)}};
  get('next').onclick=()=>{if(idx+1<group.length){idx++;draw(true)}};
  get('name').oninput=get('lang').onchange=()=>draw();
  get('query').oninput=get('kind').onchange=filter;
  get('clear').onclick=()=>{get('query').value='';get('kind').value='all';filter()};
  get('copy').onclick=async()=>{
    const value=get('vi').textContent;
    try{
      await navigator.clipboard.writeText(value);
      if(value===get('vi').textContent)get('copy').textContent='Đã sao chép';
    }catch{
      const r=document.createRange();r.selectNodeContents(get('vi'));
      const sel=window.getSelection();sel.removeAllRanges();sel.addRange(r);get('copy').textContent='Đã chọn văn bản';
    }
  };
  window.addEventListener('hashchange',mount);mount();
})();
