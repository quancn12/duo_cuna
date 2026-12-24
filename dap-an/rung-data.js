window.DUO_PULSES = [
  {
    "id": "combo10",
    "title": "Combo 10",
    "source": "APK + ADB",
    "desc": "Sau lần chạm cuối, máy ghi thêm một chuỗi gồm bốn đoạn rung xen ba khoảng nghỉ. Nhịp đầu và nhịp thứ ba mạnh hơn hai nhịp còn lại.",
    "measured": 687,
    "ms": [
      31,
      15,
      120,
      147,
      38,
      40,
      200
    ],
    "amp": [
      179,
      0,
      77,
      0,
      179,
      0,
      77
    ],
    "level1": [
      [
        31,
        15,
        120,
        147,
        38,
        40,
        200
      ],
      [
        255,
        0,
        255,
        0,
        255,
        0,
        255
      ]
    ],
    "key": "lightning_10inarow_v4",
    "note": "Hai lần hiện Combo 10 ghi 687 và 690 ms, cách lần chạm cuối 571 và 566 ms. Khi thanh tiến độ ghi Combo 15, máy phát cùng mẫu trong 683 ms, còn màn chuyển tiếp hiện “10 lần liên tiếp”."
  },
  {
    "id": "right",
    "title": "Ghép đúng",
    "source": "ADB",
    "desc": "Hai ô chuyển xanh và bật lên. Mỗi lần chạm đi kèm một CLICK, kể cả lần chạm ghép đúng.",
    "measured": null,
    "ms": [
      33,
      380,
      32
    ],
    "amp": null,
    "level1": null,
    "key": "CLICK × 2",
    "note": "Trong cặp đối chiếu, thiết bị ghi 33 và 32 ms. Khoảng cách giữa hai lần chạm do thao tác thử quyết định."
  },
  {
    "id": "wrong",
    "title": "Ghép sai",
    "source": "ADB",
    "desc": "Hai ô chuyển đỏ. Cũng có hai CLICK, chưa ghi nhận thêm hiệu ứng REJECT trong hai lượt ghép sai.",
    "measured": null,
    "ms": [
      35,
      395,
      34
    ],
    "amp": null,
    "level1": null,
    "key": "CLICK × 2",
    "note": "Cặp được kiểm tra bằng ảnh và nhật ký ghi 35 và 34 ms. Đây là lỗi ghép một cặp trong bảng, chưa phải câu sai được chấm bằng nút Kiểm tra."
  },
  {
    "id": "finish",
    "title": "Hoàn tất bảng",
    "source": "ADB",
    "desc": "Bốn trong năm bảng có thêm HEAVY_CLICK khi hiện kết quả đúng. Bảng đạt combo 10 ghi nhận chuỗi rung riêng.",
    "measured": null,
    "ms": [
      31,
      350,
      36
    ],
    "amp": null,
    "level1": null,
    "key": "CLICK → HEAVY_CLICK",
    "note": "Ví dụ ở bảng đầu tiên. Hai yêu cầu cách nhau 381 ms. Bốn nhịp HEAVY_CLICK kéo dài 36, 44, 39 và 35 ms. Độ trễ thay đổi theo từng lượt."
  },
  {
    "id": "grade",
    "title": "Dịch đúng",
    "source": "ADB",
    "desc": "Từng từ được chọn tạo một CLICK riêng. Khi bấm Kiểm tra ở câu dịch đúng, máy phát CLICK rồi HEAVY_CLICK sau 382 ms.",
    "measured": null,
    "ms": [
      33,
      349,
      41
    ],
    "amp": null,
    "level1": null,
    "key": "CLICK → HEAVY_CLICK",
    "note": "Một lượt kiểm tra câu dịch, 9 từ đã chọn. Hai xung khi chấm kéo dài 33 ms và 41 ms. Đây là khoảng cách đo trên vivo, chưa phải hằng số của ứng dụng."
  },
  {
    "id": "perfect",
    "title": "Bài hoàn hảo",
    "source": "APK + ADB",
    "desc": "L2 có nhiều mức biên độ liên tiếp. Hãy chuyển sang L1 để so sánh số đoạn và độ dài.",
    "measured": 1116,
    "ms": [
      79,
      88,
      36,
      89,
      147,
      100,
      100,
      150,
      149
    ],
    "amp": [
      77,
      128,
      0,
      102,
      179,
      0,
      153,
      77,
      38
    ],
    "level1": [
      [
        79,
        20,
        64,
        36,
        90,
        20,
        129,
        100,
        250
      ],
      [
        255,
        0,
        255,
        0,
        255,
        0,
        255,
        0,
        255
      ]
    ],
    "key": "lightning_perfect_v4",
    "note": "Ở câu nghe cuối, máy ghi CLICK khi bấm Kiểm tra, sau 27 ms có chuỗi 9 đoạn này. Tổng yêu cầu 938 ms. Ứng dụng Android còn có nút phát kèm cú chạm."
  },
  {
    "id": "transition",
    "title": "Chuyển màn",
    "source": "APK + ADB",
    "desc": "Sau khi bấm Tiếp tục ở màn Hoàn hảo, Android nhận cùng mẫu hai lần cách nhau 99 ms. Cả hai lần đều bị ngắt.",
    "measured": null,
    "ms": [
      200,
      25,
      300,
      281,
      400,
      20,
      70,
      15,
      20,
      15,
      20,
      15,
      60
    ],
    "amp": [
      64,
      0,
      64,
      0,
      89,
      0,
      204,
      0,
      179,
      0,
      179,
      0,
      204
    ],
    "level1": [
      [
        200,
        25,
        300,
        504,
        267,
        15,
        20,
        15,
        20,
        15,
        60
      ],
      [
        255,
        0,
        255,
        0,
        255,
        0,
        255,
        0,
        255,
        0,
        255
      ]
    ],
    "key": "perfect_lesson_duo_v2",
    "note": "Phát gốc phát chuỗi đầy đủ 1.441 ms. Khi đo, hai yêu cầu ghi 131 và 239 ms, không phát hết. Nút Tiếp tục → Tổng kết trong ứng dụng Android mô phỏng các lần ngắt này."
  },
  {
    "id": "end",
    "title": "Kết thúc bài",
    "source": "APK + ADB",
    "desc": "Một chuỗi dài chia thành nhiều nhịp ngắn, với đoạn nhẹ kéo dài ở cuối.",
    "measured": 2474,
    "ms": [
      30,
      50,
      250,
      171,
      30,
      70,
      30,
      67,
      30,
      37,
      30,
      6,
      30,
      34,
      30,
      38,
      30,
      134,
      30,
      412,
      60,
      30,
      141,
      430,
      60,
      30
    ],
    "amp": [
      217,
      0,
      89,
      0,
      217,
      0,
      217,
      0,
      217,
      0,
      217,
      0,
      217,
      0,
      217,
      0,
      217,
      0,
      217,
      64,
      0,
      230,
      0,
      64,
      0,
      230
    ],
    "level1": [
      [
        30,
        50,
        250,
        171,
        30,
        70,
        30,
        67,
        30,
        37,
        30,
        6,
        30,
        34,
        30,
        38,
        30,
        134,
        442,
        60,
        30,
        141,
        430,
        60,
        30
      ],
      [
        255,
        0,
        255,
        0,
        255,
        0,
        255,
        0,
        255,
        0,
        255,
        0,
        255,
        0,
        255,
        0,
        255,
        0,
        255,
        0,
        255,
        0,
        255,
        0,
        255
      ]
    ],
    "key": "lessoncomplete_v6",
    "note": "Chuỗi 26 đoạn bắt đầu 2.591 ms sau khi bấm Tiếp tục ở màn Hoàn hảo. Hai tệp lessoncomplete_v6_l2 và lesson_complete_stats__v6_l2 có cùng dữ liệu. Chưa thể chọn duy nhất tên tệp từ log."
  },
  {
    "id": "press",
    "title": "Nhấn Bắt đầu",
    "source": "APK + ADB",
    "desc": "Yêu cầu một xung ngắn khi nhấn nút bắt đầu bài. Máy đã đổi xung này thành hiệu ứng CLICK cường độ mạnh.",
    "measured": 33,
    "ms": [
      20
    ],
    "amp": [
      191
    ],
    "level1": [
      [
        20
      ],
      [
        255
      ]
    ],
    "key": "cta_button_press_v4",
    "note": "Xung 20 ms, biên độ 191/255. Hai lần thử, máy chuyển thành CLICK mạnh và ghi 33–34 ms. Lệnh nhả theo sau lệnh nhấn khoảng 10–12 ms trong thao tác ADB."
  },
  {
    "id": "release",
    "title": "Nhả Bắt đầu",
    "source": "APK + ADB",
    "desc": "Sau xung đầu là khoảng nghỉ 20 ms rồi một đoạn rung nhẹ kéo dài. Mẫu khớp với lệnh lúc mở bài.",
    "measured": 316,
    "ms": [
      60,
      20,
      451
    ],
    "amp": [
      191,
      0,
      102
    ],
    "level1": [
      [
        60,
        20,
        300
      ],
      [
        255,
        0,
        255
      ]
    ],
    "key": "cta_button_release_v4",
    "note": "Hai lần nhả đều yêu cầu 531 ms. Android ghi hủy sau 314 và 316 ms. Phát gốc dùng đủ chuỗi. Nhấn + nhả mô phỏng thời điểm hủy trên vivo. Chưa xác định thành phần gọi hủy.",
    "cut": 315
  },
  {
    "id": "next",
    "initialClick": [
      33,
      19
    ],
    "title": "Tiếp sau combo",
    "source": "ADB",
    "desc": "Khi nhấn Tiếp tục sau combo 10, máy ghi CLICK, rồi 52 ms sau có thêm một chuỗi bắt đầu bằng khoảng nghỉ.",
    "measured": 576,
    "ms": [
      150,
      300,
      50,
      30
    ],
    "amp": [
      0,
      77,
      0,
      255
    ],
    "level1": null,
    "key": "VibrationEffect · 4 đoạn",
    "note": "Ba lần bấm Tiếp tục đều có CLICK rồi mới tới chuỗi bốn đoạn. Khoảng cách hai yêu cầu lần lượt là 52, 64 và 44 ms. Bản phát lại dùng lượt đầu. Biên độ 77/255 được quy đổi từ log 0,30."
  },
  {
    "id": "combo5",
    "title": "Combo 5",
    "source": "Chỉ APK",
    "desc": "Cấu trúc cũng có hai cặp rung mạnh và nhẹ. Cường độ của hai đỉnh ở L2 là 128/255, thấp hơn 179/255 ở combo 10.",
    "measured": null,
    "ms": [
      31,
      45,
      149,
      155,
      30,
      10,
      149
    ],
    "amp": [
      128,
      0,
      77,
      0,
      128,
      0,
      77
    ],
    "level1": [
      [
        31,
        45,
        149,
        155,
        30,
        10,
        149
      ],
      [
        255,
        0,
        255,
        0,
        255,
        0,
        255
      ]
    ],
    "key": "lightning_5inarow_v4",
    "note": "Mẫu có trong nhóm SessionHaptics. Lượt thử bắt đầu khi bài ôn đã có tiến độ, chưa thu được nhật ký combo 5."
  },
  {
    "id": "card-ok",
    "title": "Thẻ nhớ đúng",
    "source": "Chỉ APK",
    "desc": "Ở L2, hai đoạn rung nối liền nhau và mạnh dần. Mẫu này dành cho thẻ nhớ.",
    "measured": null,
    "ms": [
      100,
      100
    ],
    "amp": [
      77,
      128
    ],
    "level1": [
      [
        50,
        30,
        30
      ],
      [
        255,
        0,
        255
      ]
    ],
    "key": "flashcards_correct_haptic",
    "note": "Tài nguyên được phân loại riêng với bài ghép cặp. Không dùng nhịp này để kết luận mọi câu đúng đều rung 200 ms."
  },
  {
    "id": "card-no",
    "title": "Thẻ nhớ sai",
    "source": "Chỉ APK",
    "desc": "Ba xung rung 50 ms, ngắt 15 ms ở giữa. Cường độ ba xung lần lượt là 128, 77, 102 trên thang 255.",
    "measured": null,
    "ms": [
      50,
      15,
      50,
      15,
      50
    ],
    "amp": [
      128,
      0,
      77,
      0,
      102
    ],
    "level1": [
      [
        30,
        10,
        50,
        10,
        40
      ],
      [
        255,
        0,
        255,
        0,
        255
      ]
    ],
    "key": "flashcards_final_incorrect_haptic",
    "note": "Đây là tài nguyên final_incorrect của thẻ nhớ. Chưa ghi nhận kiểu rung này trong bài ghép từ."
  }
];
