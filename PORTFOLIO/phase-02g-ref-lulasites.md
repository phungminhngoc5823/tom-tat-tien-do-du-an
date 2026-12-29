# Phase 02g · Ref Lula Sites (kho template chuyển động)

- **Ngày:** 29/12/2026 · **Phiên bản:** 1.0 · **Trạng thái:** đề xuất, chờ Ngọc chọn
- **Yêu cầu (Ngọc):** "thử tham khảo website này xem có templates nào hay có thể áp dụng cho port sinh động hơn mà vẫn đảm bảo về mặt nội dung, đang bị nhạt quá" — https://www.lulasites.com/template/
- **Không thay thế tài liệu nào.** Bổ sung cho `phase-02b-design-refs.md` (mã ref R19-x).
- Ảnh tham chiếu (không lên repo): `refs/lulasites/board-covers.jpg` (ảnh bìa 12 template) · `refs/lulasites/board-motion.jpg` (khung hình từ 4 video xem trước).

## 1. Lula Sites là gì, em xem được gì

- Kho **prompt dựng web bằng AI** (dán vào Google AI Studio), bán theo credit. Mỗi "template" phần lớn là **một màn Hero** hoặc một khối (footer, about, features), không phải cả trang portfolio.
- Phong cách chung: **nền tối, ảnh/video điện ảnh, vật thể 3D, chữ rất lớn**, chuyển động liên tục (video nền, chữ chạy, chữ sáng dần theo cuộn).
- **Xem thử chi tiết phải trả phí** → em chỉ xem được ảnh bìa (danh mục Portfolio, Sáng tạo, Agency) và 4 video xem trước. Mọi nhận xét dưới đây dựa trên những gì nhìn thấy trong ảnh bìa và video.
- Em **chỉ mượn kiểu trình bày / chuyển động**, không chép template nào, không dùng ảnh hay chữ của họ.

## 2. Vì sao port đang "nhạt" (đối chiếu)

| Lula Sites làm | Port hiện tại |
|---|---|
| Có **chuyển động liên tục** (chữ chạy, video lặp, rê chuột thì ảnh động) | Mọi hiệu ứng đều **chạy một lần khi cuộn tới** (đếm số, chấm nở, thẻ trượt lên) rồi đứng yên |
| **Ảnh chiếm diện tích lớn**, chữ ít | Thẻ dự án nhiều chữ, ảnh bị giới hạn trong khung nhỏ |
| **Chữ trộn kiểu** (đứng + nghiêng, đổi màu một từ) tạo điểm nhấn | Chữ một kiểu, nhấn bằng đậm |
| Nền có **chất liệu** (lưới giấy, vệt màu loang) | Nền trắng phẳng, trừ quầng màu ở Hero |

## 3. Template đáng tham khảo (8 / ~60 đã xem)

| Mã | Template (ảnh bìa / video) | Thứ đáng mượn | Bỏ |
|---|---|---|---|
| R19-1 | Personal Showcase (video) | **Tên cỡ rất lớn chạy ngang** chậm, lặp vô hạn | Ảnh người làm nền, nền xám |
| R19-2 | Max Reed Portfolio | **Bento:** ô ảnh xen ô số lớn ("10M+") và ô trích dẫn | Nền tối, ảnh AI |
| R19-3 | Build Unit (video) | **Đoạn văn sáng dần theo cuộn** (chữ xám → mực từng từ), hàng 3 số dưới | Vật thể 3D đỏ, nền đen |
| R19-4 | Prisma Creative Studio (video) | **Câu giới thiệu trộn đứng + nghiêng** ("I am …, *a self-taught director*") | Nền đen, ảnh phong cảnh |
| R19-5 | Shipping Infrastructure · Pixel Muse | **Tiêu đề serif có một cụm nghiêng màu**; nền **lưới giấy** mảnh | Dải 3D, ảnh pixel |
| R19-6 | Agency Services | **Danh sách đánh số lớn 01–04**, số mờ to cạnh tên mục | Nền xám |
| R19-7 | Lulasites Portfolio (video) | Chữ lớn có vết loang màu chạy qua | Hiệu ứng vỡ chữ (khó đọc, nặng) |
| R19-8 | Bản thân trang Lula Sites | **Rê chuột vào thẻ thì ảnh chuyển động** (thẻ đứng yên khi không rê) | Giao diện tối |

**Không dùng:** nền tối toàn trang, vật thể 3D / WebGL, video nền, ảnh chân dung AI, con trỏ chuột tuỳ biến, chữ vỡ/glitch. Lý do: lệch hẳn design system pastel đã chốt ở L4, nặng trang, và lấn át nội dung (port cần đọc được bài toán, vai trò, kết quả).

## 4. Đề xuất áp vào port (giữ token L4, không đổi chữ)

Mỗi section vẫn **tối đa 1 hiệu ứng chính**, có bản tĩnh khi bật giảm chuyển động. Hai section liền nhau không cùng kiểu hiệu ứng.

| # | Section | Đổi gì | Ref | Hiệu ứng chính sau khi đổi |
|---|---|---|---|---|
| ① | S3 Dự án | **Rê chuột vào thẻ → ảnh trang LP tự cuộn chậm từ trên xuống** trong khung (thấy cả trang thật, không chỉ màn đầu). Điện thoại: ảnh cuộn một lần khi thẻ vào giữa màn. | R19-8 | Ảnh tự cuộn (**thay** số đếm 8 · 10 · 4, số hiện sẵn) |
| ② | S4 Cách làm | Câu dẫn của section **sáng dần từng từ theo cuộn** (xám nhạt → mực), các bước giữ nguyên. | R19-3 | Chữ sáng theo cuộn (**thay** chấm chạy dọc đường nối; 5 thẻ hiện sẵn) |
| ③ | S7 Về tôi | Đoạn giới thiệu **trộn kiểu chữ**: 2–3 cụm then chốt viết **nghiêng serif, màu nhóm** (vd. "Product Marketing", "Vincom Retail"). Chỉ đổi kiểu chữ, không đổi chữ. | R19-4, R19-5 | Giữ thẻ ảnh trượt lên như cũ |
| ④ | S8 Liên hệ | Thêm **dải tên lớn chạy ngang** "Phùng Minh Ngọc —" (chữ viền mảnh, chạy chậm) ngay trên chân trang. | R19-1 | Giữ lá thư trượt lên; dải tên là chuyển động nền, dừng khi giảm chuyển động |
| ⑤ | Toàn trang | Nền **lưới giấy mảnh** (đường kẻ 1 px, mờ) sau tiêu đề S3 / S5; không hiệu ứng. | R19-5 | — |
| ⑥ | S3 thẻ ★ LP | Khối Kết quả thành **3 ô bento** nền pastel (số lớn trong ô) thay vì hàng số trần. | R19-2 | — |

### Gói đề xuất

- **Gói A (khuyến nghị): ① + ② + ④.** Ba chỗ có chuyển động thật, rải đều đầu, giữa, cuối trang. ① cho người xem thấy cả trang LP thật (đúng nội dung, không trang trí suông); ② và ④ nhẹ, không đổi bố cục. Không đụng chữ, không đổi token.
- **Gói B: Gói A + ③ + ⑤ + ⑥.** Sinh động hơn về mặt nhìn tĩnh; ③ và ⑥ đổi kiểu trình bày chữ / số nên cần Ngọc xem kỹ.
- Không đề xuất mức "đổi cả giao diện tối kiểu Lula Sites" (đã thử hướng đổi lớn ở M2+ và H2, Ngọc chọn quay về bản cũ).

## 5. Điểm cần xác nhận

- **Q-LS1:** Chọn Gói A, Gói B, hay chọn lẻ từng mục ①–⑥?
- **Q-LS2 (①, ②):** Đồng ý **bỏ số đếm** ở S3 và **chấm chạy dọc** ở S4 để giữ quy tắc 1 hiệu ứng chính mỗi section?
- **Q-LS3 (④):** Dải tên chạy dùng tên VI "Phùng Minh Ngọc" cho cả 2 ngôn ngữ, hay EN dùng "Minh Ngoc Phung"?
- **Lưu ý đã chốt:** dải **số liệu** chạy ngang (kiểu R19-1 với số) **không** đề xuất vì trùng "Proof strip" đã bỏ (CLAUDE.md, cấu trúc trang chủ).
- ① cần ảnh chụp **toàn trang** của các LP (đã có cho LP 1Office, case 3, case 4; Vincom dùng ảnh tài liệu, sẽ cuộn ảnh dài nếu có).

## 6. Dựng thử Gói A (29/12, nhánh `thu-goi-a-lulasites`, chưa vào main)

Ngọc: "Dựng thử Gói A". Main giữ nguyên; chờ Ngọc xem rồi mới gộp.

| # | Đã dựng | File |
|---|---|---|
| ① | 4 thẻ S3: rê chuột (hoặc focus nút "Xem chi tiết") → ảnh trong khung tự cuộn hết trang (6–9 s), bỏ chuột → về đầu. Điện thoại: mỗi thẻ cuộn 1 lần khi vào giữa màn rồi về đầu. Lúc đứng yên ảnh giống bản cũ. Số 8 · 10 · 4 hiện sẵn (bỏ đếm). Ảnh: LP = toàn trang 1office.vn/1crm (chụp 29/12, desktop + mobile, bỏ FAQ + chân trang) · AI = báo cáo AI Readiness mẫu (công ty giả định, bỏ khối CTA có hotline) · Lead gen = LP ebook Xây dựng + 4 email nurture xếp dọc · Vincom = dải ngang 6 ấn phẩm (ảnh bìa → social → MyVincom → web), cuộn ngang | `du-an.html/css/js`, `tools/make_roll_images.py` → `src/img/home/roll-*.webp` (5 ảnh, ~0.9 MB) |
| ② | Câu dẫn S4 sáng dần từng từ theo cuộn (xám nhạt → mực), cả hai chiều; đổi ngôn ngữ thì tách lại. Chấm chạy + thẻ mờ tắt (đường nối vẽ sẵn, thẻ 05 giữ viền chữ ký) | `cach-lam.html/css/js` |
| ④ | Dải tên lớn "Phùng Minh Ngọc" chạy ngang dưới lá thư (chữ viền mảnh, mỗi 4 tên có 1 tên đặc màu mực, chấm gradient chữ ký), 60 s/vòng, rê chuột thì dừng, aria-hidden | `lien-he.html/css` |

Giảm chuyển động / `?fx=0`: ảnh đứng yên, câu dẫn đủ màu, dải tên đứng yên. `browser-check.js`: 3 bài kiểm tra số đếm / chấm chạy đổi thành bài kiểm tra hiệu ứng mới. QA trang chủ 0 lỗi, xuống dòng 5 (như trước); 4 trang case 0 lỗi.

**Giả định chờ Ngọc xác nhận:** Q-LS2 = bỏ số đếm + chấm chạy (giữ 1 hiệu ứng chính); Q-LS3 = tên VI cho cả 2 ngôn ngữ.
