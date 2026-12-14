# Từ một bài học đến một thư nhắc trong Gmail

**Kết luận ngày 14/12/2026.** Duolingo có ít nhất ba quyết định khác nhau. Hệ thống tính **khi nào cần nhắc**, lọc và xếp hạng **nội dung nào hợp với người học**, rồi chuyển yêu cầu sang **kênh nhận**. Vì vậy không thể khôi phục toàn bộ email bằng cách tìm chữ “reminder” trong mã JavaScript. Có bằng chứng ở từng lớp dưới đây.

[Tra thư và tin nhắn](index.html#thu-vien) · [Nghe đúng và sai](index.html#am-thanh) · [Chọn thử một lời nhắc](index.html#bandit)

## 1. Điều gì xảy ra trước khi Gmail nhận thư?

| Bước | Bằng chứng | Điều còn thiếu |
|---|---|---|
| Người học chọn nhận thư | [settingsPage-8ff5d66d.js](https://d35aaqx5ub95lt.cloudfront.net/js/settingsPage-8ff5d66d.js) khoảng 24.000–26.700 cho thấy tùy chọn nhận email và 24 mốc giờ, quy đổi bằng 60 × giờ. Một thao tác cập nhật `emailEnabled` hoặc `timeInMinutes` trên các mục của `practiceReminderSettings`. | Không thể suy ra cài đặt hoặc múi giờ thật của một học viên từ gói tĩnh. |
| Lập lịch | [Nhóm kỹ thuật Duolingo năm 2025](https://blog.duolingo.com/optimistic-locking/) mô tả dịch vụ comeback tính lịch cho những ngày tiếp theo khi người học hoàn tất bài. Một công việc khác quét các lịch đã tới hạn. | Công thức chính xác tính giờ theo từng người chưa công khai đầy đủ. |
| Hủy khi đã học | [Slide 22–24 trong bài trình bày của Duolingo tại AWS năm 2019](https://d1.awsstatic.com/events/reinvent/2019/Build_high-volume_email_applications_with_Amazon_SES_EUC207.pdf#page=22) nêu yêu cầu hủy nhắc nếu người học hoàn thành bài. Hệ thống nhận sự kiện, cập nhật lịch, chuyển lượt đến hạn vào hàng đợi và xử lý gửi. | Quy tắc này dành cho nhắc học. Thư tổng kết tuần hay báo có người theo dõi có mục đích khác. |
| Chọn nội dung | [Slide 26–28](https://d1.awsstatic.com/events/reinvent/2019/Build_high-volume_email_applications_with_Amazon_SES_EUC207.pdf#page=26) đặt hai tiêu đề tiếng Pháp cạnh nhau rồi mô tả chọn mẫu email bằng bandit. Bài [KDD 2020](https://research.duolingo.com/papers/yancey.kdd20.pdf#page=1) mô tả thuật toán kỹ hơn. | Không đủ bằng chứng rằng mọi email, mọi push và mọi thị trường đều dùng chung một mô hình hiện tại. |
| Chuyển tới hộp thư | [Slide 18–21](https://d1.awsstatic.com/events/reinvent/2019/Build_high-volume_email_applications_with_Amazon_SES_EUC207.pdf#page=18) ghi nhận Amazon SES, hàng đợi có mức ưu tiên và khâu kiểm tra trùng. [Thư báo cáo tuần](https://reallygoodemails.com/emails/good-job-this-week-smiles-davis-your-stats) cũng được kho ghi nhận dùng SES. | Gmail là ví dụ nơi nhận. Không có dữ liệu để khẳng định nhà cung cấp gửi hiện tại cho mọi thư, thư tới tab nào hay bao giờ được đọc. |
| Học sau khi nhận | Nghiên cứu ghi nhận có hoàn thành bài trong hai giờ. Thống kê mở email là một chỉ số riêng. | Một người có thể tự mở ứng dụng, nên chưa thể gán công cho từng thư chỉ nhờ thời điểm. |

**Ví dụ thực tế.** Trong slide 26, Duolingo đặt tiêu đề nêu yêu cầu luyện hằng ngày cạnh câu hỏi người đọc có năm phút hay không. Hai tỷ lệ mở minh họa là 30% và 40%. Không có cỡ mẫu đi kèm trên slide đó để suy ra mức tăng cho các ngôn ngữ khác. [Bản tiếng Nhật](https://reallygoodemails.com/emails/got-5-minutes-time-for-a-tiny-japanese-lesson) cũng dùng lời mời tương tự. Mở thư, bấm nút và làm xong bài là ba sự kiện cần đo độc lập.

**Một ca cần thử.** Giả sử đã hẹn gửi lúc 20 giờ nhưng học sinh vừa làm xong lúc 19 giờ 59. Bản triển khai thử nên đọc lại trạng thái ngay trước khi phát hành, so phiên bản của lịch và bỏ yêu cầu cũ. Đặt khóa theo người, ngày địa phương, loại tin và kênh để tránh gửi lại khi thử lại. Nếu cài đặt chỉ cho phép một kênh, cần ràng buộc thêm ở cấp người nhận. Đây là đề xuất thiết kế. [Bài kỹ thuật 2025](https://blog.duolingo.com/optimistic-locking/) là nguồn cho cách quản lý tranh chấp khi lịch bị cập nhật đồng thời.

## 2. Có những loại thư nào?

| Trường trong mã web | Phạm vi |
| --- | --- |
| `emailAnnouncement` | Tin chung |
| `emailFollow` | Lượt theo dõi mới |
| `emailPass` | Bạn học vượt qua |
| `emailWeeklyProgressReport` | Báo cáo tiến độ cá nhân hằng tuần |
| `emailPromotion` | Khuyến mại |
| `emailResearch` | Khảo sát và nghiên cứu |
| `emailSchoolsAnnouncement` | Tin trường lớp |
| `emailAssignment` | Giao bài |
| `emailAssignmentComplete` | Hoàn thành bài được giao |
| `emailClassroomJoin` | Tham gia lớp |
| `emailClassroomLeave` | Rời lớp |
| `emailWeeklyReport` | Báo cáo tuần cho lớp |
| `emailSchoolsProductUpdate` | Cập nhật sản phẩm trường học |
| `emailSchoolsPromotion` | Ưu đãi trường học |
| `emailSchoolsNewsletter` | Bản tin trường học |
| `practiceReminderSettings` | Nhắc học và giờ gửi |

Sáu trường cá nhân đầu tiên và chín trường liên quan trường lớp đi qua cùng hàm đăng ký trong bản web đã đọc. Phần nhắc học có cấu hình riêng. Có điều kiện hiển thị theo vai trò và quyền. Vì thế danh sách này là kiểm kê công tắc, không phải số mẫu thư. Bản web cũng có lựa chọn [cài đặt thông báo](https://www.duolingo.com/settings/notifications) khi đăng nhập.

**Chứng cứ trong thư viện.** Đọc 36 kết quả của [Really Good Emails](https://reallygoodemails.com/search/emails/duolingo), loại một thư của Pttrns chỉ đề cập Duolingo. Thêm 14 mẫu của [Migma](https://migma.ai/trending/brand/duolingo-us), 9 trang thư [Email Love](https://emaillove.com/authors/duolingo) có liên kết chi tiết đã xác định, hai phiên bản tiêu đề [AWS](https://d1.awsstatic.com/events/reinvent/2019/Build_high-volume_email_applications_with_Amazon_SES_EUC207.pdf#page=26) và một [ảnh thông báo Gmail](https://assets.nextleap.app/submissions/DuoLingo_Notifications-3c38ad75-1c24-4e48-b526-6649ccade281.pdf#page=8). Tổng cộng 61 ghi nhận. Năm ghi nhận phụ có tiêu đề trùng sau khi chuẩn hóa được nối vào mục tương ứng. Còn 56 mục email, trong đó có một nhãn thiết kế. Không khẳng định 56 mẫu máy chủ khác nhau. Đổi riêng ngôn ngữ học hoặc cách gọi tên cũng có thể tạo thêm một biến thể.

Tiêu đề thư trong kho được rút gọn hoặc thay tên bằng `{name}` và `{friend}` nếu cần. Đây là ký hiệu của thư viện. Một số dấu câu hoặc biểu tượng cảm xúc ở nguồn không rõ đã được bỏ. Ngày ghi là ngày kho lưu hoặc công bố. Phần tiếng Việt tóm ý và hành động gợi ý do người biên soạn viết lại. Mở liên kết của từng mục để xem đầy đủ bản lưu.

**Các mẫu thông báo.** 41 mục gồm 6 ví dụ trong [hình 1 và bảng 1](https://research.duolingo.com/papers/yancey.kdd20.pdf#page=1), 14 ví dụ ghi nhận qua ảnh gồm [bộ thứ nhất](https://assets.nextleap.app/submissions/DuoLingo_Notifications-3c38ad75-1c24-4e48-b526-6649ccade281.pdf#page=8) và [bộ thứ hai](https://assets.nextleap.app/submissions/DuolingoAppNotificationTeardownLIP-1-9ecf0d2d-2603-414a-a3b3-2bcd156fc9b6.pdf#page=7), 2 lời nhắc do người học [kể lại tại Việt Nam](https://vnexpress.net/su-deo-bam-cua-cu-xanh-cuc-suc-tren-ung-dung-duolingo-4774263.html), 18 ví dụ [minh họa bên thứ ba](https://duolingo.deconstructoroffun.com/mechanics/notifications) và một chuỗi từ ứng dụng. Có các biến thể cùng ý. Không dùng ảnh dựng như bằng chứng về tần suất gửi thật. Duolingo có xác nhận riêng tính năng [nhắc bạn giữ chuỗi đôi](https://blog.duolingo.com/friend-streak/).

<a id="am"></a>

## 3. Khi nào phát tiếng đúng hoặc sai?

| Phản hồi | MP3 trên web | Mức âm trong mã | Thời lượng giải mã | Tương quan với Android |
|---|---|---|---|---|
| Đúng | [CORRECT](https://d35aaqx5ub95lt.cloudfront.net/sounds/37d8f0b39dcfe63872192c89653a93f6.mp3) | 0,35 | 1.166,2 ms | 0,99935 |
| Sai | [INCORRECT](https://d35aaqx5ub95lt.cloudfront.net/sounds/f0b6ab4396d5891241ef4ca73b4de13a.mp3) | 0,35 | 1.039,7 ms | 0,99903 |

1. **Gắn nhãn.** [app-5dda4998.js](https://d35aaqx5ub95lt.cloudfront.net/js/app-5dda4998.js) mô-đun 750 ở gần ký tự 487.870–489.300 ghép biến chứa URL với tên và âm lượng. Danh mục có tám mục. `PASSED` và `FAILED` là hai tệp riêng. Không thay chúng cho âm của từng câu. Trong cùng mô-đun khoảng 491.900, hàm phát kiểm tra `enableSoundEffects` với các URL hiệu ứng. Có logic theo dõi âm bắt buộc nghe và tùy chọn phát chồng.
2. **Gọi phát.** [1240-da440f5d.js](https://d35aaqx5ub95lt.cloudfront.net/js/1240-da440f5d.js) khoảng 244.300–245.000, nhánh `onRadioExerciseGrading` phân biệt hai phản hồi, cho phép phát chồng, và nhánh sai gắn hàm khi âm kết thúc. Gần 291.300 là các lời gọi nạp âm cho phiên. Đọc thêm [1560-ec235e7c.js](https://d35aaqx5ub95lt.cloudfront.net/js/1560-ec235e7c.js) khoảng 4.900, có nhánh chọn CORRECT, INCORRECT hoặc TEST. [1469-4576abcd.js](https://d35aaqx5ub95lt.cloudfront.net/js/1469-4576abcd.js) khoảng 6.900 có điều kiện riêng, trong đó có việc loại một số trường hợp ghép cặp. Không khái quát một nhánh cho toàn bộ câu hỏi.
3. **So tín hiệu.** Giải mã các MP3 về PCM 16 bit 44.100 Hz bằng libsndfile, lấy trung bình hai kênh web rồi tính hệ số tương quan Pearson với kênh đơn Android ở cùng vị trí mẫu. Bản đúng có 51.428 khung âm, bản sai 45.851. Hai cặp rất giống nhau về tín hiệu, khác mã băm và số kênh. Thời lượng tệp không cho biết mất bao lâu từ khi chạm tới khi loa phát tiếng.
4. **Kiểm tra trình duyệt.** Chrome giải mã được cả 57 tệp, gồm 8 tệp web và 49 tệp Android. Dạng sóng minh họa biên độ cực đại của kênh đầu theo 84 khoảng, nén độ cao bằng căn bậc hai. Nút tắt mức âm web đưa trình nghe thử về hệ số 1. Hệ số Android khi phát thử là 1 vì chưa có đủ dữ liệu cho từng nhánh.

**Riêng âm thông báo.** Trong `classes5.dex`, `NotificationSound` tại `0x7952c8` có bốn tên **RIGHT_ANSWER, TONGUE_WOBBLE, WOBBLE_DING, STRANGER_DING**. Có tài nguyên trùng tên trong `res/raw`. Vì thế bản đúng Android cũng xuất hiện khi lọc nhóm Thông báo. Đây vẫn là một tệp. Chưa biết mẫu nào được máy chủ gắn âm nào, và hệ điều hành có thể áp dụng thiết lập riêng.

[Thử nghe](index.html#am-thanh) · [Tải danh sách có SHA-256](am-thanh.csv)

<a id="android"></a>

## 4. Tìm được gì ở ứng dụng Android?

[REA](https://github.com/morluto/rea) kiểm kê gói Android 6.108.3, báo 79.883 lớp và 18.187 tài nguyên. Kiểm tra thêm bảng chuỗi Android và các tham chiếu hằng trong khối khởi tạo tĩnh của lớp DEX. Tên định danh không đồng nghĩa có một thông báo được gửi cho mỗi tên.

- `DeepLinkHandler$EmailType` trong `classes2.dex`, `0x277bf0`, có `PRACTICE_REMINDER` và `STREAK_EARNBACK`. Đây là đường xử lý liên kết thư trong lớp này. Các thư không dẫn đến hai nhánh ấy vẫn có thể tồn tại.
- `NotificationSetting` trong `classes5.dex` chứa 18 tùy chọn. Tên của chúng nằm trong [dữ liệu kỹ thuật](bang-chung.json). Có cả báo cáo tiến độ, nhắc SMS và lời mời từ bạn.
- `notification_practice_title` và `notification_practice_body` đều có 34 dòng tài nguyên theo cấu hình gồm bản mặc định. Bản tiếng Việt có tiêu đề “Đến lúc luyện tập rồi” và phần thân dùng biến tên ngôn ngữ. Chuỗi cục bộ này chưa xác định nguồn của từng tin gửi từ xa.

### 67 tên trong NotificationType

Dưới đây là các định danh chữ hoa trong hàm khởi tạo ở `classes2.dex`, vị trí `0x212fe4`. Cột cuối đếm đơn vị mã 16 bit từ đầu luồng lệnh. Một số định danh như PRELOAD, PREFETCH và REMOVE_AND_RESEND_NOTIFICATION mô tả thao tác kỹ thuật, nên không tính vào 41 mục thông báo đã có nội dung.

| Tên trong NotificationType | Diễn giải từ tên | Vị trí DEX |
| --- | --- | --- |
| `DEFAULT` | Mặc định | 5 |
| `ABANDONED_CART_BASICS` | Dừng ở bài cơ bản | 17 |
| `ABANDONED_CART_PLACEMENT` | Dừng ở bài xếp trình độ | 29 |
| `EARLY_BIRD` | Học sớm | 41 |
| `NIGHT_OWL` | Học đêm | 54 |
| `ENERGY_FULL` | Năng lượng đầy | 67 |
| `HEALTH_FULL` | Tim đầy | 80 |
| `FEED_COMMENT` | Bình luận bảng tin | 93 |
| `CONTACT` | Liên hệ | 107 |
| `FOLLOW` | Theo dõi | 121 |
| `FOLLOW_BACK` | Theo dõi lại | 135 |
| `FOLLOW_BACK_NUDGE` | Nhắc theo dõi lại | 149 |
| `DUO_STREAK_FREEZE_USED` | Đã dùng bảo vệ chuỗi Duo | 163 |
| `FAMILY_QUEST_NUDGE` | Nhắc nhiệm vụ gia đình | 179 |
| `FAMILY_QUEST_GIFT` | Quà nhiệm vụ gia đình | 197 |
| `FRIENDS_QUEST_START` | Mở nhiệm vụ bạn bè | 210 |
| `FRIENDS_QUEST_COMPLETE` | Xong nhiệm vụ bạn bè | 228 |
| `FRIENDS_QUEST_NUDGE` | Nhắc nhiệm vụ bạn bè | 243 |
| `FRIENDS_QUEST_GIFT` | Quà nhiệm vụ bạn bè | 258 |
| `FRIENDS_QUEST_END_REMINDER` | Sắp kết thúc nhiệm vụ bạn bè | 273 |
| `FRIENDS_QUEST_REWARD_REMINDER` | Nhắc nhận thưởng nhiệm vụ bạn bè | 286 |
| `WEEKEND_SOCIAL_COLLABORATION_EVENT_START` | Bắt đầu hợp tác cuối tuần | 302 |
| `WEEKEND_SOCIAL_COLLABORATION_EVENT_COMPLETE` | Hoàn tất hợp tác cuối tuần | 320 |
| `WEEKEND_SOCIAL_COLLABORATION_EVENT_END_REMINDER` | Nhắc kết thúc hợp tác cuối tuần | 335 |
| `FRIEND_STREAK_NUDGE` | Nhắc chuỗi đôi | 348 |
| `FRIEND_STREAK_INVITE_SENT` | Gửi lời mời chuỗi đôi | 366 |
| `FRIEND_STREAK_INVITE_ACCEPTED` | Chấp nhận chuỗi đôi | 381 |
| `FRIEND_STREAK_REPAIR` | Khôi phục chuỗi đôi | 396 |
| `FRIENDS_RESURRECTION` | Bạn bè quay lại | 411 |
| `STREAK_FREEZE_GIFT_USED` | Đã dùng quà bảo vệ chuỗi | 424 |
| `STREAK_REPAIR_GIFT` | Quà khôi phục chuỗi | 442 |
| `FRIEND_STREAK_REPAIR_GIFT_THANK_YOU` | Cảm ơn quà khôi phục chuỗi đôi | 457 |
| `FEED_CARD_NOTIFICATION` | Thẻ bảng tin | 472 |
| `KUDOS_OFFER` | Đề nghị chúc mừng | 487 |
| `KUDOS_RECEIVE` | Nhận lời chúc | 502 |
| `LEADERBOARDS` | Bảng xếp hạng | 515 |
| `LEADERBOARDS_FRIEND_NUDGE` | Bạn bè nhắc xếp hạng | 533 |
| `LEAGUES` | Giải đấu | 548 |
| `PASSED` | Bị vượt qua | 561 |
| `TOURNAMENT` | Đấu giải | 577 |
| `PASSIVE_AGGRESSIVE` | Lời nhắc mỉa nhẹ | 595 |
| `PRACTICE` | Luyện tập | 610 |
| `PRACTICE_REMIND_ME_LATER` | Nhắc lại sau | 625 |
| `PRELOAD` | Nạp trước | 640 |
| `PREFETCH` | Lấy trước dữ liệu | 655 |
| `PROMO_VIDEO` | Video khuyến mại | 670 |
| `NEW_YEAR_PROMO` | Ưu đãi đầu năm | 685 |
| `REACTIVATION` | Kích hoạt lại | 700 |
| `RESURRECTION` | Trở lại học | 715 |
| `RESURRECTED_QUEST` | Nhiệm vụ quay lại | 730 |
| `CONTINUOUS_RESURRECTION` | Tiếp tục mời quay lại | 745 |
| `COMEBACK_BOOST` | Tăng tốc khi trở lại | 760 |
| `STREAK_EARNBACK` | Giành lại chuỗi | 775 |
| `STREAK_SAVER` | Cứu chuỗi | 790 |
| `STREAK_FREEZE_USED` | Đã dùng bảo vệ chuỗi | 805 |
| `STREAK_FREEZE_GIFT` | Quà bảo vệ chuỗi | 820 |
| `STREAK_FREEZE_GIFT_THANK_YOU` | Cảm ơn quà bảo vệ chuỗi | 835 |
| `FEED_GIFTING_HUB_GIFT_RECEIVED` | Nhận quà trên bảng tin | 850 |
| `SOCIAL_COLLABORATION_HALF_NUDGE` | Nhắc giữa chặng hợp tác | 865 |
| `SOCIAL_COLLABORATION_SECOND_NUDGE` | Nhắc hợp tác lần hai | 880 |
| `APP_ICON_UPDATE` | Cập nhật biểu tượng | 895 |
| `NYP_LIVE_ACTIVITY` | Hoạt động trực tiếp NYP | 910 |
| `MAX_FP_UPGRADE` | Nâng cấp Max FP | 923 |
| `CHESS_FRIEND_PVP_INVITE_ACCEPTED` | Chấp nhận lời mời đấu cờ | 939 |
| `REMOVE_AND_RESEND_NOTIFICATION` | Gỡ rồi gửi lại | 957 |
| `CHESS_FRIEND_PVP_INVITE_SENT` | Gửi lời mời đấu cờ | 972 |
| `DUO_POTION` | Bình thuốc Duo | 992 |

## 5. Phạm vi và cách kiểm tra lại

| Tệp gốc | Byte | REA phân tích |
| --- | --- | --- |
| [app-5dda4998.js](https://d35aaqx5ub95lt.cloudfront.net/js/app-5dda4998.js) | 1157184 | Có |
| [settingsPage-8ff5d66d.js](https://d35aaqx5ub95lt.cloudfront.net/js/settingsPage-8ff5d66d.js) | 79589 | Có |
| [1240-da440f5d.js](https://d35aaqx5ub95lt.cloudfront.net/js/1240-da440f5d.js) | 406580 | Có |
| [1922-4533f3f2.js](https://d35aaqx5ub95lt.cloudfront.net/js/1922-4533f3f2.js) | 154250 | Có |
| [session-2692798e.js](https://d35aaqx5ub95lt.cloudfront.net/js/session-2692798e.js) | 2207 | Có |
| [manifest-7f55ace1.js](https://d35aaqx5ub95lt.cloudfront.net/js/manifest-7f55ace1.js) | 14462 | Có |
| [1469-4576abcd.js](https://d35aaqx5ub95lt.cloudfront.net/js/1469-4576abcd.js) | 136898 | Đọc bổ sung |
| [1560-ec235e7c.js](https://d35aaqx5ub95lt.cloudfront.net/js/1560-ec235e7c.js) | 69536 | Đọc bổ sung |

Đã đối chiếu SHA-256 với CDN trên tám tệp sau giải nén. REA 7.0.0 chạy trên sáu tệp chỉ định theo cột cuối, Node 24.22.1, 472 mô-đun và 0 lỗi cú pháp. Dùng kết quả kiểm kê để chọn vùng đọc, rồi kiểm tra trực tiếp các tham chiếu trong văn bản JavaScript và tệp âm. Các vị trí đếm từ ký tự Unicode số 0 của bản UTF-8 đã giải nén.

```text
rea analyze-javascript-application ./web --source-path app-5dda4998.js --source-path settingsPage-8ff5d66d.js --source-path session-2692798e.js --source-path 1240-da440f5d.js --source-path 1922-4533f3f2.js --source-path manifest-7f55ace1.js --analysis-timeout-ms 240000 --detail summary --evidence_output ./web-evidence --json
rea inspect-android-package ./duolingo-6.108.3-base.apk --detail summary --evidence_output ./apk-evidence --json
```

Tệp [bằng chứng JSON](bang-chung.json) cung cấp mã nhận dạng kết quả phân tích, mã băm và số liệu kiểm kê. Chỉ phân tích tĩnh gói Android đã có và bản web phân phối công khai. Không thu thư riêng, không sử dụng tài khoản học viên, không gửi tin, không tác động tới máy chủ Duolingo.

Không có danh sách mẫu nội bộ, toàn bộ biến thể quốc gia, nhánh thử nghiệm hay trọng số hiện tại. [Dữ liệu công khai của tác giả](https://dataverse.harvard.edu/api/access/datafile/3869925) chỉ cung cấp mã mẫu và ngữ cảnh ẩn danh. Không có cơ sở gán một tiêu đề cụ thể cho mã A–L. Để xem công thức, [đọc báo cáo về thuật toán](bandit.html) hoặc [đối chiếu bảy kho mã](doi-chieu-ma-mo.html).
