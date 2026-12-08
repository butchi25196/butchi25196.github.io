# Trang chủ HPEduVerse (bản 05/12/2026)

Mở `index.html` qua máy chủ web (GitHub Pages, hoặc `python -m http.server` trong thư mục này rồi vào http://localhost:8000).
Mở trực tiếp bằng đúp chuột (file://) thì các module 3D không chạy được vì trình duyệt chặn tải mô hình.

## 1. Khảo sát trước khi làm

| Module | Công nghệ | Điểm vào | Ghi chú |
|---|---|---|---|
| MathLab | HTML tĩnh, mỗi bài 1 tệp, CSS/JS viết liền | `modules/hpedulearn/0x_Toan-…/…html`, `Toan 9/01_Toan_9_KNTT/…` | 124 trang: Toán 6 (40), Toán 7 (44, có bài thực hành s02), Toán 8 (36), Toán 9 (4) |
| ScienceLab | như trên | `modules/hpedulearn/KHTN 6/`, `KHTN 7/`, `KHTN8/`, `KHTN9/` | 78 trang: KHTN 6 (53), 7 (5), 8 (10), 9 (10) |
| Bảo tàng HCM 3D | three.js r128 (CDN), GLB | `modules/bao-tang-hcm/index.html` | 64 GLB, 112 MB |
| Hệ Mặt Trời 3D | three.js r128 (kèm sẵn), glTF | `modules/he-mat-troi/index.html` | 13 MB |
| Bảo tàng Tiền sử 3D | Vite + three 0.160, GLB | `/hpeduverse-rotunda-of-life/` | repo riêng, GitHub Pages, ~605 MB |
| Văn hóa Vân Kiều | Vite + React + three, GLB | `modules/van-kieu/index.html` | 30 GLB, 114 MB |

Phát hiện:
- **Bài trùng:** `Toan 9/02_KHTN_9_KNTT/` chứa bản cũ của KHTN 9 Bài 1–7; bản mới nằm ở `KHTN9/`. Mục lục chỉ liệt kê bản mới, tệp cũ vẫn giữ nguyên.
- **Tên tệp lạ:** `KHTN 6/… Bài 21 (2).html` (có hậu tố " (2)"). Giữ nguyên tên để không hỏng liên kết đã chia sẻ.
- **Cần giáo viên xem lại:** KHTN 6 có hai bài cùng chủ đề "Lực ma sát" (Bài 40 và 44) và hai bài "Chuyển động nhìn thấy của Mặt Trời" (Bài 43 và 52). Có thể do lẫn số bài giữa các bộ sách. KHTN 6 chưa có Bài 2 và Bài 10.
- **Tên tệp tiếng Việt trong zip HPEduLearn** không gắn cờ UTF-8, giải nén bằng một số công cụ sẽ ra `#U00e0`. Bản trong gói này đã giải nén đúng tên.
- **Mã trùng lặp:** mỗi bài Learn tự chứa CSS/JS riêng; mỗi module 3D tự kèm three.js. Không gộp, vì gộp phải sửa từng module và dễ làm hỏng chức năng đang chạy. Trang chủ không tải bất kỳ thư viện 3D nào.
- **Xung đột:** các module dùng chung một tên miền nên chung localStorage. Các module dùng tiền tố khác nhau (Hệ Mặt Trời `hpev:`, Vân Kiều `vk.`/`hpedu.vk`, ScienceLab `HPEDU_KHTN…`), chưa thấy trùng khóa trong phần đã dò. Bảo tàng HCM đã rút gọn mã nên chưa dò hết.
- **Đường dẫn:** tất cả module dùng đường dẫn tương đối nên chạy được trong thư mục con. Riêng Bảo tàng HCM tải three.js từ cdnjs/jsdelivr, cần có mạng.

## 2. Sơ đồ trang chủ (bản 2: hai nhánh rõ rệt)

```
Header cố định: logo · Learn · Explore · Giới thiệu dự án · Liên hệ · ô tìm module (phím /)
Hero (khoảng nửa màn hình): tên, 1 câu, 3 con số tổng, [Bắt đầu học] [Khám phá 3D] · 4 ảnh chụp module
Hai nhánh, đặt cạnh nhau:
  ┌ HPEdu Learn (nền sáng, nhấn coral) ┐┌ HPEdu Explore (nền navy, nhấn xanh) ┐
  │ Học tập tương tác · 3 con số       ││ Khám phá tri thức · 3 con số         │
  │ các module · nút vào khu Learn     ││ các module · nút vào khu Explore     │
  └────────────────────────────────────┘└──────────────────────────────────────┘
Khu HPEdu Learn (nền trắng): thẻ lớn MathLab, ScienceLab (3 con số, 3 tính năng, lối vào Lớp 6/7/8/9)
                             → Sắp ra mắt: GeoLab, DataLab (thẻ gọn, mờ, nút khóa)
Khu HPEdu Explore (nền navy): 4 thẻ lớn (3 con số, 3 tính năng) → Sắp ra mắt: Vịnh Mốc, Trái Đất
Giới thiệu dự án · Lộ trình phát triển · Footer
```

Mọi con số trên trang lấy từ dữ liệu thật: số bài đếm từ `js/lessons-data.js`; số phòng, hiện vật, đoạn thuyết minh, câu hỏi, mô hình lấy từ chính giao diện và tài liệu của từng module (ghi trong `soLieu` ở `js/modules.js`).

## 3. Cấu trúc thư mục

```
index.html            trang chủ
css/style.css         toàn bộ token và giao diện
css/catalog.css       mục lục bài học
js/modules.js         ★ CẤU HÌNH MODULE (chỉ cần sửa tệp này)
js/app.js             dựng thẻ, tìm kiếm, lộ trình, thông báo
js/lessons-data.js    danh sách bài MathLab/ScienceLab
js/catalog.js         mục lục bài
learn/                mathlab.html, sciencelab.html
assets/brand/         logo, favicon
assets/thumbs/        ảnh xem trước WebP 640×400 (8–44 KB mỗi ảnh)
modules/              mã các module, chép nguyên, không sửa
CNAME, .nojekyll      cho GitHub Pages (xem HUONG-DAN-GITHUB-PAGES.md)
```

## 4. Thang chữ (Be Vietnam Pro, chỉ 400 và 600)

| Vai trò | Cỡ | Line-height |
|---|---|---|
| H1 hero | clamp 26 → 40px | 1.25 |
| H2 khu | clamp 22 → 26px | 1.25 |
| H3 tên module | clamp 16 → 18px | 1.25 |
| Nội dung | 16px; mô tả thẻ 14px (tối đa 2 dòng) | 1.55 |
| Nhãn | 13px; chú thích nhỏ nhất 12px | 1.3 |

## 5. Bảng màu (bộ nhận diện v1.3, không gradient)

| Token | Mã | Dùng cho | Tương phản |
|---|---|---|---|
| --navy | #0B2B4D | màu chủ đạo, chữ chính, nền hero | 14,3:1 trên trắng |
| --coral | #FF6036 | nút chính (chữ navy), điểm nhấn | navy trên coral 4,8:1 |
| --learn | #B93A14 | màu nhấn HPEdu Learn | 5,7:1 trên trắng |
| --explore | #1D5FA8 | màu nhấn HPEdu Explore | 6,5:1 trên trắng |
| --ink-2 | #4A5B6E | chữ phụ | 7,0:1 trên trắng |
| --ink-on-navy-2 | #B8C7D9 | chữ phụ trên navy | 8,3:1 |
| --ok / --soon | #1E7B4F / #5B6B7C | trạng thái hoàn thành / sắp ra mắt | ≥ 5:1 |

Khoảng cách theo bội số 8px (--s1 … --s10), bo góc 8/12px, một kiểu đổ bóng.

## 6. Thay đổi chính so với bản trước
1. Bố cục theo đúng yêu cầu: header có tìm kiếm, hero gọn, lưới thẻ cùng kích thước 4/2/1 cột (Explore 3/2/1).
2. Dữ liệu module tách ra `js/modules.js`; thẻ, sơ đồ hero, lộ trình, kết quả tìm kiếm đều sinh từ đó.
3. Thêm MathLab, ScienceLab (có trang mục lục theo lớp, tìm theo tên bài) và Văn hóa Vân Kiều.
4. Module sắp ra mắt: thẻ mờ, nhãn "Sắp ra mắt", nút bị khóa, không có liên kết.
5. Ảnh xem trước là ảnh chụp thật của từng module, WebP, lazy-loading, có kích thước cố định.
6. Mọi module mở cùng tab; nút đổi sang "Đang mở…" khi bấm.
7. Không ghi tên trường trên trang chủ.
8. Bản 2: thêm khối hai nhánh Learn/Explore dưới hero; khu Learn nền trắng, khu Explore nền navy; module hoàn thành hiện thẻ lớn có số liệu, tính năng, lối vào theo lớp (mở thẳng mục lục `learn/mathlab.html#lop-7`); module sắp ra mắt gom vào hàng thẻ gọn riêng.

## 7. Thêm module mới / chuyển sang "hoàn thành"
1. Chép module vào `modules/<id>/` (hoặc dùng repo riêng + GitHub Pages, đường dẫn `/<tên-repo>/`).
2. Chụp ảnh màn hình, lưu `assets/thumbs/<id>.webp` cỡ 640×400.
3. Mở `js/modules.js`:
   - Module mới: thêm một khối `{ id, nhom, ten, loai, khoiLop, mon, moTa, soLieu, tinhNang, anh, duongDan, trangThai }`.
     `soLieu` là 3 cặp [số, nhãn], `tinhNang` là 3 câu ngắn; chỉ ghi số liệu có thật.
   - Module đã có: đổi `trangThai: 'sap-ra-mat'` thành `'hoan-thanh'` và điền `duongDan`.
4. Lưu lại. Thẻ, sơ đồ, lộ trình và tìm kiếm tự cập nhật.

Thêm bài Learn: chép tệp vào `modules/hpedulearn/…` rồi thêm một dòng `{ lop, bai, ten, thucHanh, path }` vào `js/lessons-data.js`.

## 9. Nút "Về trang chủ" trên mọi trang con (05/12/2026)

- Tệp dùng chung: `js/ve-trang-chu.js`. Gắn bằng một dòng trước `</body>`:
  `<script src="../../js/ve-trang-chu.js" data-home="../../index.html" data-pos="bl" defer></script>`
  (đường dẫn tương đối tính từ trang con; với bài học sâu hơn thì thêm `../`).
- Vị trí: `data-pos` = `bl` | `br` | `tl` | `tr`, lệch `data-x`/`data-y` (px); trên điện thoại (≤767px) dùng `data-pos-m`, `data-x-m`, `data-y-m`.
- Đã gắn: 155 trang bài học HPEduLearn (71 Toán + 77 KHTN + 7 bản cũ KHTN 9), Hệ Mặt Trời (dưới trái, điện thoại cách đáy 84px để tránh thanh thời gian), Bảo tàng HCM (dưới trái; điện thoại góc trên phải), Văn hóa Vân Kiều và trang 404 của nó (dưới phải). Trang mục lục MathLab/ScienceLab có sẵn nút "← Trang chủ".
- Chưa gắn: Bảo tàng Tiền sử (repo riêng hpeduverse-rotunda-of-life, cần sửa trong repo đó).
- Đã bỏ dòng "Năm học 2026–2027" khỏi trang chủ (trường `namHoc` trong js/modules.js và chân trang).

## 10. Cập nhật 07/12/2026: HPEduLearn mới và Văn hóa Vân Kiều V6.5

- `modules/hpedulearn/`: thay bằng zip HPEduLearn mới (giải nén giữ tên tiếng Việt). Các bài cũ không đổi nội dung. Thêm vào mục lục 54 bài: Toán 6 Bài 1–43 (36 bài, thư mục `01_Toan-06-KNTT/`), Toán 8 Bài 20–25, 27–31, 34–39 (17 bài, thư mục `New/`), KHTN 9 Bài 42 (`New/`).
- Bản trùng không đưa vào mục lục (tệp vẫn giữ): Toán 6 Bài 34 bản mới (đã có bản T06_C08_B34), `New/Toán 6 ▸ Bài 1.html` và `New/Toán 6 · Bài 10.html` (đã có bản trong `01_Toan-06-KNTT/`), 4 tệp T06_C08 ở gốc thư mục Toán 6 (trùng byte với thư mục con).
- `modules/van-kieu/`: build từ mã nguồn V6.5.1 bằng `node tools/v6/build-production.mjs`; mô hình std/lite và bản thu từ điển lấy từ bản V6 cũ (mã nguồn không kèm). Logo trong module đã trỏ về https://hpeduverse.io.vn.
- 08/12: Nghia gửi male-costume.glb (sha256 khớp manifest) và tieng-cong.mp3. Bản tiêu chuẩn/nhẹ sinh bằng `scripts/toi-uu-mo-hinh.mjs --only VK_COSTUME_001` (gltf-transform 4.5): 300.050 / 80.009 tam giác, kích thước trùng từng byte với số ghi trong model-runtime.json. Đã build lại production; màn Trang phục và Nhạc cụ không còn lỗi 404.
- Nút "Về trang chủ" đã gắn lại cho mọi HTML trong hai module.

## 11. Mục lục bài học có ảnh xem trước (08/12/2026)

- Vấn đề của bản cũ: 202 bài chỉ là danh sách chữ hai cột, các bài trông giống nhau, khó nhận ra bài cần tìm khi lướt.
- Giải pháp: mỗi bài một thẻ có ảnh chụp chính phần mô phỏng của bài (không dùng ảnh minh họa chung). Giữ nguyên tab lớp, ô tìm kiếm, địa chỉ `#lop-N`, thang chữ và màu.
- Ảnh: `assets/thumbs/lessons/*.webp`, 480×300, tổng khoảng 2 MB cho 202 ảnh (trung bình 10 KB), tải lười (`loading="lazy"`). Trường `anh` trong `js/lessons-data.js`. 196/202 ảnh cắt quanh canvas/svg mô phỏng, 6 bài không có canvas/svg lớn nên lấy cả màn đầu.
- Chụp lại khi sửa bài: `node tools/chup-anh-bai-hoc.mjs assets/thumbs/lessons` (xem đầu tệp). Bài mới chưa có ảnh vẫn hiện thẻ chữ như cũ.
- Bố cục: lưới tự co 4 cột (≥1200px), 3, 2 cột trên điện thoại; tiêu đề tối đa 3 dòng; tắt hiệu ứng khi người dùng chọn giảm chuyển động.

