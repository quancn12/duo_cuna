'use strict';
// Vietnamese subject and preheader examples. Body copy, illustrations and numeric fields are illustrative.
window.VIET_MAILS = (() => {
  const items=[];
  function add(id,cat,art,vi,preview,heading,body,opts={}){
    items.push({id:'V'+id,cat,art,vi,preview,heading,body,layout:'letter',action:'Học ngay',...opts});
  }
  const plea='Năn nỉ';
  add('01',plea,'heart','Cầu xin bạn… 🙏','Tớ làm trâu làm ngựa cũng được, chỉ cần bạn vào học…','Học đi mà','Xin đừng làm con tim tớ thổn thức nữa.',{related:'E44',action:'Học một bài'});
  add('02',plea,'butterfly','Có phải tớ đã quá nặng lời không? 🫠','Liệu tớ có còn được gặp bạn?','Chào, tớ là cú Duo.','Đúng, lại là tớ đây. Vẫn nơi đây, miệt mài nhắc bạn học.',{related:'E50'});
  add('03',plea,'whistle','Duo sẽ đợi bạn đến già… 🫠','Đã {nghỉ} ngày bạn chưa học bài…','Tớ vẫn đang đợi đây…','Đã {nghỉ} ngày kể từ bài học cuối của bạn. Trong lúc đó, những người học khác đã hoàn thành trung bình 16 bài. Cùng bắt nhịp lại nhé?',{layout:'waiting',action:'Học tiếp',related:'E25'});
  add('04',plea,'butterfly','Học một bài ngắn tí xíu như này thôi cũng được 🤏','Nể tình bạn cũ đi mà…','Chăm học thành tài!','Hãy học một bài đi mà!',{related:'E45',action:'Học một bài ngắn'});
  add('05',plea,'cool','Lời nhắc nhẹ nhàng tình cảm từ Duo','Cú đang cố tiết chế đấy…','HỌC BÀI HÔM NAY ĐI MÀ!!!','Phong cách nhẹ nhàng không hợp thời nữa rồi.',{related:'E41'});
  add('06',plea,'heart','💔 {tên} à, người ta nói xa mặt cách lòng…','Hâm nóng lại tình bạn thôi…','Hôm nay bạn vẫn chưa vào học đâu đấy.','Mau vào học luôn nhé?',{related:'E33'});
  add('07',plea,'books','🙏 Giúp tớ chính là giúp chính bạn đó.','Ai sẽ làm mấy bài học này đây nhỉ?','Chỉ một bài tiếng Anh thôi mà!','Mỗi ngày học một chút, bạn sẽ nhớ được nhiều hơn đấy.');
  add('08',plea,'whistle','Tớ biết bạn chưa quên tớ đâu','Tớ thì không bao giờ quên bạn cả {tên} à…','Còn bài học của mình thì sao?','Phải học mới tiến bộ được chứ. Vào học với tớ một chút đi!');
  add('09',plea,'heart','🔇 Những nhắc nhở này có vẻ không hiệu quả','Từ nay chúng tôi sẽ tạm dừng nhắc bạn.','Có lẽ tại Duo mạnh mẽ, nên là bạn không muốn vỗ về?','Duo sẽ tạm dừng nhắc học. Khi nào bạn sẵn sàng, bài học vẫn chờ bạn ở đây.',{action:'Quay lại học',related:'E17'});
  const daily='Nhắc học';
  add('10',daily,'globe','🌎 Trái Đất gọi {tên}?','A lô có ai ở đó không?','Bạn đang ở hành tinh nào vậy?','Đang ở hành tinh nào thì cũng về học tiếng Anh một chút rồi hẵng đi.');
  add('11',daily,'music','A lô {tên} ơi? Máy bạn hỏng à?','🎤 A lô, a lô 1 2 3 4…','Định hỏi thăm bạn chút thôi.','Đừng quên học bài nha!');
  add('12',daily,'star','Bạn đang chờ tín hiệu từ vũ trụ. Thì đây. Chính là email này.','Tới giờ học rồi…','Tín hiệu đã đến rồi đấy!','Mở một bài tiếng Anh và học cùng Duo nào.');
  add('13',daily,'chess','👀 Hmm. Khá đấy.','Chẳng có bài học nào?','Hôm nay bạn chưa học {môn} đấy.','Một bài ngắn thôi cũng được. Tớ đợi bạn đi nước đầu tiên nhé!',{course:true});
  add('14',daily,'books','Khóa Tiếng Anh của bạn không làm bài thay bạn được đâu.','Hãy dành thời gian để học ngay nhé.','Có công mài sắt có ngày nên kim.','Cùng giữ nhịp học tiếng Anh mỗi ngày nhé!');
  add('15',daily,'whistle','⏰ {tên} ơi, mấy giờ rồi nhỉ?','Học đi bạn ơi.','Giờ học tiếng Anh chứ còn gì nữa!','Chỉ cần vài phút để hoàn thành bài học hôm nay.',{layout:'daily'});
  add('16',daily,'books','⏰ {tên}, bạn có 3 phút chứ?','Chỉ một bài học sẽ tạo ra khác biệt lớn!','3 phút học tiếng Trung nhé?','Một bài học ngắn đang chờ bạn. Mình luyện thêm một câu nào!',{layout:'daily',related:'E43'});
  add('17',daily,'cheer','Xin chào {tên}, đây là nhắc nhở học tiếng Anh hằng ngày của bạn!','Dành 3 phút để tiến bộ mỗi ngày.','Cùng học ngay hôm nay!','Chỉ một bài học nhỏ cũng có thể tạo ra khác biệt lớn.',{layout:'daily',related:'E10'});
  for(const [id,lang] of [['18','tiếng Anh'],['19','tiếng Trung']]){
    add(id,'Ôn tập','potion','Các kỹ năng '+lang+' của bạn đang mốc lên rồi kìa 🤢','Ôn luyện lại ngay với một bài học.','Đã 4 ngày rồi đấy!','Ôn lại '+lang+' một chút hôm nay để những gì bạn đã học không bị mốc xanh nhé.',{action:'Ôn luyện ngay',related:'E51'});
  }
  const fire='Giữ chuỗi';
  add('20',fire,'freeze','❌ Đã hết Streak Freeze!','Đừng để tuột mất chuỗi {chuỗi} ngày streak.','Bạn đã hết lượt bảo vệ chuỗi!','Hoàn thành một bài ngay hôm nay để giữ chuỗi {chuỗi} ngày của bạn.',{layout:'freeze',action:'Giữ chuỗi'});
  add('21',fire,'streak','🥺 Đã 3 ngày rồi…','Nhưng chuỗi {chuỗi} ngày streak của bạn vẫn còn nguyên!','Chuỗi của bạn đang được đóng băng.','Quay lại học ngay hôm nay để giữ chuỗi {chuỗi} ngày nhé!',{layout:'freeze',action:'Học để giữ chuỗi'});
  add('22',fire,'books','{tên} ơi, bạn đã tiến xa tới tận đây rồi!','Đừng dừng lại lúc nàyyyy…','Ôn một chút cho đỡ quên nhé?','Đừng để kiến thức của mình bị mốc xanh. Cùng ôn lại một bài nào!',{action:'Ôn lại bài'});
  add('23',fire,'flame','{tên} ơi, hãy giữ vững phong độ nhé! 🔥','Dừng ở đâu học tiếp ở đấy…','Bài kế tiếp đã sẵn sàng!','Mọi thứ đã đủ rồi. Chỉ còn đợi bạn thôi.',{layout:'daily',action:'Học tiếp'});
  const summary='Hãy cùng xem dữ liệu học tập của bạn nhé.';
  function week(id,art,vi,preview,heading,body,stats,related='E18'){
    add(id,'Báo cáo tuần',art,vi,preview,heading,body,{layout:'progress',stats,related,action:'Xem tiến độ'});
  }
  week('24','whistle','🎲 Chúc mừng {tên}, bạn có phong độ thất thường một cách phi thường',summary,'Tuần tới bạn sẽ học nhiều hơn chứ?','Có tuần bạn học liền một mạch, có tuần Duo chỉ được gặp bạn một lần. Mình thử học đều hơn nhé?',[9,1,5]);
  week('25','star','{tên} à! Một chỉ số học tập của bạn đang có sự cải thiện 📈','Bạn đang học nghiêm túc và kết quả thì khỏi phải nói!','Bạn làm được nhiều bài hơn rồi!','Tuần này bạn hoàn thành 12 bài, nhiều hơn 4 bài so với tuần trước.',[6,8,12],'E28');
  week('26','sad','😬 {tên} à, thành tích tuần này của bạn có vẻ hơi đuối',summary,'Tuần vừa rồi bận quá nhỉ?','Duo tin là bạn có thể học nhiều hơn. Hôm nay mình bắt đầu lại bằng một bài ngắn nhé.',[10,8,2]);
  week('27','books','🫣 {tên} ơi, những người khác đã hoàn thành nhiều bài học hơn bạn','Tuần này bạn có thể đuổi kịp không nhỉ?','Cùng đuổi kịp nào!','Bạn hoàn thành 5 bài trong tuần này. Những người học khác hoàn thành trung bình 8 bài.',[3,4,5]);
  week('28','heart','{tên} à, tuần sau hãy cố gắng hơn nhé!',summary,'Tuần mới, khởi đầu mới!','Một bài học hôm nay là đủ để bắt đầu một chuỗi mới. Bạn thử nhé?',[6,3,0]);
  week('29','cool','{tên}. Tiếng Anh ư? Chuyện nhỏ ✔️',summary,'Bạn học vào guồng rồi đấy!','Từng bài học nhỏ đang làm nên một tuần tuyệt vời. Hãy giữ phong độ nhé.',[4,7,11],'E12');
  week('30','sad','🙁 {tên}, lần này những người học khác đã làm tốt hơn bạn…','Tuần này tập trung hết sức nhé!','Tuần này bạn kiếm được 90 XP.','Những người học khác đạt trung bình 120 XP. Bạn sẽ vượt mốc này vào tuần sau chứ?',[70,100,90]);
  week('31','flame','💪 {tên}, dữ liệu học tiếng Anh của bạn vẫn đẹp lắm',summary,'Chuỗi ngày học lại dài thêm!','Bạn đã học đủ bảy ngày trong tuần này. Tuần sau mình lại gặp nhau mỗi ngày nhé.',[7,9,13],'E12');
  add('32','Bắt đầu','cheer','💚 👋 Duolingo rất vui được chào đón bạn! Cùng học thôi!','Cách học tiếng Anh đảm bảo hiệu quả hơn.','Chào mừng {tên} đến với Duolingo!','Bắt đầu với một bài mỗi ngày. Thử xem bạn có thể học liên tiếp bảy ngày không nhé!',{layout:'welcome',action:'Bắt đầu học',related:'E47'});
  add('33','Thành viên','star','Super Duolingo rất vui được chào đón bạn!','Cảm ơn bạn đã đăng ký Super Duolingo!','Chào mừng bạn đến với Super!','Cùng khám phá những quyền lợi mới và tiếp tục học với Duo nhé.',{layout:'plus',related:'E02',action:'Khám phá Super'});
  add('34','Tổng kết năm','cool','🎉 Công bố Tổng kết học tập!','Duo làm tính xong cả rồi…','Cùng nhìn lại năm vừa qua!','Bạn đã đi được bao xa? Mở Duolingo để xem hành trình học tập của mình.',{layout:'annual',related:'E07',action:'Xem tổng kết'});
  add('35','Sự kiện','winter','⛄ 🏂 Trình làng trang phục mùa đông!!!','Vào mùa là lên đồ…','Bộ sưu tập mùa đông đã đến!','Hoàn thành bài học, sưu tầm từng mảnh ghép và mở khóa trang phục mùa đông cho ảnh đại diện của bạn.',{layout:'winter',action:'Thu thập mảnh ghép'});
  return items;
})();
