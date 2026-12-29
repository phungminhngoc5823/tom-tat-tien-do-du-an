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

## 6. Kết quả (29/12)

- Ngọc chọn **"Dựng thử Gói A"** → đã dựng ở nhánh `thu-goi-a-lulasites` (commit `728a846`: ảnh tự cuộn trên 4 thẻ S3, câu dẫn S4 sáng theo cuộn, dải tên chạy ở S8; QA 0 lỗi). Chi tiết bản thử nằm ở nhánh đó.
- **Ngọc chọn giữ bản cũ (29/12).** Main giữ nguyên, không gộp, link GitHub Pages không đổi. Q-LS1–3 đóng. Không làm lại Gói A / Gói B trừ khi Ngọc yêu cầu; nhánh thử giữ để tham khảo.
