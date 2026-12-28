# Portfolio Website — PHASE 07: QA TỔNG (L9)

**Ngày:** 26/12/2026 · **Phiên bản:** v1.0 · **Trạng thái:** Claude Code chạy theo L9 (`prompts-claude-code.md`), **chờ Ngọc xem và quyết các mục "Phải sửa"**.
**Phạm vi:** 5 trang (`/`, `/case/landing-page-1office`, `/case/vincom-retail`, `/case/ai-sales-marketing`, `/case/lead-gen-b2b-da-kenh`) · 6 cỡ 1440 / 1280 / 1024 / 768 / 375 / 320 · VI và EN. Bản dựng sau khi gắn EN và đổi tên case Vincom (commit `b38c350`).
**Không thay thế** `phase-07a-qc-v4.md` (QC copy v4) và `phase-07b` (ảnh tạm).

## 1. Kết quả máy (qa.py + breaks.py)

| Trang | Tràn ngang | Console | Anchor / alt / id / H1 / heading / tương phản / vùng chạm | Tương tác (kiểm tra tự động) | Xuống dòng xấu VI | Xuống dòng xấu EN |
|---|---|---|---|---|---|---|
| Trang chủ | 0 | 0 | ✅ cả 12 lượt (6 cỡ × 2 ngôn ngữ) | 42 / 42 ✅ | 0 | 0 |
| Case 1 · Landing page | 0 | 0 | ✅ | 60 / 60 ✅ | 0 | 0 |
| Case 2 · Vincom | 0 | 0 | ✅ | 29 / 29 ✅ | 0 | 5 |
| Case 3 · AI | 0 | 0 | ✅ | 23 / 23 ✅ | 0 | 0 |
| Case 4 · Lead gen | 0 | 0 | ✅ | 23 / 23 ✅ | 0 | 1 |

- Tương tác đã gồm: nút VI/EN + `?lang=en` + nhớ `pf_lang`; thiếu EN thì giữ VI và gắn `lang="vi"`; menu điện thoại (mở, Esc, focus); giảm chuyển động (không hiệu ứng, nội dung hiện ngay); link trang case về trang chủ; kiểm tra riêng từng section.
- **6 chỗ xuống dòng EN** ở cột hẹp (quanh "AREA Green Leadership 2025", "Posts · website · video", bìa ebook "Controlling progress…"): **Ngọc chốt giữ nguyên 26/12**.
- **Link ngoài:** 8 link 1office.vn (1CRM, 1WORK, Nhân sự, Vận hành, Sản xuất, Thiết kế – Thi công, SME, CEO) đều trả về 200 (26/12).
- **Điện thoại (Q-I4):** màn đầu 390 × 844 thấy vai trò "Product · Brand · Growth · Strategy" và nút "Xem dự án" / "View projects" ✅.

## 2. Đối chiếu chữ với `phase-04-copy-vi.md`

- So từng phần tử có `data-vi` với copy v4.1: **mọi câu nội dung khớp**. Chỗ không khớp nguyên văn đều thuộc 3 loại đã duyệt trước:
  - **Nhãn giao diện:** Bỏ qua tới nội dung · Bước 01–05 · Mở trang riêng · Mở demo ↓ · Xem mẫu ↓ · Sắp có · tên tab ảnh như "Bài đăng Facebook", "Form khảo sát", "Bảng theo dõi"…
  - **Chú thích ảnh lấy từ dòng [ẢNH]:** ví dụ "Hệ nhân vật Nhân sự số: 4 vai trò × 4 phong cách."
  - **Câu tách khối theo layout đã duyệt:** Vincom K2 tách tại dấu ";" thành 2 khối; case 3 K3 bỏ phần "· Nút:".
- **Q-EN5 đã áp (26/12):** S4 "chiến dịch" (2 chỗ), S5 N3 đúng copy.
- **Số liệu:** 30 con số khác nhau trên trang, **tất cả có trong copy**. 6 số ngoài copy: số thứ tự bìa ebook, số đếm ảnh, và kích thước trong ô chờ ảnh case 4 (xem P-1).
- **Nhãn nguồn:** đúng chỗ copy ghi: 🟢 ở Kết quả case 1 (aria "Đo được"), 🔵 + "Kết quả chung (không tính là cá nhân)" ở Kết quả case Vincom.

## 3. Ảnh tài liệu nội bộ (D12)

Đã xem lại 18 ảnh có rủi ro cao nhất: Dream Christmas (đối chiếu, quy trình, kịch bản training), V-Creator (KPI, content analysis), proposal nghệ sĩ, 4 banner email ABM, decision log, Hero Anatomy, trang 1SIGN, Zalo OA VinClub, bài đăng Facebook, landing page ebook, 2 bảng theo dõi lead.
- Thông tin đăng nhập Dream Christmas đã che; thông tin khách Zalo OA đã che; V-Creator ghi "Sanitized proof", không còn số tuyệt đối. Decision log chỉ ghi mã use case, không có tên khách. Logo khách trên trang 1SIGN là logo đang công khai trên 1office.vn.
- Không thấy tên khách chưa công khai, số hợp đồng hay thông tin đăng nhập nào khác.
- Ghi nhận, không cần sửa: ảnh quy trình Dream Christmas có mã ưu đãi công khai của chương trình (đã hết hạn 12/2025); banner email ABM có tên mẫu trong màn hình ứng dụng (ảnh quảng cáo đã phát hành).

## 4. Phân loại

### Phải sửa (trước khi gửi nhà tuyển dụng)
> **26/12 · Ngọc chọn chờ ảnh và số liệu cho P-1, P-2** (không ẩn tạm). Hai ô vẫn hiện như hiện tại cho tới khi có ảnh LP Luật Lao động và số Conversion.

| Mã | Trang · khối | Vấn đề | Cần Ngọc |
|---|---|---|---|
| P-1 | Case 4 · K4 Đầu ra, tab Landing page | Ô chờ ảnh LP Luật Lao động hiện chữ kỹ thuật "Landing page · màn đầu / 2880 × 1800 px · chụp 1440 × 900 rồi ×2" | Gửi ảnh (Q-4 2), hoặc cho ẩn ô này |
| P-2 | Case 1 · K5 Kết quả theo trang | Thẻ nét đứt "Conversion sau go-live · CHỜ" hiện trên trang | Gửi số liệu, hoặc cho ẩn thẻ cho tới khi có số |
| P-3 | Case Vincom · K3 ④ Social automation + thẻ S3 trang chủ | Copy ghi [DEMO] "Thử ngay", thẻ S3 ghi "có bản demo dùng thử", nhưng trang đang hiện "Sắp có · bản dùng thử ở giai đoạn demo". Trang chủ đang nói có demo mà bấm vào chưa thử được | Chọn: dựng demo Marketing Automation (module cũ của port, copy mục 0 dòng 25) **hoặc** đề xuất sửa copy |
| P-4 | Repo · case 3 | 15 ảnh `src/img/ai/` chưa lên repo (chờ duyệt), nên repo công khai không build lại được case 3 | Duyệt đưa lên (ảnh dữ liệu giả định) hoặc giữ ngoài repo |

### Nên sửa / xác nhận
| Mã | Trang · khối | Vấn đề | Đề xuất |
|---|---|---|---|
| N-1 | Case 3 · K4 Đầu ra | Nhãn dải ảnh "Ảnh từ dự án thật", trong khi 2 bảng theo dõi lead, ICP Research, ICP guideline và báo cáo AI Readiness dùng **dữ liệu giả định**. Ghi chú "dữ liệu giả định" chỉ nằm trong alt, người xem không thấy, dễ hiểu là số thật | **Đề xuất sửa copy:** thêm "· dữ liệu giả định" vào chú thích các ảnh đó (EN: "· hypothetical data"). Chờ Ngọc duyệt chữ |
| N-2 | Case 3 · K5 | Bài học vẫn mang cờ [XÁC NHẬN] trong copy | Ngọc xác nhận 3 câu bài học |
| N-3 | S7 Về tôi | Ảnh đang trùng ảnh Hero | Ngọc gửi ảnh S7 |
| N-4 | S7 (EN) | Q-EN2: "VNU Hanoi" / "Brand Management" | Ngọc xác nhận tên trên bằng |

### Tuỳ chọn
- **T-1:** L9 có mục "file CV", nhưng copy không có link CV nên trang hiện chưa có. Nếu muốn thêm nút tải CV thì cần copy + file PDF.
- **T-2:** 6 chỗ xuống dòng EN ở cột hẹp (đã chốt giữ).
- **T-3:** Case 4 còn chờ ảnh chuỗi email (Q-4 3), tên ebook 2, số bài SEO. Trang hiện không hiện chỗ trống cho các mục này.

## 5. Bước tiếp theo
Xử lý P-1 → P-4 theo quyết định của Ngọc, chạy lại qa/breaks, rồi sang **L10 · Review & phát hành** (đọc như nhà tuyển dụng 60 giây, `phase-08-release-notes.md`).
