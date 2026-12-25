# Portfolio Website — PHASE 01b: CASE POOL (bản rút gọn cho Claude Code)

**Ngày:** 16/12/2026 · **Phiên bản:** v2.2 (rút gọn 17/12)
**Dùng để:** đối chiếu số liệu, nhãn nguồn và phạm vi đóng góp khi dựng trang. **Không dùng làm nguồn chữ** (chữ lấy từ `phase-04-copy-vi.md`).
**Đã lược bỏ:** mục C (đề xuất sắp xếp case, proof strip, 6 bước Cách làm) và E (câu hỏi) vì đã được thay bằng copy chốt 17/12. Bản đầy đủ ở claude.ai Project.
**Nhãn số liệu:** 🟢 đo được · 🟡 ước lượng · 🔵 1Office/Vincom công bố hoặc kết quả chung của chương trình (không phải kết quả cá nhân, quy tắc P12).

---

## A. LANDING PAGE 1OFFICE

| Category (PMM) | LP | Trạng thái | Link |
|---|---|---|---|
| **Product** | ★ 1CRM | ✅ live | 1office.vn/1crm |
| | 1WORK | ✅ live | 1office.vn/1work |
| | 1SIGN | ⏳ sắp go-live | 1office.vn/1sign |
| **Use case** | Nhân sự | ✅ live | 1office.vn/bai-toan/nhan-su |
| | Vận hành | ✅ live | 1office.vn/bai-toan/van-hanh |
| **Solution** | SME | ✅ live | 1office.vn/quy-mo/sme |
| | CEO / Chủ DN | ✅ live | 1office.vn/vai-tro/ceo |
| | Sản xuất | ✅ live | 1office.vn/nganh/san-xuat |
| | Thiết kế – Thi công | ✅ live | 1office.vn/nganh/thiet-ke-thi-cong |
| **Capability** | No-code | Chưa go-live | — |
| **AI-native / Digital Employee** | DE Templates (hub + trang con) | ⏳ đang hoàn thiện | — |
| | Nhân sự số | ✅ live · **không phụ trách chính**, Ngọc làm phần hình ảnh nhân vật | 1office.vn/nhan-su-so |

→ 🟢 8 LP live · 🟢 11 trang được giao · 🟢 10 hạn HTML trong ~5 tuần (11/11 → 16/12).

**1CRM:** headline category-based chốt sau 5 vòng góp ý; tách số vendor 60% khỏi proof khách hàng (P12); bỏ từ so sánh nhất theo guardrail. 🟢 14 quyết định chốt ở P01 · 🟢 12 phần dựng và duyệt từng phần · 🟢 QA tự chấm 77 → 86/100 · 🟡 ~3 ngày từ input tới bản QA.
**1SIGN:** không có positioning doc riêng; định vị "1Office không phải CA, 1SIGN là nền tảng kết nối CA"; tự lọc product truth 3 mức; case EQuest, Tasco. 🟢 demo đầu tiên trong ngày nhận input (04/12) · 🔵 EQuest 100% văn bản ký số, Tasco 95%.
**Nhân sự:** 3 trụ ngang cấp, 18 mục nội dung vào 9 section. 🟢 6 phiên bản copy trong 2 ngày.
**Vận hành:** dựng lại theo khung chuẩn cùng nhóm Use case. 🟢 QA 7 độ rộng (1920 → 360px), 0 lỗi JS, không cuộn ngang · 🟢 Hero nhanh hơn ~30% (3,6 → 2,8 giây/điểm).
**SME:** 🟢 6 pain lặp ở ≥ 3 ICP từ 2 bộ tài liệu sales; loại 3 claim không có nguồn.
**CEO / Chủ DN:** ma trận tách SME / DN Lớn / CEO → trang CEO đi sâu vào nhịp điều hành hằng ngày.
**Sản xuất:** cân lại 1WORK – 1HRM theo dữ liệu sử dụng thật; tách khác biệt với LP Logistics.
**Thiết kế – Thi công:** manager chấm 7/10, 3 gap → H1 về đúng 2 bài toán, cắt nội dung ngoài phạm vi, thay case HR bằng Kisato. 🟢 3 gap → 3 nhóm sửa · 🟢 29 dòng comment xử lý · 🟢 12 trạng thái zoom kiểm lại.
**Bộ visual DE (zip, đặt trong `assets/`):** `1Office-DE-Web-Kit` — 4 nhân vật (HR, Sales, Marketing, Phòng ban khác) × 4 phong cách (line-art đen, line-art trắng, 2D, 3D) + ảnh nhóm + pin logo + WebP 256/512/1024; `1Office-DE-HR02` — biến thể HR, PNG 1024×1536 nền trong.
**Hệ thống hoá:** 🟢 44 LP đối thủ benchmark (sửa 28 → 44 ngày 17/12) (tab Hero Anatomy); mỗi LP có tab duyệt trong file PMM để manager comment theo dòng.

## B. DỰ ÁN NGOÀI LANDING PAGE

### 1Office · Product Marketing Executive (04/2026 – nay)
**Ebook lead generation:** mỗi tháng 1 ebook; Ngọc phụ trách content toàn funnel của 3 ebook (02–04), 3 LP ebook + LP dịch vụ B2B (1office.vn/dich-vu-b2b), phân loại lead trên CRM. 🟢 **Trung bình 358 lead L1 / ebook** (Ngọc xác nhận 23/12; L1 = mọi lead để lại form; không có số riêng từng ebook). ~~358 là số của ebook Luật Lao động~~ (ghi chú cũ, đã thay). Chiến dịch đã dừng.
**AI cho Sales & Marketing:** 1AI — prompt, luồng hội thoại, knowledge base → chatbot đang chạy trên website. AI Readiness (05–06/2026) — từ bảng hỏi đến báo cáo, bàn giao. ICP Scoring — cập nhật công thức, áp dụng từ 07/2026. Phần kỹ thuật chatbot, methodology, scoring model không thuộc phạm vi của Ngọc. 🔵 ~28.000 DN là quy mô thị trường research, không phải số tiếp cận (không đưa lên trang).

### Vincom Retail · Marketing Intern (01/2025 – 01/2026)
**Owned media:** trực tiếp quản lý Facebook, Threads, Zalo OA, Website, MyVincom App; content calendar theo mùa, brief và duyệt nhà thầu.
**Proposal & deck:** proposal gửi khách hàng, đề xuất hợp tác, deck dự giải AREA Green Leadership 2025. 🔵 giải là của Vincom Retail.
**Automation 91 fanpage:** Make.com + AI. 🟢 nửa ngày → 15–30 phút/bài · 🟢 91 fanpage.
**Dream Christmas (Vincom × Xanh SM, 12/2025):** customer journey, operating flow, điểm bàn giao PG → BQL, kịch bản training, implementation deck. 🟢 14 TTTM · 18 ngày (06–23/12).
**V-Creator:** báo cáo hằng tháng từ 09/2025, thử tracking bằng Apify. 🔵 2,4 tỷ+ lượt xem, 40.000+ video là kết quả cả chương trình.
**TikTok (02–03/2025):** 6 video, 1–2 ngày/video, lấp khoảng trống khi chưa có nhà thầu. 🟢 241K+ lượt xem organic, cao nhất 225,1K (THE LITTY), 5 video còn lại 1,7K–4,3K. Mảng phụ, không nhấn mạnh.

## D. SỐ LIỆU CẦN XIN (bổ sung sau)
| Nhóm | Chỉ số | Ghi chú |
|---|---|---|
| LP sau go-live | Lượt truy cập, thời gian tương tác, tỉ lệ cuộn, tỉ lệ bấm CTA, form Đăng ký Demo | Ít nhất 30 ngày sau go-live |
| Chất lượng lead từ LP | Lead L1/L2, tỉ lệ lên SQL | Theo nguồn landing page |
| Ebook | Số lead của 2 ebook còn lại, CPL, tỉ lệ chuyển đổi LP ebook | Nếu muốn ghi "trung bình mỗi ebook" |
| 1AI / AI Readiness | Số hội thoại/tháng; số lượt làm khảo sát, số lead | |
