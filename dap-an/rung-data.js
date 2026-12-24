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
    "note": "Yêu cầu L2 dài 591 ms. Nhật ký dịch vụ ghi 687 ms từ lúc nhận đến khi kết thúc. Máy chuyển hai đoạn mạnh thành CLICK và HEAVY_CLICK. Lệnh xuất hiện sau lần chạm cuối 571 ms."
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
    "note": "Thông số trong APK là 20 ms ở mức 191/255. Android ghi biên độ yêu cầu 0,75 và thời lượng xử lý 33 ms."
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
    "note": "Nhật ký ghi cancelled_by_user sau 316 ms. Tên trạng thái này không xác định ai hoặc thành phần nào gọi hủy. Không có bằng chứng máy đã phát hết 531 ms."
  },
  {
    "id": "next",
    "initialClick": [33, 19],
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
    "note": "Biên độ quy đổi từ 0,00 / 0,30 / 0,00 / 1,00 đã làm tròn trong nhật ký. Chưa xác định tệp tài nguyên tương ứng."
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
    "id": "perfect",
    "title": "Bài hoàn hảo",
    "source": "Chỉ APK",
    "desc": "L2 có nhiều mức biên độ liên tiếp. Hãy chuyển sang L1 để so sánh số đoạn và độ dài.",
    "measured": null,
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
    "note": "Có tài nguyên cho mốc hoàn hảo. Chưa xác nhận điều kiện phát cụ thể trong lượt đo này."
  },
  {
    "id": "end",
    "title": "Kết thúc bài",
    "source": "Chỉ APK",
    "desc": "Một chuỗi dài chia thành nhiều nhịp ngắn, với đoạn nhẹ kéo dài ở cuối.",
    "measured": null,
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
    "note": "Mẫu được đóng gói trong APK. Ứng dụng còn có bản v2. Chưa xác định bản được chọn trên tài khoản này."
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
