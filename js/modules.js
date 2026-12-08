/* =========================================================
   CẤU HÌNH MODULE HPEduVerse  (tệp duy nhất cần sửa khi thêm/đổi module)
   ---------------------------------------------------------
   nhom      : 'learn' | 'explore'
   trangThai : 'hoan-thanh' (thẻ sáng, nút Mở hoạt động)
               'sap-ra-mat' (thẻ mờ, nút khóa, không có liên kết)
   duongDan  : đường dẫn tương đối tính từ index.html
   anh       : ảnh xem trước WebP 640×400 trong assets/thumbs/
   khoiLop   : nhãn khối lớp; loai: 'Mô phỏng' | '3D'
   soLieu    : 3 con số thật [số, nhãn]; tinhNang: 3 tính năng nổi bật (chỉ module hoàn thành)
   ========================================================= */
window.HP_SITE = {
  ten: 'HPEduVerse',
  tenMien: 'hpeduverse.io.vn',
  // Điền khi có; để trống thì dòng tương ứng tự ẩn ở chân trang.
  lienHe: { email: '', facebook: '' }
};

window.HP_MODULES = [
  // ---------- HPEdu Learn ----------
  { id: 'mathlab', nhom: 'learn', ten: 'MathLab', loai: 'Mô phỏng', khoiLop: 'Lớp 6–9', mon: 'Toán',
    moTa: 'Mô phỏng tương tác cho các bài Toán theo SGK Kết nối tri thức: kéo, đo, kiểm tra ngay.',
    soLieu: [['124', 'trang mô phỏng'], ['4', 'khối lớp'], ['7', 'bài thực hành']],
    tinhNang: ['Bám sát từng bài SGK Kết nối tri thức', 'Kéo, thả, đo trực tiếp trên hình', 'Kiểm tra nhanh cuối bài, chấm ngay'],
    anh: 'assets/thumbs/mathlab.webp', duongDan: 'learn/mathlab.html', trangThai: 'hoan-thanh' },
  { id: 'sciencelab', nhom: 'learn', ten: 'ScienceLab', loai: 'Mô phỏng', khoiLop: 'Lớp 6–9', mon: 'Khoa học tự nhiên',
    moTa: 'Phòng thí nghiệm ảo cho KHTN: chỉnh thông số, quan sát hiện tượng, ghi bảng số liệu.',
    soLieu: [['78', 'trang thí nghiệm ảo'], ['4', 'khối lớp'], ['4', 'mạch nội dung KHTN']],
    tinhNang: ['Chỉnh thông số, quan sát hiện tượng ngay', 'Ghi kết quả vào bảng số liệu', 'Âm thanh tương tác, đặt lại thí nghiệm'],
    anh: 'assets/thumbs/sciencelab.webp', duongDan: 'learn/sciencelab.html', trangThai: 'hoan-thanh' },
  { id: 'geolab', nhom: 'learn', ten: 'GeoLab', loai: 'Mô phỏng', khoiLop: 'Lớp 6–9', mon: 'Lịch sử và Địa lí',
    moTa: 'Bản đồ ngày đêm, biểu đồ khí hậu và dòng thời gian cho môn Lịch sử và Địa lí.',
    anh: 'assets/thumbs/geolab.webp', duongDan: '', trangThai: 'sap-ra-mat' },
  { id: 'datalab', nhom: 'learn', ten: 'DataLab', loai: 'Dữ liệu', khoiLop: 'Giáo viên',
    mon: 'Đánh giá', moTa: 'So sánh điểm trước và sau khi học bằng mô phỏng để đo mức tiến bộ của lớp.',
    anh: 'assets/thumbs/datalab.webp', duongDan: '', trangThai: 'sap-ra-mat' },

  // ---------- HPEdu Explore ----------
  { id: 'bao-tang-hcm', nhom: 'explore', ten: 'Bảo tàng Hồ Chí Minh 3D', loai: '3D', khoiLop: 'Lớp 6–9', mon: 'Lịch sử',
    moTa: 'Chín phòng trưng bày, hiện vật, tư liệu và thuyết minh về cuộc đời Chủ tịch Hồ Chí Minh.',
    soLieu: [['9', 'phòng trưng bày'], ['70', 'hiện vật, tư liệu'], ['37', 'đoạn thuyết minh']],
    tinhNang: ['Tham quan tự động có thuyết minh', 'Quả địa cầu hành trình tìm đường cứu nước', 'Rạp phim mini, Hộ chiếu tham quan, mã QR vào thẳng phòng'],
    anh: 'assets/thumbs/bao-tang-hcm.webp', duongDan: 'modules/bao-tang-hcm/index.html', trangThai: 'hoan-thanh' },
  { id: 'he-mat-troi', nhom: 'explore', ten: 'Hệ Mặt Trời 3D', loai: '3D', khoiLop: 'Lớp 6', mon: 'KHTN · Trái Đất và bầu trời',
    moTa: 'Quỹ đạo tính theo lịch thiên văn, hướng dẫn viên lồng tiếng và hành trình 9 viên ngọc.',
    soLieu: [['17', 'điểm dừng có hướng dẫn viên'], ['144', 'câu hỏi'], ['9', 'viên ngọc']],
    tinhNang: ['Vị trí hành tinh tính theo lịch thiên văn thật', 'Mô phỏng nhật thực, nguyệt thực, mùa trong năm', 'Đạt 8/10 mỗi trạm để nhận chứng nhận'],
    anh: 'assets/thumbs/he-mat-troi.webp', duongDan: 'modules/he-mat-troi/index.html', trangThai: 'hoan-thanh' },
  { id: 'tien-su', nhom: 'explore', ten: 'Bảo tàng Tiền sử 3D', loai: '3D', khoiLop: 'Lớp 6–9', mon: 'Sinh học · Lịch sử',
    moTa: 'Sảnh mái vòm với bộ xương Brachiosaurus kích thước thật và 11 phòng theo các kỷ địa chất.',
    // Module ở repo riêng (GitHub Pages), cùng tên miền nên dùng đường dẫn từ gốc.
    soLieu: [['22 m', 'Brachiosaurus kích thước thật'], ['11', 'phòng theo kỷ địa chất'], ['1', 'sảnh mái vòm Rotunda']],
    tinhNang: ['Đi lại bằng click, phím WASD hoặc kéo chuột', 'PaleoDex phục dựng loài, Sổ giám định cổ sinh', 'Bộ sưu tập riêng My Museum'],
    anh: 'assets/thumbs/tien-su.webp', duongDan: '/hpeduverse-rotunda-of-life/', trangThai: 'hoan-thanh' },
  { id: 'van-kieu', nhom: 'explore', ten: 'Văn hóa Vân Kiều', loai: '3D', khoiLop: 'THCS · THPT', mon: 'Văn hóa địa phương',
    moTa: 'Nhà sàn, nhạc cụ, trang phục, thổ cẩm và từ điển Vân Kiều, ưu tiên địa bàn Quảng Trị.',
    soLieu: [['8', 'chuyên đề'], ['15', 'mô hình 3D'], ['1.623', 'bản thu từ điển']],
    tinhNang: ['Nhà sàn, nhạc cụ, trang phục xoay 3D', 'Học tiếng Vân Kiều qua từ điển có âm thanh', 'Thư viện phim di sản, trung tâm học tập'],
    anh: 'assets/thumbs/van-kieu.webp', duongDan: 'modules/van-kieu/index.html', trangThai: 'hoan-thanh' },
  { id: 'vinh-moc', nhom: 'explore', ten: 'Địa đạo Vịnh Mốc và Thành cổ Quảng Trị 3D', loai: '3D', khoiLop: 'Lớp 8–9', mon: 'Lịch sử',
    moTa: 'Ba tầng địa đạo theo độ sâu thật, mặt bằng Thành cổ và dòng thời gian 81 ngày đêm.',
    anh: 'assets/thumbs/vinh-moc.webp', duongDan: '', trangThai: 'sap-ra-mat' },
  { id: 'trai-dat', nhom: 'explore', ten: 'Cấu tạo Trái Đất và Thiên tai 3D', loai: '3D', khoiLop: 'Lớp 6', mon: 'Địa lí · KHTN',
    moTa: 'Mặt cắt các lớp Trái Đất đúng tỉ lệ, năng lượng động đất và cấp gió bão.',
    anh: 'assets/thumbs/trai-dat.webp', duongDan: '', trangThai: 'sap-ra-mat' }
];
