/* =====================================================================
   HỘ CHIẾU THAM QUAN · HUY HIỆU TRỐNG ĐỒNG · GIẤY CHỨNG NHẬN – DỮ LIỆU
   Bảo tàng Hồ Chí Minh 3D · HPEduVerse
   ---------------------------------------------------------------------
   • soCau: số câu mỗi lượt (lấy ngẫu nhiên từ ngân hàng của phòng)
   • tiLeDat: tỉ lệ đúng tối thiểu để đạt (0.8 = 80%)
   • phong[i]: ngân hàng câu hỏi của Phòng i+1 (thứ tự trùng PHONG trong noi-dung.js)
       loai: 'chon1' (trắc nghiệm một đáp án đúng; kiến trúc sẵn sàng thêm loại khác)
       hoi, chon: [...], dung: số thứ tự đáp án đúng (bắt đầu từ 0), giaiThich, tl (tài liệu)
   • Câu hỏi CHỈ lấy từ nội dung đã đối chiếu tài liệu (xem nguon/BANG-DOI-CHIEU.txt).
     Không đưa vào các chi tiết đang gắn nhãn "Cần thầy cô đối chiếu thêm".
   ===================================================================== */
window.HO_CHIEU = {
  soCau: 5,
  tiLeDat: 0.8,
  /* Nội dung Giấy chứng nhận (thầy cô có thể sửa câu chữ tại đây) */
  chungNhan: {
    tieuDe: 'GIẤY CHỨNG NHẬN',
    phuDe: 'HOÀN THÀNH HÀNH TRÌNH THAM QUAN BẢO TÀNG HỒ CHÍ MINH 3D',
    chungNhan: 'Chứng nhận',
    noiDung: 'đã tham quan đủ 9 phòng trưng bày, trả lời đạt yêu cầu các câu hỏi tìm hiểu và nhận đủ 9 huy hiệu trống đồng trong Hộ chiếu tham quan HPEduVerse.',
    loiChuc: 'Mong bạn tiếp tục học tập và làm theo tấm gương đạo đức, phong cách Hồ Chí Minh.',
    chuThich: 'Giấy chứng nhận điện tử do Bảo tàng Hồ Chí Minh 3D tự động tạo trên thiết bị của người tham quan để ghi nhận hoạt động học tập trải nghiệm. Đây không phải văn bằng, chứng chỉ do cơ quan nhà nước cấp.'
  },
  phong: [
    /* ---------- PHÒNG 01 · TIỂU SỬ BÁC HỒ ---------- */
    { cauHoi: [
      { hoi: 'Chủ tịch Hồ Chí Minh sinh ngày nào?', chon: ['2/9/1890', '19/5/1890', '5/6/1890', '19/8/1890'], dung: 1,
        giaiThich: 'Bác sinh ngày 19/5/1890 (mồng một tháng Tư năm Canh Dần) tại làng Hoàng Trù.', tl: 'S1' },
      { hoi: 'Tên lúc nhỏ của Bác là gì?', chon: ['Nguyễn Tất Thành', 'Nguyễn Ái Quốc', 'Nguyễn Sinh Cung', 'Văn Ba'], dung: 2,
        giaiThich: 'Ông ngoại đặt tên cho cháu là Nguyễn Sinh Cung. Tên Nguyễn Tất Thành được dùng từ khoảng năm 1910.', tl: 'S1' },
      { hoi: 'Quê nội của Bác là làng nào?', chon: ['Làng Hoàng Trù', 'Làng Kim Liên (làng Sen)', 'Làng Tân Trào', 'Làng Pác Bó'], dung: 1,
        giaiThich: 'Quê nội là làng Kim Liên, còn gọi là làng Sen; làng Hoàng Trù là quê ngoại, nơi Bác chào đời.', tl: 'S1' },
      { hoi: 'Thân phụ của Bác là ai?', chon: ['Cụ Phan Bội Châu', 'Cụ Nguyễn Sinh Sắc', 'Cụ Phan Châu Trinh', 'Cụ Hoàng Xuân Đường'], dung: 1,
        giaiThich: 'Thân phụ là cụ Nguyễn Sinh Sắc, đỗ Phó bảng khoa thi Hội năm Tân Sửu 1901.', tl: 'S1' },
      { hoi: 'Năm 1910, Nguyễn Tất Thành dạy học ở trường nào?', chon: ['Trường Quốc học Huế', 'Trường Dục Thanh, Phan Thiết', 'Trường Đông Kinh Nghĩa Thục', 'Trường Bách nghệ Sài Gòn'], dung: 1,
        giaiThich: 'Đầu thu năm 1910, anh vào Phan Thiết dạy học tại Trường Dục Thanh, sau đó vào Sài Gòn.', tl: 'S1' },
      { hoi: 'Ngày 5/6/1911, Nguyễn Tất Thành rời Bến Nhà Rồng trên con tàu nào?', chon: ['Tàu Đô đốc Latouche-Tréville', 'Tàu Amiral Bình Định', 'Tàu Phổ Yên', 'Tàu Amazon'], dung: 0,
        giaiThich: 'Sau khi điểm danh đủ 72 thủy thủ và nhân viên, tàu Đô đốc Latouche-Tréville rời bến cảng Nhà Rồng.', tl: 'S1' },
      { hoi: 'Khi lên tàu năm 1911, Nguyễn Tất Thành lấy tên gì và làm công việc gì?', chon: ['Văn Ba – phụ bếp', 'Nguyễn Ái Quốc – thủy thủ', 'Lý Thụy – thợ máy', 'Văn Ba – hoa tiêu'], dung: 0,
        giaiThich: 'Với tên mới là Văn Ba, anh xin làm phụ bếp trên tàu.', tl: 'S1' },
      { hoi: 'Chiều 25/8/1945 về Hà Nội, Bác ở tại đâu để soạn thảo bản Tuyên ngôn Độc lập?', chon: ['Nhà số 48 Hàng Ngang', 'Nhà sàn trong khu Phủ Chủ tịch', 'Đình Tân Trào', 'Nhà số 54 Phủ Chủ tịch'], dung: 0,
        giaiThich: 'Bác ở tại nhà số 48 Hàng Ngang, Hà Nội và soạn thảo bản Tuyên ngôn Độc lập tại đây.', tl: 'S3' }
    ] },
    /* ---------- PHÒNG 02 · HÀNH TRÌNH TÌM ĐƯỜNG CỨU NƯỚC ---------- */
    { cauHoi: [
      { hoi: 'Bản Yêu sách của nhân dân An Nam (6/1919) được gửi tới hội nghị nào?', chon: ['Hội nghị Véc-xây', 'Đại hội Tua', 'Hội nghị Giơ-ne-vơ', 'Hội nghị Pốt-xđam'], dung: 0,
        giaiThich: 'Ngày 18/6/1919, bản Yêu sách được gửi tới Hội nghị Véc-xây.', tl: 'S6' },
      { hoi: 'Bản Yêu sách của nhân dân An Nam gồm bao nhiêu điểm?', chon: ['5 điểm', '6 điểm', '8 điểm', '10 điểm'], dung: 2,
        giaiThich: 'Bản Yêu sách gồm tám điểm, đòi các quyền tự do, dân chủ tối thiểu cho nhân dân An Nam.', tl: 'S6' },
      { hoi: 'Tên nào xuất hiện lần đầu tiên dưới Bản Yêu sách của nhân dân An Nam?', chon: ['Hồ Chí Minh', 'Nguyễn Ái Quốc', 'Nguyễn Tất Thành', 'Lý Thụy'], dung: 1,
        giaiThich: 'Bản Yêu sách ký tên Nguyễn Ái Quốc – lần đầu tiên tên này xuất hiện.', tl: 'S6' },
      { hoi: 'Ai cùng Nguyễn Tất Thành thảo Bản Yêu sách tám điểm?', chon: ['Phan Bội Châu và Huỳnh Thúc Kháng', 'Phan Châu Trinh và Phan Văn Trường', 'Võ Nguyên Giáp và Phạm Văn Đồng', 'Trần Phú và Lê Hồng Phong'], dung: 1,
        giaiThich: 'Thay mặt Hội những người yêu nước Việt Nam tại Pháp, Người cùng Phan Châu Trinh, Phan Văn Trường thảo bản Yêu sách.', tl: 'S6' },
      { hoi: 'Hành trình tìm đường cứu nước của Người kéo dài bao nhiêu năm?', chon: ['10 năm', '20 năm', '30 năm', '40 năm'], dung: 2,
        giaiThich: 'Từ năm 1911 đến năm 1941 – 30 năm bôn ba năm châu.', tl: 'S4' },
      { hoi: 'Năm 1941 trở về Tổ quốc, Người sống và làm việc ở đâu?', chon: ['Hang Cốc Bó, Pác Bó (Cao Bằng)', 'Đình Tân Trào (Tuyên Quang)', 'Nhà 48 Hàng Ngang (Hà Nội)', 'Làng Sen (Nghệ An)'], dung: 0,
        giaiThich: 'Sau 30 năm xa Tổ quốc, Người về sống và làm việc ở hang Cốc Bó, Pác Bó, Cao Bằng.', tl: 'S7' },
      { hoi: 'Tháng 5/1941, Hội nghị Trung ương lần thứ 8 do Người chủ trì đã thành lập tổ chức nào?', chon: ['Hội Việt Nam Cách mạng Thanh niên', 'Mặt trận Việt Minh', 'Đội Việt Nam Tuyên truyền Giải phóng quân', 'Hội Liên hiệp thuộc địa'], dung: 1,
        giaiThich: 'Hội nghị Trung ương lần thứ 8 (5/1941) quyết định thành lập Mặt trận Việt Minh.', tl: 'S7' }
    ] },
    /* ---------- PHÒNG 03 · TÁC PHẨM CỦA NGƯỜI ---------- */
    { cauHoi: [
      { hoi: 'Tập thơ “Nhật ký trong tù” gồm bao nhiêu bài?', chon: ['47 bài', '100 bài', '133 bài', '150 bài'], dung: 2,
        giaiThich: 'Tập thơ gồm 133 bài, viết trong hơn một năm Người bị giam ở Quảng Tây (mùa thu 1942 – mùa thu 1943).', tl: 'S5' },
      { hoi: '“Nhật ký trong tù” được viết bằng chữ gì?', chon: ['Chữ Quốc ngữ', 'Chữ Hán', 'Chữ Pháp', 'Chữ Nôm'], dung: 1,
        giaiThich: 'Toàn bộ cuốn sổ tay “Ngục trung nhật ký” được viết bằng chữ Hán.', tl: 'S5' },
      { hoi: 'Bác soạn thảo bản Tuyên ngôn Độc lập ở đâu?', chon: ['Hang Pác Bó', 'Gác hai nhà số 48 Hàng Ngang, Hà Nội', 'Nhà sàn Phủ Chủ tịch', 'Đình Tân Trào'], dung: 1,
        giaiThich: 'Bác soạn thảo Tuyên ngôn tại gác hai ngôi nhà số 48 Hàng Ngang và đọc ngày 2/9/1945 tại Quảng trường Ba Đình.', tl: 'S3' },
      { hoi: 'Tác phẩm “Bản án chế độ thực dân Pháp” xuất bản lần đầu ở đâu?', chon: ['Hà Nội', 'Quảng Châu', 'Pa-ri', 'Mát-xcơ-va'], dung: 2,
        giaiThich: 'Tác phẩm xuất bản lần đầu bằng tiếng Pháp tại Pa-ri năm 1925.' },
      { hoi: 'Cuốn “Đường Kách mệnh” tập hợp các bài giảng ở lớp huấn luyện cán bộ tại đâu?', chon: ['Quảng Châu', 'Pa-ri', 'Pác Bó', 'Hồng Kông'], dung: 0,
        giaiThich: '“Đường Kách mệnh” tập hợp bài giảng ở lớp huấn luyện cán bộ tại Quảng Châu, xuất bản năm 1927.' },
      { hoi: '“Chúng ta thà hy sinh tất cả, chứ nhất định không chịu mất nước, nhất định không chịu làm nô lệ” là câu trong văn kiện nào?', chon: ['Tuyên ngôn Độc lập', 'Lời kêu gọi toàn quốc kháng chiến', 'Di chúc', 'Thư gửi học sinh'], dung: 1,
        giaiThich: 'Lời kêu gọi toàn quốc kháng chiến được viết đêm 19/12/1946.' },
      { hoi: 'Bác viết và bổ sung bản Di chúc trong khoảng thời gian nào?', chon: ['1945 – 1946', '1954 – 1960', '1965 – 1969', '1960 – 1965'], dung: 2,
        giaiThich: 'Người viết và bổ sung bản Di chúc từ năm 1965 đến năm 1969.' }
    ] },
    /* ---------- PHÒNG 04 · NHỮNG CÂU CHUYỆN KỂ VỀ BÁC ---------- */
    { cauHoi: [
      { hoi: 'Đôi dép cao su của Bác được cắt từ đâu?', chon: ['Da trâu', 'Lốp ô tô quân sự', 'Mo cau', 'Gỗ xoan'], dung: 1,
        giaiThich: 'Đôi dép được cắt từ chiếc lốp ô tô quân sự – chiến lợi phẩm của một trận phục kích ở Việt Bắc.', tl: 'S2' },
      { hoi: 'Bác nói vui đôi dép cao su là gì?', chon: ['Đôi hài vạn dặm', 'Đôi guốc thần', 'Đôi giày bảy dặm', 'Đôi dép thần tốc'], dung: 0,
        giaiThich: 'Bác nói vui: “Bác cháu chúng ta có đôi hài cao su vạn dặm”.', tl: 'S2' },
      { hoi: 'Vì sao dép mòn, tuột quai mà Bác vẫn sửa lại để đi?', chon: ['Vì Bác không thích dép mới', 'Vì dân ta còn nghèo, ai cũng phải tiết kiệm', 'Vì không có dép để mua', 'Vì dép mới không vừa chân'], dung: 1,
        giaiThich: 'Bác nói: “Dân ta còn nghèo, mỗi người kể cả Chủ tịch nước cũng phải tiết kiệm”.', tl: 'S2' },
      { hoi: 'Phong trào Tết trồng cây do Bác phát động từ năm nào?', chon: ['1945', '1954', '1959', '1965'], dung: 2,
        giaiThich: 'Phong trào Tết trồng cây do chính Bác phát động từ năm 1959.', tl: 'S7' },
      { hoi: 'Hoàn thành câu thơ của Bác: “Mùa xuân là Tết trồng cây / …”', chon: ['Làm cho đất nước càng ngày càng xuân', 'Cả nước trồng cây cho rừng thêm xanh', 'Mỗi người một cây cho đời thêm tươi', 'Trồng cây trồng người mãi mãi về sau'], dung: 0,
        giaiThich: '“Mùa xuân là Tết trồng cây / Làm cho đất nước càng ngày càng xuân”.', tl: 'S7' },
      { hoi: 'Từ ngày 17/5/1958, Bác ở và làm việc ở đâu trong khu Phủ Chủ tịch?', chon: ['Ngôi nhà sàn gỗ bên ao cá', 'Tòa nhà Phủ Chủ tịch', 'Nhà số 48 Hàng Ngang', 'Nhà khách Chính phủ'], dung: 0,
        giaiThich: 'Ngày 17/5/1958, Bác chính thức chuyển sang ở và làm việc tại ngôi nhà sàn gỗ bên ao cá.', tl: 'S2' },
      { hoi: '“Vì lợi ích mười năm thì phải trồng cây, vì lợi ích trăm năm thì phải …”', chon: ['trồng rừng', 'trồng người', 'xây trường', 'học tập'], dung: 1,
        giaiThich: '“Vì lợi ích mười năm thì phải trồng cây, vì lợi ích trăm năm thì phải trồng người.”' }
    ] },
    /* ---------- PHÒNG 05 · BÁC HỒ VỚI THIẾU NHI ---------- */
    { cauHoi: [
      { hoi: 'Điều thứ nhất trong 5 điều Bác Hồ dạy thiếu niên, nhi đồng là gì?', chon: ['Học tập tốt, lao động tốt', 'Yêu Tổ quốc, yêu đồng bào', 'Đoàn kết tốt, kỷ luật tốt', 'Giữ gìn vệ sinh thật tốt'], dung: 1,
        giaiThich: 'Điều 1: Yêu Tổ quốc, yêu đồng bào.' },
      { hoi: 'Điều thứ hai trong 5 điều Bác Hồ dạy là gì?', chon: ['Học tập tốt, lao động tốt', 'Khiêm tốn, thật thà, dũng cảm', 'Giữ gìn vệ sinh thật tốt', 'Yêu Tổ quốc, yêu đồng bào'], dung: 0,
        giaiThich: 'Điều 2: Học tập tốt, lao động tốt.' },
      { hoi: '“Đoàn kết tốt, kỷ luật tốt” là điều thứ mấy trong 5 điều Bác Hồ dạy?', chon: ['Điều 1', 'Điều 2', 'Điều 3', 'Điều 5'], dung: 2,
        giaiThich: 'Điều 3: Đoàn kết tốt, kỷ luật tốt.' },
      { hoi: 'Điều thứ năm trong 5 điều Bác Hồ dạy là gì?', chon: ['Giữ gìn vệ sinh thật tốt', 'Học tập tốt, lao động tốt', 'Khiêm tốn, thật thà, dũng cảm', 'Đoàn kết tốt, kỷ luật tốt'], dung: 2,
        giaiThich: 'Điều 5: Khiêm tốn, thật thà, dũng cảm.' },
      { hoi: 'Hoàn thành câu thơ: “Trẻ em như búp trên cành, biết ăn ngủ, biết học hành là …”', chon: ['giỏi', 'ngoan', 'vui', 'chăm'], dung: 1,
        giaiThich: '“Trẻ em như búp trên cành, biết ăn ngủ, biết học hành là ngoan.”' },
      { hoi: 'Theo thư Bác gửi học sinh (9/1945), non sông Việt Nam tươi đẹp hay không chính là nhờ một phần lớn ở điều gì của các em?', chon: ['Công học tập', 'Sức khỏe', 'Lòng dũng cảm', 'Tài năng'], dung: 0,
        giaiThich: '“… chính là nhờ một phần lớn ở công học tập của các em.”' },
      { hoi: 'Bác thường viết thư thăm hỏi thiếu nhi vào những dịp nào?', chon: ['Tết Trung thu và đầu năm học', 'Ngày Quốc khánh', 'Ngày sinh của Bác', 'Cuối mỗi tháng'], dung: 0,
        giaiThich: 'Mỗi dịp Tết Trung thu hay đầu năm học, Bác thường viết thư động viên các cháu thiếu nhi.' }
    ] },
    /* ---------- PHÒNG 06 · HÌNH ẢNH TƯ LIỆU ---------- */
    { cauHoi: [
      { hoi: 'Ngày 2/9/1945, Chủ tịch Hồ Chí Minh đọc bản Tuyên ngôn Độc lập ở đâu?', chon: ['Quảng trường Ba Đình', 'Nhà hát Lớn Hà Nội', 'Đình Tân Trào', 'Bến Nhà Rồng'], dung: 0,
        giaiThich: 'Tại Quảng trường Ba Đình, Hà Nội, khai sinh nước Việt Nam Dân chủ Cộng hòa.', tl: 'S3' },
      { hoi: 'Làng Hoàng Trù (Khu di tích Kim Liên) gắn với điều gì?', chon: ['Quê ngoại, nơi Bác chào đời', 'Nơi Bác dạy học', 'Nơi Bác đọc Tuyên ngôn', 'Nơi Bác ra đi tìm đường cứu nước'], dung: 0,
        giaiThich: 'Làng Hoàng Trù là quê ngoại, nơi Bác cất tiếng khóc chào đời năm 1890.', tl: 'S1' },
      { hoi: 'Bến Nhà Rồng gắn với sự kiện nào?', chon: ['Bác đọc Tuyên ngôn Độc lập', 'Người thanh niên Nguyễn Tất Thành ra đi tìm đường cứu nước (5/6/1911)', 'Bác trở về Tổ quốc', 'Thành lập Đảng'], dung: 1,
        giaiThich: 'Ngày 5/6/1911, Nguyễn Tất Thành rời Bến Nhà Rồng ra đi tìm đường cứu nước.', tl: 'S1' },
      { hoi: 'Hang Cốc Bó, nơi Bác sống và làm việc sau khi về nước năm 1941, thuộc tỉnh nào?', chon: ['Tuyên Quang', 'Cao Bằng', 'Thái Nguyên', 'Lạng Sơn'], dung: 1,
        giaiThich: 'Hang Cốc Bó ở Pác Bó, tỉnh Cao Bằng.', tl: 'S7' },
      { hoi: 'Bác sống và làm việc ở ngôi nhà sàn trong khu Phủ Chủ tịch trong khoảng thời gian nào?', chon: ['1945 – 1954', '1954 – 1958', '1958 – 1969', '1960 – 1965'], dung: 2,
        giaiThich: 'Bác sống và làm việc ở ngôi nhà sàn gỗ đơn sơ từ năm 1958 đến năm 1969.', tl: 'S2' },
      { hoi: 'Đình Tân Trào ở tỉnh nào?', chon: ['Cao Bằng', 'Tuyên Quang', 'Nghệ An', 'Bắc Kạn'], dung: 1,
        giaiThich: 'Đình Tân Trào thuộc huyện Sơn Dương, tỉnh Tuyên Quang.' }
    ] },
    /* ---------- PHÒNG 07 · VIDEO TƯ LIỆU ---------- */
    { cauHoi: [
      { hoi: 'Chủ tịch Hồ Chí Minh đọc bản Tuyên ngôn Độc lập vào ngày nào?', chon: ['19/8/1945', '2/9/1945', '25/8/1945', '19/12/1946'], dung: 1,
        giaiThich: 'Ngày 2/9/1945, tại Quảng trường Ba Đình.', tl: 'S3' },
      { hoi: 'Bản Tuyên ngôn Độc lập khai sinh ra nước nào?', chon: ['Việt Nam Dân chủ Cộng hòa', 'Cộng hòa xã hội chủ nghĩa Việt Nam', 'Việt Nam Cộng hòa', 'Liên bang Đông Dương'], dung: 0,
        giaiThich: 'Tuyên ngôn Độc lập khai sinh nước Việt Nam Dân chủ Cộng hòa.', tl: 'S3' },
      { hoi: 'Đang đọc Tuyên ngôn, Bác dừng lại hỏi đồng bào câu gì?', chon: ['“Đồng bào có khỏe không?”', '“Tôi nói đồng bào nghe rõ không?”', '“Đồng bào có đồng ý không?”', '“Đồng bào có vui không?”'], dung: 1,
        giaiThich: 'Bác hỏi: “Tôi nói đồng bào nghe rõ không?”, cả biển người đồng thanh đáp: “Nghe rõ!”.', tl: 'S3' },
      { hoi: 'Bác về đến Hà Nội vào chiều ngày nào?', chon: ['25/8/1945', '19/8/1945', '2/9/1945', '30/8/1945'], dung: 0,
        giaiThich: 'Chiều 25/8/1945, Bác về Hà Nội và ở tại nhà số 48 Hàng Ngang.', tl: 'S3' },
      { hoi: 'Từ tháng 12/1954, Bác sống và làm việc ở đâu?', chon: ['Khu Phủ Chủ tịch', 'Nhà số 48 Hàng Ngang', 'Chiến khu Việt Bắc', 'Hang Pác Bó'], dung: 0,
        giaiThich: 'Từ tháng 12/1954, Bác sống và làm việc trong khu Phủ Chủ tịch.', tl: 'S3' }
    ] },
    /* ---------- PHÒNG 08 · HỌC TẬP VÀ LÀM THEO BÁC (dùng chung ki-ốt trắc nghiệm) ---------- */
    { cauHoi: [
      { hoi: 'Chủ tịch Hồ Chí Minh sinh ngày nào?', chon: ['19/5/1890', '2/9/1890', '5/6/1890', '3/2/1890'], dung: 0, giaiThich: 'Bác sinh ngày 19/5/1890.', tl: 'S1' },
      { hoi: 'Bác chào đời ở làng nào (quê ngoại)?', chon: ['Làng Kim Liên', 'Làng Hoàng Trù', 'Làng Pác Bó', 'Làng Tân Trào'], dung: 1, giaiThich: 'Bác chào đời ở làng Hoàng Trù, quê ngoại.', tl: 'S1' },
      { hoi: 'Ngày 5/6/1911, Người ra đi tìm đường cứu nước trên con tàu nào?', chon: ['Đô đốc Latouche-Tréville', 'Phổ Yên', 'Amazon', 'Bình Định'], dung: 0, giaiThich: 'Tàu Đô đốc Latouche-Tréville rời Bến Nhà Rồng ngày 5/6/1911.', tl: 'S1' },
      { hoi: 'Tên Nguyễn Ái Quốc xuất hiện lần đầu dưới văn bản nào?', chon: ['Tuyên ngôn Độc lập', 'Đường Kách mệnh', 'Bản Yêu sách của nhân dân An Nam', 'Di chúc'], dung: 2, giaiThich: 'Bản Yêu sách của nhân dân An Nam (1919) ký tên Nguyễn Ái Quốc.', tl: 'S6' },
      { hoi: 'Tập thơ “Nhật ký trong tù” gồm bao nhiêu bài?', chon: ['100 bài', '133 bài', '150 bài', '47 bài'], dung: 1, giaiThich: 'Tập thơ gồm 133 bài.', tl: 'S5' },
      { hoi: 'Bác soạn thảo bản Tuyên ngôn Độc lập ở đâu?', chon: ['Hang Pác Bó', 'Nhà số 48 Hàng Ngang, Hà Nội', 'Nhà sàn Phủ Chủ tịch', 'Đình Tân Trào'], dung: 1, giaiThich: 'Tại nhà số 48 Hàng Ngang, Hà Nội.', tl: 'S3' },
      { hoi: 'Đôi dép của Bác được cắt từ đâu?', chon: ['Da trâu', 'Lốp ô tô quân sự', 'Mo cau', 'Gỗ xoan'], dung: 1, giaiThich: 'Cắt từ lốp ô tô quân sự – chiến lợi phẩm ở Việt Bắc.', tl: 'S2' },
      { hoi: 'Điều thứ năm trong 5 điều Bác Hồ dạy là gì?', chon: ['Học tập tốt, lao động tốt', 'Giữ gìn vệ sinh thật tốt', 'Khiêm tốn, thật thà, dũng cảm', 'Yêu Tổ quốc, yêu đồng bào'], dung: 2, giaiThich: 'Điều 5: Khiêm tốn, thật thà, dũng cảm.' }
    ] },
    /* ---------- PHÒNG 09 · KỶ VẬT CỦA BÁC ---------- */
    { cauHoi: [
      { hoi: 'Đôi dép cao su của Bác “ra đời” vào năm nào?', chon: ['1945', '1947', '1954', '1960'], dung: 1,
        giaiThich: 'Đôi dép “ra đời” năm 1947, “chế tạo” từ lốp ô tô quân sự của thực dân Pháp bị bộ đội ta phục kích ở Việt Bắc.', tl: 'S8' },
      { hoi: 'Khi tổ cảnh vệ giấu dép trong chuyến thăm Ấn Độ, Bác nói Bác đi dép cao su nhưng bên trong có gì nên vẫn lịch sự?', chon: ['Đôi tất mới', 'Đôi giày mới', 'Lót dép bằng da', 'Bộ com-lê mới'], dung: 0,
        giaiThich: '“Bác đi dép cao su nhưng bên trong lại có đôi tất mới thế là đủ lắm mà vẫn lịch sự.”', tl: 'S8' },
      { hoi: 'Năm 1960 thăm một đơn vị Hải quân, chuyện gì đã xảy ra với đôi dép của Bác?', chon: ['Dép bị mất', 'Các chiến sĩ chen nhau giẫm làm tụt quai, một chiến sĩ sửa lại', 'Bác tặng dép cho chiến sĩ', 'Bác đổi sang giày mới'], dung: 1,
        giaiThich: 'Các chiến sĩ giẫm làm tụt quai dép; một anh chiến sĩ lấy búa, đinh sửa lại, Bác dặn phải tiết kiệm vì đất nước còn nghèo.', tl: 'S8' },
      { hoi: 'Sau khi Bác thăm Xưởng may 10 (8/1/1959), công nhân cắt bộ ka ki mới theo phương pháp nào để không phải tháo rời bộ cũ?', chon: ['Phương pháp “quy vuông”', 'Phương pháp “cắt chéo”', 'Phương pháp “đo lại”', 'Phương pháp “in mẫu”'], dung: 0,
        giaiThich: 'Công nhân xin bộ cũ làm mẫu, cắt theo phương pháp “quy vuông” để không phải tháo rời.', tl: 'S2' },
      { hoi: 'Khi nhận hai bộ quần áo ka ki mới, Bác căn dặn công nhân điều gì?', chon: ['May thật nhanh', 'Phải tiết kiệm vải', 'May thêm nhiều bộ', 'Dùng vải đắt tiền'], dung: 1,
        giaiThich: 'Bác khen may đẹp và căn dặn phải tiết kiệm vải.', tl: 'S2' },
      { hoi: 'Chiếc máy chữ Bác dùng từ năm 1938 đến năm 1969 mang nhãn hiệu gì?', chon: ['Hermes Baby', 'Olympia', 'Remington', 'Japy Script'], dung: 0,
        giaiThich: 'Bác tự tay đánh máy văn bản bằng chiếc máy chữ Hermes Baby (1938 – 1969).', tl: 'S2' },
      { hoi: 'Chiếc máy chữ Japy Script tại Khu Di tích Phủ Chủ tịch do ai biếu Bác năm 1956?', chon: ['Một Việt kiều ở Đức', 'Một nhà báo Pháp', 'Đoàn đại biểu Liên Xô', 'Công nhân Xưởng may 10'], dung: 0,
        giaiThich: 'Chiếc máy chữ Japy Script do một Việt kiều ở Đức biếu Bác năm 1956.', tl: 'S2' }
    ] }
  ]
};
