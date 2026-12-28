# Portfolio Website — PHASE 07: QA TỔNG (L9)

**Ngày:** 28/12/2026 · **Phiên bản:** v1.1 (thay thế v1.0 ngày 26/12) · **Trạng thái:** chạy lại toàn bộ L9 trên bản dựng mới nhất, **chờ Ngọc quyết các mục còn mở**.
**Phạm vi:** 5 trang (`/`, `/case/landing-page-1office`, `/case/vincom-retail`, `/case/ai-sales-marketing`, `/case/lead-gen-b2b-da-kenh`) · 6 cỡ 1440 / 1280 / 1024 / 768 / 375 / 320 · VI và EN. Dựng lại từ `src/` tại commit `c307ef7`.
**v1.1 thêm:** link nội bộ + mailto, đo nút Hero trên 6 cỡ điện thoại (N-5), ghi chú cách đặt web (N-6), làm rõ tiêu chí "một con số" và file CV.
**Không thay thế** `phase-07a-qc-v4.md` (QC copy v4) và `phase-07b` (ảnh tạm).

## 1. Kết quả máy (`qa.py` + `breaks.py`, chạy 28/12)

| Trang | Tràn ngang | Console | Anchor · alt · id trùng · H1 · thứ tự heading · tương phản AA · vùng chạm | Tương tác | Xuống dòng xấu VI | Xuống dòng xấu EN |
|---|---|---|---|---|---|---|
| Trang chủ | 0 | 0 | ✅ cả 12 lượt (6 cỡ × 2 ngôn ngữ) | 42 / 42 ✅ | 0 | 0 |
| Case 1 · Landing page | 0 | 0 | ✅ | 60 / 60 ✅ | 0 | 0 |
| Case 2 · Vincom | 0 | 0 | ✅ | 29 / 29 ✅ | 0 | 5 |
| Case 3 · AI | 0 | 0 | ✅ | 23 / 23 ✅ | 0 | 0 |
| Case 4 · Lead gen | 0 | 0 | ✅ | 23 / 23 ✅ | 0 | 1 |

**Các mục kiểm tra theo L9**
| Mục | Kết quả |
|---|---|
| Anchor (`#…`) | ✅ 0 hỏng (qa.py, cả 5 trang) |
| Link nội bộ (menu, thẻ dự án, điều hướng case, về trang chủ) | ✅ 199 link, 0 hỏng (tính theo gốc `dist/`) |
| Link LP live | ✅ 8 link 1office.vn đều trả về 200 (28/12): 1CRM (2 chỗ), 1WORK, Bài toán Nhân sự, Bài toán Vận hành, Ngành Sản xuất, Ngành Thiết kế – Thi công, Quy mô SME, Vai trò CEO |
| Email | ✅ 10 link `mailto:phungminhngoc5823@gmail.com` |
| File CV | Không có, **đúng quyết định trong copy** ("không nút Tải CV" ở header, Hero, S8) |
| Nút VI/EN + `?lang=en` | ✅ bấm EN → `lang="en"`, lưu `pf_lang`, URL có `?lang=en`; tải lại không có tham số vẫn nhớ EN; bấm VI → bỏ `?lang`; mở thẳng `?lang=en` → hiện EN |
| Thiếu bản EN | ✅ giữ chữ VI và gắn `lang="vi"` cho phần tử đó |
| Giảm chuyển động | ✅ không chạy hiệu ứng, mọi nội dung hiện ngay, số ★ hiện số cuối, cuộn không mượt |
| Tương phản AA · alt ảnh · thứ tự heading | ✅ 0 lỗi ở cả 60 lượt (5 trang × 6 cỡ × 2 ngôn ngữ) |
| Menu điện thoại | ✅ mở ngăn kéo, focus vào link đầu, Esc đóng và trả focus |

- **6 chỗ xuống dòng EN** ở cột hẹp: "…Green Leadership 2025 / submission." (375, 320) · "Posts · website · / video" (320, tính 2 lỗi) · "…/ award" (320) · bìa ebook "…construction / projects" (1024). **Ngọc chốt giữ nguyên 26/12.**

## 2. Điện thoại: màn đầu

Tiêu chí L9 ghi "vai trò, một con số, một nút", nhưng **tiêu chí "một con số" đã bỏ từ 17/12** (Q-I4, `phase-05a` D-I4: Hero không có số sau khi bỏ Proof strip). Con số đầu tiên trên trang là ở S3 Dự án (khoảng 1180px trên điện thoại 390).

| Cỡ màn (CSS px) | Vai trò | Nút "Xem dự án" / "View projects" |
|---|---|---|
| 412 × 915 · 390 × 844 · 375 × 667 · 360 × 800 | ✅ | ✅ đáy nút ở 641–652px |
| 360 × 640 | ✅ | ~~❌ hụt 1px (VI) / 27px (EN)~~ → ✅ sau N-5 (đáy 527 / 551px) |
| 320 × 568 | ✅ | ~~❌ hụt 118px~~ → ✅ sau N-5 (đáy 567px) |
| 375 × 553 (iPhone SE, Safari hiện thanh địa chỉ) | ✅ | ✅ sau N-5 (đáy 530px; trước đó hụt 73px) |

Trên máy thật, thanh địa chỉ của trình duyệt còn chiếm 60–110px; trước N-5, iPhone SE (375 × 667) mở bằng Safari không thấy nút. **Đã sửa 28/12 (N-5).**

## 3. Đối chiếu chữ với `phase-04-copy-vi.md`

- So từng phần tử có chữ (`data-vi`) của 5 trang với copy v4.1: **mọi câu nội dung khớp**. 58 chỗ không khớp nguyên văn đều thuộc các loại đã duyệt hoặc đã ghi ở mục 5:
  - **Nhãn giao diện:** Bỏ qua tới nội dung · Bước 01–05 · Mở trang riêng · Mở demo ↓ · Xem mẫu ↓ · tên tab ảnh như "Bài đăng Facebook", "Form khảo sát", "Bảng theo dõi", "Luồng tạo nội dung"…
  - **Chú thích ảnh lấy từ dòng [ẢNH]:** ví dụ "Hệ nhân vật Nhân sự số: 4 vai trò × 4 phong cách."
  - **Câu tách khối theo layout đã duyệt:** Vincom K2 tách tại dấu ";" thành 2 khối; case 3 K3 bỏ phần "· Nút:".
  - **Chưa duyệt, đã ghi ở mục 5:** "2880 × 1800 px · chụp 1440 × 900 rồi ×2" (P-1). ("Sắp có" của P-3 đã bỏ 28/12.)
- Chữ **bên trong demo tương tác** (3 demo case 3; demo Social automation case Vincom, 28/12) (chatbot, khảo sát AI Readiness, chấm điểm ICP) lấy từ file demo Ngọc gửi / module Marketing Automation của port cũ, không có trong copy nên không đối chiếu được.
- **Q-EN5 đã áp (26/12):** S4 "chiến dịch" (2 chỗ), S5 N3 đúng copy.
- **Số liệu:** 30 con số khác nhau, **tất cả có trong copy**. 6 số ngoài copy: số thứ tự bìa ebook, số đếm ảnh trong dải ảnh, và kích thước trong ô chờ ảnh case 4 (P-1).
- **Nhãn nguồn:** có ở đúng các chỗ copy ghi: 🟢 ở Kết quả case 1 (chấm xanh, aria "Đo được"), 🔵 + "Kết quả chung (không tính là cá nhân)" ở Kết quả case Vincom (V-Creator 2,4 tỷ+ views, 40.000+ video, giải AREA). Các số còn lại là số mô tả phạm vi công việc (44 landing page benchmark, 91 fanpage, 14 TTTM, 6 kênh…), copy không gắn nhãn.

## 4. Ảnh tài liệu nội bộ (D12)

Đã xem lại 18 ảnh có rủi ro cao nhất: Dream Christmas (đối chiếu, quy trình, kịch bản training), V-Creator (KPI, content analysis), proposal nghệ sĩ, 4 banner email ABM, decision log, Hero Anatomy, trang 1SIGN, Zalo OA VinClub, bài đăng Facebook, landing page ebook, 2 bảng theo dõi lead, sơ đồ Make.com.
- Thông tin đăng nhập Dream Christmas đã che; thông tin khách Zalo OA đã che; V-Creator ghi "Sanitized proof", không còn số tuyệt đối. Decision log chỉ ghi mã use case, không có tên khách. Logo khách trên trang 1SIGN là logo đang công khai trên 1office.vn.
- Không thấy tên khách chưa công khai, số hợp đồng hay thông tin đăng nhập nào khác.
- Ghi nhận, không cần sửa: ảnh quy trình Dream Christmas có mã ưu đãi công khai của chương trình (đã hết hạn 12/2025); banner email ABM có tên mẫu trong màn hình ứng dụng (ảnh quảng cáo đã phát hành).

## 5. Phân loại

### Phải sửa (trước khi gửi nhà tuyển dụng)
> **26/12 · Ngọc chọn chờ ảnh và số liệu cho P-1, P-2** (không ẩn tạm). Hai ô vẫn hiện như hiện tại cho tới khi có ảnh LP Luật Lao động và số Conversion.

| Mã | Trang · khối | Vấn đề | Cần Ngọc |
|---|---|---|---|
| P-1 | Case 4 · K4 Đầu ra, tab Landing page | Ô chờ ảnh LP Luật Lao động hiện chữ kỹ thuật "Landing page · màn đầu / 2880 × 1800 px · chụp 1440 × 900 rồi ×2" | ⏳ Chờ ảnh (Q-4 2) |
| P-2 | Case 1 · K5 Kết quả theo trang | Thẻ nét đứt "Conversion sau go-live · CHỜ" hiện trên trang | ⏳ Chờ số liệu |
| P-3 ✅ | Case Vincom · K3 ④ Social automation + thẻ S3 trang chủ | Copy ghi [DEMO] "Thử ngay", thẻ S3 ghi "có bản demo dùng thử", nhưng trang đang hiện "Sắp có" | **Ngọc chọn dựng demo (28/12) → đã dựng:** nút "Mở demo ↓" thay dòng "Sắp có"; demo 3 bước (order mẫu FILA → nội dung Facebook / TikTok / Zalo OA → 3 luồng Make.com, nút "Xem luồng thật ↑" mở ảnh scenario thật ngay trên). Nguồn `src/demo/vincom-auto/` + `tools/build_vincom_demo.py`. QA trang Vincom 0 lỗi, ngắt dòng không đổi. **Ngọc duyệt 28/12** (cả chữ trong demo) |
| P-4 ✅ | Repo · case 3 | 15 ảnh `src/img/ai/` chưa lên repo (chờ duyệt), nên repo công khai không dựng lại được case 3 | **Ngọc duyệt đưa lên (28/12) → đã đưa 15 ảnh lên repo**, bỏ dòng chặn trong `.gitignore`. Soát lại trước khi push: dữ liệu giả định / công ty mẫu Hồng Hà / số thị trường có nguồn công khai; điểm trong `k3-icp.webp` là **trọng số mẫu** của demo (khớp `lab.js`), không phải trọng số thật. Ảnh không dùng `icp-tracking-2.webp` để ở `assets/case3-khong-dung/` (ngoài repo). Đã thử dựng lại từ bản clone sạch |

### Nên sửa / xác nhận
| Mã | Trang · khối | Vấn đề | Đề xuất |
|---|---|---|---|
| N-1 ⏹ | Case 3 · K4 Đầu ra | Nhãn dải ảnh "Ảnh từ dự án thật", trong khi 2 bảng theo dõi lead, ICP Research, ICP guideline và báo cáo AI Readiness dùng **dữ liệu giả định**. Ghi chú chỉ nằm trong alt, người xem không thấy, dễ hiểu là số thật | **Đề xuất sửa copy:** thêm "· dữ liệu giả định" vào chú thích các ảnh đó (EN: "· hypothetical data"). Chờ Ngọc duyệt chữ · **28/12 Ngọc chọn giữ như hiện tại** (không thêm chú thích; ghi chú "dữ liệu giả định" vẫn nằm trong alt ảnh) |
| N-2 ✅ | Case 3 · K5 | Bài học vẫn mang cờ [XÁC NHẬN] trong copy | Ngọc xác nhận 3 câu bài học · **Ngọc xác nhận 28/12**, đã bỏ cờ trong copy VI + EN (trang không đổi) |
| N-3 | S7 Về tôi | Khung ảnh **đang trống** (khung giữ chỗ pastel, `ve-toi.html`); v1.0/v1.1 ghi nhầm là "trùng ảnh Hero" (sửa 28/12 khi review L10) | Ngọc gửi ảnh S7; nếu chưa có trước ngày gửi link thì dùng tạm ảnh Hero (xem `phase-08a` #1) |
| N-4 ✅ | S7 (EN) | Q-EN2: "VNU Hanoi" / "Brand Management" | Ngọc xác nhận tên trên bằng · **Ngọc xác nhận đúng tên trên bằng 28/12** (Q-EN2 đóng) |
| N-5 ✅ | S1 Hero · điện thoại màn thấp | Nút "Xem dự án" nằm dưới màn đầu ở 360 × 640 và 320 × 568, và có thể ở iPhone SE khi Safari hiện thanh địa chỉ | **Đã sửa và Ngọc duyệt 28/12**: `hero.css` thêm `@media (max-width: 767px) and (max-height: 740px)` thu khoảng cách dọc + giãn dòng đoạn giới thiệu 1,65 → 1,5; không đổi chữ, cỡ chữ, màu, token. Đáy nút: 567px ở 320 × 568, 551px ở 360 × 640 (EN), 530px ở 375 × 553 và 375 × 667. Màn cao hơn 740px không đổi. QA trang chủ 0 lỗi, ngắt dòng 0 |
| N-6 | Cả site · khi đưa lên mạng | Link giữa các trang viết dạng `/case/…`, chỉ chạy đúng khi web đặt ở **gốc tên miền** (ví dụ `tenmien.com/` hoặc `ten.github.io/`), không chạy nếu đặt trong thư mục con. Bản 1 file (`export/`) đã tự đổi link nên không bị | Chốt nơi đặt web ở bước L10 |

### Tuỳ chọn
- **T-1:** 6 chỗ xuống dòng EN ở cột hẹp (đã chốt giữ 26/12).
- **T-2:** Case 4 còn chờ ảnh chuỗi email (Q-4 3), tên ebook 2, số bài SEO. Trang không hiện chỗ trống cho các mục này.
- **T-3:** Nút tải CV: đã chốt không có. Chỉ thêm nếu Ngọc đổi ý (cần copy + file PDF).

## 6. Bước tiếp theo
Chờ ảnh N-3; chốt N-6 ở L10 theo quyết định của Ngọc; thay P-1, P-2 khi có ảnh và số; chạy lại qa/breaks; rồi sang **L10 · Review & phát hành** (đọc như nhà tuyển dụng 60 giây, `phase-08-release-notes.md`).
