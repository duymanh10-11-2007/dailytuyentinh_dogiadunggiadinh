/* ============================================================
   data.js — Dữ liệu mặc định của cửa hàng Đồ Gia Dụng Gia Đình
   (Có thể tự động tạo lại từ trang quản lý admin.html)
   ============================================================ */

window.DEFAULT_STORE_DATA = {
  updatedAt: 1700000000000,
  storeInfo: {
    name: "Đồ Gia Dụng & Gas Gia Đình",
    slogan: "Chất lượng cho từng căn bếp – Tin dùng cho mọi gia đình",
    subSlogan: "Chuyên cung cấp Gas chính hãng & Đồ gia dụng thiết yếu tại Hải Hưng. Giao tận nhà miễn phí bán kính 5km, bảo hành uy tín.",
    phone: "0356709974",
    zalo: "https://zalo.me/0356709974",
    address: "Số nhà 779, xóm 4, xã Hải Hưng, tỉnh Ninh Bình",
    hours: "Mở cửa: 06:30 – 21:00 hàng ngày (Giao Gas 24/7)",
    email: "duymanh10112007@gmail.com"
  },
  categories: [
    {
      id: "gas",
      icon: "🔥",
      name: "Gas & phụ kiện",
      desc: "Bình gas chính hãng cân đủ ký, van điều áp ngắt gas tự động, dây dẫn an toàn"
    },
    {
      id: "bep",
      icon: "🍳",
      name: "Thiết bị bếp",
      desc: "Bếp gas đôi, bếp từ, nồi cơm điện, ấm siêu tốc, máy xay phục vụ căn bếp gia đình"
    },
    {
      id: "nuoc",
      icon: "💧",
      name: "Thiết bị nước",
      desc: "Máy lọc nước RO, bình nóng lạnh, vòi sen tăng áp, máy bơm nước gia đình"
    },
    {
      id: "dien-lanh",
      icon: "❄️",
      name: "Điện lạnh",
      desc: "Tủ lạnh, điều hòa, máy giặt, tủ đông chính hãng — hỗ trợ giao & lắp đặt tận nhà"
    },
    {
      id: "dien-tu",
      icon: "📺",
      name: "Thiết bị điện tử",
      desc: "Tivi, lò vi sóng, bàn là hơi nước, máy sấy tóc, loa nghe nhạc gia đình"
    },
    {
      id: "lam-sach",
      icon: "🧹",
      name: "Thiết bị làm sạch",
      desc: "Máy hút bụi, cây lau nhà thông minh, máy rửa bát giúp việc nhà nhẹ nhàng hơn"
    },
    {
      id: "dien",
      icon: "⚡",
      name: "Thiết bị điện",
      desc: "Ổ cắm chịu tải, bóng đèn LED tiết kiệm điện, aptomat chống giật, dây điện"
    },
    {
      id: "khac",
      icon: "🧺",
      name: "Gia dụng khác",
      desc: "Bộ dao thớt, hộp đựng thực phẩm, kệ bếp và đồ dùng tiện ích hàng ngày"
    }
  ],
  products: [
    /* --- GAS & PHỤ KIỆN --- */
    {
      id: "p1",
      categoryId: "gas",
      name: "Gas Shell 12kg chính hãng",
      brand: "Shell",
      price: "540.000đ",
      status: "in-stock",
      warranty: "Kiểm tra niêm phong & cân tại nhà",
      img: "gas shell.png",
      desc: "Bình gas Shell 12kg chính hãng, nguyên tem niêm phong chống hàng giả, ngọn lửa xanh tiết kiệm gas. Hỗ trợ kiểm tra rò rỉ và vệ sinh bếp miễn phí khi đổi gas."
    },
    {
      id: "p2",
      categoryId: "gas",
      name: "Petrovietnam Gas 12kg / 25kg",
      brand: "PetroVietnam",
      price: "540.000đ",
      status: "in-stock",
      warranty: "Bảo hiểm an toàn chính hãng",
      img: "petrovietnamgass.jpg",
      desc: "Bình gas Petrovietnam vỏ dày đạt chuẩn an toàn, gas sạch không muội đen đáy nồi. Giao nhanh tận bếp trong 15 phút khu vực Hải Hưng."
    },
    {
      id: "p3",
      categoryId: "gas",
      name: "Petrovietnam Gas 45kg (Công nghiệp)",
      brand: "PetroVietnam",
      price: "1.250.000đ",
      status: "in-stock",
      warranty: "Hỗ trợ lắp đặt đường ống",
      img: "petrovietnamgasbig.jpg",
      desc: "Bình gas lớn 45kg chuyên dùng cho quán ăn, nhà hàng, đám cỗ gia đình. Giá ưu đãi khi lấy số lượng."
    },
    {
      id: "p4",
      categoryId: "gas",
      name: "Hong Ha Gas 12kg",
      brand: "Hồng Hà",
      price: "540.000đ",
      status: "in-stock",
      warranty: "Nguyên tem niêm phong",
      img: "honghagas.jpg",
      desc: "Gas Hồng Hà 12kg lửa đều, tiết kiệm nhiên liệu, phù hợp mọi dòng bếp gas gia đình."
    },
    {
      id: "p5",
      categoryId: "gas",
      name: "Van điều áp gas ngắt tự động",
      brand: "Namilux",
      price: "150.000đ",
      status: "in-stock",
      warranty: "Bảo hành 12 tháng",
      img: "giadung.png",
      desc: "Van điều áp có cầu chì tự động ngắt gas khi phát hiện rò rỉ hoặc tuột dây, đảm bảo an toàn tuyệt đối cho gia đình."
    },

    /* --- THIẾT BỊ BẾP --- */
    {
      id: "p6",
      categoryId: "bep",
      name: "Bếp gas cao cấp đôi mặt kính",
      brand: "Rinnai",
      price: "890.000đ",
      status: "in-stock",
      warranty: "Bảo hành 24 tháng",
      img: "bepgas.jpg",
      desc: "Bếp gas đôi mặt kính cường lực chịu nhiệt dễ lau chùi, đầu đốt đồng thau siêu bền cho ngọn lửa xanh và tiết kiệm gas."
    },
    {
      id: "p7",
      categoryId: "bep",
      name: "Nồi cơm điện nắp gài 1.8L",
      brand: "Panasonic",
      price: "1.200.000đ",
      status: "in-stock",
      warranty: "Bảo hành 12 tháng",
      img: "noicomdien.jpg",
      desc: "Dung tích 1.8 lít phù hợp gia đình 4–6 người ăn. Lòng nồi chống dính dày dặn giữ ấm lâu, cơm chín dẻo đều."
    },
    {
      id: "p8",
      categoryId: "bep",
      name: "Bếp từ đôi Inverter tiết kiệm điện",
      brand: "Sunhouse",
      price: "2.450.000đ",
      status: "in-stock",
      warranty: "Bảo hành 24 tháng",
      img: "beptu.jpg",
      desc: "Hai vùng nấu độc lập công suất lớn, mặt kính chịu lực sang trọng, có khóa trẻ em và hẹn giờ tắt tự động."
    },
    {
      id: "p9",
      categoryId: "bep",
      name: "Lò nướng thủy tinh / mini 10L",
      brand: "Mishio",
      price: "1.550.000đ",
      status: "in-stock",
      warranty: "Bảo hành 12 tháng",
      img: "lonuongmini.jpg",
      desc: "Nướng thịt, cá, bánh mì giòn đều không khói, nhỏ gọn tiết kiệm diện tích bàn bếp."
    },
    {
      id: "p10",
      categoryId: "bep",
      name: "Bếp gas mini du lịch & ăn lẩu",
      brand: "Namilux",
      price: "350.000đ",
      status: "in-stock",
      warranty: "Bảo hành 12 tháng",
      img: "bepgasmini.jpg",
      desc: "Bếp gas mini gọn nhẹ kèm hộp đựng, hệ thống ngắt gas an toàn, tiện lợi khi ăn lẩu tại nhà hoặc mang đi dã ngoại."
    },
    {
      id: "p11",
      categoryId: "bep",
      name: "Máy xay sinh tố đa năng",
      brand: "Philips",
      price: "850.000đ",
      status: "in-stock",
      warranty: "Bảo hành 12 tháng",
      img: "mayxaychao.jpg",
      desc: "Lưỡi dao inox sắc bén xay nhuyễn trái cây, cháo, hạt khô nhanh chóng, cối nhựa cao cấp dễ vệ sinh."
    },

    /* --- THIẾT BỊ NƯỚC --- */
    {
      id: "p12",
      categoryId: "nuoc",
      name: "Máy lọc nước RO 8 lõi tủ kính",
      brand: "Kangaroo",
      price: "5.900.000đ",
      status: "in-stock",
      warranty: "Bảo hành 24 tháng + Lắp tận nhà",
      img: "maylocnuoc.jpg",
      desc: "Lọc sạch tạp chất, vi khuẩn, bổ sung khoáng chất uống trực tiếp tại vòi. Cửa hàng hỗ trợ lắp đặt tận nơi và nhắc lịch thay lõi định kỳ."
    },
    {
      id: "p13",
      categoryId: "nuoc",
      name: "Bình nóng lạnh gián tiếp 20L",
      brand: "Ariston",
      price: "3.200.000đ",
      status: "in-stock",
      warranty: "Bảo hành bình chứa 7 năm",
      img: "binhnonglanh.jpg",
      desc: "Thanh đốt đồng làm nóng nhanh, cầu dao chống giật ELCB an toàn tuyệt đối cho cả gia đình."
    },
    {
      id: "p14",
      categoryId: "nuoc",
      name: "Vòi sen tăng áp inox cao cấp",
      brand: "Inax",
      price: "650.000đ",
      status: "in-stock",
      warranty: "Bảo hành 12 tháng",
      img: "voisencaocap.jpg",
      desc: "Tăng áp lực nước mạnh mẽ ngay cả khi bồn nước đặt thấp, chất liệu inox sáng bóng không gỉ sét."
    },
    {
      id: "p15",
      categoryId: "nuoc",
      name: "Máy bơm nước tăng áp tự động",
      brand: "Panasonic",
      price: "1.800.000đ",
      status: "in-stock",
      warranty: "Bảo hành 12 tháng",
      img: "maybom.jpg",
      desc: "Vận hành êm ái, tự động đóng ngắt khi mở/khóa vòi nước, giúp máy giặt và vòi sen chảy khỏe."
    },

    /* --- ĐIỆN LẠNH --- */
    {
      id: "p16",
      categoryId: "dien-lanh",
      name: "Tủ lạnh Inverter 315L tiết kiệm điện",
      brand: "Samsung",
      price: "9.500.000đ",
      status: "in-stock",
      warranty: "Bảo hành chính hãng 24 tháng",
      img: "tulanh.jpg",
      desc: "Ngăn đông mềm bảo quản thịt cá tươi ngon không cần rã đông, công nghệ Inverter chạy êm và cực kỳ tiết kiệm điện."
    },
    {
      id: "p17",
      categoryId: "dien-lanh",
      name: "Máy giặt cửa ngang Inverter 9kg",
      brand: "LG",
      price: "8.200.000đ",
      status: "in-stock",
      warranty: "Bảo hành động cơ 10 năm",
      img: "giadung.png",
      desc: "Giặt sạch sâu bảo vệ sợi vải, vận hành êm ái không rung lắc, phù hợp gia đình 4–6 thành viên."
    },

    /* --- THIẾT BỊ ĐIỆN TỬ --- */
    {
      id: "p18",
      categoryId: "dien-tu",
      name: "Lò vi sóng cơ 20L dễ sử dụng",
      brand: "Panasonic",
      price: "1.850.000đ",
      status: "in-stock",
      warranty: "Bảo hành 12 tháng",
      img: "giadung.png",
      desc: "Núm vặn cơ bền bỉ rất dễ dùng cho cả người lớn tuổi, hâm nóng và rã đông thức ăn chỉ trong vài phút."
    },
    {
      id: "p19",
      categoryId: "dien-tu",
      name: "Bàn là hơi nước chống dính",
      brand: "Tefal",
      price: "980.000đ",
      status: "in-stock",
      warranty: "Bảo hành 12 tháng",
      img: "giadung.png",
      desc: "Phun hơi nước mạnh giúp làm phẳng quần áo nhanh chóng, mặt đế chống dính lướt êm trên mọi chất liệu vải."
    },

    /* --- THIẾT BỊ LÀM SẠCH --- */
    {
      id: "p20",
      categoryId: "lam-sach",
      name: "Máy hút bụi cầm tay lực hút khỏe",
      brand: "Electrolux",
      price: "1.200.000đ",
      status: "in-stock",
      warranty: "Bảo hành 12 tháng",
      img: "giadung.png",
      desc: "Thiết kế gọn nhẹ dễ dàng hút bụi sàn nhà, gầm giường, ghế sofa và khe cửa sổ."
    },

    /* --- THIẾT BỊ ĐIỆN --- */
    {
      id: "p21",
      categoryId: "dien",
      name: "Ổ cắm điện đa năng 6 lỗ chịu tải cao",
      brand: "Lioa",
      price: "185.000đ",
      status: "in-stock",
      warranty: "Bảo hành 12 tháng",
      img: "giadung.png",
      desc: "Lõi đồng nguyên chất tiếp xúc chắc chắn, có aptomat tự ngắt khi quá tải, dây dài 3m tiện lợi."
    },
    {
      id: "p22",
      categoryId: "dien",
      name: "Bóng đèn LED tròn 12W ánh sáng trắng",
      brand: "Rạng Đông",
      price: "45.000đ",
      status: "in-stock",
      warranty: "Đổi mới 12 tháng nếu lỗi",
      img: "giadung.png",
      desc: "Ánh sáng trung thực không nhấp nháy hại mắt, tiết kiệm điện năng và tuổi thọ cao."
    },

    /* --- GIA DỤNG KHÁC --- */
    {
      id: "p23",
      categoryId: "khac",
      name: "Bộ hộp đựng thực phẩm 10 món",
      brand: "Lock&Lock",
      price: "280.000đ",
      status: "in-stock",
      warranty: "Nhựa nguyên sinh an toàn",
      img: "giadung.png",
      desc: "Nắp khóa 4 cạnh kín hơi chống tràn, dùng được trong tủ lạnh và lò vi sóng."
    },
    {
      id: "p24",
      categoryId: "khac",
      name: "Kệ để đồ nhà bếp 3 tầng chắc chắn",
      brand: "Việt Nam",
      price: "450.000đ",
      status: "in-stock",
      warranty: "Khung thép sơn tĩnh điện",
      img: "giadung.png",
      desc: "Giúp sắp xếp nồi niêu, gia vị, lò vi sóng gọn gàng ngăn nắp, chịu lực tốt."
    }
  ]
};