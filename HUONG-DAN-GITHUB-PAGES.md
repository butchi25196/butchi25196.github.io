# Đưa trang chủ HPEduVerse lên GitHub Pages và gắn tên miền hpeduverse.io.vn

Mô hình: trang chủ nằm ở repo `butchi25196.github.io`; mỗi module là một repo riêng bật Pages.
Khi trang chủ gắn tên miền, mọi module tự chạy dưới cùng tên miền:

| Repo | Địa chỉ |
|---|---|
| butchi25196.github.io (thư mục này) | https://hpeduverse.io.vn/ |
| hpeduverse-rotunda-of-life | https://hpeduverse.io.vn/hpeduverse-rotunda-of-life/ |
| module sau này, ví dụ hpeduverse-he-mat-troi | https://hpeduverse.io.vn/hpeduverse-he-mat-troi/ |

Thêm module ở repo riêng = bật Pages cho repo đó, rồi điền `duongDan: '/<tên-repo>/'` cho module trong js/modules.js.

## ⚠ Trước khi đổi DNS
Đổi DNS ở bước 4 làm trang đang chạy ở hosting cũ của hpeduverse.io.vn NGỪNG hiển thị.
Chuyển xong các module đang ở đó (Bảo tàng HCM, Hệ Mặt Trời…) sang repo + Pages rồi mới đổi.
Chưa sẵn sàng thì làm bước 1–3, dùng tạm địa chỉ butchi25196.github.io (bỏ tệp CNAME đi).

## 1. Tạo repo trang chủ
GitHub → New repository → tên đúng `butchi25196.github.io`, Public → Create.
Tải lên toàn bộ thư mục này (index.html, css/, js/, learn/, assets/, modules/, CNAME, .nojekyll).
Thư mục có khoảng 2.600 tệp (~255 MB): trang web của GitHub chỉ nhận 100 tệp mỗi lần kéo thả, nên dùng GitHub Desktop
(Clone repo → chép thư mục vào → Commit → Push).

Module chạy ngay trong repo trang chủ:
- modules/hpedulearn/ (MathLab, ScienceLab: chép nguyên thư mục HPEduLearn)
- modules/he-mat-troi/ (Hệ Mặt Trời 3D V11)
- modules/bao-tang-hcm/ (Bảo tàng HCM 3D, thư mục website/ của gói baotang3d-v24)
- modules/van-kieu/ (Văn hóa Vân Kiều V6 Production)

## 2. Bật Pages
- Repo trang chủ: Settings → Pages → Source: Deploy from a branch → main, / (root).
- Repo hpeduverse-rotunda-of-life: đã chạy (workflow deploy-pages.yml), địa chỉ https://butchi25196.github.io/hpeduverse-rotunda-of-life/.
  Repo này đang riêng tư: Pages cho repo riêng tư cần gói GitHub trả phí (Pro), hoặc chuyển sang Public.

## 3. Xác minh tên miền (khuyên làm, chống người khác chiếm tên miền)
Ảnh đại diện → Settings → Pages → Add a domain → hpeduverse.io.vn → GitHub đưa một bản ghi TXT
(_github-pages-challenge-butchi25196) → thêm vào DNS → Verify.

## 4. DNS ở nhà cung cấp tên miền (.io.vn)
Xoá bản ghi A/AAAA/CNAME cũ của `@` và `www`, rồi thêm:

| Loại | Tên | Giá trị |
|---|---|---|
| A | @ | 185.199.108.153 |
| A | @ | 185.199.109.153 |
| A | @ | 185.199.110.153 |
| A | @ | 185.199.111.153 |
| AAAA | @ | 2606:50c0:8000::153 |
| AAAA | @ | 2606:50c0:8001::153 |
| AAAA | @ | 2606:50c0:8002::153 |
| AAAA | @ | 2606:50c0:8003::153 |
| CNAME | www | butchi25196.github.io |

## 5. Hoàn tất
Repo trang chủ → Settings → Pages → Custom domain: hpeduverse.io.vn → Save. Chờ DNS cập nhật
(vài phút đến 24 giờ), rồi tích **Enforce HTTPS**.
