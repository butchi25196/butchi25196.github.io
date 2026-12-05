/* =====================================================================
   NỘI DUNG BẢO TÀNG HỒ CHÍ MINH 3D (HPEduVerse · HPEdu Explore) – chỉ cần sửa tệp này
   ---------------------------------------------------------------------
   • Ảnh, mô hình, nhạc: chép bản GỐC vào thư mục nguon/ rồi chạy công cụ tối ưu (xem HUONG-DAN.txt).
     Công cụ tự đổi tên (không dấu) và ghi vào website/images, website/models, website/audio.
     Ví dụ ảnh 'Ba Đình 1945.jpg' → anh: 'images/ba-dinh-1945.webp'
   • Video: dán MÃ YouTube (phần sau "v=" trong đường link), ví dụ youtube: 'dQw4w9WgXcQ'
   • Loại hiện vật (loai):
       'bang'        – bảng thông tin (nhan, tieuDe, noiDung, anh)
       'chuyen'      – thẻ câu chuyện (tieuDe, noiDung, anh)
       'trichdan'    – trích dẫn (noiDung, tacGia)
       'mocthoigian' – dòng thời gian (tieuDe, moc: [[năm, mô tả], ...])
       'hanhtrinh'   – lộ trình (tieuDe, diem: [...], noiDung)
       'danhsach'    – danh sách đánh số (tieuDe, muc: [...])
       'anh'         – khung ảnh (anh, chuThich, noiDung)
       'video'       – màn hình video (tieuDe, youtube, noiDung)
       'sach'        – tủ sách (tieuDe, sach: [{ten, nam, mau, moTa}])
     Hiện vật giữa phòng (giua):
       'mohinh'      – bục trưng bày mô hình GLB (khe: 'tau', chuThich, noiDung)
       'quacau'      – quả địa cầu xoay
       'sachmo'      – cuốn sách mở trên giá
       'tracnghiem'  – ki-ốt trắc nghiệm (cauHoi: [{hoi, chon:[...], dung: số thứ tự đúng (0..)}])
       'ghe'         – dãy ghế ngồi xem
   • Mỗi phòng: tối đa 3 hiện vật ở tường trái (trai), 3 ở tường phải (phai), 1 ở chính diện (truoc).
   ===================================================================== */

/* ------------------------- NHẬN DIỆN THƯƠNG HIỆU (dùng chung toàn dự án) -------------------------
   Mọi tiêu đề, đầu trang, chân trang, màn hình chờ, menu, bảng giới thiệu, chữ trong không gian 3D
   và lời thuyết minh mở đầu/kết thúc đều lấy từ khối này. Chỉ sửa ở đây. */
window.THUONG_HIEU = {
  ten: 'HPEduVerse',                                         // thương hiệu chính
  khauHieu: 'Khám phá tri thức – Kiến tạo tương lai',
  nhanh: [                                                   // hai nhánh của hệ sinh thái
    { ma: 'learn', ten: 'HPEdu Learn', moTa: 'Học tập theo CTGDPT 2018' },
    { ma: 'explore', ten: 'HPEdu Explore', moTa: 'Khám phá tri thức nhân loại' }
  ],
  module: 'Bảo tàng Hồ Chí Minh 3D',                         // module hiện tại
  nhanhModule: 'HPEdu Explore',                              // thuộc nhánh
  danhMuc: 'Bảo tàng & Di sản',                              // chuyên mục trong nhánh
  ghiNhan: 'Sản phẩm của học sinh Trường PTNT TH&THCS Hướng Phùng',   // dòng ghi nhận chính thức
  gioiThieuNgan: 'Một module của hệ sinh thái HPEduVerse – sản phẩm của học sinh Trường PTNT TH&THCS Hướng Phùng. Bước qua cánh cổng, chiêm ngưỡng tượng đồng Bác Hồ giữa tiền sảnh kiểu đình Việt, khám phá chín phòng trưng bày và những kỷ vật giản dị của Người.',
  logo: 'images/hpeduverse.svg',                 // logo màu (nền sáng)
  logoTrang: 'images/hpeduverse-trang.svg',      // logo đảo màu (nền tối)
  bieuTuong: 'images/hpeduverse-mark.svg',       // biểu tượng lục giác HP
  bieuTuongTrang: 'images/hpeduverse-mark-trang.svg',
  // Cách đọc cho giọng đọc tự động (chỉ dùng khi phát âm, phụ đề vẫn giữ chữ viết gốc)
  phatAm: {
    'HPEduVerse': 'Ếch-pi Ê-đu Vơ-xơ',
    'HPEdu Explore': 'Ếch-pi Ê-đu Ếch-xơ-plo',
    'PTNT TH&THCS': 'Pê Tê En Tê, Tiểu học và Trung học cơ sở',
    'TH&THCS': 'Tiểu học và Trung học cơ sở'
  }
};

window.CONFIG = {
  tenTruong: 'Trường PTNT TH&THCS Hướng Phùng',   // tên đầy đủ
  tenNgan: 'PTNT TH&THCS Hướng Phùng',            // tên ngắn hiện trên thanh công cụ
  namHoc: 'Năm học 2026 – 2027',

  moHinh: {
    // Tượng Bác Hồ trên bục tiền sảnh
    // file: bản máy tính (≈300 nghìn tam giác) · fileNhe: bản điện thoại (≈90 nghìn tam giác) – tạo tự động bằng công cụ tối ưu
    tuong: { file: 'models/tuong-bac-ho.glb', fileNhe: 'models/tuong-bac-ho-nhe.glb', chieuCao: 3.2, xoay: 0 },   // tượng bán thân lớn: ngang ≈ 1/3 vách sau
    // Mô hình con tàu giữa Phòng 1
    tau:   { file: 'models/tau.glb', fileNhe: 'models/tau-nhe.glb', chieuDai: 2.5, xoay: 90 },
    // Chậu cây lưỡi hổ ở các góc phòng trưng bày
    cayCanh: { file: 'models/cay-luoi-ho.glb', chieuCao: 2.5 },
    // Quả địa cầu giữa Phòng 2 (các điểm đánh dấu lấy theo vĩ độ/kinh độ trong PHÒNG 2 > giua > diem)
    quaCau:  { file: 'models/qua-dia-cau.glb', chieuCao: 2.9 },
    // Cây trúc 4 góc tiền sảnh, tre ngà trước cổng, cây xanh bên đường (chieuCao: mét)
    cayTruc:  { file: 'models/cay-truc.glb', chieuCao: 2.6 },
    treNga:   { file: 'models/cay-tre-nga.glb', chieuCao: 6.5 },
    cayDuong: { file: 'models/cay.glb', chieuCao: 6.5 },
    // Cổng chính và 2 tranh sen dùng ảnh: images/cua-cong-truoc-trai|phai.webp, cua-cong-sau.webp, tranh-hoa-sen-trai|phai.webp
    // Hai khóm hoa sen trong bồn đá hai bên tượng Bác (chieuCao: mét)
    hoaSenTrai: { file: 'models/hoa-sen-trai.glb', chieuCao: 2.1 },
    hoaSenPhai: { file: 'models/hoa-sen-phai.glb', chieuCao: 2.1 },
    // Ghế đôi rạp chiếu phim (Phòng 7), ghế dài tiền sảnh, ki-ốt trắc nghiệm (Phòng 8)
    gheRap: { file: 'models/ghe-rap-phim.glb', fileNhe: 'models/ghe-rap-phim-nhe.glb' },
    gheDai: { file: 'models/ghe-dai.glb' },
    kiosk:  { file: 'models/kiosk.glb', chieuCao: 1.25 },
    // Tủ kính & bục trưng bày (phòng 9: kỷ vật; phòng 1: bục dài dưới mô hình tàu)
    tuKinh: {
      ngang: { file: 'models/tu-ngang.glb', fileNhe: 'models/tu-ngang-nhe.glb' },          // tủ ngang: 2 bộ trang phục
      vua:   { file: 'models/tu-vua.glb', fileNhe: 'models/tu-vua-nhe.glb' },              // tủ vừa: va li mây
      hep:   { file: 'models/tu-hep.glb', fileNhe: 'models/tu-hep-nhe.glb' },              // tủ cao hẹp: cây gậy song
      vuong: { file: 'models/tu-kinh-vuong.glb', fileNhe: 'models/tu-kinh-vuong-nhe.glb' }, // tủ kính vuông: dép, mũ, máy chữ
      bucVuong: { file: 'models/buc-vuong.glb' }                                           // bục vuông kê dưới tủ kính vuông
    },
    bucDai: { file: 'models/buc-dai.glb' },
    // Đèn tuýp rọi tranh: chép tệp models/den-tuyp.glb rồi bỏ dấu // ở dòng dưới để thay toàn bộ đèn tuýp vẽ sẵn
    denTuyp: { file: 'models/den-tuyp.glb' },
  },
  // Ghi công mô hình 3D tải từ Sketchfab (hiện trong mục "Nguồn ảnh & giấy phép")
  ghiCongMoHinh: [
    { ten: 'Red Cinema chair (ghế rạp phim)', tacGia: 'Kemo graphics', giayPhep: 'CC BY 4.0', nguon: 'https://sketchfab.com/3d-models/red-cinema-chair-57967c721c4e470f9e4026160047c9bc' },
    { ten: 'Interactive Kiosk (ki-ốt trắc nghiệm)', tacGia: 'woodluyr', giayPhep: 'Sketchfab Standard', nguon: 'https://sketchfab.com/3d-models/interactive-kiosk-282b9f6dc08740218d6fae7d1b7d7936' },
    { ten: 'Museum Display Table (bục dài)', tacGia: 'Charlotte Kimberly Andreassen', giayPhep: 'CC BY 4.0', nguon: 'https://sketchfab.com/3d-models/museum-display-table-7019a89d5b85456ba41156c46ca302bf' },
    { ten: 'Small Museum Display Case (bục vuông)', tacGia: 'Charlotte Kimberly Andreassen', giayPhep: 'CC BY 4.0', nguon: 'https://sketchfab.com/3d-models/small-museum-display-case-bcc6c9850ce8455897196555418c6fa7' },
    { ten: 'Museum Showcase – Die Vitrine (tủ kính vuông)', tacGia: 'Samuel Francis Johnson (Oneironauticus)', giayPhep: 'CC BY 4.0', nguon: 'https://sketchfab.com/3d-models/museum-showcase-die-vitrine-8ac020233ece4deabdb308e19b1453ba' },
    { ten: 'Showcases – asset pack (tủ ngang, tủ vừa, tủ hẹp)', tacGia: 'Samuel Francis Johnson (Oneironauticus)', giayPhep: 'CC BY 4.0', nguon: 'https://sketchfab.com/3d-models/showcases-asset-pack-d039c79e436d4473a48725bc997be402' },
    { ten: 'Fluorescent Lamp (đèn tuýp)', tacGia: 'brodys_arts', giayPhep: 'CC BY 4.0', nguon: 'https://sketchfab.com/3d-models/fluorescent-lamp-f8b633d2817640c5a4dae41328ba1f53' },
    { ten: 'Sắc lệnh', tacGia: 'seawitch.vn', giayPhep: 'CC BY 4.0', nguon: 'https://sketchfab.com/3d-models/sac-lenh-f5cd4d45a0bb4dd2b5161125d29b368f' },
    { ten: 'Sắc lệnh, Công báo, Nghị định', tacGia: 'seawitch.vn', giayPhep: 'CC BY 4.0', nguon: 'https://sketchfab.com/3d-models/sac-lenh-cong-bao-nghi-inh-d0bf7a8935044da08c8a78472aa37e36' },
    { ten: 'Thư Bác Hồ gửi chiến sĩ', tacGia: 'seawitch.vn', giayPhep: 'CC BY 4.0', nguon: 'https://sketchfab.com/3d-models/thu-bac-ho-gui-chien-si-6c7b122e1cf84267b0f01276754b72e1' },
    { ten: 'Thư Bác Hồ gửi công nhân', tacGia: 'seawitch.vn', giayPhep: 'CC BY 4.0', nguon: 'https://sketchfab.com/3d-models/thu-bac-ho-gui-cong-nhan-58751ac7a56749189485c14efc2c3622' },
    { ten: 'Thư của Chủ tịch HCM và Tuyên cáo', tacGia: 'seawitch.vn', giayPhep: 'CC BY 4.0', nguon: 'https://sketchfab.com/3d-models/thu-cua-chu-tich-hcm-va-tuyen-cao-17f2cc71bbac434fa21676e534174d1f' }
  ],

  // Ảnh vách đỏ phía sau tượng (vuông). Bản nhẹ dùng cho điện thoại. Để trống: tự vẽ vách đỏ.
  vachSauTuong: 'images/vach-sau-tuong.webp',
  vachSauTuongNhe: 'images/vach-sau-tuong-nhe.webp',

  nhacNen: 'audio/nen-sanh.mp3',   // âm nền (lặp lại). Để trống: dùng nhạc dân tộc tổng hợp sẵn (0 KB)
  // Hiệu ứng âm thanh giao diện. Xoá dòng nào thì hiệu ứng đó tắt.
  amThanh: {
    click: 'audio/click.mp3', hover: 'audio/hover.mp3', moBang: 'audio/mo-bang.mp3', dongBang: 'audio/dong-bang.mp3',
    chuyenPhong: 'audio/chuyen-phong.mp3', moCong: 'audio/mo-cong.mp3', dung: 'audio/dung.mp3', sai: 'audio/sai.mp3',
    hoanThanh: 'audio/hoan-thanh.mp3', go: 'audio/go-tim-kiem.mp3',
    diChuyen: 'audio/di-chuyen.mp3',    // tiếng khi bấm xuống sàn để di chuyển
    dongDau: 'audio/dong-dau.mp3',      // tiếng đóng dấu ĐÃ THAM QUAN (hộ chiếu)
    nhanHuyHieu: 'audio/nhan-huy-hieu.mp3', // tiếng nhận huy hiệu trống đồng
    dongCua: 'audio/cua-dong.mp3'       // tiếng cánh cửa phòng khép lại (chép tệp cua-dong.mp3 vào thư mục audio)
  },
  // Texture ảnh tùy chọn (tạo theo nguon/PROMPT-TEXTURE.txt). Để trống: dùng hoa văn vẽ sẵn.
  // Mỗi tệp nên có thêm bản nhẹ cùng tên đuôi -nhe.webp cho điện thoại.
  texture: {
    cuaPhong: 'images/cua-phong.webp',             // cánh cửa phòng ở tiền sảnh (mỗi cánh)
    cuaHam: 'images/cua-ham.webp',                 // cửa vuông cuối đường hầm (lối vào phòng) và cửa ra trong phòng
    vaiNhung: 'images/vai-nhung-do.webp',          // vải nhung đỏ phủ đáy tủ trưng bày, khay dép, bục va li
    thamDo: 'images/tham-do.webp',                 // thảm đỏ lối vào tượng (lặp theo chiều dọc)
    bacCap: 'images/bac-cap-granite.webp',         // bậc cấp & bờ đá granite trước cổng
    sanNgoai: 'images/san-ngoai.webp',             // sân lát đá trước cổng
    duongNhua: 'images/duong-nhua.webp',           // mặt đường nhựa
    bauTroi: 'images/bau-troi.webp',               // phông trời + hàng cây xa phía sau cổng
    tranhQue: 'images/tranh-que.webp',             // dải tranh quê hương trên tường hai bên tiền sảnh
    trongDongTran: 'images/trong-dong-tran.webp',  // mặt trống đồng trên trần tiền sảnh
    tranNha: 'images/tran-nha.webp',
    // Rạp chiếu phim (Phòng 7)
    sanRap: 'images/san-rap-phim.webp', tuongRap: 'images/tuong-rap-phim.webp', tranRap: 'images/tran-rap-phim.webp',
    opChanTuongRap: 'images/op-chan-tuong-rap-phim.webp', sanSanKhau: 'images/san-san-khau.webp', opChanSanKhau: 'images/op-chan-san-khau.webp',
    tranGiatCap: 'images/tran-giat-cap.webp',      // trần giật cấp (phần trần thấp quanh mép) các phòng               // ô trần gỗ tiền sảnh (mỗi ô 2 × 2 m)
    vienTuong: 'images/vien-tuong.webp',           // viền trang trí chim Lạc trên tường (tiền sảnh, phòng 9)
    diemTran: 'images/diem-tran.webp',             // diềm trần giật cấp trong các phòng
    goVuong: 'images/go-vuong.webp',               // gỗ cho các hạng mục vuông (bàn, bệ, khung, ghế)
    goTron: 'images/go-tron.webp',                 // gỗ cho các hạng mục tròn (cột, chân bục)
    chanTuong: 'images/chan-tuong.webp'            // ốp chân tường phòng 9
  },
  apiGoogleScript: '',     // URL Web app Google Apps Script (bộ đếm lượt xem + Sổ cảm tưởng)
  thuMucThuyetMinh: 'audio/thuyet-minh/',   // thư mục chứa các tệp mp3 thuyết minh (tên tệp = id trong THUYET_MINH)
  tuCam: []                // thêm từ cấm riêng cho Sổ cảm tưởng, ví dụ: ['từ a', 'từ b']
};

/* ------------------------- TÀI LIỆU THAM CHIẾU -------------------------
   Nội dung các phòng được biên soạn và đối chiếu theo các tài liệu dưới đây.
   Mỗi hiện vật có trường tl: [['S1', 'trang/chương'], ...]. Hiện vật có kiemTra: true là chi tiết
   CHƯA tìm thấy trong các tài liệu này – thầy cô cần đối chiếu thêm trước khi sử dụng chính thức. */
window.NGUON_TL = {
  S1: {
    ten: 'Chuyện kể về thời niên thiếu của Bác Hồ',
    tacGia: 'Bùi Ngọc Tam (biên soạn)',
    xb: 'NXB Chính trị quốc gia – Sự thật, Hà Nội, 2014'
  },
  S2: {
    ten: 'Chuyện kể về Bác Hồ qua các tài liệu và hiện vật',
    tacGia: 'Khu Di tích Chủ tịch Hồ Chí Minh tại Phủ Chủ tịch',
    xb: 'NXB Chính trị quốc gia – Sự thật, Hà Nội, 2017'
  },
  S3: {
    ten: 'Chuyện thường ngày của Bác Hồ',
    tacGia: 'Hồng Khanh',
    xb: 'NXB Chính trị quốc gia – Sự thật, Hà Nội, 2015'
  },
  S4: {
    ten: 'Những mẩu chuyện về đời hoạt động của Hồ Chủ tịch',
    tacGia: 'Trần Dân Tiên',
    xb: 'NXB Trẻ, TP. Hồ Chí Minh, 2005'
  },
  S5: {
    ten: 'Nhật ký trong tù (bản dịch trọn vẹn)',
    tacGia: 'Hồ Chí Minh; Viện Văn học dịch, chỉnh lý',
    xb: 'NXB Văn học, Hà Nội, 1990'
  },
  S6: { ten: 'Bản yêu sách 8 điểm (tài liệu tham khảo)', tacGia: '', xb: '' },
  S7: {
    ten: 'Bảo tàng Hồ Chí Minh – trưng bày thường trực (Tổ hợp 1, Tổ hợp 3) và chuyên mục Chuyện kể về Hồ Chí Minh',
    tacGia: 'Bảo tàng Hồ Chí Minh',
    xb: 'baotanghochiminh.vn',
    url: 'https://baotanghochiminh.vn/trung-bay-thuong-xuyen.htm'
  },
  S8: { ten: 'Câu chuyện “Đôi dép của Bác”', tacGia: '', xb: '' },
  S9: { ten: 'Hồ Chí Minh Toàn tập, tập 4 (1945 – 1946)', tacGia: 'Hồ Chí Minh', xb: 'NXB Chính trị quốc gia – Sự thật, Hà Nội, 2011 · bản điện tử: hochiminh.vn' }
};

/* ----------------------------- TIỀN SẢNH ----------------------------- */
window.SANH = {
  ten: 'Tiền sảnh',
  gioiThieu: 'Chào mừng các bạn đến với Bảo tàng Hồ Chí Minh 3D, module thuộc HPEdu Explore của hệ sinh thái HPEduVerse. Ở trung tâm tiền sảnh là tượng đồng Chủ tịch Hồ Chí Minh đặt trên bệ đá giữa hai khóm sen hồng. Hai bên tiền sảnh là chín phòng trưng bày, sắp xếp theo hành trình cuộc đời và sự nghiệp của Người.',
  tuong: {
    tieuDe: 'Chủ tịch Hồ Chí Minh (19/5/1890 – 2/9/1969)',
    thoiGian: '1890 – 1969',
    diaDiem: 'Quê hương: Kim Liên, Nam Đàn, Nghệ An',
    noiDung: 'Chủ tịch Hồ Chí Minh, lúc nhỏ tên là Nguyễn Sinh Cung, sinh ngày 19/5/1890 tại làng Hoàng Trù (quê ngoại) và lớn lên ở làng Kim Liên – làng Sen (quê nội), huyện Nam Đàn, tỉnh Nghệ An. Người là lãnh tụ của cách mạng Việt Nam, người sáng lập Đảng Cộng sản Việt Nam và khai sinh nước Việt Nam Dân chủ Cộng hòa.',
    chiTiet: 'Hai khóm sen bên bệ tượng gợi nhớ làng Sen quê nội của Bác và hương sen “đang mùa nở rộ” trong ngày Người ra đời – mồng một tháng Tư năm Canh Dần, tức ngày 19/5/1890.\n\nSuốt cuộc đời, Người mang nhiều tên gọi: Nguyễn Sinh Cung, Nguyễn Tất Thành, Văn Ba, Nguyễn Ái Quốc và Hồ Chí Minh. Người qua đời lúc 9 giờ 47 phút sáng ngày 2/9/1969 tại Hà Nội.',
    tl: [['S1', 'chương về quê hương, gia đình'], ['S2', 'Bộ sưu tập đồng hồ'], ['S7', 'Tổ hợp 1']]
  },
  bangRon: [
    { noiDung: 'Không có gì quý hơn độc lập, tự do', tacGia: 'Hồ Chí Minh', anhBang: 'images/bang/khong-co-gi-quy-hon.webp', tiLe: 0.885 },
    {
      noiDung: 'Đoàn kết, đoàn kết, đại đoàn kết. Thành công, thành công, đại thành công',
      tacGia: 'Hồ Chí Minh'
    }
  ]
};

/* ------------------------------ CÁC PHÒNG -----------------------------
   Mỗi hiện vật: loai, tieuDe, noiDung (đoạn chính), chiTiet (đọc thêm, các đoạn cách nhau bằng dòng trống),
   thoiGian, diaDiem (thông tin nhanh), tl (tài liệu tham chiếu), kiemTra (cần đối chiếu thêm).
   Ảnh: anh, tenTep, tacGia, giayPhep, lienKetGiayPhep, nguon (trang gốc), daChinhSua. */
window.PHONG = [
  /* ===== PHÒNG 1: TIỂU SỬ BÁC HỒ ===== */
  {
    ten: 'Tiểu sử Bác Hồ',
    // v14: tường sau đặt 2 bảng trích dẫn (ảnh thiết kế sẵn) bên phải cửa ra; doc = vị trí dọc tường (m)
    tuongSau: [
      { loai: 'trichdan', noiDung: 'Không có gì quý hơn độc lập, tự do', tacGia: 'Hồ Chí Minh', anhBang: 'images/bang/khong-co-gi-quy-hon.webp', tiLe: 0.885, doc: 2.95, rong: 2.15, cao: 2.45 },
      { loai: 'trichdan', noiDung: 'Tôi muốn đi ra nước ngoài, xem nước Pháp và các nước khác. Sau khi xem xét họ làm như thế nào, tôi sẽ trở về giúp đồng bào chúng ta.', tacGia: 'Nguyễn Tất Thành, 1911', anhBang: 'images/bang/toi-muon-di-ra-nuoc-ngoai.webp', tiLe: 1, doc: 5.6, rong: 2.25, cao: 2.3, tl: [['S1', 'tr. 147–149']] }
    ],
    ngan: 'Tiểu sử',
    mau: '#13408a',
    gioiThieu: 'Phòng một kể về quê hương, gia đình và những năm tuổi trẻ của Chủ tịch Hồ Chí Minh: từ làng Sen, Nam Đàn đến kinh thành Huế, Phan Thiết, Sài Gòn và ngày 5/6/1911 rời Bến Nhà Rồng ra đi tìm đường cứu nước. Giữa phòng là mô hình con tàu Đô đốc Latouche-Tréville.',
    // Ảnh tư liệu bổ sung: tự đặt vào chỗ trống trên tường (ô bên còn trống, hai bên bảng chính diện) và tự căn khung theo tỉ lệ ảnh
    anhPhu: [
      {
        anh: 'images/anh/mam-go-kim-lien.webp',
        chuThich: 'Mâm gỗ trong ngôi nhà cụ Phó bảng Nguyễn Sinh Sắc – Khu di tích Kim Liên',
        noiDung: 'Kỷ vật mâm gỗ trong ngôi nhà của cụ Phó bảng Nguyễn Sinh Sắc tại Khu di tích lịch sử Kim Liên (Nam Đàn, Nghệ An), quê nội của Bác.',
        tenTep: 'Mâm gỗ tại nhà cụ Phó bảng Nguyễn Sinh Sắc - Khu di tích lịch sử Kim Liên.jpg',
        tacGia: 'Duyphuong',
        giayPhep: 'Phạm vi công cộng',
        nguon: 'https://commons.wikimedia.org/wiki/File:M%C3%A2m_g%E1%BB%97_t%E1%BA%A1i_nh%C3%A0_c%E1%BB%A5_Ph%C3%B3_b%E1%BA%A3ng_Nguy%E1%BB%85n_Sinh_S%E1%BA%AFc_-_Khu_di_t%C3%ADch_l%E1%BB%8Bch_s%E1%BB%AD_Kim_Li%C3%AAn.jpg',
        daChinhSua: true
      },
      {
        anh: 'images/anh/di-chuc.webp',
        chuThich: 'Bút tích Di chúc năm 1969 – trang sửa phần mở đầu',
        noiDung: 'Trang bản thảo Di chúc viết tay của Chủ tịch Hồ Chí Minh năm 1969, có bút tích sửa phần mở đầu. Người viết và bổ sung bản Di chúc từ năm 1965 đến năm 1969.',
        tenTep: 'Ho Chi Minh\'s will 1969 handwriting version correcting the opening.png',
        tacGia: 'Hồ Chí Minh',
        giayPhep: 'Phạm vi công cộng',
        nguon: 'https://commons.wikimedia.org/wiki/File:Ho_Chi_Minh%27s_will_1969_handwriting_version_correcting_the_opening.png',
        daChinhSua: true
      }
    ],
    truoc: {
      loai: 'mocthoigian',
      tieuDe: 'Hành trình 79 mùa xuân',
      moc: [
        ['1890', '19/5: Ra đời tại làng Hoàng Trù, xã Kim Liên, Nam Đàn, Nghệ An'],
        ['1901', 'Thân phụ đỗ Phó bảng; thân mẫu mất tại Huế (10/2/1901)'],
        ['1907', 'Đỗ primaire, vào học Trường Quốc học Huế'],
        ['1910', 'Dạy học ở Trường Dục Thanh, Phan Thiết'],
        ['1911', '5/6: Rời Bến Nhà Rồng, ra đi tìm đường cứu nước'],
        ['1919', 'Ký tên Nguyễn Ái Quốc dưới Bản yêu sách của nhân dân An Nam'],
        ['1930', 'Chủ trì hợp nhất các tổ chức cộng sản, thành lập Đảng'],
        ['1941', 'Trở về Tổ quốc, hoạt động ở Pác Bó, Cao Bằng'],
        ['1945', '2/9: Đọc Tuyên ngôn Độc lập tại Quảng trường Ba Đình'],
        ['1969', '2/9: Người qua đời lúc 9 giờ 47 phút tại Hà Nội']
      ],
      noiDung: 'Mười mốc lớn trong cuộc đời Chủ tịch Hồ Chí Minh. Các phòng tiếp theo kể chi tiết từng chặng đường.',
      tl: [['S1'], ['S6'], ['S3', 'chương Những nơi ở'], ['S2', 'Bộ sưu tập đồng hồ']],
      kiemTraMoc: ['1930', '1941']
    },
    trai: [
      {
        loai: 'bang',
        nhan: 'Quê hương',
        tieuDe: 'Làng Sen – Nam Đàn',
        thoiGian: '19/5/1890',
        diaDiem: 'Làng Hoàng Trù và làng Kim Liên, Nam Đàn, Nghệ An',
        noiDung: 'Bác sinh ngày 19/5/1890 (mồng một tháng Tư năm Canh Dần) trong ngôi nhà tranh của ông bà ngoại ở làng Hoàng Trù. Ông ngoại đặt tên cho cháu là Nguyễn Sinh Cung. Quê nội của Bác là làng Kim Liên, còn gọi là làng Sen, cách đó không xa.',
        chiTiet: 'Ngôi nhà nơi Bác chào đời có chiếc giường nhỏ bằng gỗ xoan, liếp nứa, trải chiếc chiếu cói mộc. Năm ấy là mùa sen nở, cả làng thơm ngát hương sen.\n\nTên Nguyễn Tất Thành được ghi vào sổ làng từ nhỏ, nhưng đến năm 1910 mới chính thức dùng thay cho tên Nguyễn Sinh Cung.',
        tl: [['S1', 'tr. 46; phần Ngôi nhà nơi chào đời'], ['S7', 'Tổ hợp 1']]
      },
      {
        loai: 'bang',
        nhan: 'Gia đình',
        tieuDe: 'Gia đình nhà nho yêu nước',
        thoiGian: '1901',
        diaDiem: 'Nghệ An – Huế',
        noiDung: 'Thân phụ là cụ Nguyễn Sinh Sắc (sau đổi tên là Nguyễn Sinh Huy), đỗ Phó bảng khoa thi Hội năm Tân Sửu 1901. Thân mẫu là bà Hoàng Thị Loan, người mẹ hiền hậu, đảm đang, mất tại Huế ngày 10/2/1901. Bác có chị gái là Nguyễn Thị Thanh và anh trai là Nguyễn Sinh Khiêm (Nguyễn Tất Đạt).',
        chiTiet: 'Năm 1895, cả gia đình theo cụ Sắc vào Huế. Con đường “thiên lý” từ Vinh vào Huế dài ngót 400 km, cả nhà đi bộ ròng rã hơn nửa tháng; cậu bé Cung mỏi chân thì được cha cõng.\n\nSau ngày bà Loan mất ở Huế, cậu Cung nhỏ tuổi phải bế em là Nguyễn Sinh Xin đi xin sữa. Bà con dân phố Huế đã giúp lo hậu sự cho bà.',
        tl: [['S1', 'chương Vượt đường thiên lý vào Kinh; tr. 36'], ['S3', 'chương Những nơi ở'], ['S7', 'Tổ hợp 1']]
      },
      {
        loai: 'bang',
        nhan: 'Tuổi trẻ',
        tieuDe: 'Những năm học tập và dạy học',
        thoiGian: '1907 – 1911',
        diaDiem: 'Huế – Quy Nhơn – Phan Thiết – Sài Gòn',
        noiDung: 'Cuối năm 1907, Nguyễn Tất Thành là một trong bảy người đỗ bằng primaire (tiểu học) trên tổng số 35 học sinh, rồi thi vào Trường Quốc học Huế. Đầu thu năm 1910, anh vào Phan Thiết, dạy học tại Trường Dục Thanh, sau đó vào Sài Gòn chuẩn bị ra nước ngoài.',
        chiTiet: 'Ở Huế, anh say mê đọc sách của các nhà khai sáng Pháp như Môngtétxkiơ, Rútxô, Vônte, và tận mắt chứng kiến phong trào chống thuế ở Trung Kỳ năm 1908.\n\nỞ Trường Dục Thanh, thầy giáo Thành là người khởi xướng phong trào thể dục thể thao: mỗi sáng sớm gọi học sinh ra sân tập. Ngày nghỉ, thầy dẫn học trò đi dã ngoại, tắm biển và kể chuyện cho các em nghe.',
        tl: [['S1', 'tr. 86, 99, 133–134']],
        anh: 'images/anh/quoc-hoc.webp',
        tenTep: 'Quốc Học – Huế High School for the Gifted (entrance) (2024) - img 01.jpg',
        tacGia: 'Chainwit.',
        giayPhep: 'CC BY 4.0',
        lienKetGiayPhep: 'https://creativecommons.org/licenses/by/4.0/deed.vi',
        nguon: 'https://commons.wikimedia.org/wiki/File:Qu%E1%BB%91c_H%E1%BB%8Dc_%E2%80%93_Hu%E1%BA%BF_High_School_for_the_Gifted_(entrance)_(2024)_-_img_01.jpg',
        daChinhSua: true
      }
    ],
    phai: [
      {
        loai: 'bang',
        nhan: '5/6/1911',
        tieuDe: 'Ra đi tìm đường cứu nước',
        thoiGian: '5/6/1911',
        diaDiem: 'Bến Nhà Rồng, Sài Gòn',
        noiDung: 'Với tên mới là Văn Ba, Nguyễn Tất Thành xin làm phụ bếp trên tàu Đô đốc Latouche-Tréville. Ngày 5/6/1911, con tàu rời bến cảng Nhà Rồng đi Xinhgapo rồi sang Pháp, mở đầu hành trình 30 năm tìm đường cứu nước.',
        chiTiet: 'Anh từng nói với một người bạn: “Tôi muốn đi ra nước ngoài, xem nước Pháp và các nước khác. Sau khi xem xét họ làm như thế nào, tôi sẽ trở về giúp đồng bào chúng ta”.\n\nLàm phụ bếp, mỗi ngày anh phải dậy từ sớm, làm việc vất vả đến tối, nhưng khi mọi người nghỉ ngơi, anh Ba vẫn miệt mài đọc và viết đến khuya.',
        tl: [['S1', 'tr. 147–149'], ['S4', 'Phần 1'], ['S6']]
      },
      {
        loai: 'bang',
        nhan: '1945 – 1969',
        tieuDe: 'Chủ tịch nước',
        thoiGian: '2/9/1945 – 2/9/1969',
        diaDiem: 'Hà Nội – chiến khu Việt Bắc',
        noiDung: 'Chiều 25/8/1945, Bác về Hà Nội, ở tại nhà số 48 Hàng Ngang và soạn thảo bản Tuyên ngôn Độc lập. Ngày 2/9/1945, tại Quảng trường Ba Đình, Người đọc Tuyên ngôn, khai sinh nước Việt Nam Dân chủ Cộng hòa, và là Chủ tịch nước cho đến khi qua đời.',
        chiTiet: 'Đang đọc Tuyên ngôn, Bác dừng lại hỏi: “Tôi nói đồng bào nghe rõ không?”. Cả biển người đồng thanh đáp: “Nghe rõ!”.\n\nTừ tháng 12/1954, Bác sống và làm việc trong khu Phủ Chủ tịch; từ ngày 17/5/1958 chuyển sang ở ngôi nhà sàn bên ao cá cho đến những ngày cuối đời.',
        tl: [['S3', 'chương Những nơi ở'], ['S2', 'Sưu tập chiếu cói']]
      },
      {
        loai: 'trichdan',
        tacGia: 'Hồ Chí Minh, trả lời các nhà báo, tháng 1/1946',
        noiDung: 'Tôi chỉ có một sự ham muốn, ham muốn tột bậc, là làm sao cho nước ta được hoàn toàn độc lập, dân ta được hoàn toàn tự do, đồng bào ai cũng có cơm ăn áo mặc, ai cũng được học hành.',
        anhBang: 'images/bang/mot-su-ham-muon.webp', tiLe: 1,
        kiemTra: true
      }
    ],
    giua: {
      loai: 'mohinh',
      khe: 'tau',
      tieuDe: 'Tàu Đô đốc Latouche-Tréville',
      chuThich: 'Mô hình tàu Đô đốc Latouche-Tréville · Bến Nhà Rồng, 5/6/1911',
      noiDung: 'Ngày 5/6/1911, sau khi điểm danh đủ 72 thủy thủ và nhân viên, con tàu Đô đốc Latouche-Tréville kéo một hồi còi dài, rời bến cảng Nhà Rồng. Trên tàu có người phụ bếp Văn Ba – Nguyễn Tất Thành.',
      thoiGian: '5/6/1911',
      diaDiem: 'Bến Nhà Rồng → Xinhgapo → Pháp',
      tl: [['S1', 'tr. 148–149']]
    }
  },

  /* ===== PHÒNG 2: HÀNH TRÌNH TÌM ĐƯỜNG CỨU NƯỚC ===== */
  {
    ten: 'Hành trình tìm đường cứu nước',
    ngan: 'Hành trình',
    mau: '#1f6b52',
    gioiThieu: 'Phòng hai kể lại ba mươi năm bôn ba của Người, từ năm 1911 đến năm 1941. Người đã đặt chân lên gần 30 nước, làm đủ nghề để sống và học tập, tìm ra con đường giải phóng dân tộc rồi trở về lãnh đạo cách mạng Việt Nam.',
    truoc: {
      loai: 'hanhtrinh',
      tieuDe: '30 năm bôn ba năm châu (1911 – 1941)',
      diem: [
        'Sài Gòn 1911',
        'Pháp 1911',
        'Mỹ 1912',
        'Anh 1913',
        'Pháp 1917',
        'Liên Xô 1923',
        'Trung Quốc 1924',
        'Xiêm 1928',
        'Pác Bó 1941'
      ],
      noiDung: 'Trong 30 năm, Người tự “vô sản hóa”, làm bất cứ nghề gì để sống và để đi: phụ bếp trên tàu, bồi bàn, cào tuyết, rửa ảnh…; đặt chân lên gần 30 nước và gần trăm lần thay đổi tên gọi để tránh sự truy lùng của kẻ thù.',
      tl: [['S6'], ['S4']]
    },
    trai: [
      {
        loai: 'bang',
        nhan: '18/6/1919',
        tieuDe: 'Bản yêu sách của nhân dân An Nam',
        thoiGian: '18/6/1919',
        diaDiem: 'Hội nghị Véc-xây, Pháp',
        noiDung: 'Thay mặt Hội những người yêu nước Việt Nam tại Pháp, Nguyễn Tất Thành cùng Phan Châu Trinh, Phan Văn Trường thảo bản Yêu sách tám điểm gửi Hội nghị Véc-xây, đòi các quyền tự do, dân chủ tối thiểu cho nhân dân An Nam. Lần đầu tiên tên Nguyễn Ái Quốc xuất hiện.',
        chiTiet: 'Tám điểm gồm: ân xá tù chính trị; cải cách pháp lý; tự do báo chí, ngôn luận; tự do lập hội, hội họp; tự do cư trú và xuất dương; tự do học tập, mở trường kỹ thuật ở các tỉnh; thay sắc lệnh bằng đạo luật; có đại biểu người bản xứ tại Nghị viện Pháp.\n\nYêu sách không được Hội nghị xem xét. Nguyễn Ái Quốc tự bỏ tiền in 6.000 bản để phát đi, viết thêm bản văn vần “Việt Nam yêu cầu ca”. Người rút ra kết luận: muốn được giải phóng, các dân tộc chỉ có thể trông cậy vào lực lượng của bản thân mình.',
        tl: [['S6']]
      },
      {
        loai: 'bang',
        nhan: '1920',
        tieuDe: 'Tìm thấy con đường cứu nước',
        thoiGian: '7/1920 và 12/1920',
        diaDiem: 'Pa-ri và Tua, Pháp',
        noiDung: 'Tháng 7/1920, Người đọc bản Sơ thảo lần thứ nhất những luận cương về vấn đề dân tộc và vấn đề thuộc địa của Lênin. Tháng 12/1920, tại Đại hội Tua, Người bỏ phiếu tán thành Quốc tế thứ ba và tham gia sáng lập Đảng Cộng sản Pháp.',
        chiTiet: 'Kể lại vì sao bỏ phiếu cho Quốc tế thứ ba, Người nói: Quốc tế thứ ba rất chú ý đến vấn đề giải phóng thuộc địa, còn Quốc tế thứ hai không hề nhắc đến vận mệnh các thuộc địa. “Tự do cho đồng bào tôi, độc lập cho Tổ quốc tôi, đấy là tất cả những điều tôi muốn”.\n\nSau Đại hội, Người trở về với nghề rửa ảnh, với thư viện và những buổi mít tinh ở Pa-ri.',
        tl: [['S4', 'Phần 1']],
        kiemTra: true
      },
      {
        loai: 'bang',
        nhan: '1922',
        tieuDe: 'Báo Người cùng khổ',
        thoiGian: '1922',
        diaDiem: 'Pa-ri, Pháp',
        noiDung: 'Cùng các đồng chí ở Hội Liên hiệp thuộc địa, Người ra tờ báo Người cùng khổ (Le Paria), làm chủ nhiệm kiêm chủ bút. Tờ báo là tiếng nói của nhân dân các nước thuộc địa, khiến thực dân Pháp phải ra lệnh cấm đưa về Đông Dương.',
        tl: [['S4', 'Phần 1']],
        kiemTra: true
      }
    ],
    phai: [
      {
        loai: 'bang',
        nhan: '1924 – 1925',
        tieuDe: 'Hội Việt Nam Cách mạng Thanh niên',
        thoiGian: '1924 – 1927',
        diaDiem: 'Quảng Châu, Trung Quốc',
        noiDung: 'Từ Liên Xô, Người về Quảng Châu, thành lập Hội Việt Nam Cách mạng Thanh niên và mở các lớp huấn luyện cán bộ. Thanh niên Việt Nam bí mật sang học rồi lại bí mật về nước truyền bá lý luận giải phóng dân tộc.',
        chiTiet: 'Các bài giảng ở lớp huấn luyện được tập hợp thành cuốn Đường Kách mệnh, xuất bản năm 1927 (xem Phòng 3).',
        tl: [['S4', 'Phần 1']],
        kiemTra: true
      },
      {
        loai: 'bang',
        nhan: '1930',
        tieuDe: 'Thành lập Đảng Cộng sản Việt Nam',
        thoiGian: 'Đầu năm 1930',
        diaDiem: 'Cửu Long, Hồng Kông',
        noiDung: 'Đầu năm 1930, Người chủ trì Hội nghị hợp nhất các tổ chức cộng sản thành Đảng Cộng sản Việt Nam – bước ngoặt vĩ đại của cách mạng Việt Nam. Ngày 3/2 hằng năm được lấy làm ngày thành lập Đảng.',
        chiTiet: 'Năm 1931, Người bị nhà cầm quyền Anh bắt giam ở Hồng Kông. Sau nhiều phiên tòa, nhờ sự giúp đỡ của luật sư Lô-dơ-bai, tòa án tối cao ở Luân Đôn phán quyết phải trả tự do cho Người.',
        tl: [['S4', 'Phần 1 (vụ án ở Hương Cảng)']],
        kiemTra: true
      },
      {
        loai: 'bang',
        nhan: '1941',
        tieuDe: 'Trở về Tổ quốc',
        thoiGian: '1941',
        diaDiem: 'Pác Bó, Hà Quảng, Cao Bằng',
        noiDung: 'Sau 30 năm xa Tổ quốc, Người trở về, sống và làm việc ở hang Cốc Bó, Pác Bó (Cao Bằng). Tháng 5/1941, Người chủ trì Hội nghị Trung ương lần thứ 8, thành lập Mặt trận Việt Minh; tháng 12/1944 chỉ thị thành lập Đội Việt Nam Tuyên truyền Giải phóng quân.',
        tl: [['S7', 'Tổ hợp 3: Pác Bó cách mạng']],
        kiemTraMoc: ['ngày về nước 28/1/1941'],
        anh: 'images/anh/suoi-le-nin.webp',
        tenTep: 'Pác Bó.jpg',
        tacGia: 'Tycho (shansov.net)',
        giayPhep: 'CC BY-SA 3.0',
        lienKetGiayPhep: 'https://creativecommons.org/licenses/by-sa/3.0/deed.vi',
        nguon: 'https://commons.wikimedia.org/wiki/File:P%C3%A1c_B%C3%B3.jpg',
        daChinhSua: true
      }
    ],
    giua: {
      loai: 'quacau',
      tieuDe: 'Hành trình qua năm châu',
      noiDung: 'Từ Sài Gòn, Người đã đến Pháp, Mỹ, Anh, Liên Xô, Trung Quốc, Xiêm (Thái Lan)… trước khi trở về Pác Bó năm 1941. Mười hai ghim đỏ trên quả địa cầu đánh dấu các chặng chính; bấm vào từng ghim để xem chi tiết.',
      diem: [
        {
          nam: '1911',
          ten: 'Sài Gòn',
          vd: 10.768,
          kd: 106.706,
          noiDung: 'Ngày 5/6/1911, từ Bến Nhà Rồng, người thanh niên Nguyễn Tất Thành lên tàu Amiral Latouche-Tréville, bắt đầu hành trình tìm đường cứu nước.'
        },
        {
          nam: '1911',
          ten: 'Mác-xây (Pháp)',
          vd: 43.296,
          kd: 5.37,
          noiDung: 'Tháng 7/1911, tàu cập cảng Mác-xây. Đây là lần đầu tiên Người đặt chân lên đất Pháp.'
        },
        {
          nam: '1912',
          ten: 'Niu Oóc (Mỹ)',
          vd: 40.713,
          kd: -74.006,
          noiDung: 'Cuối năm 1912, Người đến nước Mỹ, sống và làm việc ở Niu Oóc, Bô-xtơn, tìm hiểu đời sống của người lao động.'
        },
        {
          nam: '1913',
          ten: 'Luân Đôn (Anh)',
          vd: 51.507,
          kd: -0.128,
          noiDung: 'Từ cuối năm 1913 đến năm 1917, Người sống ở Luân Đôn, làm phụ bếp, vừa làm vừa học tiếng Anh và theo dõi phong trào công nhân.'
        },
        {
          nam: '1917',
          ten: 'Pa-ri (Pháp)',
          vd: 48.857,
          kd: 2.352,
          noiDung: 'Cuối năm 1917, Người trở lại Pháp. Năm 1919 gửi Bản yêu sách của nhân dân An Nam; năm 1920 tham gia sáng lập Đảng Cộng sản Pháp.'
        },
        {
          nam: '1923',
          ten: 'Mát-xcơ-va (Liên Xô)',
          vd: 55.756,
          kd: 37.617,
          noiDung: 'Tháng 6/1923, Người sang Liên Xô, học tại Trường Đại học Phương Đông và dự Đại hội V Quốc tế Cộng sản (1924).'
        },
        {
          nam: '1924',
          ten: 'Quảng Châu (Trung Quốc)',
          vd: 23.129,
          kd: 113.264,
          noiDung: 'Cuối năm 1924, Người đến Quảng Châu. Năm 1925 thành lập Hội Việt Nam Cách mạng Thanh niên.'
        },
        {
          nam: '1928',
          ten: 'U-đon (Xiêm)',
          vd: 17.415,
          kd: 102.787,
          noiDung: 'Năm 1928 – 1929, Người hoạt động trong cộng đồng Việt kiều ở Xiêm (Thái Lan), lấy tên là Thầu Chín.'
        },
        {
          nam: '1930',
          ten: 'Hồng Kông',
          vd: 22.302,
          kd: 114.177,
          noiDung: 'Đầu năm 1930 (từ 6/1 đến 7/2), tại Cửu Long (Hồng Kông), Người chủ trì Hội nghị hợp nhất các tổ chức cộng sản thành Đảng Cộng sản Việt Nam; ngày 3/2 được lấy làm ngày thành lập Đảng. Tháng 6/1931, Người bị chính quyền Anh bắt giam ở Hồng Kông, đến đầu năm 1933 mới được trả tự do.'
        },
        {
          nam: '1934',
          ten: 'Mát-xcơ-va (Liên Xô)',
          vd: 55.756,
          kd: 37.617,
          noiDung: 'Năm 1934, Người trở lại Liên Xô, học tập và nghiên cứu tại Trường Quốc tế Lê-nin và Viện Nghiên cứu các vấn đề dân tộc và thuộc địa.'
        },
        {
          nam: '1938',
          ten: 'Quế Lâm (Trung Quốc)',
          vd: 25.274,
          kd: 110.29,
          noiDung: 'Cuối năm 1938, Người rời Liên Xô về Trung Quốc, hoạt động ở nhiều nơi như Diên An, Quế Lâm, Côn Minh, tìm đường trở về Tổ quốc.'
        },
        {
          nam: '1941',
          ten: 'Pác Bó (Cao Bằng)',
          vd: 22.982,
          kd: 106.05,
          noiDung: 'Ngày 28/1/1941, sau 30 năm xa Tổ quốc, Người trở về, sống và làm việc tại hang Cốc Bó, Pác Bó (Cao Bằng).'
        }
      ]
    }
  },

  /* ===== PHÒNG 3: TÁC PHẨM CỦA NGƯỜI ===== */
  {
    ten: 'Tác phẩm của Người',
    // Bảng đỏ tường sau (mỗi phòng một câu riêng, chỉ dùng câu đã có trong dữ liệu)
    tuongSau: [ { loai: 'trichdan', noiDung: 'Chúng ta thà hy sinh tất cả, chứ nhất định không chịu mất nước, nhất định không chịu làm nô lệ.', tacGia: 'Lời kêu gọi toàn quốc kháng chiến, 19/12/1946', doc: 3.9 } ],
    ngan: 'Tác phẩm',
    mau: '#a51217',
    gioiThieu: 'Phòng ba giới thiệu những tác phẩm tiêu biểu của Chủ tịch Hồ Chí Minh, từ Bản án chế độ thực dân Pháp, Đường Kách mệnh, tập thơ Nhật ký trong tù đến Tuyên ngôn Độc lập và bản Di chúc. Hãy bấm vào từng cuốn sách để tìm hiểu.',
    // Hiện vật 3D (mô hình GLB) đặt trong phòng: x, z (m, gốc giữa phòng; z âm = phía tường chính diện), xoay (độ), chieuCao hoặc chieuRong (m)
    // banTrung: true = đặt nằm trên bàn trưng bày kính (dùng cho văn bản, báo đặt phẳng)
    hienVat3D: [
      { file: 'models/thu-gui-chien-si.glb', fileNhe: 'models/thu-gui-chien-si-nhe.glb', x: -5.4, z: -5.0, xoay: 30, chieuCao: .95, buc: .95,
        ten: 'Thư Bác Hồ gửi chiến sĩ', noiDung: 'Bản thư đánh máy có bút tích ký tên của Bác Hồ gửi các chiến sĩ, được lồng khung trưng bày như một tư liệu gốc.',
        kiemTra: true, moHinh: { tacGia: 'seawitch.vn', giayPhep: 'CC BY 4.0', nguon: 'https://sketchfab.com/3d-models/thu-bac-ho-gui-chien-si-6c7b122e1cf84267b0f01276754b72e1' } },
      { file: 'models/thu-gui-cong-nhan.glb', fileNhe: 'models/thu-gui-cong-nhan-nhe.glb', x: 5.4, z: -5.0, xoay: -30, chieuCao: .95, buc: .95,
        ten: 'Thư Bác Hồ gửi công nhân', noiDung: 'Bức thư viết tay của Bác Hồ gửi công nhân, được lồng khung trưng bày như một tư liệu gốc.',
        kiemTra: true, moHinh: { tacGia: 'seawitch.vn', giayPhep: 'CC BY 4.0', nguon: 'https://sketchfab.com/3d-models/thu-bac-ho-gui-cong-nhan-58751ac7a56749189485c14efc2c3622' } },
      { file: 'models/thu-va-tuyen-cao.glb', fileNhe: 'models/thu-va-tuyen-cao-nhe.glb', x: -4.4, z: 1.2, xoay: 90, chieuRong: 2.1, banTrung: true,
        ten: 'Thư của Chủ tịch Hồ Chí Minh gửi các giới công thương và Tuyên cáo ngày 28/9/1945',
        noiDung: 'Trong bàn kính: Thư của Chủ tịch Hồ Chí Minh gửi các giới công thương Việt Nam, đăng trên báo Cứu quốc năm 1945; và Tuyên cáo ngày 28/9/1945 của Chính phủ lâm thời Việt Nam Dân chủ Cộng hòa (Công báo Việt Nam Dân quốc).',
        kiemTra: true, moHinh: { tacGia: 'seawitch.vn', giayPhep: 'CC BY 4.0', nguon: 'https://sketchfab.com/3d-models/thu-cua-chu-tich-hcm-va-tuyen-cao-17f2cc71bbac434fa21676e534174d1f' } },
      { file: 'models/sac-lenh.glb', fileNhe: 'models/sac-lenh-nhe.glb', x: 4.4, z: 1.2, xoay: -90, chieuRong: 2.1, banTrung: true,
        ten: 'Sắc lệnh do Chủ tịch Hồ Chí Minh ký',
        noiDung: 'Trong bàn kính: bản chụp các sắc lệnh do Chủ tịch Hồ Chí Minh ký những năm đầu nước Việt Nam Dân chủ Cộng hòa, lưu tại Trung tâm Lưu trữ quốc gia III.',
        kiemTra: true, moHinh: { tacGia: 'seawitch.vn', giayPhep: 'CC BY 4.0', nguon: 'https://sketchfab.com/3d-models/sac-lenh-f5cd4d45a0bb4dd2b5161125d29b368f' } },
      { file: 'models/sac-lenh-cong-bao.glb', fileNhe: 'models/sac-lenh-cong-bao-nhe.glb', x: 4.4, z: 4.6, xoay: -90, chieuRong: 2.1, banTrung: true,
        ten: 'Sắc lệnh, Công báo, Nghị định',
        noiDung: 'Trong bàn kính: sắc lệnh, công báo và nghị định của Chính phủ Việt Nam Dân chủ Cộng hòa thời kỳ đầu – tư liệu lưu trữ về việc xây dựng chính quyền cách mạng.',
        kiemTra: true, moHinh: { tacGia: 'seawitch.vn', giayPhep: 'CC BY 4.0', nguon: 'https://sketchfab.com/3d-models/sac-lenh-cong-bao-nghi-inh-d0bf7a8935044da08c8a78472aa37e36' } }
    ],
    // Ảnh tư liệu bổ sung: tự đặt vào chỗ trống trên tường (ô bên còn trống, hai bên bảng chính diện) và tự căn khung theo tỉ lệ ảnh
    anhPhu: [
      {
        anh: 'images/anh/tuyen-ngon-luu-tru.webp',
        chuThich: 'Bản Tuyên ngôn Độc lập lưu tại Trung tâm Lưu trữ quốc gia III',
        noiDung: 'Bản Tuyên ngôn Độc lập của nước Việt Nam Dân chủ Cộng hòa, lưu tại Trung tâm Lưu trữ quốc gia III (Phông Phủ Thủ tướng, hồ sơ 586, tờ số 1 – 3).',
        tenTep: 'Bản Tuyên ngôn độc lập của nước Việt Nam Dân chủ Cộng hòa. - Trung tâm Lưu trữ quốc gia III. Phông Phủ Thủ tướng, hồ sơ 586, tờ số 1 – 3.jpg',
        tacGia: 'Chính phủ Việt Nam Dân chủ Cộng hòa',
        giayPhep: 'Phạm vi công cộng',
        nguon: 'https://commons.wikimedia.org/wiki/File:B%E1%BA%A3n_Tuy%C3%AAn_ng%C3%B4n_%C4%91%E1%BB%99c_l%E1%BA%ADp_c%E1%BB%A7a_n%C6%B0%E1%BB%9Bc_Vi%E1%BB%87t_Nam_D%C3%A2n_ch%E1%BB%A7_C%E1%BB%99ng_h%C3%B2a._-_Trung_t%C3%A2m_L%C6%B0u_tr%E1%BB%AF_qu%E1%BB%91c_gia_III._Ph%C3%B4ng_Ph%E1%BB%A7_Th%E1%BB%A7_t%C6%B0%E1%BB%9Bng%2C_h%E1%BB%93_s%C6%A1_586%2C_t%E1%BB%9D_s%E1%BB%91_1_%E2%80%93_3.jpg',
        daChinhSua: true
      },
      {
        anh: 'images/anh/loi-keu-goi.webp',
        chuThich: 'Bút tích Lời kêu gọi toàn quốc kháng chiến, 19/12/1946',
        noiDung: 'Bản viết tay Lời kêu gọi toàn quốc kháng chiến của Chủ tịch Hồ Chí Minh, đề ngày 19/12/1946.',
        tenTep: 'Lời kêu gọi toàn quốc kháng chiến của Chủ tịch Hồ Chí Minh ngày 19-12-1946.jpg',
        tacGia: 'Hồ Chí Minh',
        giayPhep: 'Phạm vi công cộng',
        nguon: 'https://commons.wikimedia.org/wiki/File:L%E1%BB%9Di_k%C3%AAu_g%E1%BB%8Di_to%C3%A0n_qu%E1%BB%91c_kh%C3%A1ng_chi%E1%BA%BFn_c%E1%BB%A7a_Ch%E1%BB%A7_t%E1%BB%8Bch_H%E1%BB%93_Ch%C3%AD_Minh_ng%C3%A0y_19-12-1946.jpg',
        daChinhSua: true
      }
    ],
    truoc: {
      loai: 'sach',
      tieuDe: 'Tủ sách tác phẩm tiêu biểu',
      sach: [
        {
          pdf: 'https://hochiminh.vn/book/tac-pham-cua-ho-chi-minh/ho-chi-minh-toan-tap/ho-chi-minh-toan-tap-tap-2-269', pdfNhan: 'Đọc trong Hồ Chí Minh Toàn tập – Tập 2', pdfGhiChu: 'Bản điện tử Hồ Chí Minh Toàn tập (NXB Chính trị quốc gia Sự thật) trên Cổng thông tin hochiminh.vn – tìm tác phẩm theo mục lục của tập.', ten: 'Bản án chế độ thực dân Pháp',
          nam: '1925',
          mau: '#7a1b22',
          moTa: 'Xuất bản lần đầu bằng tiếng Pháp tại Pa-ri năm 1925, tố cáo tội ác của chủ nghĩa thực dân và thức tỉnh nhân dân các nước thuộc địa.'
        },
        {
          pdf: 'https://hochiminh.vn/book/tac-pham-cua-ho-chi-minh/ho-chi-minh-toan-tap/ho-chi-minh-toan-tap-tap-2-269', pdfNhan: 'Đọc trong Hồ Chí Minh Toàn tập – Tập 2', pdfGhiChu: 'Bản điện tử Hồ Chí Minh Toàn tập (NXB Chính trị quốc gia Sự thật) trên Cổng thông tin hochiminh.vn – tìm tác phẩm theo mục lục của tập.', ten: 'Đường Kách mệnh',
          nam: '1927',
          mau: '#173a7a',
          moTa: 'Tập hợp các bài giảng tại lớp huấn luyện cán bộ ở Quảng Châu, xuất bản năm 1927, trình bày những vấn đề cơ bản của cách mạng Việt Nam.'
        },
        {
          pdf: 'https://hochiminh.vn/book/tac-pham-cua-ho-chi-minh/ho-chi-minh-toan-tap/ho-chi-minh-toan-tap-tap-3-270', pdfNhan: 'Đọc trong Hồ Chí Minh Toàn tập – Tập 3', pdfGhiChu: 'Bản điện tử Hồ Chí Minh Toàn tập (NXB Chính trị quốc gia Sự thật) trên Cổng thông tin hochiminh.vn – tìm tác phẩm theo mục lục của tập.', ten: 'Nhật ký trong tù',
          nam: '1942 – 1943',
          mau: '#5b4632',
          moTa: 'Tập thơ chữ Hán gồm 133 bài, viết trong cuốn sổ tay bìa xanh suốt thời gian Người bị chính quyền Tưởng Giới Thạch bắt giam từ mùa thu 1942 đến mùa thu 1943, bị giải qua mấy chục nhà lao ở Quảng Tây. Tập thơ toát lên ý chí sắt đá và tinh thần lạc quan cách mạng.',
          tl: [['S5', 'Lời giới thiệu']]
        },
        {
          pdf: 'https://hochiminh.vn/book/tac-pham-cua-ho-chi-minh/ho-chi-minh-toan-tap/ho-chi-minh-toan-tap-tap-4-271', pdfNhan: 'Đọc trong Hồ Chí Minh Toàn tập – Tập 4', pdfGhiChu: 'Bản điện tử Hồ Chí Minh Toàn tập (NXB Chính trị quốc gia Sự thật) trên Cổng thông tin hochiminh.vn – tìm tác phẩm theo mục lục của tập.', ten: 'Tuyên ngôn Độc lập',
          nam: '1945',
          mau: '#a8232b',
          moTa: 'Bác soạn thảo bản Tuyên ngôn tại gác hai ngôi nhà số 48 Hàng Ngang, Hà Nội, và đọc ngày 2/9/1945 tại Quảng trường Ba Đình, khai sinh nước Việt Nam Dân chủ Cộng hòa.',
          tl: [['S3', 'chương Những nơi ở']]
        },
        {
          pdf: 'https://hochiminh.vn/book/tac-pham-cua-ho-chi-minh/ho-chi-minh-toan-tap/ho-chi-minh-toan-tap-tap-4-271', pdfNhan: 'Đọc trong Hồ Chí Minh Toàn tập – Tập 4', pdfGhiChu: 'Bản điện tử Hồ Chí Minh Toàn tập (NXB Chính trị quốc gia Sự thật) trên Cổng thông tin hochiminh.vn – tìm tác phẩm theo mục lục của tập.', ten: 'Lời kêu gọi toàn quốc kháng chiến',
          nam: '1946',
          mau: '#2f6b4f',
          moTa: 'Viết đêm 19/12/1946, khẳng định quyết tâm: "Chúng ta thà hy sinh tất cả, chứ nhất định không chịu mất nước, nhất định không chịu làm nô lệ."'
        },
        {
          pdf: 'https://hochiminh.vn/book/tac-pham-cua-ho-chi-minh/ho-chi-minh-toan-tap/ho-chi-minh-toan-tap-tap-5-272', pdfNhan: 'Đọc trong Hồ Chí Minh Toàn tập – Tập 5', pdfGhiChu: 'Bản điện tử Hồ Chí Minh Toàn tập (NXB Chính trị quốc gia Sự thật) trên Cổng thông tin hochiminh.vn – tìm tác phẩm theo mục lục của tập.', ten: 'Sửa đổi lối làm việc',
          nam: '1947',
          mau: '#8a6a2a',
          moTa: 'Tác phẩm ký bút danh X.Y.Z, bàn về đạo đức, tác phong và phương pháp làm việc của người cán bộ.'
        },
        {
          pdf: 'https://hochiminh.vn/book/tac-pham-cua-ho-chi-minh/ho-chi-minh-toan-tap/ho-chi-minh-toan-tap-tap-15-282', pdfNhan: 'Đọc trong Hồ Chí Minh Toàn tập – Tập 15', pdfGhiChu: 'Bản điện tử Hồ Chí Minh Toàn tập (NXB Chính trị quốc gia Sự thật) trên Cổng thông tin hochiminh.vn – tìm tác phẩm theo mục lục của tập.', ten: 'Di chúc',
          nam: '1965 – 1969',
          mau: '#3d2a4f',
          moTa: 'Văn kiện lịch sử Người viết và bổ sung từ năm 1965 đến năm 1969, gửi gắm những tình cảm và mong muốn cuối cùng với Đảng và dân tộc.'
        }
      ]
    },
    trai: [
      {
        loai: 'trichdan',
        tacGia: 'Thư gửi học sinh, 9/1945',
        noiDung: 'Non sông Việt Nam có trở nên tươi đẹp hay không, dân tộc Việt Nam có bước tới đài vinh quang để sánh vai với các cường quốc năm châu được hay không, chính là nhờ một phần lớn ở công học tập của các em.'
      },
      {
        loai: 'bang',
        nhan: 'Di sản',
        tieuDe: 'Nhà văn hóa kiệt xuất',
        noiDung: 'Sự nghiệp văn chương của Người gồm nhiều thể loại: văn chính luận, truyện và ký, thơ ca. Tác phẩm của Người giản dị, trong sáng mà sâu sắc, gần gũi với mọi tầng lớp nhân dân.'
      }
    ],
    phai: [
      {
        loai: 'trichdan',
        tacGia: 'Lời kêu gọi đồng bào và chiến sĩ cả nước, 17/7/1966',
        noiDung: 'Không có gì quý hơn độc lập, tự do.', anhBang: 'images/bang/khong-co-gi-quy-hon.webp', tiLe: 0.885
      },
      {
        loai: 'bang',
        nhan: 'Gợi ý',
        tieuDe: 'Đọc sách cùng Bác',
        noiDung: 'Thư viện Trường PTNT TH&THCS Hướng Phùng có tủ sách Hồ Chí Minh. Các bạn hãy mượn đọc và ghi cảm nhận vào Sổ cảm tưởng ở tiền sảnh nhé!'
      }
    ],
    giua: {
      loai: 'sachmo',
      tieuDe: 'Nhật ký trong tù',
      noiDung: 'Cuốn sổ tay “Ngục trung nhật ký” có 47 trang ghi hơn một trăm bài thơ và 14 trang ghi các mục thời sự, toàn bộ viết bằng chữ Hán. Tập thơ gồm 133 bài, viết trong hơn một năm Người bị giam ở Quảng Tây (mùa thu 1942 – mùa thu 1943).',
      tl: [['S5', 'Lời giới thiệu']]
    }
  },

  /* ===== PHÒNG 4: NHỮNG CÂU CHUYỆN KỂ VỀ BÁC ===== */
  {
    ten: 'Những câu chuyện kể về Bác',
    gocTroChuyen: true,                // v19: góc ngồi trò chuyện (bàn tròn gỗ + 4 ghế) ở phía trước bên trái
    hienVat3D: [
      { file: 'models/nha-san.glb', fileNhe: 'models/nha-san-nhe.glb', x: 0, z: -1.6, xoay: 0, chieuRong: 2.7, be: .75, beRong: 3.3, beSau: 2.6, tuKinh: true, caoKinh: 1.9, cotChan: true,
        ten: 'Mô hình nhà sàn Bác Hồ',
        noiDung: 'Mô hình ngôi nhà sàn trong Khu Di tích Chủ tịch Hồ Chí Minh tại Phủ Chủ tịch, Hà Nội – nơi Bác sống và làm việc từ năm 1958 đến năm 1969. Nhà sàn đơn sơ, tầng dưới để trống làm nơi Bác họp, tiếp khách; tầng trên có phòng làm việc và phòng ngủ.',
        kiemTra: true }
    ],
    tuongSau: [ { loai: 'trichdan', noiDung: 'Mùa xuân là Tết trồng cây / Làm cho đất nước càng ngày càng xuân.', tacGia: 'Hồ Chí Minh', tl: [['S7', 'Kể chuyện đón Tết ở cơ quan Bác Hồ']], doc: 3.9 } ],
    ngan: 'Chuyện kể',
    mau: '#8a5a12',
    gioiThieu: 'Phòng bốn là những câu chuyện giản dị mà sâu sắc về cuộc sống và tấm gương đạo đức của Bác Hồ: chuyện chiếc đồng hồ, đôi dép cao su, Tết trồng cây và ngôi nhà sàn đơn sơ.',
    // Ảnh tư liệu bổ sung: tự đặt vào chỗ trống trên tường (ô bên còn trống, hai bên bảng chính diện) và tự căn khung theo tỉ lệ ảnh
    anhPhu: [
      {
        anh: 'images/anh/nha-san-phu-chu-tich.webp',
        chuThich: 'Nhà sàn của Bác trong Khu Di tích Phủ Chủ tịch, Hà Nội',
        noiDung: 'Ngôi nhà sàn bằng gỗ nơi Bác sống và làm việc từ năm 1958 đến năm 1969, trong Khu Di tích Chủ tịch Hồ Chí Minh tại Phủ Chủ tịch, Hà Nội.',
        tenTep: 'Nha San Bac Ho (Maison sur pilotis de Ho Chi Minh).jpg',
        tacGia: 'Qjafcc',
        giayPhep: 'CC BY-SA 3.0',
        nguon: 'https://commons.wikimedia.org/wiki/File:Nha_San_Bac_Ho_%28Maison_sur_pilotis_de_Ho_Chi_Minh%29.jpg',
        daChinhSua: true,
        lienKetGiayPhep: 'https://creativecommons.org/licenses/by-sa/3.0/deed.vi'
      }
    ],
    truoc: {
      loai: 'trichdan',
      tacGia: 'Hồ Chí Minh, 1958',
      noiDung: 'Vì lợi ích mười năm thì phải trồng cây, vì lợi ích trăm năm thì phải trồng người.',
      anhBang: 'images/bang/vi-loi-ich-muoi-nam.webp', tiLe: 2
    },
    trai: [
      {
        loai: 'chuyen',
        tieuDe: 'Chiếc đồng hồ',
        noiDung: 'Tại một hội nghị, khi nhiều người chỉ muốn nhận việc "quan trọng", Bác giơ chiếc đồng hồ và hỏi: trong đồng hồ, bộ phận nào là không quan trọng? Câu chuyện dạy chúng ta rằng việc nào cũng cần thiết, ai cũng phải làm tốt phần việc của mình.',
        kiemTra: true
      },
      {
        loai: 'chuyen',
        tieuDe: 'Ai ngoan sẽ được thưởng',
        noiDung: 'Bác đến thăm trại nhi đồng và chia kẹo cho các cháu. Bạn Tộ thật thà nhận mình chưa ngoan nên không dám nhận kẹo. Bác khen Tộ biết nhận lỗi là cháu ngoan và vẫn thưởng kẹo cho Tộ.',
        kiemTra: true
      },
      {
        loai: 'chuyen',
        tieuDe: 'Đôi dép cao su',
        noiDung: 'Đôi dép cắt từ chiếc lốp ô tô quân sự – chiến lợi phẩm của một trận phục kích ở Việt Bắc. Bác cho phổ biến kiểu dép này trong toàn mặt trận và nói vui: “Bác cháu chúng ta có đôi hài cao su vạn dặm”. Khi dép mòn, tuột quai, Bác vẫn sửa lại để đi: “Dân ta còn nghèo, mỗi người kể cả Chủ tịch nước cũng phải tiết kiệm”.',
        tl: [['S2', 'Đôi dép cao su, tr. 9–12']]
      }
    ],
    phai: [
      {
        loai: 'chuyen',
        tieuDe: 'Bác Hồ rèn luyện thân thể',
        noiDung: 'Dù bận trăm công nghìn việc, Bác vẫn đều đặn tập thể dục, đi bộ, leo núi, bơi lội. Năm 1946, Người ra Lời kêu gọi toàn dân tập thể dục, vì "dân cường thì nước thịnh".',
        kiemTra: true
      },
      {
        loai: 'chuyen',
        tieuDe: 'Tết trồng cây',
        noiDung: 'Phong trào Tết trồng cây do chính Bác phát động từ năm 1959. Mỗi dịp Tết, Người thường ra khỏi Hà Nội tham gia trồng cây cùng đồng bào. Lời thơ của Bác: “Mùa xuân là Tết trồng cây / Làm cho đất nước càng ngày càng xuân”.',
        tl: [['S7', 'Kể chuyện đón Tết ở cơ quan Bác Hồ'], ['S3', 'chương Đến với dân']]
      },
      {
        loai: 'chuyen',
        tieuDe: 'Ngôi nhà sàn của Bác',
        noiDung: 'Ngày 17/5/1958, Bác chính thức chuyển sang ở và làm việc tại ngôi nhà sàn gỗ bên ao cá trong khu Phủ Chủ tịch. Hằng ngày Bác vẫn về nhà 54 để ăn cơm và tiếp khách. Trong nhà, đồ dùng đơn sơ: chiếc chiếu cói không nhuộm dài 2 m, chiếc đồng hồ báo thức, chiếc chuông ở cầu thang…',
        tl: [['S2', 'Sưu tập chiếu cói; Bộ sưu tập đồng hồ']]
      }
    ]
  },

  /* ===== PHÒNG 5: BÁC HỒ VỚI THIẾU NHI ===== */
  {
    ten: 'Bác Hồ với thiếu nhi',
    hienVat3D: [
      { file: 'models/tuong-thieu-nhi.glb', fileNhe: 'models/tuong-thieu-nhi-nhe.glb', x: 0, z: -.4, xoay: 0, chieuCao: 2.2, be: .45, beRong: 2.0, beSau: 2.0, cotChan: true,
        ten: 'Tượng Bác Hồ với thiếu nhi (mô hình mô phỏng)',
        noiDung: 'Mô hình 3D mô phỏng lại tượng “Bác Hồ với thiếu nhi” của nhà điêu khắc Diệp Minh Châu: Bác ngồi ân cần bên cháu nhỏ – thể hiện tình yêu thương bao la Bác dành cho thế hệ măng non. Bác dạy: “Vì lợi ích mười năm thì phải trồng cây, vì lợi ích trăm năm thì phải trồng người”.',
        kiemTra: true }
    ],
    // v14: bố cục tường tự chọn – ảnh treo hết lên tường, to nhỏ khác nhau theo khoảng trống
    //   muc: 'trai:n' | 'phai:n' | 'truoc' | 'anhChinh' | 'anhPhu:n'; tuong: front | left | right; doc: vị trí dọc tường (m)
    //   (tường trái: doc dương = phía trước phòng; tường phải: doc âm = phía trước phòng); y: độ cao tâm; rong/cao: khung tối đa
    boCuc: [
      { muc: 'anhChinh', tuong: 'front', doc: 0, y: 1.98, rong: 4.2, cao: 3.5, anChuThich: true },
      { muc: 'anhPhu:1', tuong: 'front', doc: -3.6, y: 2.2, rong: 2.4, cao: 2.85, anChuThich: true },
      { muc: 'anhPhu:11', tuong: 'front', doc: 3.6, y: 2.2, rong: 2.4, cao: 2.85, anChuThich: true },
      { muc: 'anhPhu:7', tuong: 'front', doc: -5.85, y: 2.35, rong: 1.85, cao: 2.4, anChuThich: true },
      { muc: 'anhPhu:5', tuong: 'front', doc: 5.85, y: 3.15, rong: 1.85, cao: 1.25, anChuThich: true },
      { muc: 'anhPhu:8', tuong: 'front', doc: 5.85, y: 1.7, rong: 1.85, cao: 1.35, anChuThich: true },
      { muc: 'trai:0', tuong: 'left', doc: 5.4, y: 2.3, rong: 3.0 },
      { muc: 'trai:1', tuong: 'left', doc: 1.9, y: 2.3, rong: 3.0 },
      { muc: 'truoc', tuong: 'left', doc: -1.6, y: 2.3, rong: 3.0 },
      { muc: 'anhPhu:9', tuong: 'left', doc: -5.35, y: 2.4, rong: 3.1, cao: 2.0, anChuThich: true },
      { muc: 'anhPhu:2', tuong: 'right', doc: -6.0, y: 3.3, rong: 1.6, cao: 1.4, anChuThich: true },
      { muc: 'anhPhu:0', tuong: 'right', doc: -6.0, y: 1.82, rong: 1.9, cao: 1.3, anChuThich: true },
      { muc: 'phai:0', tuong: 'right', doc: -2.75, y: 2.4, rong: 3.0, cao: 2.75 },
      { muc: 'anhPhu:4', tuong: 'right', doc: 0.55, y: 2.45, rong: 3.0, cao: 2.2, anChuThich: true },
      { muc: 'anhPhu:3', tuong: 'right', doc: 3.5, y: 2.45, rong: 2.0, cao: 2.6, anChuThich: true },
      { muc: 'anhPhu:6', tuong: 'right', doc: 6.1, y: 2.45, rong: 2.6, cao: 1.9, anChuThich: true },
      // v20: 4 ảnh phục chế màu – tường sau, hai bên cửa (bảng giới thiệu/trích dẫn dời vào trong)
      { muc: 'anhPhu:10', tuong: 'back', doc: -6.0, y: 3.12, rong: 1.75, cao: 1.3, anChuThich: true },
      { muc: 'anhPhu:12', tuong: 'back', doc: -6.0, y: 1.62, rong: 1.75, cao: 1.3, anChuThich: true },
      { muc: 'anhPhu:13', tuong: 'back', doc: 6.0, y: 2.35, rong: 1.75, cao: 1.6, anChuThich: true }
    ],
    // tường sau: bảng "Việc tốt mỗi ngày" thay cho trích dẫn chung (doc âm = bên phải cửa khi nhìn từ trong phòng ra)
    tuongSau: [ { tuChon: 'phai:1', doc: 3.35 } ],
    docGioiThieu: -3.35,
    ngan: 'Thiếu nhi',
    mau: '#c8541a',
    nhac: 'audio/phong-05.mp3',
    gioiThieu: 'Phòng năm dành cho tình yêu thương bao la của Bác Hồ với thiếu niên, nhi đồng, cùng năm điều Bác Hồ dạy mà mỗi đội viên luôn ghi nhớ.',
    // Ảnh lớn trên tường chính diện (khung tự căn theo tỉ lệ ảnh). Bảng chính diện (5 điều Bác Hồ dạy) tự chuyển sang tường bên.
    anhChinh: { anh: 'images/anh/bac-ho-khan-quang.webp', chuThich: 'Bác Hồ thắt khăn quàng đỏ cho thiếu nhi', noiDung: 'Ảnh tư liệu được phục chế và tô màu bằng AI. Ảnh phục chế có thể khác ảnh gốc ở một số chi tiết.', nhan: 'Ảnh phục chế bằng AI', kiemTra: true },
    // Ảnh tư liệu bổ sung: tự đặt vào chỗ trống trên tường (ô bên còn trống, hai bên bảng chính diện) và tự căn khung theo tỉ lệ ảnh
    anhPhu: [
      {
        anh: 'images/anh/mo-kim-dong.webp',
        chuThich: 'Mộ anh Kim Đồng và tượng đài, Cao Bằng',
        noiDung: 'Mộ anh Kim Đồng và tượng đài trong khu mộ tại tỉnh Cao Bằng.',
        tenTep: 'Mộ Kim Đồng, Cao Bằng.JPG',
        tacGia: 'Leminhel',
        giayPhep: 'CC BY-SA 3.0',
        nguon: 'https://commons.wikimedia.org/wiki/File:M%E1%BB%99_Kim_%C4%90%E1%BB%93ng%2C_Cao_B%E1%BA%B1ng.JPG',
        daChinhSua: true,
        lienKetGiayPhep: 'https://creativecommons.org/licenses/by-sa/3.0/deed.vi'
      },
      { anh: 'images/anh/bac-ho-chan-dung.webp', chuThich: 'Chân dung Bác Hồ', noiDung: 'Ảnh tư liệu được phục chế và tô màu bằng AI. Ảnh phục chế có thể khác ảnh gốc ở một số chi tiết.', nhan: 'Ảnh phục chế bằng AI', kiemTra: true },
      { loai: 'anh', anh: 'images/anh/bac-ho-voi-cac-chau-nho.webp', chuThich: 'Bác Hồ ân cần với các cháu nhỏ', noiDung: 'Ảnh tư liệu được phục chế và tô màu bằng AI. Ảnh phục chế có thể khác ảnh gốc ở một số chi tiết.', nhan: 'Ảnh phục chế bằng AI', kiemTra: true },
      { loai: 'anh', anh: 'images/anh/bac-ho-mua-vong-thieu-nhi.webp', chuThich: 'Bác Hồ vui múa cùng các cháu thiếu nhi', noiDung: 'Ảnh tư liệu được phục chế và tô màu bằng AI. Ảnh phục chế có thể khác ảnh gốc ở một số chi tiết.', nhan: 'Ảnh phục chế bằng AI', kiemTra: true },
      { loai: 'anh', anh: 'images/anh/bac-ho-vay-chao-thieu-nhi.webp', chuThich: 'Bác Hồ vẫy chào cùng thiếu nhi', noiDung: 'Ảnh tư liệu được phục chế và tô màu bằng AI. Ảnh phục chế có thể khác ảnh gốc ở một số chi tiết.', nhan: 'Ảnh phục chế bằng AI', kiemTra: true },
      { loai: 'anh', anh: 'images/anh/bac-ho-cham-soc-chau-nho.webp', chuThich: 'Bác Hồ chăm sóc cháu nhỏ', noiDung: 'Ảnh tư liệu được phục chế và tô màu bằng AI. Ảnh phục chế có thể khác ảnh gốc ở một số chi tiết.', nhan: 'Ảnh phục chế bằng AI', kiemTra: true },
      { loai: 'anh', anh: 'images/anh/bac-ho-tro-chuyen-thanh-thieu-nien.webp', chuThich: 'Bác Hồ trò chuyện cùng thanh thiếu niên', noiDung: 'Ảnh tư liệu được phục chế và tô màu bằng AI. Ảnh phục chế có thể khác ảnh gốc ở một số chi tiết.', nhan: 'Ảnh phục chế bằng AI', kiemTra: true },
      { loai: 'anh', anh: 'images/anh/bac-ho-giua-vong-tay-nhan-dan.webp', chuThich: 'Bác Hồ giữa vòng tay nhân dân', noiDung: 'Ảnh tư liệu được phục chế và tô màu bằng AI. Ảnh phục chế có thể khác ảnh gốc ở một số chi tiết.', nhan: 'Ảnh phục chế bằng AI', kiemTra: true },
      { loai: 'anh', anh: 'images/anh/bac-ho-cung-cac-chau-thieu-nhi.webp', chuThich: 'Bác Hồ cùng các cháu thiếu nhi', noiDung: 'Ảnh tư liệu được phục chế và tô màu bằng AI. Ảnh phục chế có thể khác ảnh gốc ở một số chi tiết.', nhan: 'Ảnh phục chế bằng AI', kiemTra: true },
      { loai: 'anh', anh: 'images/anh/bac-ho-quay-quan-ben-cac-chau.webp', chuThich: 'Bác Hồ quây quần bên các cháu', noiDung: 'Ảnh tư liệu được phục chế và tô màu bằng AI. Ảnh phục chế có thể khác ảnh gốc ở một số chi tiết.', nhan: 'Ảnh phục chế bằng AI', kiemTra: true },
      { anh: 'images/anh/pc-bac-vo-tay-cung-thieu-nhi.webp', chuThich: 'Bác Hồ vỗ tay cùng các cháu thiếu nhi', noiDung: 'Ảnh tư liệu được phục chế màu. Ảnh phục chế có thể khác ảnh gốc ở một số chi tiết.', nhan: 'Ảnh phục chế màu', kiemTra: true },
      { anh: 'images/anh/pc-bac-voi-hai-chau-gai.webp', chuThich: 'Bác Hồ với hai cháu gái', noiDung: 'Ảnh tư liệu được phục chế màu. Ảnh phục chế có thể khác ảnh gốc ở một số chi tiết.', nhan: 'Ảnh phục chế màu', kiemTra: true },
      { anh: 'images/anh/pc-bac-voi-thieu-nhi-va-khach-quoc-te.webp', chuThich: 'Bác Hồ với thiếu nhi và khách quốc tế', noiDung: 'Ảnh tư liệu được phục chế màu. Ảnh phục chế có thể khác ảnh gốc ở một số chi tiết.', nhan: 'Ảnh phục chế màu', kiemTra: true },
      { anh: 'images/anh/pc-bac-vui-cung-thieu-nhi.webp', chuThich: 'Bác Hồ vui cùng các cháu thiếu nhi', noiDung: 'Ảnh tư liệu được phục chế màu. Ảnh phục chế có thể khác ảnh gốc ở một số chi tiết.', nhan: 'Ảnh phục chế màu', kiemTra: true }
    ],
    truoc: {
      loai: 'danhsach',
      tieuDe: '5 điều Bác Hồ dạy thiếu niên, nhi đồng',
      muc: [
        'Yêu Tổ quốc, yêu đồng bào',
        'Học tập tốt, lao động tốt',
        'Đoàn kết tốt, kỷ luật tốt',
        'Giữ gìn vệ sinh thật tốt',
        'Khiêm tốn, thật thà, dũng cảm'
      ]
    },
    trai: [
      {
        loai: 'bang',
        nhan: '15/5/1941',
        tieuDe: 'Đội Thiếu niên Tiền phong Hồ Chí Minh',
        noiDung: 'Đội được thành lập ngày 15/5/1941 tại thôn Nà Mạ, xã Trường Hà, huyện Hà Quảng, tỉnh Cao Bằng. Đội trưởng đầu tiên là anh Kim Đồng (Nông Văn Dền). Đội là lực lượng dự bị tin cậy của Đoàn Thanh niên Cộng sản Hồ Chí Minh.',
        kiemTra: true
      },
      {
        loai: 'bang',
        nhan: 'Trung thu',
        tieuDe: 'Những lá thư gửi thiếu nhi',
        noiDung: 'Mỗi dịp Tết Trung thu hay đầu năm học, Bác thường viết thư thăm hỏi, động viên các cháu thiếu nhi chăm ngoan, học giỏi, giúp đỡ gia đình và làm việc có ích.'
      }
    ],
    phai: [
      {
        loai: 'trichdan',
        tacGia: 'Hồ Chí Minh',
        noiDung: 'Trẻ em như búp trên cành, biết ăn ngủ, biết học hành là ngoan.',
        anhBang: 'images/bang/tre-em-nhu-bup-tren-canh.webp', tiLe: 0.94
      },
      {
        loai: 'bang',
        nhan: 'Em làm theo lời Bác',
        tieuDe: 'Việc tốt mỗi ngày',
        noiDung: 'Mỗi ngày một việc tốt: giúp đỡ bạn bè, giữ gìn trường lớp sạch đẹp, lễ phép với thầy cô và ông bà cha mẹ, chăm chỉ học tập.'
      }
    ]
  },

  /* ===== PHÒNG 6: HÌNH ẢNH TƯ LIỆU ===== */
  {
    ten: 'Hình ảnh tư liệu',
    albumSach: { x: 4.1, z: 3.3, xoay: -50 },   // v21: cuốn album 3D trên giá đọc – bấm để mở album 111 ảnh (window.ALBUM)
    hienVat3D: [
      { file: 'models/lang-bac.glb', fileNhe: 'models/lang-bac-nhe.glb', x: 0, z: -.6, xoay: 0, chieuRong: 2.6, be: .75, beRong: 3.1, beSau: 3.0, tuKinh: true, caoKinh: 1.85, cotChan: true,
        ten: 'Mô hình Lăng Chủ tịch Hồ Chí Minh',
        noiDung: 'Mô hình Lăng Chủ tịch Hồ Chí Minh tại Quảng trường Ba Đình, Hà Nội – nơi gìn giữ thi hài Chủ tịch Hồ Chí Minh. Lăng được khởi công ngày 2/9/1973 và khánh thành ngày 29/8/1975.',
        kiemTra: true }
    ],
    tuongSau: [ { loai: 'trichdan', noiDung: 'Tôi nói đồng bào nghe rõ không?', tacGia: 'Hồ Chí Minh, Quảng trường Ba Đình, 2/9/1945', tl: [['S3', 'chương Những nơi ở']], doc: 3.9 } ],
    ngan: 'Tư liệu',
    mau: '#3d4a63',
    gioiThieu: 'Phòng sáu trưng bày những hình ảnh tư liệu về Chủ tịch Hồ Chí Minh và các địa danh gắn với cuộc đời Người.',
    truoc: {
      loai: 'anh',
      chuThich: 'Quảng trường Ba Đình, Hà Nội',
      anh: 'images/anh/ba-dinh.webp',
      tenTep: 'Hanoi, Vietnam, Ba Dinh Square.jpg',
      tacGia: 'Vyacheslav Argenberg',
      giayPhep: 'CC BY 4.0',
      lienKetGiayPhep: 'https://creativecommons.org/licenses/by/4.0/deed.vi',
      nguon: 'https://commons.wikimedia.org/wiki/File:Hanoi,_Vietnam,_Ba_Dinh_Square.jpg',
      daChinhSua: true,
      noiDung: 'Chiều 2/9/1945, tại Quảng trường Ba Đình, Chủ tịch Hồ Chí Minh đọc bản Tuyên ngôn Độc lập, khai sinh nước Việt Nam Dân chủ Cộng hòa. Ngày nay, Lăng Chủ tịch Hồ Chí Minh nằm bên quảng trường.'
    },
    trai: [
      {
        loai: 'anh',
        chuThich: 'Cổng làng Hoàng Trù – Khu di tích Kim Liên, Nam Đàn, Nghệ An',
        anh: 'images/anh/hoang-tru.webp',
        tenTep: 'Cổng chào làng Hoàng Trù và Mậu Tài, Nam Đàn, Nghệ An.jpeg',
        tacGia: 'Linhcandng',
        giayPhep: 'CC BY-SA 3.0',
        lienKetGiayPhep: 'https://creativecommons.org/licenses/by-sa/3.0/deed.vi',
        nguon: 'https://commons.wikimedia.org/wiki/File:C%E1%BB%95ng_ch%C3%A0o_l%C3%A0ng_Ho%C3%A0ng_Tr%C3%B9_v%C3%A0_M%E1%BA%ADu_T%C3%A0i,_Nam_%C4%90%C3%A0n,_Ngh%E1%BB%87_An.jpeg',
        daChinhSua: true,
        noiDung: 'Làng Hoàng Trù là quê ngoại, nơi Bác cất tiếng khóc chào đời năm 1890; quê nội là làng Kim Liên (làng Sen) gần đó. Cả hai nay thuộc Khu di tích Kim Liên.'
      },
      {
        loai: 'anh',
        chuThich: 'Bến Nhà Rồng – Bảo tàng Hồ Chí Minh, chi nhánh TP. Hồ Chí Minh',
        anh: 'images/anh/nha-rong.webp',
        tenTep: 'Ho Chi Minh Museum, in Saigon.jpg',
        tacGia: 'Syced',
        giayPhep: 'CC0 1.0',
        lienKetGiayPhep: 'https://creativecommons.org/publicdomain/zero/1.0/deed.vi',
        nguon: 'https://commons.wikimedia.org/wiki/File:Ho_Chi_Minh_Museum,_in_Saigon.jpg',
        daChinhSua: true,
        noiDung: 'Nơi người thanh niên Nguyễn Tất Thành ra đi tìm đường cứu nước ngày 5/6/1911.'
      },
      {
        loai: 'anh',
        chuThich: 'Bên trong hang Cốc Bó, Pác Bó, Cao Bằng',
        anh: 'images/anh/coc-bo.webp',
        tenTep: 'Cốc Bó.jpg',
        tacGia: 'Tycho (shansov.net)',
        giayPhep: 'CC BY-SA 3.0',
        lienKetGiayPhep: 'https://creativecommons.org/licenses/by-sa/3.0/deed.vi',
        nguon: 'https://commons.wikimedia.org/wiki/File:C%E1%BB%91c_B%C3%B3.jpg',
        daChinhSua: true,
        noiDung: 'Nơi Bác sống và làm việc sau khi trở về Tổ quốc năm 1941.'
      }
    ],
    phai: [
      {
        loai: 'anh',
        chuThich: 'Tầng dưới nhà sàn Bác Hồ trong khu Phủ Chủ tịch, Hà Nội',
        anh: 'images/anh/nha-san.webp',
        tenTep: 'Ho Chi Minh\'s Stilt House, Hanoi (1) (38439116266).jpg',
        tacGia: 'Richard Mortel',
        giayPhep: 'CC BY 2.0',
        lienKetGiayPhep: 'https://creativecommons.org/licenses/by/2.0/deed.vi',
        nguon: 'https://commons.wikimedia.org/wiki/File:Ho_Chi_Minh%27s_Stilt_House,_Hanoi_(1)_(38439116266).jpg',
        daChinhSua: true,
        noiDung: 'Bác sống và làm việc ở ngôi nhà sàn gỗ đơn sơ này từ năm 1958 đến năm 1969.'
      },
      {
        loai: 'anh',
        chuThich: 'Lăng Chủ tịch Hồ Chí Minh, Hà Nội',
        anh: 'images/anh/lang.webp',
        tenTep: 'Hanoi Vietnam Mausoleum-of-Ho-Chi-Minh-01.jpg',
        tacGia: 'CEphoto, Uwe Aranas',
        giayPhep: 'CC BY-SA 3.0',
        lienKetGiayPhep: 'https://creativecommons.org/licenses/by-sa/3.0/deed.vi',
        nguon: 'https://commons.wikimedia.org/wiki/File:Hanoi_Vietnam_Mausoleum-of-Ho-Chi-Minh-01.jpg',
        daChinhSua: true,
        noiDung: 'Công trình được khánh thành ngày 29/8/1975, nằm bên Quảng trường Ba Đình.'
      },
      {
        loai: 'anh',
        chuThich: 'Đình Tân Trào, Sơn Dương, Tuyên Quang',
        anh: 'images/anh/tan-trao.webp',
        tenTep: 'Đình Tân Trào.jpg',
        tacGia: 'Bùi Thụy Đào Nguyên',
        giayPhep: 'CC BY-SA 4.0',
        lienKetGiayPhep: 'https://creativecommons.org/licenses/by-sa/4.0/deed.vi',
        nguon: 'https://commons.wikimedia.org/wiki/File:%C4%90%C3%ACnh_T%C3%A2n_Tr%C3%A0o.jpg',
        daChinhSua: true,
        noiDung: 'Nơi họp Quốc dân Đại hội Tân Trào tháng 8/1945, quyết định Tổng khởi nghĩa giành chính quyền.'
      }
    ]
  },

  /* ===== PHÒNG 7: VIDEO TƯ LIỆU ===== */
  {
    ten: 'Video tư liệu',
    ngan: 'Video',
    mau: '#0b2a6b',
    loaiPhong: 'rap',
    gioiThieu: 'Phòng bảy là rạp chiếu phim tư liệu mini. Màn ảnh lớn phía trước chiếu phim chính; hai bên tường là các phim ngắn. Bấm vào từng màn hình để xem phim về cuộc đời và sự nghiệp của Chủ tịch Hồ Chí Minh.',
    truoc: {
      loai: 'video',
      tieuDe: 'Phim tư liệu: Hồ Chí Minh – chân dung một con người',
      youtube: '6_7kySziIvk',
      noiDung: 'Phim tư liệu về cuộc đời và sự nghiệp của Chủ tịch Hồ Chí Minh. Bấm để xem trên màn ảnh lớn.'
    },
    trai: [
      { loai: 'video', tieuDe: 'Chủ tịch Hồ Chí Minh đọc Tuyên ngôn Độc lập 2/9/1945', youtube: 'uJhb_5wr4yc' },
      { loai: 'video', tieuDe: 'Bác Hồ với Trung thu độc lập đầu tiên', youtube: 'BbBYW6_2vMU' }
    ],
    phai: [
      { loai: 'video', tieuDe: 'Phim tài liệu: Hồ Chí Minh – theo dấu chân Người', youtube: 'DPqDIwpKSYU' },
      { loai: 'video', tieuDe: 'Bác Hồ với thiếu niên, nhi đồng', youtube: '7_OZar_deAw' }
    ],
    giua: { loai: 'ghe' }
  },

  /* ===== PHÒNG 8: HỌC TẬP VÀ LÀM THEO BÁC ===== */
  {
    ten: 'Học tập và làm theo Bác',
    // v22: chính diện – Thư Bác gửi học sinh 9/1945; trái – 5 điều Bác Hồ dạy (+ Sắc lệnh 14 cạnh điều 4);
    //      phải – Gương sáng Hướng Phùng; giữa – ki-ốt Thử thách lớn + Cây lời hứa; sau – "Đoàn kết…" (giữ nguyên)
    boCuc: [
      { muc: 'thuHocSinh', tuong: 'front', doc: 0, y: 2.1 },
      { muc: 'namDieu:0', tuong: 'left', doc: -6.3, y: 2.3, rong: 2.4 },
      { muc: 'namDieu:1', tuong: 'left', doc: -3.75, y: 2.3, rong: 2.4 },
      { muc: 'namDieu:2', tuong: 'left', doc: -1.2, y: 2.3, rong: 2.4 },
      { muc: 'namDieu:3', tuong: 'left', doc: 1.35, y: 2.3, rong: 2.4 },
      { muc: 'anhPhu:0', tuong: 'left', doc: 3.4, y: 2.3, rong: 1.3, cao: 2.0 },
      { muc: 'namDieu:4', tuong: 'left', doc: 5.75, y: 2.3, rong: 2.4 },
      { muc: 'trai:0', tuong: 'right', doc: -4.6, y: 2.3, rong: 3.0 },
      { muc: 'phai:0', tuong: 'right', doc: 0, y: 2.3, rong: 3.0 },
      { muc: 'lienDoi', tuong: 'right', doc: 4.6, y: 2.3, rong: 3.0 }
    ],
    thuHocSinh: {
      loai: 'bang', nhan: 'Thư gửi các học sinh · Tháng 9 năm 1945',
      tieuDe: 'Công học tập của các em',
      noiDung: '“Non sông Việt Nam có trở nên tươi đẹp hay không, dân tộc Việt Nam có bước tới đài vinh quang để sánh vai với các cường quốc năm châu được hay không, chính là nhờ một phần lớn ở công học tập của các em.”\nThư Bác Hồ gửi học sinh nhân ngày khai trường đầu tiên của nước Việt Nam Dân chủ Cộng hòa, tháng 9 năm 1945.',
      tl: [['S9', 'Hồ Chí Minh Toàn tập, tập 4 – Thư gửi các học sinh (9/1945)']], kiemTra: true
    },
    // 5 điều Bác Hồ dạy – mỗi bảng có thể thêm ảnh hoạt động của trường: điền anh: 'images/truong/....webp' (bảng tự chia 2 cột)
    namDieu: [
      { loai: 'bang', nhan: 'Điều thứ nhất', tieuDe: 'Yêu Tổ quốc, yêu đồng bào', noiDung: 'Biết ơn những người đã hy sinh vì Tổ quốc, yêu quê hương Hướng Phùng, kính trọng thầy cô, ông bà, cha mẹ, giúp đỡ bạn bè và mọi người xung quanh.', anh: '' },
      { loai: 'bang', nhan: 'Điều thứ hai', tieuDe: 'Học tập tốt, lao động tốt', noiDung: 'Chăm chỉ học bài, làm bài đầy đủ, ham đọc sách; tự giác làm việc nhà, tham gia trồng cây, chăm sóc vườn trường.', anh: '' },
      { loai: 'bang', nhan: 'Điều thứ ba', tieuDe: 'Đoàn kết tốt, kỷ luật tốt', noiDung: 'Thương yêu, giúp đỡ bạn bè; thực hiện tốt nội quy trường lớp, an toàn giao thông, đi học đúng giờ.', anh: '' },
      { loai: 'bang', nhan: 'Điều thứ tư', tieuDe: 'Giữ gìn vệ sinh thật tốt', noiDung: 'Giữ gìn thân thể sạch sẽ, ăn chín uống sôi, giữ lớp học, sân trường xanh – sạch – đẹp; thường xuyên tập thể dục, rèn luyện thân thể như Bác căn dặn.', anh: '' },
      { loai: 'bang', nhan: 'Điều thứ năm', tieuDe: 'Khiêm tốn, thật thà, dũng cảm', noiDung: 'Nói thật, nhận lỗi khi làm sai, nhặt được của rơi trả lại người mất; mạnh dạn phát biểu, dám bảo vệ điều đúng.', anh: '' }
    ],
    lienDoi: { loai: 'bang', nhan: 'Liên đội', tieuDe: 'Phong trào Liên đội', noiDung: 'Các hoạt động của Liên đội: kế hoạch nhỏ, nuôi heo đất, uống nước nhớ nguồn, văn nghệ – thể thao… Liên đội bổ sung hình ảnh hoạt động vào bảng này.', anh: '' },
    // Cây lời hứa (giữa phòng, phía sau bên phải): mỗi lời hứa làm theo Bác = 1 chiếc lá; dùng chung máy chủ Google Sheet (trang LoiHua)
    cayLoiHua: { x: 3.6, z: 3.6 },
    // v19: chuyển từ Phòng 4 sang – lời kêu gọi rèn luyện thân thể, gắn với phong trào học sinh khỏe
    anhPhu: [
      {
        anh: 'images/anh/sac-lenh-the-duc.webp',
        chuThich: 'Sắc lệnh số 14 ngày 30/1/1946 lập Nha Thể dục Trung ương',
        noiDung: 'Sắc lệnh số 14 ngày 30/1/1946 do Chủ tịch Chính phủ Liên hiệp Lâm thời Hồ Chí Minh ký, thiết lập tại Bộ Thanh niên một Nha Thể dục Trung ương (Trung tâm Lưu trữ quốc gia III).',
        tenTep: 'Sắc lệnh số 14 ngày 30-01-1946 của Chủ tịch Chính phủ Liên hiệp Lâm thời - Việt Nam Dân chủ Cộng hoà Hồ Chí Minh về việc thiết lập tại Bộ Thanh niên một Nha Thể dục Trung ương.jpg',
        tacGia: 'Chính phủ Việt Nam Dân chủ Cộng hòa',
        giayPhep: 'Phạm vi công cộng',
        nguon: 'https://commons.wikimedia.org/wiki/File:S%E1%BA%AFc_l%E1%BB%87nh_s%E1%BB%91_14_ng%C3%A0y_30-01-1946_c%E1%BB%A7a_Ch%E1%BB%A7_t%E1%BB%8Bch_Ch%C3%ADnh_ph%E1%BB%A7_Li%C3%AAn_hi%E1%BB%87p_L%C3%A2m_th%E1%BB%9Di_-_Vi%E1%BB%87t_Nam_D%C3%A2n_ch%E1%BB%A7_C%E1%BB%99ng_ho%C3%A0_H%E1%BB%93_Ch%C3%AD_Minh_v%E1%BB%81_vi%E1%BB%87c_thi%E1%BA%BFt_l%E1%BA%ADp_t%E1%BA%A1i_B%E1%BB%99_Thanh_ni%C3%AAn_m%E1%BB%99t_Nha_Th%E1%BB%83_d%E1%BB%A5c_Trung_%C6%B0%C6%A1ng.jpg',
        daChinhSua: true
      }
    ],
    tuongSau: [ { loai: 'trichdan', noiDung: 'Đoàn kết, đoàn kết, đại đoàn kết. Thành công, thành công, đại thành công.', tacGia: 'Hồ Chí Minh', doc: 3.9 } ],
    ngan: 'Làm theo Bác',
    mau: '#1b6a8f',
    gioiThieu: 'Phòng tám là nơi học sinh Trường PTNT TH&THCS Hướng Phùng học tập và làm theo tư tưởng, đạo đức, phong cách Hồ Chí Minh. Hãy thử sức với ki-ốt trắc nghiệm ở giữa phòng nhé!',
    truoc: {
      loai: 'bang',
      nhan: 'Học tập và làm theo Bác',
      tieuDe: 'Tư tưởng, đạo đức, phong cách Hồ Chí Minh',
      noiDung: 'Học sinh Hướng Phùng thi đua học tập tốt, rèn luyện tốt; sống trung thực, khiêm tốn, giản dị; yêu thương, giúp đỡ bạn bè; tích cực tham gia các hoạt động Đội và phong trào "Nghìn việc tốt".'
    },
    trai: [
      {
        loai: 'bang',
        nhan: 'Vinh danh',
        tieuDe: 'Gương sáng học sinh',
        noiDung: 'Nhà trường cập nhật danh sách học sinh tiêu biểu trong học tập và làm theo lời Bác tại đây.'
      },
      { loai: 'anh', anh: '', chuThich: 'Hoạt động của Liên đội' }
    ],
    phai: [
      {
        loai: 'bang',
        nhan: 'Phong trào',
        tieuDe: 'Kế hoạch nhỏ – Việc tốt lớn',
        noiDung: 'Thu gom giấy vụn, chăm sóc bồn hoa, thăm hỏi gia đình chính sách… mỗi việc làm nhỏ đều góp phần làm theo lời Bác dạy.'
      },
      { loai: 'anh', anh: '', chuThich: 'Tham quan khu di tích' }
    ],
    giua: {
      loai: 'tracnghiem', thuThach: true,   // v22: ki-ốt = Thử thách lớn 15 câu (cả 9 phòng) → Huy hiệu Sao Vàng
      tieuDe: 'Em yêu Bác Hồ – trả lời câu hỏi',
      cauHoi: [
        {
          hoi: 'Chủ tịch Hồ Chí Minh sinh ngày nào?',
          chon: ['19/5/1890', '2/9/1890', '5/6/1890', '3/2/1890'],
          dung: 0
        },
        {
          hoi: 'Bác chào đời ở làng nào (quê ngoại)?',
          chon: ['Làng Kim Liên', 'Làng Hoàng Trù', 'Làng Pác Bó', 'Làng Tân Trào'],
          dung: 1
        },
        {
          hoi: 'Ngày 5/6/1911, Người ra đi tìm đường cứu nước trên con tàu nào?',
          chon: ['Đô đốc Latouche-Tréville', 'Phổ Yên', 'Amazon', 'Bình Định'],
          dung: 0
        },
        {
          hoi: 'Tên Nguyễn Ái Quốc xuất hiện lần đầu dưới văn bản nào?',
          chon: ['Tuyên ngôn Độc lập', 'Đường Kách mệnh', 'Bản yêu sách của nhân dân An Nam', 'Di chúc'],
          dung: 2
        },
        {
          hoi: 'Tập thơ “Nhật ký trong tù” gồm bao nhiêu bài?',
          chon: ['100 bài', '133 bài', '150 bài', '47 bài'],
          dung: 1
        },
        {
          hoi: 'Bác soạn thảo bản Tuyên ngôn Độc lập ở đâu?',
          chon: ['Hang Pác Bó', 'Nhà số 48 Hàng Ngang, Hà Nội', 'Nhà sàn Phủ Chủ tịch', 'Đình Tân Trào'],
          dung: 1
        },
        {
          hoi: 'Đôi dép của Bác được cắt từ đâu?',
          chon: ['Da trâu', 'Lốp ô tô quân sự', 'Mo cau', 'Gỗ xoan'],
          dung: 1
        },
        {
          hoi: 'Điều thứ năm trong 5 điều Bác Hồ dạy là gì?',
          chon: [
            'Học tập tốt, lao động tốt',
            'Giữ gìn vệ sinh thật tốt',
            'Khiêm tốn, thật thà, dũng cảm',
            'Yêu Tổ quốc, yêu đồng bào'
          ],
          dung: 2
        }
      ]
    }
  },

  /* ===== PHÒNG 9: KỶ VẬT CỦA BÁC ===== */
  {
    ten: 'Kỷ vật của Bác',
    tiLe: 1.26,                        // v19: cửa hầm cao 2,52 đơn vị được coi là 2 m → mọi kỷ vật phóng ×1,26 cho đúng tương quan
    ngan: 'Kỷ vật',
    mau: '#8a6a2e',
    loaiPhong: 'kyvat',
    phuDe: 'Giản dị mà vĩ đại',
    gioiThieu: 'Phòng chín trưng bày mô phỏng ba chiều những kỷ vật gắn bó với cuộc đời giản dị của Bác Hồ: bộ quần áo nâu, bộ quần áo ka ki, đôi dép cao su, đôi guốc mộc, chiếc mũ cát, chiếc máy chữ, chiếc điện thoại, bộ ấm chén, chiếc va li mây, cây gậy song và bộ dụng cụ tập thể dục. Mỗi kỷ vật kể một câu chuyện về đức tính cần kiệm, giản dị của Người.',
    trichDan: { noiDung: 'Cần, kiệm, liêm, chính, chí công vô tư.', tacGia: 'Hồ Chí Minh', anhBang: 'images/bang/can-kiem-liem-chinh.webp', tiLe: 1 },
    kyVat: [
      {
        mo: 'ao-nau',
        viTri: 'tuong',
        file: 'models/bo-ao-nau.glb',
        fileNhe: 'models/bo-ao-nau-nhe.glb',
        chieuCao: 1.65,
        ten: 'Bộ quần áo nâu',
        thoiKy: 'Thời kỳ kháng chiến chống thực dân Pháp',
        chatLieu: 'Vải nhuộm nâu',
        moTa: 'Bộ quần áo nâu giản dị như trang phục của người nông dân. Trong kháng chiến chống thực dân Pháp, Bác thường mặc bộ quần áo nâu như người nông dân.',
        tl: [['S3', 'chương Những nơi ở']],
        kiemTra: true
      },
      {
        mo: 'kaki',
        viTri: 'tuong',
        file: 'models/bo-kaki-bac-ho.glb',
        fileNhe: 'models/bo-kaki-bac-ho-nhe.glb',
        chieuCao: 1.7,
        ten: 'Bộ quần áo ka ki',
        thoiKy: 'May năm 1945; may lại năm 1959',
        chatLieu: 'Vải ka ki',
        moTa: 'Bộ quần áo ka ki Bác mặc trong buổi lễ đọc Tuyên ngôn Độc lập năm 1945 đã bạc màu, sờn tay. Sau khi Bác thăm Xưởng may 10 ngày 8/1/1959, công nhân xin bộ cũ làm mẫu, cắt theo phương pháp “quy vuông” để không phải tháo rời, may biếu Bác hai bộ mới trước chuyến thăm Inđônêxia. Bác khen may đẹp và căn dặn phải tiết kiệm vải.',
        tl: [['S2', 'Chuyện về bộ quần áo kaki của Bác Hồ, tr. 13–27']]
      },
      {
        mo: 'dep',
        file: 'models/dep-cao-su.glb',
        fileNhe: 'models/dep-cao-su-nhe.glb',
        chieuDai: 0.27,                 // kích thước thật ≈ 26 cm
        xoay: -90,                      // mũi dép hướng ra cửa phòng
        ten: 'Đôi dép cao su',
        thoiKy: 'Từ kháng chiến chống Pháp đến năm 1969',
        chatLieu: 'Cao su cắt từ lốp ô tô quân sự',
        moTa: 'Đôi dép được cắt từ chiếc lốp ô tô quân sự – chiến lợi phẩm của trận phục kích ở Việt Bắc, hai quai trước to bản vắt chéo, êm và chắc khi lội suối, trèo đèo. Về Hà Nội, dép mòn vẹt đế, tuột quai, anh em định đổi đôi mới nhưng Bác không chịu: đôi dép cũ chịu khó sửa vẫn dùng được, “dân ta còn nghèo, mỗi người kể cả Chủ tịch nước cũng phải tiết kiệm”.',
        tl: [['S2', 'Đôi dép cao su, tr. 9–12'], ['S8']],
        cauChuyen: 'Đôi dép của Bác “ra đời” vào năm 1947, được “chế tạo” từ một chiếc lốp ô tô quân sự của thực dân Pháp bị bộ đội ta phục kích tại Việt Bắc. Đôi dép đo cắt không dày lắm, quai trước to bản, quai sau nhỏ rất vừa chân Bác.\n\nTrên đường công tác, Bác nói vui với các cán bộ đi cùng: “Đây là đôi hài vạn dặm trong truyện cổ tích ngày xưa... Đôi hài thần đất, đi đến đâu mà chẳng được.” Gặp suối hoặc trời mưa trơn, Bác tụt dép, xách tay. Đi thăm bà con nông dân trên những cánh đồng đang cấy, đang gặt, Bác lại xắn quần lội ruộng, tay xách hoặc nách kẹp đôi dép.\n\nMười một năm rồi vẫn đôi dép ấy. Các chiến sĩ cảnh vệ đã đôi ba lần “xin” Bác đổi dép nhưng Bác bảo “vẫn còn đi được”. Cho đến lần đi thăm Ấn Độ, khi Bác lên máy bay, tổ cảnh vệ lập mẹo giấu dép đi, để sẵn một đôi giày mới. Máy bay hạ cánh xuống Niu Đê-li, Bác tìm dép và ôn tồn nói: “Bác biết các chú cất dép của Bác đi chứ gì. Nước ta còn chưa được độc lập hoàn toàn, nhân dân ta còn khó khăn, Bác đi dép cao su nhưng bên trong lại có đôi tất mới thế là đủ lắm mà vẫn lịch sự.” Vậy là các anh chiến sĩ phải trả lại dép để Bác đi. Trong suốt thời gian Bác ở Ấn Độ, nhiều chính khách, nhà báo rất quan tâm đến đôi dép của Bác, thi nhau chụp ảnh “đôi hài thần kỳ” ấy.\n\nNăm 1960, Bác đến thăm một đơn vị Hải quân nhân dân Việt Nam. Các chiến sĩ ai cũng muốn chen chân để được gần Bác hơn. Bỗng Bác đứng lại: “Thôi, các cháu giẫm làm tụt quai dép của Bác rồi...” Ai cũng tranh nhau xin sửa. Bác vịn vào gốc cây, tháo dép ra: “Đây! Cháu nào giỏi thì chữa hộ dép cho Bác...” Một anh chiến sĩ chạy đi lấy búa con, mấy cái đinh, phút chốc đã chữa xong. Những người không được chữa dép phàn nàn: “Tại dép của Bác cũ quá. Thưa Bác, Bác thay dép đi ạ.”\n\nBác nói: “Các cháu nói đúng... nhưng chỉ đúng có một phần... Đôi dép của Bác cũ nhưng nó chỉ mới tụt quai. Cháu đã chữa lại chắc chắn cho Bác thế này thì nó còn ‘thọ’ lắm! Mua đôi dép khác chẳng đáng là bao, nhưng khi chưa cần thiết cũng chưa nên... Ta phải tiết kiệm vì đất nước ta còn nghèo...”'
      },
      {
        mo: 'mu',
        file: 'models/mu-cat.glb',
        fileNhe: 'models/mu-cat-nhe.glb',
        chieuDai: 0.33,                 // vành mũ ≈ 33 cm
        ten: 'Chiếc mũ cát',
        thoiKy: 'Thời kỳ kháng chiến và xây dựng đất nước',
        chatLieu: 'Lõi bấc bọc vải',
        moTa: 'Chiếc mũ cát cùng Bác trong những chuyến đi thăm đồng bào, chiến sĩ, công trường và đồng ruộng khắp các miền đất nước.',
        tl: [['S3', 'chương Đến với dân']],
        kiemTra: true
      },
      {
        mo: 'va-li',
        file: 'models/vali-may.glb',
        fileNhe: 'models/vali-may-nhe.glb',
        chieuDai: 0.55,                 // va li ≈ 55 cm
        ten: 'Chiếc va li mây',
        thoiKy: 'Những chuyến công tác',
        chatLieu: 'Mây đan, viền da',
        moTa: 'Va li đan bằng sợi mây là vật dụng quen thuộc của người Việt thời ấy: nhẹ, bền, dễ mang theo. Năm 1945, khi ra Hà Nội gặp Bác, anh trai Nguyễn Sinh Khiêm đã mở chiếc va li mây cũ, lấy mấy quả cam Xã Đoài biếu em. Mô hình trong tủ kính gợi lại những chuyến công tác giản dị của Người.',
        tl: [['S3', 'chương Những nơi ở']],
        kiemTra: true
      },
      {
        mo: 'may-chu',
        file: 'models/may-chu.glb',
        fileNhe: 'models/may-chu-nhe.glb',
        chieuDai: 0.32,                 // máy chữ xách tay ≈ 30 cm
        ten: 'Chiếc máy chữ',
        thoiKy: '1938 – 1969',
        chatLieu: 'Kim loại',
        moTa: 'Bác thường tự tay đánh máy văn bản của mình bằng chiếc máy chữ Hermes Baby, dùng từ năm 1938 đến năm 1969. Năm 1945, chiếc máy chữ nhỏ, cũ mang từ Tân Trào về được đặt trên bàn làm việc ở số 48 Hàng Ngang. Khu Di tích Phủ Chủ tịch còn lưu giữ chiếc máy chữ Japy Script do một Việt kiều ở Đức biếu Bác năm 1956.',
        tl: [['S2', 'Chiếc máy chữ hiệu Japy Script, tr. 36–40'], ['S3', 'chương Những nơi ở']]
      },
      {
        mo: 'dien-thoai',
        file: 'models/dien-thoai.glb',
        fileNhe: 'models/dien-thoai-nhe.glb',
        chieuDai: 0.23,                 // điện thoại bàn ≈ 23 cm
        ten: 'Chiếc điện thoại',
        thoiKy: 'Những năm 1960',
        chatLieu: 'Nhựa, kim loại',
        moTa: 'Chiếc điện thoại quay số đặt trên bàn làm việc của Bác. Qua chiếc điện thoại, Bác theo dõi tình hình các địa phương, chiến trường và nhắc nhở cán bộ trong những năm kháng chiến chống Mỹ, cứu nước.',
        kiemTra: true
      },
      {
        mo: 'am-chen',
        file: 'models/am-chen.glb',
        fileNhe: 'models/am-chen-nhe.glb',
        chieuDai: 0.55,                 // cả bộ ấm chén, bát đĩa ≈ 55 cm
        ten: 'Bộ ấm chén, bát đĩa',
        thoiKy: 'Đồ dùng sinh hoạt hằng ngày',
        chatLieu: 'Sứ, men trắng hoa văn',
        moTa: 'Bộ ấm chén, bát đĩa bằng sứ giản dị Bác dùng trong sinh hoạt hằng ngày và để tiếp khách. Bữa ăn của Bác thường chỉ có vài món đạm bạc; Bác dặn ăn bát nào sạch bát ấy, không để thừa phí.',
        kiemTra: true
      },
      {
        mo: 'gay',
        file: 'models/gay-song.glb',
        fileNhe: 'models/gay-song-nhe.glb',
        chieuCao: 0.9,                  // gậy ≈ 90 cm
        ten: 'Cây gậy song',
        thoiKy: 'Kỷ vật giản dị của Bác',
        chatLieu: 'Song (cây thân leo cùng họ với mây)',
        moTa: 'Cây gậy làm từ song – loại cây thân leo cùng họ với mây, dẻo và bền, quen thuộc với người Việt. Mô hình ba chiều tái hiện cây gậy giản dị gắn với những chuyến đi của Bác.',
        kiemTra: true
      },
      {
        mo: 'guoc',
        file: 'models/guoc-moc.glb',
        fileNhe: 'models/guoc-moc-nhe.glb',
        chieuDai: 0.26,                 // guốc ≈ 25 cm
        ten: 'Đôi guốc mộc',
        thoiKy: 'Đồ dùng sinh hoạt hằng ngày',
        chatLieu: 'Gỗ mộc, quai bản',
        moTa: 'Guốc mộc là loại guốc gỗ để mộc, không sơn, quai bản – vật dụng quen thuộc của người Việt Nam. Mô hình ba chiều tái hiện đôi guốc mộc giản dị gắn với sinh hoạt hằng ngày của Bác.',
        kiemTra: true
      },
      {
        mo: 'the-duc',
        file: 'models/dung-cu-the-duc.glb',
        fileNhe: 'models/dung-cu-the-duc-nhe.glb',
        chieuDai: 0.62,                 // dây lò xo kéo giãn ≈ 60 cm
        ten: 'Dụng cụ tập thể dục',
        thoiKy: 'Đồ dùng rèn luyện thân thể',
        chatLieu: 'Kim loại, gỗ, lò xo',
        moTa: 'Bộ dụng cụ tập thể dục gồm quả tạ tay, kìm bóp tập cơ tay và dây lò xo kéo giãn. Dù bận trăm công nghìn việc, Bác vẫn đều đặn rèn luyện thân thể.',
        kiemTra: true
      }
    ]
  }
];

/* ===================== KỊCH BẢN THUYẾT MINH (tham quan tự động) =====================
   Mỗi điểm dừng: noi = -1 (tiền sảnh) hoặc số thứ tự phòng tính từ 0 (Phòng 1 = 0).
   Mỗi đoạn: id = tên tệp mp3 trong audio/thuyet-minh/ (ví dụ 00-mo-dau.mp3),
             nhin = camera nhìn vào đâu, loi = lời đọc (dùng khi chưa có tệp mp3).
   Thu giọng đọc: xuất từng đoạn thành tệp mp3 đặt đúng tên id; trang web tự phát. */
window.THUYET_MINH = [
  { noi: -1, phan: [
    { id: '00-mo-dau', tieuDe: 'Lời chào', nhin: 'toanCanh',
      loi: 'Kính chào thầy cô và các bạn. Chào mừng các bạn đến với Bảo tàng Hồ Chí Minh ba chiều, một module thuộc nhánh HPEdu Explore, chuyên mục Bảo tàng và Di sản, trong hệ sinh thái HPEduVerse. Đây là sản phẩm của học sinh Trường PTNT TH&THCS Hướng Phùng, giúp chúng ta tìm hiểu cuộc đời, sự nghiệp và tấm gương đạo đức của Chủ tịch Hồ Chí Minh, vị lãnh tụ vĩ đại của dân tộc Việt Nam. Chuyến tham quan có thuyết minh sẽ đưa các bạn đi qua tiền sảnh và chín phòng trưng bày. Các bạn có thể tạm dừng, nghe lại hoặc chuyển tiếp bằng thanh điều khiển ở phía trên màn hình.' },
    { id: '01-tuong-bac', tieuDe: 'Tượng Chủ tịch Hồ Chí Minh', nhin: 'tuong',
      loi: 'Ở vị trí trang trọng nhất của tiền sảnh là tượng đồng bán thân Chủ tịch Hồ Chí Minh, đặt trên bệ đá giữa hai khóm sen hồng. Hoa sen gợi nhớ làng Sen, quê nội của Bác ở xã Kim Liên, huyện Nam Đàn, tỉnh Nghệ An, và cũng là biểu tượng cho vẻ đẹp thanh cao, giản dị của Người. Chủ tịch Hồ Chí Minh sinh năm một nghìn tám trăm chín mươi, mất năm một nghìn chín trăm sáu mươi chín. Năm một nghìn chín trăm tám mươi bảy, Tổ chức Giáo dục, Khoa học và Văn hóa của Liên hợp quốc, UNESCO, đã ra nghị quyết tôn vinh Người là Anh hùng giải phóng dân tộc, Nhà văn hóa kiệt xuất của Việt Nam.' },
    { id: '02-cac-phong', tieuDe: 'Chín phòng trưng bày', nhin: 'cuaPhong',
      loi: 'Hai bên tiền sảnh là chín phòng trưng bày, sắp xếp theo hành trình cuộc đời của Bác: tiểu sử, hành trình tìm đường cứu nước, các tác phẩm, những câu chuyện về Bác, tình cảm của Bác với thiếu nhi, hình ảnh và phim tư liệu, phong trào học tập và làm theo Bác, và những kỷ vật giản dị của Người. Phòng nào đã tham quan, cánh cửa phòng ấy sẽ mở ra. Bây giờ, chúng ta cùng bước vào phòng thứ nhất.' }
  ] },
  { noi: 0, phan: [
    { id: '10-moc-thoi-gian', tieuDe: 'Hành trình 79 mùa xuân', nhin: 'truoc',
      loi: 'Phòng một: Tiểu sử Bác Hồ. Bảng thời gian trước mặt ghi lại những mốc quan trọng trong bảy mươi chín mùa xuân của Người. Năm một nghìn tám trăm chín mươi, Bác ra đời ở Nghệ An. Năm một nghìn chín trăm mười một, Bác ra đi tìm đường cứu nước. Năm một nghìn chín trăm hai mươi, Bác tham gia sáng lập Đảng Cộng sản Pháp. Năm một nghìn chín trăm ba mươi, Bác chủ trì hợp nhất các tổ chức cộng sản, thành lập Đảng Cộng sản Việt Nam. Năm một nghìn chín trăm bốn mươi mốt, Bác trở về Tổ quốc. Ngày hai tháng chín năm một nghìn chín trăm bốn mươi lăm, Bác đọc Tuyên ngôn Độc lập. Và ngày hai tháng chín năm một nghìn chín trăm sáu mươi chín, Bác đi xa.' },
    { id: '11-que-huong', tieuDe: 'Quê hương và gia đình', nhin: 'trai0',
      loi: 'Chủ tịch Hồ Chí Minh, tên lúc nhỏ là Nguyễn Sinh Cung, sinh ngày mười chín tháng năm năm một nghìn tám trăm chín mươi, tức mồng một tháng Tư năm Canh Dần, trong ngôi nhà tranh của ông bà ngoại ở làng Hoàng Trù. Quê nội là làng Kim Liên, còn gọi là làng Sen, huyện Nam Đàn, tỉnh Nghệ An. Thân phụ là cụ Nguyễn Sinh Sắc, đỗ Phó bảng năm một nghìn chín trăm linh một. Thân mẫu là bà Hoàng Thị Loan, mất tại Huế đầu năm một nghìn chín trăm linh một. Người có chị gái là Nguyễn Thị Thanh và anh trai là Nguyễn Sinh Khiêm.' },
    { id: '12-tuoi-tre', tieuDe: 'Những năm học tập và dạy học', nhin: 'trai2',
      loi: 'Cuối năm một nghìn chín trăm linh bảy, Nguyễn Tất Thành đỗ bằng tiểu học và thi vào Trường Quốc học Huế, nơi anh say mê đọc sách của các nhà khai sáng Pháp. Đầu thu năm một nghìn chín trăm mười, anh vào Phan Thiết dạy học ở Trường Dục Thanh và khởi xướng phong trào thể dục thể thao cho học trò, rồi vào Sài Gòn, chuẩn bị cho chuyến đi ra nước ngoài.' },
    { id: '13-ra-di', tieuDe: 'Con tàu rời Bến Nhà Rồng', nhin: 'giua',
      loi: 'Giữa phòng là mô hình con tàu Đô đốc La-tút-sơ Tơ-rê-vin. Với tên mới là Văn Ba, người thanh niên Nguyễn Tất Thành xin làm phụ bếp trên con tàu này. Ngày năm tháng sáu năm một nghìn chín trăm mười một, sau khi điểm danh đủ bảy mươi hai thủy thủ và nhân viên, con tàu kéo một hồi còi dài, rời bến cảng Nhà Rồng. Anh từng nói: Tôi muốn đi ra nước ngoài, xem nước Pháp và các nước khác. Sau khi xem xét họ làm như thế nào, tôi sẽ trở về giúp đồng bào chúng ta.' },
    { id: '14-ham-muon', tieuDe: 'Một sự ham muốn tột bậc', nhin: 'phai2',
      loi: 'Từ năm một nghìn chín trăm bốn mươi lăm cho đến khi đi xa, Người là Chủ tịch đầu tiên của nước Việt Nam Dân chủ Cộng hòa. Năm một nghìn chín trăm bốn mươi sáu, Người nói: Tôi chỉ có một sự ham muốn, ham muốn tột bậc, là làm sao cho nước ta được hoàn toàn độc lập, dân ta được hoàn toàn tự do, đồng bào ai cũng có cơm ăn áo mặc, ai cũng được học hành.' }
  ] },
  { noi: 1, phan: [
    { id: '20-qua-dia-cau', tieuDe: 'Ba mươi năm bôn ba', nhin: 'giua',
      loi: 'Phòng hai: Hành trình tìm đường cứu nước. Quả địa cầu giữa phòng đánh dấu những nơi Người đặt chân trong ba mươi năm bôn ba, từ năm một nghìn chín trăm mười một đến năm một nghìn chín trăm bốn mươi mốt. Các đường nét đứt màu xanh nối các chặng theo thứ tự thời gian. Rời Sài Gòn, Người đến cảng Mác-xây của nước Pháp, sang nước Mỹ cuối năm một nghìn chín trăm mười hai, rồi sống ở Luân Đôn, nước Anh, từ cuối năm một nghìn chín trăm mười ba. Ở đâu, Người cũng vừa lao động kiếm sống, vừa học hỏi và tìm hiểu cuộc sống của người lao động các nước.' },
    { id: '21-yeu-sach', tieuDe: 'Bản yêu sách của nhân dân An Nam', nhin: 'trai0',
      loi: 'Cuối năm một nghìn chín trăm mười bảy, Người trở lại nước Pháp. Ngày mười tám tháng sáu năm một nghìn chín trăm mười chín, thay mặt Hội những người yêu nước Việt Nam tại Pháp, Người cùng các cụ Phan Châu Trinh, Phan Văn Trường gửi tới Hội nghị Véc-xây bản Yêu sách tám điểm của nhân dân An Nam, ký tên Nguyễn Ái Quốc. Đây là lần đầu tiên tên Nguyễn Ái Quốc xuất hiện. Yêu sách không được xem xét, và Người rút ra kết luận: muốn được giải phóng, các dân tộc chỉ có thể trông cậy vào lực lượng của bản thân mình.' },
    { id: '22-con-duong', tieuDe: 'Tìm thấy con đường cứu nước', nhin: 'trai1',
      loi: 'Tháng bảy năm một nghìn chín trăm hai mươi, Người đọc bản Sơ thảo lần thứ nhất những luận cương về vấn đề dân tộc và vấn đề thuộc địa của Lê-nin, và tìm thấy con đường giải phóng dân tộc. Tháng mười hai năm ấy, tại Đại hội Tua, Người tán thành Quốc tế Cộng sản và tham gia sáng lập Đảng Cộng sản Pháp. Năm một nghìn chín trăm hai mươi hai, Người làm chủ nhiệm kiêm chủ bút tờ báo Người cùng khổ.' },
    { id: '23-chau-a', tieuDe: 'Liên Xô, Trung Quốc, Xiêm', nhin: 'phai0',
      loi: 'Năm một nghìn chín trăm hai mươi ba, Người sang Liên Xô học tập và dự Đại hội lần thứ năm của Quốc tế Cộng sản. Cuối năm một nghìn chín trăm hai mươi tư, Người về Quảng Châu, Trung Quốc, và năm sau thành lập Hội Việt Nam Cách mạng Thanh niên, mở các lớp huấn luyện cán bộ. Những năm một nghìn chín trăm hai mươi tám, hai mươi chín, Người hoạt động trong cộng đồng Việt kiều ở Xiêm, nay là Thái Lan.' },
    { id: '24-thanh-lap-dang', tieuDe: 'Thành lập Đảng', nhin: 'phai1',
      loi: 'Đầu năm một nghìn chín trăm ba mươi, tại Cửu Long, Hồng Kông, Người chủ trì Hội nghị hợp nhất các tổ chức cộng sản thành Đảng Cộng sản Việt Nam. Ngày ba tháng hai được lấy làm ngày thành lập Đảng. Năm một nghìn chín trăm ba mươi mốt, Người bị chính quyền Anh bắt giam ở Hồng Kông, đến đầu năm một nghìn chín trăm ba mươi ba mới được trả tự do. Sau đó, Người trở lại Liên Xô học tập, rồi cuối năm một nghìn chín trăm ba mươi tám về Trung Quốc, tìm đường trở về Tổ quốc.' },
    { id: '25-tro-ve', tieuDe: 'Trở về Tổ quốc', nhin: 'phai2',
      loi: 'Ngày hai mươi tám tháng một năm một nghìn chín trăm bốn mươi mốt, sau ba mươi năm xa Tổ quốc, Người trở về, sống và làm việc tại hang Cốc Bó, Pác Bó, tỉnh Cao Bằng. Tháng năm năm ấy, Người chủ trì Hội nghị Trung ương lần thứ tám, quyết định thành lập Mặt trận Việt Minh, chuẩn bị lực lượng cho Cách mạng tháng Tám.' }
  ] },
  { noi: 2, phan: [
    { id: '30-tu-sach', tieuDe: 'Tủ sách tác phẩm tiêu biểu', nhin: 'truoc',
      loi: 'Phòng ba: Tác phẩm của Người. Chủ tịch Hồ Chí Minh không chỉ là nhà cách mạng mà còn là nhà văn, nhà thơ lớn. Trên giá là bảy tác phẩm tiêu biểu. Bản án chế độ thực dân Pháp, xuất bản tại Pa-ri năm một nghìn chín trăm hai mươi lăm, tố cáo tội ác của chủ nghĩa thực dân. Đường Kách mệnh, năm một nghìn chín trăm hai mươi bảy, tập hợp các bài giảng cho lớp cán bộ ở Quảng Châu. Tuyên ngôn Độc lập năm một nghìn chín trăm bốn mươi lăm khai sinh nước Việt Nam Dân chủ Cộng hòa. Lời kêu gọi toàn quốc kháng chiến, ngày mười chín tháng mười hai năm một nghìn chín trăm bốn mươi sáu, khẳng định: thà hy sinh tất cả, chứ nhất định không chịu mất nước, nhất định không chịu làm nô lệ. Sửa đổi lối làm việc, năm một nghìn chín trăm bốn mươi bảy, bàn về đạo đức và tác phong của người cán bộ. Và bản Di chúc, Người viết từ năm một nghìn chín trăm sáu mươi lăm đến năm một nghìn chín trăm sáu mươi chín.' },
    { id: '31-nhat-ky', tieuDe: 'Nhật ký trong tù', nhin: 'giua',
      loi: 'Cuốn sách mở giữa phòng là tập thơ Nhật ký trong tù. Mùa thu năm một nghìn chín trăm bốn mươi hai, trên đường công tác từ Cao Bằng sang Trung Quốc, Người bị chính quyền Tưởng Giới Thạch bắt giữ, bị giải qua mấy chục nhà lao ở tỉnh Quảng Tây trong hơn một năm. Trong cuốn sổ tay bìa xanh, Người viết một trăm ba mươi ba bài thơ chữ Hán, toát lên ý chí sắt đá và tinh thần lạc quan cách mạng.' },
    { id: '32-thu-hoc-sinh', tieuDe: 'Thư gửi học sinh', nhin: 'trai0',
      loi: 'Trong thư gửi học sinh nhân ngày khai trường đầu tiên của nước Việt Nam độc lập, tháng chín năm một nghìn chín trăm bốn mươi lăm, Bác viết: Non sông Việt Nam có trở nên tươi đẹp hay không, dân tộc Việt Nam có bước tới đài vinh quang để sánh vai với các cường quốc năm châu được hay không, chính là nhờ một phần lớn ở công học tập của các em.' }
  ] },
  { noi: 3, phan: [
    { id: '40-trong-nguoi', tieuDe: 'Trồng cây, trồng người', nhin: 'truoc',
      loi: 'Phòng bốn: Những câu chuyện kể về Bác. Năm một nghìn chín trăm năm mươi tám, Bác dạy: Vì lợi ích mười năm thì phải trồng cây, vì lợi ích trăm năm thì phải trồng người. Những câu chuyện trong phòng này cho thấy tấm gương đạo đức giản dị mà sâu sắc của Người.' },
    { id: '41-dong-ho', tieuDe: 'Chiếc đồng hồ', nhin: 'trai0',
      loi: 'Câu chuyện Chiếc đồng hồ. Tại một hội nghị, khi có người chỉ muốn nhận những việc được coi là quan trọng, Bác giơ chiếc đồng hồ lên và hỏi: trong chiếc đồng hồ, bộ phận nào là không quan trọng? Bác muốn nhắc nhở rằng việc nào cũng cần thiết, mỗi người phải làm tốt phần việc của mình.' },
    { id: '42-ai-ngoan', tieuDe: 'Ai ngoan sẽ được thưởng', nhin: 'trai1',
      loi: 'Câu chuyện Ai ngoan sẽ được thưởng. Bác đến thăm trại nhi đồng và chia kẹo cho các cháu. Bạn Tộ thật thà nói mình chưa ngoan nên không dám nhận kẹo. Bác khen Tộ biết nhận lỗi là cháu ngoan, và vẫn thưởng kẹo cho Tộ.' },
    { id: '43-the-duc', tieuDe: 'Rèn luyện thân thể và Tết trồng cây', nhin: 'phai0',
      loi: 'Dù bận trăm công nghìn việc, Bác vẫn đều đặn tập thể dục, đi bộ, leo núi. Năm một nghìn chín trăm bốn mươi sáu, Người ra Lời kêu gọi toàn dân tập thể dục, vì dân cường thì nước thịnh. Cuối năm một nghìn chín trăm năm mươi chín, Bác phát động Tết trồng cây với hai câu thơ: Mùa xuân là Tết trồng cây, làm cho đất nước càng ngày càng xuân.' },
    { id: '44-nha-san', tieuDe: 'Ngôi nhà sàn của Bác', nhin: 'phai2',
      loi: 'Từ năm một nghìn chín trăm năm mươi tám, Bác sống và làm việc trong ngôi nhà sàn bằng gỗ đơn sơ trong khu Phủ Chủ tịch, bên ao cá và vườn cây. Ngôi nhà nhỏ, đồ dùng giản dị, gợi nhớ nếp nhà sàn của đồng bào Việt Bắc mà Bác từng gắn bó trong những năm kháng chiến.' }
  ] },
  { noi: 4, phan: [
    { id: '50-nam-dieu', tieuDe: 'Năm điều Bác Hồ dạy', nhin: 'truoc',
      loi: 'Phòng năm: Bác Hồ với thiếu nhi. Bác luôn dành tình yêu thương bao la cho thiếu niên, nhi đồng. Năm điều Bác Hồ dạy là lời nhắc mà mỗi đội viên luôn ghi nhớ. Một, yêu Tổ quốc, yêu đồng bào. Hai, học tập tốt, lao động tốt. Ba, đoàn kết tốt, kỷ luật tốt. Bốn, giữ gìn vệ sinh thật tốt. Năm, khiêm tốn, thật thà, dũng cảm.' },
    { id: '51-doi', tieuDe: 'Đội Thiếu niên Tiền phong', nhin: 'trai0',
      loi: 'Ngày mười lăm tháng năm năm một nghìn chín trăm bốn mươi mốt, tại thôn Nà Mạ, tỉnh Cao Bằng, Đội Thiếu niên Tiền phong được thành lập. Đội trưởng đầu tiên là anh Kim Đồng, tên thật là Nông Văn Dền. Từ đó, Đội trở thành lực lượng dự bị tin cậy của Đoàn Thanh niên Cộng sản Hồ Chí Minh.' },
    { id: '52-thu-trung-thu', tieuDe: 'Những lá thư gửi thiếu nhi', nhin: 'trai1',
      loi: 'Mỗi dịp Tết Trung thu hay khai giảng năm học mới, dù bận nhiều việc, Bác vẫn viết thư thăm hỏi các cháu, khuyên các cháu chăm ngoan, học giỏi, giúp đỡ gia đình và làm những việc có ích.' },
    { id: '53-viec-tot', tieuDe: 'Việc tốt mỗi ngày', nhin: 'phai1',
      loi: 'Làm theo lời Bác, mỗi chúng ta hãy cố gắng làm một việc tốt mỗi ngày: giúp đỡ bạn bè, giữ gìn trường lớp sạch đẹp, lễ phép với thầy cô và ông bà cha mẹ, chăm chỉ học tập.' }
  ] },
  { noi: 5, phan: [
    { id: '60-dia-danh', tieuDe: 'Những địa danh gắn với cuộc đời Bác', nhin: 'toanCanh',
      loi: 'Phòng sáu: Hình ảnh tư liệu. Phòng trưng bày hình ảnh những địa danh gắn với cuộc đời Bác: khu di tích Kim Liên ở Nghệ An, Bến Nhà Rồng ở Thành phố Hồ Chí Minh, hang Cốc Bó ở Pác Bó, Cao Bằng, ngôi nhà sàn trong khu Phủ Chủ tịch, Lăng Chủ tịch Hồ Chí Minh và đình Tân Trào ở Tuyên Quang.' },
    { id: '61-ba-dinh', tieuDe: 'Quảng trường Ba Đình', nhin: 'truoc',
      loi: 'Bức ảnh lớn là Quảng trường Ba Đình, Hà Nội. Chiều ngày hai tháng chín năm một nghìn chín trăm bốn mươi lăm, tại đây, Chủ tịch Hồ Chí Minh đọc bản Tuyên ngôn Độc lập, khai sinh nước Việt Nam Dân chủ Cộng hòa. Ngày nay, Lăng Chủ tịch Hồ Chí Minh nằm bên quảng trường, nơi đồng bào cả nước và bạn bè quốc tế đến viếng Bác.' }
  ] },
  { noi: 6, phan: [
    { id: '70-rap-phim', tieuDe: 'Rạp chiếu phim tư liệu', nhin: 'truoc',
      loi: 'Phòng bảy là rạp chiếu phim tư liệu mini. Trên màn ảnh lớn và các màn hình hai bên tường là những thước phim về Ngày Độc lập hai tháng chín năm một nghìn chín trăm bốn mươi lăm, về những năm tháng Bác sống ở Pác Bó, về tình cảm của Bác với thiếu nhi và những câu chuyện kể về Bác. Khi tự tham quan, các bạn có thể chọn từng màn hình để xem phim.' }
  ] },
  { noi: 7, phan: [
    { id: '80-lam-theo-bac', tieuDe: 'Học tập và làm theo Bác', nhin: 'truoc',
      loi: 'Phòng tám: Học tập và làm theo Bác. Đây là nơi ghi lại những việc làm của học sinh Hướng Phùng trong phong trào học tập và làm theo tư tưởng, đạo đức, phong cách Hồ Chí Minh: thi đua học tốt, rèn luyện tốt, sống trung thực, khiêm tốn, giản dị, yêu thương và giúp đỡ bạn bè.' },
    { id: '81-ke-hoach-nho', tieuDe: 'Kế hoạch nhỏ, việc tốt lớn', nhin: 'phai0',
      loi: 'Những phong trào như Kế hoạch nhỏ, thu gom giấy vụn, chăm sóc bồn hoa, thăm hỏi gia đình chính sách cho thấy: mỗi việc làm nhỏ đều góp phần làm theo lời Bác dạy.' },
    { id: '82-trac-nghiem', tieuDe: 'Trắc nghiệm Em yêu Bác Hồ', nhin: 'giua',
      loi: 'Giữa phòng là ki-ốt câu hỏi Em yêu Bác Hồ. Sau chuyến tham quan, các bạn hãy trả lời năm câu hỏi để ôn lại những điều vừa tìm hiểu và nhận dấu, huy hiệu của phòng tám trong Hộ chiếu tham quan nhé.' }
  ] },
  { noi: 8, phan: [
    { id: '90-ky-vat', tieuDe: 'Kỷ vật của Bác', nhin: 'toanCanh',
      loi: 'Phòng chín: Kỷ vật của Bác. Các tủ kính trưng bày mô hình ba chiều mô phỏng những kỷ vật gắn bó với cuộc đời giản dị của Người. Bác từng dạy: cần, kiệm, liêm, chính, chí công vô tư.' },
    { id: '91-quan-ao', tieuDe: 'Bộ quần áo nâu và bộ ka ki', nhin: 'kyVat0',
      loi: 'Trong tủ kính lớn là bộ quần áo nâu và bộ quần áo ka ki. Bộ ka ki Bác mặc từ buổi lễ đọc Tuyên ngôn Độc lập năm một nghìn chín trăm bốn mươi lăm đến năm một nghìn chín trăm năm mươi chín đã bạc màu, sờn tay. Sau khi Bác về thăm Xưởng may mười ngày tám tháng một năm một nghìn chín trăm năm mươi chín, công nhân xin bộ áo cũ làm mẫu, khéo léo cắt theo phương pháp quy vuông để không phải tháo rời, rồi may biếu Bác hai bộ mới. Bác khen may đẹp và căn dặn phải tiết kiệm.' },
    { id: '92-dep-cao-su', tieuDe: 'Đôi dép cao su', nhin: 'kyVat2',
      loi: 'Đôi dép cao su được cắt từ chiếc lốp ô tô quân sự, chiến lợi phẩm của một trận phục kích ở Việt Bắc. Bác nói vui: Bác cháu chúng ta có đôi hài cao su vạn dặm. Về Hà Nội, dép mòn vẹt đế, tuột quai, anh em định đổi đôi mới nhưng Bác không chịu: dân ta còn nghèo, mỗi người kể cả Chủ tịch nước cũng phải tiết kiệm.' },
    { id: '93-va-li-may', tieuDe: 'Chiếc va li mây', nhin: 'kyVat4',
      loi: 'Va li đan bằng mây nhẹ và bền là vật dụng quen thuộc của người Việt thời ấy. Năm một nghìn chín trăm bốn mươi lăm, khi ra Hà Nội gặp Bác, người anh trai Nguyễn Sinh Khiêm đã mở chiếc va li mây cũ, lấy mấy quả cam Xã Đoài biếu em. Cùng với chiếc mũ cát, chiếc máy chữ, đôi guốc mộc và cây gậy song, mỗi kỷ vật kể một câu chuyện về đức tính cần kiệm, giản dị của Người.' }
  ] },
  { noi: -1, phan: [
    { id: '99-loi-ket', tieuDe: 'Lời kết', nhin: 'tuong',
      loi: 'Chuyến tham quan Bảo tàng Hồ Chí Minh ba chiều đến đây là kết thúc. Cảm ơn thầy cô và các bạn đã đồng hành cùng sản phẩm của học sinh Trường PTNT TH&THCS Hướng Phùng trong hệ sinh thái HPEduVerse. Mong rằng mỗi chúng ta sẽ luôn ghi nhớ công ơn của Bác, ra sức học tập, rèn luyện và làm theo năm điều Bác Hồ dạy. Các bạn hãy viết vài dòng cảm nghĩ vào Sổ cảm tưởng đặt gần cổng ra vào nhé.' }
  ] }
];

/* ================= v20 · ALBUM ẢNH TƯ LIỆU 1954 – 1969 =================
   111 ảnh lấy từ trang "Tư liệu ảnh Chủ tịch Hồ Chí Minh từ năm 1954 – 1969" (hochiminh.vn), giữ đúng thứ tự trên trang.
   Ảnh: images/album/001.webp … 111.webp (-nhe: điện thoại, -nho: ảnh thu nhỏ). Album đặt ở Phòng 6 (albumSach).
   Thêm chú thích riêng cho từng ảnh: điền vào chuThich (để trống = dùng chú thích chung). */
window.ALBUM = {
  ten: 'Ảnh tư liệu Chủ tịch Hồ Chí Minh (1954 – 1969)',
  chuThichChung: 'Ảnh tư liệu về Chủ tịch Hồ Chí Minh',
  nguon: 'Cổng thông tin hochiminh.vn – Tư liệu ảnh Chủ tịch Hồ Chí Minh từ năm 1954 – 1969',
  lienKet: 'https://hochiminh.vn/tu-lieu-anh/tu-lieu-anh-chu-tich-ho-chi-minh-tu-nam-1954-1969.html',
  anh: [
    { so: 1, chuThich: 'Chủ tịch Hồ Chí Minh xem một tiểu phẩm của Diễn viên Điện ảnh Khóa I tại Xưởng phim Hà Nội… năm 1961', nguon: 'hochiminh.vn' },
    { so: 2, chuThich: 'Chủ tịch Hồ Chí Minh với các Đạo diễn, Quay phim, Diễn viên... tại Xưởng phim Hà Nội - Hãng phim truyện Việt Nam năm 1963', nguon: 'hochiminh.vn' },
    { so: 3, chuThich: 'Chủ tịch Hồ Chí Minh thăm Văn Miếu – Quốc Tử Giám, Người xem bia ghi danh các tiến sĩ đầu tiên ở Việt Nam, ngày 29/1/1960', nguon: 'hochiminh.vn' },
    { so: 4, chuThich: 'Chủ tịch Hồ Chí Minh tiếp Đoàn đại biểu phong trào Hòa bình Pháp thăm Việt Nam (15/3/1955)', nguon: 'hochiminh.vn' },
    { so: 5, chuThich: '“Anh dắt em vào cõi Bác xưa / Đường xoài hoa trắng nắng đu đưa…” (Thơ Tố Hữu)', nguon: 'hochiminh.vn' },
    { so: 6, chuThich: '“Anh dắt em vào cõi Bác xưa…” (Thơ Tố Hữu)', nguon: 'hochiminh.vn' },
    { so: 7, chuThich: 'Chủ tịch Hồ Chí Minh bên ngôi nhà sàn, nơi Người đã sống và làm việc từ năm 1958 đến năm 1969', nguon: 'hochiminh.vn' },
    { so: 8, chuThich: 'Chủ tịch Hồ Chí Minh bên ngôi nhà sàn, nơi Người đã sống và làm việc từ năm 1958 đến năm 1969', nguon: 'hochiminh.vn' },
    { so: 9, chuThich: 'Người cuốc đất, trồng rau trong vườn Phủ Chủ tịch', nguon: 'hochiminh.vn' },
    { so: 10, chuThich: '“Ngôi nhà sàn đơn sơ của Bác vẻn vẹn chỉ có vài ba phòng, trong lúc tâm hồn của Bác lộng gió thời đại…”', nguon: 'hochiminh.vn' },
    { so: 11, chuThich: 'Chủ tịch Hồ Chí Minh quàng khăn đỏ cho đại biểu thiếu nhi Thủ đô đến chúc mừng kỷ niệm 30 năm Ngày thành lập Đảng (1960)', nguon: 'hochiminh.vn' },
    { so: 12, chuThich: 'Chủ tịch Hồ Chí Minh trồng cây đa tại Công viên Thống nhất mở đầu Tết trồng cây do Người phát động (11/1/1960)', nguon: 'hochiminh.vn' },
    { so: 13, chuThich: 'Chủ tịch Hồ Chí Minh và Đại tướng Võ Nguyên Giáp (22/12/1962)', nguon: 'hochiminh.vn' },
    { so: 14, chuThich: 'Chủ tịch Hồ Chí Minh cùng đồng chí Lê Duẩn', nguon: 'hochiminh.vn' },
    { so: 15, chuThich: 'Chủ tịch Hồ Chí Minh cùng các đồng chí Lê Duẩn, Trường Chinh vui đón Xuân Mậu Thân với các cháu nhi đồng (30/12/1967)', nguon: 'hochiminh.vn' },
    { so: 16, chuThich: 'Chủ tịch Hồ Chí Minh và đồng chí Trường Chinh, Tổng Bí thư Ban Chấp hành Trung ương Đảng Lao động Việt Nam (1/11/1955)', nguon: 'hochiminh.vn' },
    { so: 17, chuThich: 'Chủ tịch Hồ Chí Minh và Thủ tướng Phạm Văn Đồng (5/11/1968)', nguon: 'hochiminh.vn' },
    { so: 18, chuThich: 'Chủ tịch Hồ Chí Minh và các đồng chí Tôn Đức Thắng, Lê Duẩn, Trường Chinh tại phiên khai mạc kỳ họp thứ 4, Quốc hội khóa III (20/5/1968)', nguon: 'hochiminh.vn' },
    { so: 19, chuThich: 'Một trang bản thảo bài viết của Chủ tịch Hồ Chí Minh: “Nâng cao đạo đức cách mạng, quét sạch chủ nghĩa cá nhân” (3/2/1969)', nguon: 'hochiminh.vn' },
    { so: 20, chuThich: 'Chủ tịch Hồ Chí Minh và đồng chí Lê Duẩn thân mật tiếp Đoàn đại biểu công nhân khu mỏ Quảng Ninh tại Phủ Chủ tịch (15/11/1968)', nguon: 'hochiminh.vn' },
    { so: 21, chuThich: 'Chủ tịch Hồ Chí Minh cùng các đồng chí Lê Duẩn, Phạm Văn Đồng, Võ Nguyên Giáp gặp mặt các cán bộ cao cấp toàn quân (11/5/1969)', nguon: 'hochiminh.vn' },
    { so: 22, chuThich: 'Thơ của Chủ tịch Hồ Chí Minh chúc Tết đồng bào và chiến sĩ Xuân Kỷ Dậu (1969)', nguon: 'hochiminh.vn' },
    { so: 23, chuThich: 'Thơ chúc Tết Mậu Thân của Chủ tịch Hồ Chí Minh (1968)', nguon: 'hochiminh.vn' },
    { so: 24, chuThich: 'Ngày 27 tháng 3 năm 1964, Hội nghị Chính trị đặc biệt do Chủ tịch Hồ Chí Minh triệu tập khai mạc tại Hội trường Ba Đình, Hà Nội', nguon: 'hochiminh.vn' },
    { so: 25, chuThich: 'Ngày 27 tháng 3 năm 1964, Hội nghị Chính trị đặc biệt do Chủ tịch Hồ Chí Minh triệu tập khai mạc tại Hội trường Ba Đình, Hà Nội', nguon: 'hochiminh.vn' },
    { so: 26, chuThich: 'Thư của Chủ tịch Hồ Chí Minh gửi đồng chí Lê Duẩn… về việc thu xếp để Người vào thăm đồng bào chiến sĩ miền Nam (10/3/1968)', nguon: 'hochiminh.vn' },
    { so: 27, chuThich: 'Bút tích bài phát biểu của Chủ tịch Hồ Chí Minh tại kỳ họp thứ 6, Quốc hội khóa II… (8/5/1963)', nguon: 'hochiminh.vn' },
    { so: 28, chuThich: 'Chủ tịch Hồ Chí Minh hỏi chuyện mẹ Nguyễn Thị Suốt, người anh hùng đã chèo đò đưa bộ đội qua sông Nhật Lệ, tỉnh Quảng Bình… (30/12/1966)', nguon: 'hochiminh.vn' },
    { so: 29, chuThich: 'Chủ tịch Hồ Chí Minh thăm Đại hội Thanh niên xung phong chống Mỹ cứu nước (12/1/1967)', nguon: 'hochiminh.vn' },
    { so: 30, chuThich: 'Người tặng hoa cho ba nữ dân quân Quảng Bình, Vĩnh Linh (24/9/1968)', nguon: 'hochiminh.vn' },
    { so: 31, chuThich: 'Chủ tịch Hồ Chí Minh và các đại biểu dự Đại hội Anh hùng và các chiến sĩ thi đua chống Mỹ cứu nước lần thứ 4 (2/1/1967)', nguon: 'hochiminh.vn' },
    { so: 32, chuThich: 'Thanh niên miền Bắc với phong trào thi đua “Ba sẵn sàng”…', nguon: 'hochiminh.vn' },
    { so: 33, chuThich: 'Tiến công căn cứ lính thủy đánh bộ Mỹ ở Khe Sanh, phía Bắc tỉnh Quảng Trị', nguon: 'hochiminh.vn' },
    { so: 34, chuThich: 'Căn cứ giặc Mỹ và tay sai ở Sài Gòn bị Quân giải phóng bắn cháy', nguon: 'hochiminh.vn' },
    { so: 35, chuThich: 'Chiếm cao điểm 13, phía Bắc tỉnh Quảng Trị', nguon: 'hochiminh.vn' },
    { so: 36, chuThich: 'Chủ tịch Hồ Chí Minh thăm và nói chuyện tại Đại hội Anh hùng, chiến sĩ thi đua chống Mỹ cứu nước lần thứ 4 (30/12/1966)', nguon: 'hochiminh.vn' },
    { so: 37, chuThich: 'Nhiều trung đội nữ dân quân tự vệ đã dũng cảm bắn rơi máy bay Mỹ', nguon: 'hochiminh.vn' },
    { so: 38, chuThich: 'Kỷ niệm lần thứ 77 Ngày sinh của Chủ tịch Hồ Chí Minh, ngày 19 tháng 5 năm 1967, Hà Nội bắn rơi 10 máy bay giặc Mỹ', nguon: 'hochiminh.vn' },
    { so: 39, chuThich: 'Chủ tịch Hồ Chí Minh thăm bộ đội Không quân Nhân dân Việt Nam (9/2/1967)', nguon: 'hochiminh.vn' },
    { so: 40, chuThich: 'Thơ mừng Xuân Đinh Mùi 1967 của Chủ tịch Hồ Chí Minh', nguon: 'hochiminh.vn' },
    { so: 41, chuThich: 'Chủ tịch Hồ Chí Minh đọc thơ chúc Tết (1967)', nguon: 'hochiminh.vn' },
    { so: 42, chuThich: 'Chủ tịch Hồ Chí Minh và Thủ tướng Phạm Văn Đồng thăm đơn vị bộ đội công binh đang diễn tập bắc cầu phao vượt sông Hồng ban đêm (5/2/1966)', nguon: 'hochiminh.vn' },
    { so: 43, chuThich: 'Người thăm bộ đội tên lửa, trước ngày đơn vị ra quân đánh thắng trận đầu, bắn rơi máy bay Mỹ (26/8/1965)', nguon: 'hochiminh.vn' },
    { so: 44, chuThich: 'Chủ tịch Hồ Chí Minh đến thăm các chiến sĩ lực lượng phòng không bảo vệ Thủ đô (25/9/1966)', nguon: 'hochiminh.vn' },
    { so: 45, chuThich: 'Chủ tịch Hồ Chí Minh thăm một đơn vị Hải quân nhân dân Việt Nam đang sẵn sàng chiến đấu bảo vệ vùng biển Tổ quốc (22/1/1962)', nguon: 'hochiminh.vn' },
    { so: 46, chuThich: 'Hưởng ứng lời kêu gọi của Chủ tịch Hồ Chí Minh, khắp miền Bắc bừng bừng khí thế sản xuất', nguon: 'hochiminh.vn' },
    { so: 47, chuThich: 'Hưởng ứng lời kêu gọi của Chủ tịch Hồ Chí Minh, khắp miền Bắc bừng bừng khí thế sản xuất', nguon: 'hochiminh.vn' },
    { so: 48, chuThich: 'Chủ tịch Hồ Chí Minh xem triển lãm tranh của các họa sĩ từ chiến trường miền Nam gửi ra (24/10/1966)', nguon: 'hochiminh.vn' },
    { so: 49, chuThich: 'Tại Hội nghị Chính trị đặc biệt, Người kêu gọi đồng bào miền Bắc thi đua: “Mỗi người làm việc bằng hai…”', nguon: 'hochiminh.vn' },
    { so: 50, chuThich: 'Chủ tịch Hồ Chí Minh đến thăm các chiến sĩ lực lượng phòng không bảo vệ Thủ đô (25/9/1966)', nguon: 'hochiminh.vn' },
    { so: 51, chuThich: 'Chủ tịch Hồ Chí Minh thăm một đơn vị Hải quân nhân dân Việt Nam đang sẵn sàng chiến đấu bảo vệ vùng biển Tổ quốc (22/1/1962)', nguon: 'hochiminh.vn' },
    { so: 52, chuThich: 'Hưởng ứng lời kêu gọi của Chủ tịch Hồ Chí Minh, khắp miền Bắc bừng bừng khí thế sản xuất (2)', nguon: 'hochiminh.vn' },
    { so: 53, chuThich: 'Hưởng ứng lời kêu gọi của Chủ tịch Hồ Chí Minh, khắp miền Bắc bừng bừng khí thế sản xuất', nguon: 'hochiminh.vn' },
    { so: 54, chuThich: 'Chủ tịch Hồ Chí Minh xem triển lãm tranh của các họa sĩ từ chiến trường miền Nam gửi ra (24/10/1966)', nguon: 'hochiminh.vn' },
    { so: 55, chuThich: 'Tại Hội nghị Chính trị đặc biệt, Người kêu gọi đồng bào miền Bắc thi đua: “Mỗi người làm việc bằng hai để đền đáp lại cho đồng bào miền Nam ruột thịt”', nguon: 'hochiminh.vn' },
    { so: 56, chuThich: 'Người nói chuyện với các đại biểu trí thức dự Hội nghị chính trị đặc biệt', nguon: 'hochiminh.vn' },
    { so: 57, chuThich: 'Chủ tịch Hồ Chí Minh đọc văn bia tại chùa Côn Sơn, tỉnh Hải Dương (15/2/1965)', nguon: 'hochiminh.vn' },
    { so: 58, chuThich: 'Bác Hồ nói chuyện với các cháu thiếu nhi trong dịp Người về thăm và chúc tết đồng bào tỉnh Hà Bắc (Xuân Đinh Mùi, 9/2/1967)', nguon: 'hochiminh.vn' },
    { so: 59, chuThich: 'Thăm xã Nam Chính, huyện Nam Sách, tỉnh Hải Dương, Người căn dặn nhân dân thực hiện nếp sống văn hóa mới, đào giếng để có nước sạch (15/2/1965)', nguon: 'hochiminh.vn' },
    { so: 60, chuThich: 'Đại biểu phụ nữ các dân tộc tỉnh Hà Giang về thăm Hà Nội vui mừng được gặp Chủ tịch Hồ Chí Minh (25/11/1965)', nguon: 'hochiminh.vn' },
    { so: 61, chuThich: 'Thăm bệnh xá Vân Đình, tỉnh Hà Tây, Người căn dặn cán bộ bệnh xá thực hiện “Lương y như từ mẫu” (20/4/1963)', nguon: 'hochiminh.vn' },
    { so: 62, chuThich: 'Một trang bài viết của Chủ tịch Hồ Chí Minh: "Học sinh và lao động" (1957)', nguon: 'hochiminh.vn' },
    { so: 63, chuThich: 'Chủ tịch Hồ Chí Minh thăm bộ đội diễn tập (1957)', nguon: 'hochiminh.vn' },
    { so: 64, chuThich: 'Bút tích bài nói chuyện của Chủ tịch Hồ Chí Minh với Hội nghị ngành Công nghiệp nhẹ toàn quốc (16/1/1965)', nguon: 'hochiminh.vn' },
    { so: 65, chuThich: 'Chủ tịch Hồ Chí Minh và họa sĩ Phan Chánh', nguon: 'hochiminh.vn' },
    { so: 66, chuThich: 'Chủ tịch Hồ Chí Minh thăm lớp học bổ túc văn hóa và kỹ thuật buổi tối của công nhân Nhà máy ô tô “1-5”, lá cờ đầu của phong trào bổ túc văn hóa ngành Công nghiệp Hà Nội (19/12/1963)', nguon: 'hochiminh.vn' },
    { so: 67, chuThich: 'Chủ tịch Hồ Chí Minh ân cần hỏi thăm ông Tám Danh, nghệ sĩ cải lương Nam Bộ tại Đại hội Văn nghệ toàn quốc lần thứ III (1/12/1962)', nguon: 'hochiminh.vn' },
    { so: 68, chuThich: 'Chủ tịch Hồ Chí Minh nói chuyện với học sinh Trường Nghệ thuật Sân khấu Trung ương ở khu văn công Mai Dịch, Hà Nội (25/11/1961)', nguon: 'hochiminh.vn' },
    { so: 69, chuThich: 'Thăm Nhà máy cao su, xà phòng và thuốc lá Hà Nội, Người xem suất ăn bồi dưỡng giữa ca của công nhân (26/1/1961)', nguon: 'hochiminh.vn' },
    { so: 70, chuThich: 'Chủ tịch Hồ Chí Minh thăm Nhà máy bòng đèn phích nước Rạng Đông, Hà Nội (28/4/1964)', nguon: 'hochiminh.vn' },
    { so: 71, chuThich: 'Trong cuộc mít tinh mùa xuân và đón nhận Cờ luân lưu thi đua khá nhất, hàng vạn công nhân, cán bộ Quảng Ninh hứa với Chủ tịch Hồ Chí Minh ra sức sản xuất thật nhiều than cho Tổ quốc (2/2/1965)', nguon: 'hochiminh.vn' },
    { so: 72, chuThich: 'Chủ tịch Hồ Chí Minh thăm Nhà máy dệt 8-3 Hà Nội nhân dịp nhà máy chuẩn bị khánh thành và chính thức bước vào sản xuất (8/3/1965)', nguon: 'hochiminh.vn' },
    { so: 73, chuThich: 'Chủ tịch Hồ Chí Minh thăm Hội nghị cán bộ Công đoàn cơ sở toàn miền Bắc (13/8/1962)', nguon: 'hochiminh.vn' },
    { so: 74, chuThich: 'Thăm Nhà máy sứ Hải Dương, Người đề tặng 4 chữ: “Cố gắng, tiến bộ” trên chiếc lọ hoa, sản phẩm của nhà máy (26/7/1962)', nguon: 'hochiminh.vn' },
    { so: 75, chuThich: 'Bà con Pác Bó, Cao Bằng vô cùng xúc động được gặp lại Chủ tịch Hồ Chí Minh sau 20 năm xa cách (20/2/1961)', nguon: 'hochiminh.vn' },
    { so: 76, chuThich: '“Hai mươi năm trước ở nơi này Đảng vạch con đường đánh Nhật, Tây; Lãnh đạo toàn dân ta kháng chiến, Non sông gấm vóc có ngày nay” (Hồ Chí Minh)', nguon: 'hochiminh.vn' },
    { so: 77, chuThich: 'Chủ tịch Hồ Chí Minh thăm lại đình Tân Trào, nơi Người đã chù trì Quốc dân Đại hội, quyết định Tổng khởi nghĩa tháng Tám năm 1945, bầu ra Ủy ban dân tộc giải phóng (20/3/1961)', nguon: 'hochiminh.vn' },
    { so: 78, chuThich: 'Người chụp ảnh cùng các chiến sĩ cách mạng lão thành tham gia Phong trào Xô Viết – Nghệ Tĩnh 1930-1931 (9/12/1961)', nguon: 'hochiminh.vn' },
    { so: 79, chuThich: 'Người thăm lại ngôi nhà quê ngoại ở làng Hoàng Trù, xã Kim Liên, huyện Nam Đàn, tỉnh Nghệ An (12/1961)', nguon: 'hochiminh.vn' },
    { so: 80, chuThich: 'Người thăm lại ngôi nhà quê nội ở làng Sen, xã Kim Liên, huyện Nam Đàn, tỉnh Nghệ An (12/1961)', nguon: 'hochiminh.vn' },
    { so: 81, chuThich: 'Bà con xã Kim Liên đón Người về thăm (1957)', nguon: 'hochiminh.vn' },
    { so: 82, chuThich: 'Mười vạn nhân dân, cán bộ và bộ đội tỉnh Thanh Hóa mít tinh chào mừng Chủ tịch Hồ Chí Minh về thăm và hứa với Người ra sức xây dựng Thanh Hóa thành một tỉnh kiểu mẫu của miền Bắc xã hội chủ nghĩa (12/1961)', nguon: 'hochiminh.vn' },
    { so: 83, chuThich: 'Người cùng kéo lưới với bà con ngư dân ở vùng biển Sầm Sơn, tỉnh Thanh Hóa (7/1/1960)', nguon: 'hochiminh.vn' },
    { so: 84, chuThich: 'Người dùng thử máy cấy lúa cải tiến tại Trại thí nghiệm trồng lúa Sở Nông lâm Hà Nội (16/7/1960)', nguon: 'hochiminh.vn' },
    { so: 85, chuThich: 'Tại Hội nghị Thanh niên xã hội chủ nghĩa khu Việt Bắc, Người thăm hỏi chiến sĩ thi đua Phạm Trung Pồn bị mù cả hai mắt nhưng có nhiều sáng kiến cải tiến nông cụ (13/3/1960)', nguon: 'hochiminh.vn' },
    { so: 86, chuThich: 'Chủ tịch Hồ Chí Minh chủ trì phiên họp Hội đồng Chính phủ tại Phủ Chủ tịch (4/1/1960)', nguon: 'hochiminh.vn' },
    { so: 87, chuThich: 'Bà con kiều bào Việt Nam ở Thái Lan về nước chuyến đầu tiên đến thăm và chúc tết Người tại Phủ Chủ tịch (29/1/1960)', nguon: 'hochiminh.vn' },
    { so: 88, chuThich: 'Ngày 5/9/1960, Đảng Lao động họp Đại hội đại biểu toàn quốc lần thứ III. Trong diễn văn khai mạc Đại hội, Chủ tịch Hồ Chí Minh nêu rõ: “Đại hội lần này là Đại hội xây dựng chủ nghĩa xã hội ở miền Bắc và đấu tranh thống nhất nước nhà”', nguon: 'hochiminh.vn' },
    { so: 89, chuThich: 'Chủ tịch Hồ Chí Minh chủ tọa phiên họp Hội nghị Trung ương lần thứ 16 (4/1959)', nguon: 'hochiminh.vn' },
    { so: 90, chuThich: 'Chủ tịch Hồ Chí Minh ký Sắc lệnh công bố Hiến pháp xã hội chủ nghĩa đầu tiên của Việt Nam (1/1/1960)', nguon: 'hochiminh.vn' },
    { so: 91, chuThich: 'Chủ tịch Hồ Chí Minh chúc mừng cụ Tôn Đức Thắng được bầu làm Phó Chủ tịch nước Việt Nam Dân chủ Cộng hòa tại kỳ họp thứ nhất, Quốc hội khóa II (7/1960)', nguon: 'hochiminh.vn' },
    { so: 92, chuThich: 'Người rèn luyện thân thể đều đặn hàng ngày', nguon: 'hochiminh.vn' },
    { so: 93, chuThich: 'Người chăm sóc cây vú sữa của đồng bào miền Nam gửi tặng (1957)', nguon: 'hochiminh.vn' },
    { so: 94, chuThich: 'Người khen ngợi vận động viên đạt thành tích cao trong Đại hội thể dục thể thao Thủ đô Hà Nội lần thứ nhất (5/2/1961)', nguon: 'hochiminh.vn' },
    { so: 95, chuThich: 'Chủ tịch Hồ Chí Minh thăm Hội nghị phổ biến Nghị quyết của Bộ Chính trị về cuộc vận động: Nâng cao ý thức trách nhiệm, tăng cường quản lý kinh tế tài chính, cải tiến kỹ thuật, chống tham ô, lãng phí, quan liêu (Cuộc vận động ba xây, ba chống), 27/7/1963', nguon: 'hochiminh.vn' },
    { so: 96, chuThich: '“Người ngồi đó với cây chì đỏ Vạch đường đi từng bước, từng giờ” (Thơ Tố Hữu)', nguon: 'hochiminh.vn' },
    { so: 97, chuThich: 'Chủ tịch Hồ Chí Minh thăm cán bộ công nhân Nhà máy liên hợp dệt Nam Định đang phấn đấu thi đua thực hiện kế hoạch Nhà nước 5 năm lần thứ nhất (21/5/1963)', nguon: 'hochiminh.vn' },
    { so: 98, chuThich: 'Chủ tịch Hồ Chí Minh thăm khu công nghiệp Liên hợp gang thép Thái Nguyên nhân dịp lò cao số 1 ra mẻ gang đầu tiên (1/1/1964)', nguon: 'hochiminh.vn' },
    { so: 99, chuThich: 'Người thăm lớp học vỡ lòng ở phố Hàng Than, khu Trúc Bạch, Hà Nội (31/12/1958)', nguon: 'hochiminh.vn' },
    { so: 100, chuThich: 'Người thăm lớp bổ túc văn hóa của bà con lao động ở khu Lương Yên, Hà Nội (27/3/1956)', nguon: 'hochiminh.vn' },
    { so: 101, chuThich: 'Thăm lớp học chính trị của giáo viên cấp II, cấp III toàn miền Bắc, Chủ tịch Hồ Chí Minh căn dặn: “Vì lợi ích mười năm thì phải trồng cây, Vì lợi ích trăm năm thì phải trồng người” (13/9/1958)', nguon: 'hochiminh.vn' },
    { so: 102, chuThich: 'Thư của Chủ tịch Hồ Chí Minh gửi cán bộ giáo viên bổ túc văn hóa (17/12/1959)', nguon: 'hochiminh.vn' },
    { so: 103, chuThich: 'Đại biểu học sinh trường Trung học Trung Vương, Hà Nội chúc mừng sinh nhật Người (19/5/1956)', nguon: 'hochiminh.vn' },
    { so: 104, chuThich: 'Chủ tịch Hồ Chí Minh với các đại biểu dự Hội nghị công giáo toàn quốc (9/3/1955)', nguon: 'hochiminh.vn' },
    { so: 105, chuThich: 'Tại Đại hội lần thứ III những người viết báo Việt Nam, Chủ tịch Hồ Chí Minh căn dặn: “Cán bộ báo chí cũng là chiến sĩ cách mạng. Cây bút, trang giấy là vũ khí sắc bén” (8/9/1962)', nguon: 'hochiminh.vn' },
    { so: 106, chuThich: 'Chủ tịch Hồ Chí Minh với các đại biểu Hội Phật giáo Việt Nam (3/1/1957)', nguon: 'hochiminh.vn' },
    { so: 107, chuThich: 'Đại hội Văn nghệ toàn quốc lần thứ II vui mừng đón Chủ tịch Hồ Chí Minh tới thăm và nói chuyện (28/2/1957)', nguon: 'hochiminh.vn' },
    { so: 108, chuThich: 'Chủ tịch Hồ Chí Minh xem mô hình quy hoạch xây dựng Thủ đô. Người căn dặn: “Trong thiết kế phải đồng bộ đường sá, hệ thống thoát nước, lưới điện… tránh cản trở sự đi lại của nhân dân. Phải có quy hoạch trước, tránh làm rồi lại phá đi” (16/11/1959)', nguon: 'hochiminh.vn' },
    { so: 109, chuThich: 'Chủ tịch Hồ Chí Minh thăm Xưởng may 10, Người góp ý kiến về cách cắt may sao cho nhanh, tiết kiệm, đảm bảo chất lượng (8/1/1959)', nguon: 'hochiminh.vn' },
    { so: 110, chuThich: 'Chủ tịch Hồ Chí Minh thăm Hợp tác xã nông nghiệp Tân Lập, huyện Quốc Oai, tỉnh Hà Tây (8/7/1958)', nguon: 'hochiminh.vn' },
    { so: 111, chuThich: 'Chủ tịch Hồ Chí Minh sau ngày toàn quốc kháng chiến chống thực dân Pháp thắng lợi (7/1954)', nguon: 'hochiminh.vn' }
  ]
};
