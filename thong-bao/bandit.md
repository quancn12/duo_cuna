# Duolingo chọn lời nhắc học như thế nào?

Một lời nhắc từng giúp nhiều người học xong bài có thể chỉ còn **1,45% cơ hội được chọn** nếu chính người này vừa nhận nó hôm qua. Sau 30 ngày, cơ hội có thể lên **64,04%**. Đây là ví dụ tự tính ở phần 3. Hai con số nói về quyết định của hệ thống, không dự báo xác suất người học sẽ làm bài.

[Kevin P. Yancey và Burr Settles tại KDD 2020](https://research.duolingo.com/papers/yancey.kdd20.pdf) gọi thuật toán là *Recovering Difference Softmax*. Câu hỏi của nó là **khi đã đến lượt gửi, nên dùng mẫu nào?** Quyết định có gửi hay không, gửi lúc nào và gửi bao nhiêu lần cần được đánh giá riêng.

## 1. Ba quyết định trong một lượt nhắc

Giả sử Linh đang học tiếng Anh trên giao diện tiếng Việt, có chuỗi học hai ngày và vừa nhận lời nhắc ôn từ hôm qua.

| Quyết định | Cách xử lý với Linh |
|---|---|
| Mẫu nào đủ điều kiện? (*Sleeping*) | Mẫu chúc mừng chuỗi từ ba ngày trở lên tạm bị loại. Ngày mai nó có thể đủ điều kiện. |
| Mẫu nào vừa được dùng? (*Recovering*) | Mẫu ôn từ vẫn có thể được chọn. Điểm bị trừ riêng cho Linh, rồi dần hồi phục. |
| Chọn mẫu nào trong số còn lại? (*Multi-armed bandit*) | Mỗi mẫu có một xác suất. Hệ thống ưu tiên mẫu có điểm cao và vẫn có cơ hội thử mẫu khác. |

Một lựa chọn, thường gọi là *arm*, ứng với **mẫu và ngôn ngữ giao diện**. Trong ví dụ này, tiếng Việt xác định bản dịch để chấm điểm. Tiếng Anh là môn học có thể điền vào câu. Các mẫu được soạn trước và thử nghiệm với người học. [Duolingo giải thích cách xây dựng bộ mẫu](https://blog.duolingo.com/hi-its-duo-the-ai-behind-the-meme/) và [bài báo so sánh các bản dịch ở bảng 4–5](https://research.duolingo.com/papers/yancey.kdd20.pdf#page=6).

**Thế nào là thành công?** Mỗi lượt gửi nhận giá trị `r = 1` nếu người nhận hoàn thành ít nhất một bài trong hai giờ kể từ lúc gửi, còn lại là `0`. Một người chạm thông báo rồi thoát vẫn nhận 0. Người tự vào ứng dụng và hoàn thành bài 40 phút sau nhận 1. Vì thế, một lượt thành công riêng lẻ chưa cho biết thông báo có khiến người đó học hay không. [Định nghĩa ở mục 1.2](https://research.duolingo.com/papers/yancey.kdd20.pdf#page=2).

## 2. Vì sao tỷ lệ hoàn thành cao nhất có thể đánh lừa?

Một mẫu chỉ gửi cho người đang duy trì chuỗi dài có lợi thế ngay từ đầu. [Bảng 2 của bài báo](https://research.duolingo.com/papers/yancey.kdd20.pdf#page=3) cho thấy điều gì xảy ra khi đổi mốc so sánh.

| Mẫu | Hoàn thành khi chọn mẫu | Hoàn thành trên mọi lượt mẫu đủ điều kiện | Chênh lệch tương đối |
|---|---:|---:|---:|
| A | 26,72% | 26,82% | −0,37% |
| G | 13,72% | 13,52% | +1,48% |

Theo tỷ lệ thô, A gần gấp đôi G. Nhưng A thấp hơn mốc của chính nó, còn G cao hơn mốc của G. Ở đây, 13,72% trừ 13,52% bằng **0,20 điểm phần trăm**. Chia tiếp cho 13,52% mới ra mức tăng tương đối **1,48%**.

**Chỗ dễ nhầm khi lập trình** là cột thứ ba có cả các lượt chọn chính mẫu đó. Trong [công thức (1)](https://research.duolingo.com/papers/yancey.kdd20.pdf#page=3), nhóm so sánh chỉ gồm những lượt mẫu đủ điều kiện **nhưng hệ thống chọn mẫu khác**. Cả hai nhóm còn được điều chỉnh theo xác suất chọn ở từng lượt.

### Tính từ đầu với 200.000 lượt giả định

Xét một mẫu X đủ điều kiện ở cả hai bối cảnh dưới đây. `p` là xác suất hệ thống cũ đã gán cho X ngay trước khi bốc chọn. Mỗi ô kết quả ghi số lượt hoàn thành trên số lượt gửi.

| Bối cảnh | p | Chọn X, nhóm (+) | Chọn mẫu khác, nhóm (−) |
|---|---:|---:|---:|
| Người thường học đều | 75% | 15.150 / 75.000 | 5.000 / 25.000 |
| Người ít học hơn | 25% | 2.550 / 25.000 | 7.500 / 75.000 |

Trong từng hàng, X chỉ hơn 0,2 điểm phần trăm. Gộp thẳng hai hàng lại, X đạt 17,7% còn nhóm kia đạt 12,5%. Mức chênh tương đối phình lên **41,6%** vì X xuất hiện nhiều ở hàng đầu.

**Bước 1. Cân lại hai nhóm.** Với lượt chọn X dùng trọng số `w = 1/p`. Với lượt chọn mẫu khác dùng `w = 1/(1−p)`. Trong cả hai công thức, `p` luôn là xác suất của X. Tính riêng mỗi nhóm theo [mục 2.1–2.2](https://research.duolingo.com/papers/yancey.kdd20.pdf#page=3).

```text
Tỷ lệ có trọng số      m = Σ(w × r) / Σw
Cỡ mẫu hiệu dụng Kish  n = (Σw)² / Σ(w²)
```

Hàng đầu, mỗi lượt chọn X có trọng số 4/3. Hàng sau, mỗi lượt chọn X có trọng số 4. Do đó `m+ = (15.150 × 4/3 + 2.550 × 4) / 200.000 = 15,20%`. Đổi hai trọng số cho nhóm còn lại được `m− = 15,00%`. Chênh lệch tương đối còn **1,33%**. Cỡ mẫu hiệu dụng của mỗi nhóm là 75.000, thấp hơn 100.000 lượt thực vì trọng số không đều.

**Bước 2. Hạn chế ảnh hưởng của ít dữ liệu.** Tính mốc chung `μ₀` bằng trung bình không trọng số trên lịch sử đã lọc của X. Ở đây có 30.200 lượt hoàn thành trên 200.000 lượt, nên `μ₀ = 15,10%`. Với `σ ≈ 100.000` theo [mục 2.2 và công thức (2)](https://research.duolingo.com/papers/yancey.kdd20.pdf#page=4), mỗi tỷ lệ được kéo về mốc này.

```text
u+ = (n+ × m+ + σ × μ₀) / (n+ + σ)    ≈ 15,14286%
u− = (n− × m− + σ × μ₀) / (n− + σ)    ≈ 15,05714%
Điểm cơ sở của X = (u+ − u−) / u−      ≈ +0,56926%
```

Nếu số lượt hiệu dụng tăng, dữ liệu quan sát sẽ chiếm tỷ trọng lớn hơn. Đây là lý do cần ước lượng lại độ mạnh của phần điều chỉnh khi áp dụng cho ứng dụng ít người dùng.

> **Ghi chú để tái lập.** Trên [trang 4](https://research.duolingo.com/papers/yancey.kdd20.pdf#page=4), hai tham số của phân phối Beta được in dưới dạng chia cho `σ`, nên tổng của chúng là `1/σ`. Các biểu thức trung bình hậu nghiệm ngay bên dưới lại dùng tổng bằng `σ`. Hai cách viết không tương đương theo [quy tắc cập nhật Beta–nhị thức](https://online.stat.psu.edu/onlinecourses/sites/stat504/files/lesson03/bayes.pdf#page=5). Ví dụ ở đây dùng trực tiếp biểu thức hậu nghiệm đã in. Đây là lựa chọn để tính lại công thức, chưa có mã máy chủ để đối chiếu.

## 3. Khi nào một mẫu cũ trở lại vị trí đầu?

Giữ nguyên điểm X vừa tính. Giả sử hôm nay chỉ có thêm mẫu Y hoàn toàn mới, điểm cơ sở 0 theo [phụ lục A.2](https://research.duolingo.com/papers/yancey.kdd20.pdf#page=9). Người học chưa từng nhận Y. Áp dụng [công thức (3) và (4)](https://research.duolingo.com/papers/yancey.kdd20.pdf#page=4) với [cấu hình thử nghiệm trực tuyến năm 2020](https://research.duolingo.com/papers/yancey.kdd20.pdf#page=7).

```text
d           = số ngày từ lần gần nhất dùng mẫu cho người này
phạt        = 0.017 × 2^(−d / 15)
điểm cuối   = điểm cơ sở − phạt
trọng số    = exp((điểm cuối − điểm cao nhất) / 0.0025)
P(chọn mẫu) = trọng số / tổng trọng số các mẫu đủ điều kiện
```

Dùng số thập phân trong mã, chẳng hạn `0.0056926` cho `0,56926%`. Trừ điểm lớn nhất trước khi lấy hàm mũ giúp tránh tràn số và giữ nguyên tỷ lệ. Chưa từng dùng mẫu thì đặt mức phạt bằng 0.

| Lần gần nhất dùng X | Mức trừ trên thang điểm | Điểm cuối X | P(chọn X) | P(chọn Y) |
|---|---:|---:|---:|---:|
| Hôm qua | 1,6232 điểm % | −1,0540% | 1,45% | 98,55% |
| 15 ngày trước | 0,8500 điểm % | −0,2807% | 24,55% | 75,45% |
| 30 ngày trước | 0,4250 điểm % | +0,1443% | 64,04% | 35,96% |
| Chưa từng dùng | 0 | +0,5693% | 90,70% | 9,30% |

**15 ngày là thời gian để mức trừ giảm một nửa.** Trong ví dụ này, X vượt Y khi `d > 15 × log₂(0.017 / 0.0056926) ≈ 23,68` ngày. Nếu đổi điểm Y, mốc này cũng đổi. Các hàng là những tình huống độc lập, cùng giả định Y chưa được gửi.

Tham số nhiệt độ `τ = 0.0025` điều khiển mức độ ưu tiên mẫu đứng đầu. Tăng nhiệt độ làm các xác suất gần nhau hơn. Trong [bảng 7](https://research.duolingo.com/papers/yancey.kdd20.pdf#page=7), tỷ lệ chọn mẫu ngoài vị trí đầu là 17% ở nhiệt độ này và 35% khi tăng lên 0.005. Đây là trung bình thực nghiệm trên nhiều lượt. Khi chỉ còn một mẫu hợp lệ, xác suất chọn nó là 100%.

## 4. Học lại điểm từ nhật ký

[Hình 6 và bảng 9](https://research.duolingo.com/papers/yancey.kdd20.pdf#page=9) phân biệt hai loại dữ liệu. Lịch sử riêng của mỗi người cho biết lần cuối dùng từng mẫu. Nhật ký quyết định lưu thời điểm, mã người học, xác suất của **từng** mẫu trước khi chọn và mẫu đã chọn. Nếu chỉ lưu mẫu thắng, ta thiếu xác suất của X ở các lượt chọn mẫu khác.

Có thể triển khai việc tính lại theo ngày như sau, dựa trên [mục 2.5 và công thức (5)](https://research.duolingo.com/papers/yancey.kdd20.pdf#page=5) cùng [phụ lục A.3](https://research.duolingo.com/papers/yancey.kdd20.pdf#page=9).

1. Nối các lượt gửi đã qua đủ hai giờ với sự kiện hoàn thành. Tách các lượt còn chờ để tránh ghi nhận thất bại quá sớm.
2. Với từng mẫu, chỉ giữ các lượt đủ điều kiện có `0.005 ≤ p ≤ 0.995`. Ngưỡng này giới hạn trọng số khi học. Mẫu có xác suất chọn rất thấp vẫn có thể được gửi.
3. Cộng dồn từ ngày mới nhất về trước. Ở mỗi nhóm lưu `Σw`, `Σ(w²)`, `Σ(w × r)`. Lưu thêm tổng `r` và số lượt của cả hai nhóm để tính `μ₀`. Cách này cho phép tính lại cỡ mẫu hiệu dụng thay vì cộng trực tiếp các cỡ mẫu hiệu dụng theo ngày.
4. Giữ đủ dữ liệu để nửa độ rộng khoảng 95% của điểm nhỏ hơn 0,15 điểm phần trăm, tức `1.96 × SE < 0.0015`. Nếu chưa đạt, tiếp tục dùng lịch sử sẵn có và ghi nhận độ bất định.

```text
v+ = u+ × (1 − u+) / (n+ + σ)
v− = u− × (1 − u−) / (n− + σ)
SE = √(v+ + v−) / u−
```

Với dữ liệu giả định ở phần 2, nửa độ rộng xấp xỉ **1,58 điểm phần trăm**, lớn hơn cả điểm ước lượng 0,57%. Thuật toán có thể dùng điểm này để phân bổ lượt thử. Người phân tích vẫn cần thêm dữ liệu trước khi kết luận X tốt hơn.

**Các trường hợp biên đề xuất cho bản triển khai riêng** gồm bỏ lượt khi không có mẫu hợp lệ, giữ điểm trung tính khi thiếu một nhóm hoặc `u− = 0`, và ghi riêng nguyên nhân. Với nhiệt độ 0, cần tách nhánh chọn điểm cao nhất để tránh chia cho 0. Không suy diễn đây là quy tắc nội bộ của Duolingo.

## 5. Kết quả năm 2020 đo điều gì?

| Phép kiểm tra | Mốc so sánh | Kết quả và phạm vi |
|---|---|---|
| [Ước lượng ngoại tuyến, bảng 5–7](https://research.duolingo.com/papers/yancey.kdd20.pdf#page=7) | Chọn đều trong các mẫu hợp lệ | Tỷ lệ hoàn thành trong hai giờ từ 12,95% lên 13,19% với softmax. Chênh 0,24 điểm phần trăm, tương đương khoảng +1,9% tương đối. |
| [Thử nghiệm A/B hai tuần, bảng 8](https://research.duolingo.com/papers/yancey.kdd20.pdf#page=8) | Chia ngẫu nhiên người dùng, đối chứng vẫn nhận thông báo | Người hoạt động hằng ngày +0,5%, tổng bài hoàn thành +0,4%. Tỷ lệ quay lại của người mới tăng 2,2% ở ngày 1 và 2,0% ở ngày 7. |
| [Kiểm tra sau năm tháng, mục 3.2 và phụ lục A.4](https://research.duolingo.com/papers/yancey.kdd20.pdf#page=9) | Chọn đều ở 5% **lượt** gửi | 95% lượt dùng thuật toán có tỷ lệ hoàn thành trong hai giờ cao hơn 2,5% tương đối. |

Trong A/B, người mới có tài khoản chưa đủ 48 giờ khi nhận thông báo đầu trong thử nghiệm. Ngày 7 tính theo việc mở lại ứng dụng bảy ngày sau một ngày đã mở. Ở người dùng cũ, mức tăng ngày 7 là 0,2% và không được đánh dấu có ý nghĩa thống kê ở ngưỡng 5%. [Định nghĩa chỉ số](https://research.duolingo.com/papers/yancey.kdd20.pdf#page=7) và [kết quả theo nhóm](https://research.duolingo.com/papers/yancey.kdd20.pdf#page=8).

**Cần đọc các mốc so sánh cùng với kết quả.** Cả ba phép thử đều có nhắc học ở nhóm đối chứng. Chúng giúp đánh giá cách chọn lời nhắc. Câu hỏi người học có chủ động học vào hôm không được nhắc vẫn còn mở. Tỷ lệ 5% dùng để kiểm tra sau triển khai cũng độc lập với tỷ lệ 17% chọn mẫu ngoài vị trí đầu trong phép đo ngoại tuyến.

### Đối chiếu dữ liệu công khai

[Bộ dữ liệu tại Harvard Dataverse](https://dataverse.harvard.edu/dataset.xhtml?persistentId=doi:10.7910/DVN/23ZWVI) và [README của tác giả](https://dataverse.harvard.edu/api/access/datafile/3869925) cho phép kiểm tra cách chia tập. Tập huấn luyện gồm 87.665.839 dòng trong 15 ngày. Tập kiểm tra gồm 114.486.159 dòng trong 19 ngày. Tổng cộng **202.151.998 dòng**. Phần giới thiệu README và [danh mục nghiên cứu](https://research.duolingo.com/) ghi 35 ngày, còn chi tiết chia tập và [bảng 3](https://research.duolingo.com/papers/yancey.kdd20.pdf#page=6) cho 34 ngày. Khi tái lập, nên giữ nguyên hai tập đã công bố.

Dữ liệu dùng mã A–L và không cung cấp nội dung tương ứng. Trường `datetime` là thời gian tương đối theo UTC. Không thể từ đó suy ra chính xác giờ địa phương của từng người. Trong dữ liệu chọn đều, xác suất gốc bằng `1 / số mẫu đủ điều kiện`. Có thể đánh giá một chính sách mới trên các lượt cũ bằng cách lấy trung bình `r × P_mới(mẫu đã chọn) / P_cũ(mẫu đã chọn)` theo [mục 3.1](https://research.duolingo.com/papers/yancey.kdd20.pdf#page=6). Lịch sử người nhận vẫn thuộc chính sách cũ, nên phép tính này chưa mô phỏng đầy đủ tác động tích lũy của việc lặp mẫu.

Các số liệu thực nghiệm trên do tác giả công bố. Các phép tính với X và Y dùng dữ liệu tự tạo, chưa chạy lại toàn bộ tập Parquet.

## 6. Từ một lần quay lại đến thói quen tự học

**Điều đã được xác nhận sau năm 2020.** Tháng 12/2025, [nhóm kỹ thuật Duolingo mô tả hệ thống comeback](https://blog.duolingo.com/optimistic-locking/) tính lại lịch nhắc những ngày sau khi người học hoàn thành bài. [Báo cáo thường niên nộp tháng 2/2026, trang 13](https://investors.duolingo.com/static-files/f19d76fb-dee4-4f13-96ae-138ebfd0f2d3#page=13) tiếp tục nhắc đến email và thông báo đẩy cá nhân hóa. Hai nguồn này không xác nhận phiên bản thuật toán hoặc các hệ số 2020 còn được giữ nguyên.

**Vì sao cần đo cả ngày không nhắc?** [Lally và cộng sự](https://onlinelibrary.wiley.com/doi/10.1002/ejsp.674) theo dõi các hoạt động đời thường trong 12 tuần và thấy việc lặp lại trong bối cảnh ổn định gắn với mức độ tự động hóa cao hơn. [Duolingo cũng mô tả cách dùng chuỗi ngày và khả năng nghỉ linh hoạt](https://blog.duolingo.com/how-duolingo-streak-builds-habit/). Chuỗi ngày là tín hiệu dễ quan sát. Một người còn phụ thuộc vào lời nhắc vẫn có thể duy trì chuỗi dài.

Trong [nghiên cứu của Nobbe và cộng sự năm 2024](https://www.nature.com/articles/s41539-024-00253-7), 85 học sinh 10–12 tuổi dùng ứng dụng học từ vựng. Nhóm có nhắc học nhiều hơn vào ngày có nhắc so với ngày không nhắc của chính họ. So với nhóm chưa từng nhận nhắc, chênh lệch đáng lưu ý lại nằm ở những ngày thiếu lời nhắc, khi nhóm đã quen được nhắc ít học hơn. Nghiên cứu dùng màn hình trong ứng dụng khác. Kết quả gợi ý một chỉ số cần theo dõi, chưa cho phép kết luận về thông báo đẩy Duolingo.

Hai hướng kỹ thuật tiếp theo giải quyết các câu hỏi khác nhau. [O’Brien và cộng sự năm 2022](https://arxiv.org/abs/2202.08812) thử quyết định gửi hay bỏ qua dựa trên tác động nhiều ngày tại một mạng xã hội. [Tanimoto và cộng sự năm 2024](https://arxiv.org/abs/2403.11520) nghiên cứu cách học giá trị của lựa chọn khi hiệu quả phục hồi theo số lượt đã qua. Đây là các nghiên cứu độc lập.

### Đề xuất thử nghiệm cho một ứng dụng học tập

1. **Giữ lịch học ổn định.** Cho người học chọn giờ, tạm dừng hoặc tắt nhắc. Trước khi gửi, kiểm tra người đó đã hoàn thành mục tiêu hôm nay chưa. Có thể giữ nguyên giờ hẹn và thay đổi cách diễn đạt.
2. **Đo riêng tác động của nội dung.** Phân nhóm ngẫu nhiên theo người, giữ cùng lịch gửi và bộ mẫu. So sánh cách chọn đều với cách chọn theo điểm. Theo dõi hoàn thành trong hai giờ, số ngày có bài hoàn thành trong 28 ngày và tỷ lệ tắt nhắc.
3. **Đo khả năng tự học.** Với người đồng ý thử lịch linh hoạt, phân ngẫu nhiên một số ngày đủ điều kiện thành ngày có nhắc hoặc không nhắc. Bổ sung nhóm đối chứng không nhận nhắc trong giai đoạn thử. Tính tỷ lệ học cả ngày ở mỗi nhóm. Tách ngày chủ đích không nhắc khỏi ngày bỏ gửi vì học viên đã học xong.
4. **Kiểm tra chất lượng học.** Đo thêm khả năng tự làm đúng một bài tương đương sau một tuần. Nếu số bài hoàn thành sớm tăng trong khi số ngày tự học hoặc kết quả ôn lại giảm, cần xem xét lại cách nhắc trước khi mở rộng.

Tiêu chí đáng theo đuổi là người học quay lại đều, làm được bài sau một khoảng nghỉ và vẫn học khi không có lời nhắc.
