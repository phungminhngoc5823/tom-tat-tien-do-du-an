# Ngọc_MeoMeo — Portfolio cá nhân (dựng bằng Claude Code)

Bản xuất từ claude.ai Project "Ngọc_MeoMeo" (cập nhật 17/12/2026). Người dùng là **Ngọc**, Product Marketing Executive tại 1Office. Trả lời bằng **tiếng Việt**.

## 1. Việc đang làm: PORTFOLIO website
Mục tiêu: portfolio dạng website để **xin việc / nâng cấp vị trí** (Product, Brand, Growth, Strategy > Content). Hạn 3–5 ngày từ 15/12.

**Trạng thái 17/12:** research, case pool và **copy bản Việt đã xong** ở claude.ai. Việc ở Claude Code: định hình layout từng section → design system → dựng → QA. Bản EN viết sau ở claude.ai.

**Đọc trước khi làm bất cứ gì, theo thứ tự:**
1. `PORTFOLIO/prompts-claude-code.md` — bộ prompt L0 → L10, vòng S làm từng section, mốc R. **Làm theo file này.**
2. `PORTFOLIO/phase-04-copy-vi.md` — **nguồn chữ duy nhất** (trang chủ + 4 trang case). Không viết lại, không rút gọn, không thêm claim; cần sửa thì ghi "Đề xuất sửa copy".
3. `PORTFOLIO/phase-04a-style-guide-vi.md` — quy tắc viết tiếng Việt (dùng khi đề xuất sửa copy).
4. `PORTFOLIO/phase-03-master-layout.md` — **chỉ tham khảo** (D1–D12, template case). Lệch với copy thì theo copy.
5. `PORTFOLIO/phase-02-benchmark.md` — tham khảo khi đề xuất phương án layout.
5b. `PORTFOLIO/phase-02b-design-refs.md` + ảnh `PORTFOLIO/refs/` (bắt đầu từ `ref-board.png`) — **bắt buộc đọc trước mỗi S-a** (chốt 17/12): chọn 2–3 ref theo "Hình dạng nội dung"; mỗi phương án ghi mã ref, mượn gì, bỏ gì, vì sao; mỗi section tối đa 1 hiệu ứng chính chạy một lần (có bản tĩnh khi giảm chuyển động), không lặp hiệu ứng/pattern của section liền trước; đánh dấu 1 phương án khuyến nghị; ref không đổi token L4. Ghi lựa chọn ref vào `phase-05b-layout-spec.md`.
6. `PORTFOLIO/phase-01b-case-pool.md` — đối chiếu số liệu, nhãn nguồn, quy tắc P12.
7. `1CRM-LP/phase-04-design-system.md` — nguyên tắc design system v3.1 (dùng ở bước L4).

### Đã chốt (không tự đổi)
- **Định vị hướng C:** cầu nối Product–Brand–Growth, thể hiện qua cách làm việc. Viết content và dựng web là **bằng chứng thực thi**, không phải định vị chính.
- **Cấu trúc:** trang chủ một trang dài (Hero → Dự án → Cách làm → Năng lực → Về tôi → Liên hệ; **đã bỏ** Proof strip và Lời nhận xét) + 4 trang `/case/{slug}`. Không dịch vụ/bảng giá, không trang "cổng vào", không LinkedIn.
- **Xưng "tôi"** toàn trang (17/12).
- **Layout theo nội dung, không theo khuôn:** làm từng section; chỉ dùng chung thành phần nhỏ (nút, tag, nhãn số liệu, khung ảnh, kiểu chữ); hai section liền nhau không cùng pattern.
- **Song ngữ:** mặc định tiếng Việt; `data-vi` / `data-en`, `localStorage` key `pf_lang`, tham số `?lang=en` (D10). Chưa có EN thì hiện VI, không tự dịch.
- **Màu:** **5 họ pastel** gắn theo **5 nhóm năng lực N1–N5** (chốt 17/12, Q-I3; trước đó ghi 4 họ cho N1–N4). Theo nguyên tắc DS 1Office v3.1 nhưng **không dùng font và màu cam của 1Office**.
- **Ảnh tài liệu nội bộ** được dùng nếu đã che tên khách chưa công khai, số liệu hợp đồng, thông tin đăng nhập, dữ liệu cá nhân (D12).
- **Số liệu:** nhãn 🟢 đo được · 🔵 công bố / kết quả chung. Số 1Office/Vincom công bố không trình bày như thành tích cá nhân (quy tắc P12).
- Avatar: Hero dùng ảnh tạm `avatar.jpg` Ngọc gửi 24/12 (`src/img/avatar.webp`); S7 cần ảnh khác, chờ Ngọc gửi.

### Việc tiếp theo
**Tiến độ 18/12 (Claude Code):** S1 Hero ✅, S3 Dự án ✅, Mốc R ✅ đã áp (`phase-05e-moc-r.md`; token và component mới ghi ở `phase-05c` mục 9). Đã chốt flow: chi tiết dự án ở trang riêng `/case/{slug}` (`phase-05d`). DS v1.4 (học ClickUp/monday, `phase-02c`, `phase-05c` mục 10) đã áp. S4 Cách làm ✅ (A4 canvas nối bước + màu/decor, duyệt 19/12). S5 Năng lực ✅ (D2 "ma trận sống" màu pastel, duyệt 19/12); copy S5 đổi "Ví dụ" → "Việc tiêu biểu", bỏ số 14/91 (Q-F4 đóng); tiêu đề căn giữa ≥ 1024. S7 Về tôi ✅ (AC1 v5b: khung hồ sơ + thẻ ảnh giấy; copy S7 viết lại 19/12: sub, intro, 4 nguyên tắc, "Nguyên tắc làm việc", tách Kinh nghiệm / Học vấn; duyệt 19/12); ảnh S7 khác Hero, chờ Ngọc gửi. S8 Liên hệ: chọn D "lá thư" (phong bì pastel + tem chấm xanh), bỏ accordion "Về số liệu" (Q-I12 đóng); có làm thêm v3 G/H/I nhưng cuối cùng **duyệt D như đang dựng (21/12)** → trang chủ đủ 6/6. Trang case (L7): Ngọc yêu cầu **làm từng khối** (21/12; bản cả trang ở `phase-05b` mục 11 chỉ để tham khảo). Case 1 C1 Mở đầu: v1 A / B / C (mục 11b) → Ngọc thấy nhạt, A tiêu đề dài → v2 D / E / F (mục 11c) → Ngọc: màu + tiêu đề như E (nhạt hơn), ảnh như A bỏ khung, meta không được giống câu sub thứ hai → v3 G / H (mục 11d) → Ngọc chọn G, muốn đẹp hơn → v4 G1 / G2 (mục 11e) → G2 sửa gọn (mục 11f) → **C1 ✅ duyệt 21/12, đã dựng** (`dist/case/landing-page-1office/index.html`, `phase-05b` mục 11g; sprite +5 icon; build.py nhúng ảnh `@img/` và link về trang chủ ở trang con). C2 Tóm tắt S-a v1: A bento · B đoạn lead + số bên lề · C bản đồ 11 trang (mục 11h) → Ngọc thấy thô → v2: D ảnh thật (khuyến nghị) · E dải số pastel · F hàng số kẻ mảnh (`phase-05b` mục 11i) · nhánh song song: A2 / B2 tách đoạn (mục 11i-b) → Ngọc chọn **A2**, sửa: nhãn "Bối cảnh dự án", rút câu lặp, chữ cùng cỡ (mục 11j) → **C2 ✅ duyệt 21/12, đã dựng** (`src/sections/case1-tom-tat.*`, mục 11k). C3 + C4 v1 A / B / C (mục 11l) → Ngọc chọn **B**, nhãn C3 đổi thành "Bài toán", câu 01 rút gọn (mục 11m) → **C3 + C4 ✅ duyệt 21/12, đã dựng** (`src/sections/case1-boi-canh.*`, mục 11n). Ba nhóm trang v1: A tab 3 nhóm (khuyến nghị) · B bảng + ảnh khi rê chuột · C bức tường trang (mục 11o) → Ngọc: phát triển từ A → v2: A1 tab + xem trước lớn (khuyến nghị) · A2 tab dọc + lưới thẻ ảnh · A3 nút viên + sân khấu pastel (mục 11p) → Ngọc chọn **A3**, sửa: nhóm ít thẻ căn giữa, điện thoại vuốt ngang (mục 11q) → **Ba nhóm trang ✅ duyệt 21/12, đã dựng** (`src/sections/case1-ba-nhom.*`, mục 11r). C5 Cách làm v1: A / B / C (mục 11s) → Ngọc thấy xấu, muốn workflow thật → v2: W1 canvas ngang, nhánh Đầu ra, vòng lặp (khuyến nghị) · W2 luồng dọc (mục 11t) → Ngọc chọn W2, muốn ảnh như B lấy từ Google Sheet → v3: ảnh Đầu ra dựng từ sheet (che D12), bấm phóng to (mục 11u) → **C5 ✅ duyệt 22/12, đã dựng** (`src/sections/case1-cach-lam.*`, mục 11v). Deep dive v1: D1 ba thẻ hồ sơ (khuyến nghị) · D2 bảng so sánh · D3 tab + khung trình duyệt (mục 11w) → Ngọc chọn **D2**, ③ không cùng cấp → v3 đề xuất ③ = SME (mục 11y) → v4 viết lại bài toán SME theo Ngọc + ảnh 1SIGN mới (mục 11z) → v5 rút gọn ③ (mục 11z-b) → v6 chỉ còn Bài toán + Positioning (mục 11z-c, 11z-d) → **Deep dive ✅ duyệt 22/12, đã dựng** (`src/sections/case1-deep-dive.*`, mục 11z-e); Ngọc dự định review flow cả trang + section Outcome riêng (Claim control + Kết quả để sẵn trong copy); Ba nhóm trang đã cập nhật 22/12: key message SME mới + ảnh 1SIGN bản mới; Deep dive đổi số đầu cột thành 01/02/03 (22/12, mục 11z-f). C7 Sản phẩm đầu ra: v1 E1 trình chiếu / E2 / E3 (mục 11z-g) → bỏ master layout, đổi trang (1WORK · CEO / Chủ DN · Sản xuất), DE tách riêng (v2, mục 11z-h) → điện thoại màn tĩnh, DE bố cục mới Dd / De / Df (v3, mục 11z-i) → Ngọc chọn **Df ảnh nhóm + dải phong cách** (v4, mục 11z-j), bỏ dòng copy "Mỗi nhóm…" → **C7 ✅ duyệt 22/12, đã dựng** (`src/sections/case1-dau-ra.*`, mục 11z-k; AI & No-code tạm ẩn chờ file; ảnh DE từ bộ DE Web Kit). C8 Kết quả & bài học: v1 K1 / K2 / K3 (mục 11z-l) → Ngọc thấy chán, cần nổi bật nhất → v2 O1 sân khấu tối (khuyến nghị) / O2 / O3, thêm khối "Theo từng trang" (mục 11z-m) → **⏸ tạm dừng 22/12, chờ Ngọc lấy số liệu**. C9 Điều hướng: v1 N1 thẻ dự án tiếp (khuyến nghị) / N2 hai nửa / N3 tiêu đề lớn (mục 11z-n) → Ngọc chọn **N1**, giữ tag + mục tiêu (thêm vào copy) → **C9 ✅ duyệt 22/12, đã dựng** (`src/sections/case1-dieu-huong.*`, mục 11z-o). Trang case 1: 8/9 section, còn C8 chờ số liệu. Tiếp theo: quay lại C8 khi có số, hoặc case 2. **Case 2 Ebook (22/12):** S-a v1 cả 8 section × 3 phương án (`phase-05b` mục 12) → Ngọc: bỏ LP dịch vụ B2B khỏi vai chính, **xác định lại trọng tâm case trước** → ⏸ tạm dừng dựng. Đề xuất trọng tâm + Q1–Q9 + lọc ảnh ở `phase-05f-case2-trong-tam.md` (ảnh chọn: `assets/case2-pick/`). **23/12:** 358 = trung bình mỗi ebook; Ngọc duyệt sửa copy E1–E13 + "5 kênh content", đã áp vào copy và thẻ S3 trang chủ. S-a v2 case 2 xong (`phase-05b` mục 12b, `wireframe/case2-v2-*.html`, khuyến nghị A·A·A·B·A·B·A·A), chờ Ngọc chọn; còn chờ Q6 tên ebook Sản xuất + email thuộc ebook nào. **24/12:** khung chung trang case (`phase-05g-khung-case.md`): 6 section + 2 khối tuỳ chọn, kết quả lên trước, case 1 sửa nhẹ (đã duyệt); F1–F8 đã duyệt và áp (copy + khối C2 case 1 đã dựng). S-a v3 case 2 xong (`phase-05b` mục 12c, `wireframe/case2-v3-*.html`, khuyến nghị A·A·C·A·A·A), chờ Ngọc chọn. Ngọc chốt S1 A (đổi màu ô 358) + S3 C; C7 copy: bỏ "Theo từng chặng", bỏ CRM, thêm Bài viết SEO. S-c v4 (`phase-05b` mục 12d, `wireframe/case2-v4-*.html`): màu ô 358, S2 bìa A4, S4 ô chờ ảnh có kích thước + checklist ảnh, S5 mới, S6 điều hướng chung (đề xuất K-9/K-10 ở `phase-05g` mục 7), chờ duyệt. Ngọc chốt v4: S1 A · S2 A (bỏ khối tối) · S3 C · S4 A hoặc mix · S5 B (viết lại cho đều) · S6 A → S-c v5 (`phase-05b` mục 12e, `wireframe/case2-v5-*.html`): mix tab thẻ + bento cho Đầu ra, đề xuất câu bài học mới, chờ duyệt. Ngọc chọn **mix**; thêm SEO (không thuộc ebook) → 6 kênh content, đã sửa copy + thẻ S3 trang chủ (QA 0/0). Ngọc duyệt câu bài học → **case 2 ✅ đã dựng 6/6** (`src/sections/case2-*`, `dist/case/lead-gen-b2b-da-kenh/index.html` (slug đổi 24/12, URL cũ chuyển hướng), `phase-05b` mục 12f); điều hướng chung K-9/K-10 đã áp cho case 1 + case 2; QA 0/0 cả 3 trang. **Ngọc duyệt case 2 (24/12)**, chưa làm case 3 ngay. Bản xuất 1 file: `python3 -I tools/export_standalone.py` → `export/` (chạy sau build.py). **Copy v4 (24/12):** QC `phase-07a-qc-v4.md` đã duyệt → copy v4.1; thứ tự case LP → Vincom → AI → Lead gen B2B đa kênh (case Ebook = case 4, dựng lại sau, chưa làm demo); Bước 2a ✅ (thứ tự S3/S5/điều hướng), 2b ✅ (card S3 lưới 2 × 2 C, 4 trường mới, `phase-05b` mục 13), **2c ✅ (25/12)** case 1 khung K1–K6 đã dựng (A · A · A · X1 · A; 7 section: mo-dau · bai-toan · tiep-can · ba-nhom ★ · dau-ra · ket-qua · dieu-huong; `phase-05b` mục 14c; section cũ ở `src/sections-archive/2512-truoc-2c/`), **2d (25/12)** case Vincom: S-a → S-c v2–v5 (`phase-05b` mục 15–15e) → **khung chốt K1 A · K2 H · K3 C · K4 M · K5 A** (mục 15f) → **S-b đã dựng `/case/vincom-retail`** 6 section (mục 15g, QA 0 lỗi), **Ngọc duyệt trang + 2 ảnh đã che (25/12)**, Zalo OA đã thêm vào K4; **case 3 AI (25/12):** S-a A/B từng khối (`phase-05b` mục 16, `wireframe/case-ai-3-*.html`, khuyến nghị A·B·A·A·B), Ngọc chọn **A · B · A · Lab · A** → S-c v2 (mục 16b, `wireframe/case-ai-3-chot.html`): K4 = Marketing Lab cũ 3 module tương tác (srcdoc, màu theo token), K1 ảnh thật 1AI; **K4 dựng lại theo giao diện thật** từ 3 file Ngọc gửi (mục 16c); **S-b đã dựng 26/12** `/case/ai-sales-marketing` 6 section (`src/sections/case3-*`, demo `src/demo/case3-lab/` + `tools/build_case3_demo.py`, mục 16d), **Ngọc duyệt 26/12** (mục 16f); K3 đã thay ảnh demo thật (mục 16e); còn bài học [XÁC NHẬN], `src/img/ai/` chưa lên repo. **Bước 3 panel (26/12):** S-a A/B/C → thêm D, **Ngọc chọn D "thẻ nở thành tấm"**, đã dựng section `case-panel` trên trang chủ (mục 17b), **Ngọc duyệt 26/12** (mục 17c). **Case 4 (26/12):** S-a A/B (mục 18), chờ Ngọc chọn. Ảnh tạm `assets/anh-port-2412/` (`phase-07b`). Còn: ảnh case 2 (checklist mục 12d), tên ebook 2, email thuộc ebook nào, số bài SEO; case 1 Conversion sau go-live chờ số liệu; case 3, case 4.

**Tiến độ 17/12 (Claude Code):** L1 xong (`phase-05a-content-inventory.md` v1.1, E1–E6 đã áp vào copy). L4 xong (`phase-05c-design-system.md` v1.2: lai A + B, nhấn mực xanh đen #12152B, font Newsreader + Be Vietnam Pro nhúng). **L5 xong, chờ duyệt:** khung code `PORTFOLIO/src/`, `tools/build.py` → `dist/index.html`, `tools/qa.py`, `tools/breaks.py`, header + footer; theo dõi ở `PORTFOLIO/phase-06-dev-tracking.md`. Tiếp theo: vòng S, bắt đầu S1 Hero (S-a: 2–3 phương án wireframe).

Chạy L0 → L1 → L4 → L5 trong `prompts-claude-code.md`, rồi vòng S cho từng section: S1 Hero → S3 Dự án → S4 Cách làm → S5 Năng lực → S7 Về tôi → S8 Liên hệ → trang case. Mốc R sau S3. Mỗi bước dừng lại chờ Ngọc duyệt.

## 2. Quy trình làm việc chuẩn (dùng cho mọi LP và portfolio)
P01 phân tích input → P02 content / benchmark / copy → P03 blueprint / wireframe → P04 design system + checklist ảnh → P05 dev từng section → P06 QA → P07 review.
- Tài liệu đặt tên `phase-XX-ten.md` trong thư mục của dự án; bản sau ghi rõ "thay thế bản nào".
- Mỗi tài liệu có: ngày, phiên bản, trạng thái; bảng **Quyết định đã chốt** đánh số D1…; câu hỏi mở đánh số Q…
- Nhãn nguồn: `[ML]` Master Layout · `[PMM]` · `[COMP]` đối thủ · `[REF]` tham chiếu · `[1O]` component LP 1Office · `[PROPOSED]` đề xuất chờ duyệt · `[NEED CONFIRMATION]` · `[SLOT]`.
- Hỏi trước khi chốt điều mà dữ liệu không trả lời được; không tự bịa số liệu, claim, tên khách hàng.

## 3. Quy tắc viết (rút từ PMM + các LP)
- Hero trả lời "What" trong 3–5 giây; headline category-based, một ý, ≤ 10–12 từ; sub ≤ 2 câu, không lặp headline.
- Không dùng từ mơ hồ, so sánh nhất khi không có bằng chứng ("toàn diện", "#1", "mọi", "hiệu quả").
- Rule of 3 hoặc 5 (chỉ sơ đồ từng bước được dùng số chẵn).
- H2 ngắn nói kết quả; gạch đầu dòng bắt đầu bằng động từ; CTA thống nhất một nhãn.

## 4. Quy tắc dev (từ `1CRM-LP/phase-05-dev-tracking.md`, `1HRM-LP/phase-05-dev-tracking.md`)
1. Chỉ code section được chỉ định; mỗi section có preview và được duyệt rồi mới làm section sau.
2. Token và global style chỉ đổi khi đã đề xuất và được duyệt (`00-tokens.css`, `01-base.css`, `02-components.css`, `00-core.js`).
3. CSS section có tiền tố `.s-{id}`; JS section chỉ chạy trong `[data-section="{id}"]`.
4. Mỗi lần giao gồm: Preview · Nội dung đã triển khai · Điểm cần xác nhận · Điểm chưa hoàn thiện.
5. Kiến trúc: `src/css`, `src/sections/{id}.html|css|js`, `tools/build.py` ghép thành 1 file HTML, `tools/qa.py` + `breaks.py` soát tràn ngang / console / xuống dòng ở 1440/1280/1024/768/375/320.
6. HTML, CSS, JS thuần; một file; icon Lucide dạng sprite; WebP; `vn-compounds.txt` chống tách cụm từ tiếng Việt (cần quy ước tương tự cho bản EN).
7. Accessibility: WAI-ARIA tabs, accordion `button aria-expanded`, nội dung hiển thị khi bật giảm chuyển động, tương phản AA.

## 5. Bản đồ thư mục
> Gói 17/12 chỉ chứa `PORTFOLIO/` và `1CRM-LP/phase-04-design-system.md`. Các thư mục LP khác dưới đây không có trong gói; không cần cho việc dựng portfolio.

| Thư mục | Nội dung |
|---|---|
| `PORTFOLIO/` | Portfolio cá nhân (đang làm) |
| `1CRM-LP/` | LP Product 1CRM — bộ tài liệu đầy đủ nhất P01→P07, gốc của design system và quy tắc dev |
| `1HRM-LP/` | LP Use case Nhân sự — benchmark ClickUp/Wrike, LP Công việc & Dự án |
| `1SME-LP/` | LP cho SME — ICP & pain, case pool |
| `1CEO-LP/` | LP cho CEO — wireframe, copy văn phong |
| `1SIGN-LP/`, `1WORK-LP/` | LP Product, dựng trên layout 1WORK + 1CRM |
| `NOCODE-LP/` | LP Capability No-code |
| `1SX-LP/`, `1LOG-LP/` | LP Industry Sản xuất, Logistics & Vận tải (ảnh, review) |

## 6. Lưu ý
- Bản gốc vẫn nằm trong claude.ai Project. Tài liệu mới tạo ở đây **không tự đồng bộ ngược**; nhắc Ngọc tải lên Project nếu cần.
- Lịch sử hội thoại và memory không đi kèm; mọi quyết định quan trọng đã nằm trong các file `PORTFOLIO/`.
