# Portfolio Website — PHASE 02c: HỌC TỪ CLICKUP & MONDAY (ref R8, R9)

**Ngày:** 18/12/2026 · **Phiên bản:** v0.3 (thay v0.2: gỡ đề xuất ở mục 9, chỉ giữ ref R10–R16) · **Trạng thái:** ✅ Ngọc duyệt theo khuyến nghị (18/12): DS v1.4 đã áp, quy trình P-1 → P-4 áp từ S4 vòng 5
**Nguồn:**
- 5 ảnh Ngọc gửi trong chat ngày 18/12. Ảnh chưa lưu thành file; nếu muốn giữ, Ngọc bỏ vào `refs/`. Nội dung 5 ảnh:
  - monday automations flow
  - ClickUp canvas workflow
  - ClickUp stepper + canvas
  - ClickUp "Learning loops" × 2
- Cào trang ngày 18/12, khung 1440, chụp cuộn và đọc style thật (computed style). Các trang đã cào:
  - clickup.com/brain/workflows
  - clickup.com
  - monday.com/features/automations
  - monday.com: CDN ảnh và CSS bị chặn, nên trang hiện ra không có style và không dùng được.

**Ảnh lưu trong `refs/crawl-1812/`:**
- `R8-clickup-workflows-sheet.jpg`
- `R8-clickup-home-sheet.jpg`
- `R9-monday-automations-sheet.jpg`
- 3 ảnh cắt cận: `R8-clickup-workflows-03|04|06.jpg`

**Bảng đề xuất trực quan:**
- Trang: `wireframe/ds-v14.html`
- Ảnh: `wireframe/ds-v14/ds-v14-1440.png`

---

## 1. Thêm vào bảng ref (`phase-02b`)

| Mã | Site | Hướng | Mượn | Không mượn |
|---|---|---|---|---|
| R8 | ClickUp · clickup.com/brain/workflows, clickup.com | Canvas quy trình | Node card 3 tầng, đường nối mảnh góc bo, người phụ trách gắn vào node, cột bước bên trái kèm canvas sáng/mờ theo bước, vòng lặp có chấm chạy, hàng số liệu kẻ mảnh | Nền tối toàn trang (G1), quầng neon nhiều màu, font Plus Jakarta Sans / Sometype Mono |
| R9 | monday · monday.com/features/automations | Canvas sáng | Node trắng viền 1px trên nền trắng, nhãn Yes/No viền mảnh, gradient cầu vồng **chỉ** ở viền node đặc biệt, nét đứt + nút "+" cho bước chờ | Font Poppins, nút tím #6161FF |

## 2. Số đo thật (computed style)

| | ClickUp workflows | ClickUp home | monday automations |
|---|---|---|---|
| Font | Plus Jakarta Sans (tiêu đề) · Inter (UI) · **Sometype Mono** (nhãn nhỏ) | Plus Jakarta Sans · Inter · Sometype Mono | Poppins |
| H1 | 68px / 700 / **−2.72px** (−0.04em) / lh 1.04 | 60px / 700 / −2.1px | 36px / 400 |
| H2 | 48px / 650 / −1.68px (−0.035em) / lh 1.15 | 48px / 650 / −1.68px | 28px / 400 |
| H3 | 30px / 700 / −0.9px | 26px / 650 / −0.91px | — |
| Bo góc | 4 · 7 · 8 · 10 · 12 · pill (node 10–12) | 12 (nhiều nhất) · 9 · 6 · 8 · 16 | 4 · 8 · 40 (nút) |
| Bóng | node: 0 1px 2px + 0 10px 28px (trên nền tối) | 0 1px 3px rgba(0,0,0,.1), nhiều lớp mỏng | 0 2px 20px rgba(0,0,0,.1) |
| Viền | 1px trắng 16% (trên nền tối) | 1px #E8E8E8 | 1px #F5F6F8 |
| Chuyển động | 0.2–0.25s cubic-bezier(.4,0,.2,1) · 0.64s (.77,0,.175,1) cho canvas | 0.45s cubic-bezier(.33,1,.68,1) | 0.1–0.3s ease |
| Nền | #19191B, #000 · lưới chấm `radial-gradient(rgba(255,255,255,.07) 1px, transparent)` | trắng + xám #E9EBF0 | trắng, tím nhạt #F0F3FF |
| Gradient | conic xanh → hồng → cam: chỉ ở viền / logo / 1 số lớn | như bên trái | không có |

## 3. Nhận xét: vì sao các bản S4 trước chưa đạt

1. **Kể bằng chữ, trang trí bằng màu.** Các vòng 1–4 vẫn giữ một khuôn: số tròn → đoạn văn → danh sách, chỉ đổi bố cục và tô màu. ClickUp và monday không kể quy trình bằng đoạn văn. Họ dựng **giao diện giả lập**: thẻ node, đường nối, người phụ trách, đầu ra. Người xem hiểu "đây là quy trình" trước khi đọc chữ.
2. **Màu dùng làm trang trí.** 5 màu pastel trên 5 bước không mang nghĩa (G-R7 cũng đã nói N1–N5 chỉ dành cho nhóm năng lực). Ở cả hai site, phần khung gần như đơn sắc; màu chỉ báo **trạng thái** (đang chạy, xong) hoặc một điểm nhấn duy nhất (viền node AI của monday, số "4" của ClickUp).
3. **Chữ cùng một tầng.** Tên bước và mô tả đều là chữ thường cùng màu xám, nên đọc thấy dày. Thẻ node của ClickUp có 3 tầng rõ: **nhãn loại** 11px in hoa → **tên** đậm → **mô tả** xám ngắn.
4. **Khoảng trắng.** Hai site dồn phần "dày" vào trong một khung có viền (canvas). Tiêu đề section đứng riêng với ít chữ và nhiều khoảng trống.

## 4. Nguyên tắc rút ra (đề xuất ghi vào DS)

| Mã | Nguyên tắc |
|---|---|
| NT-1 | **Nền đơn sắc, màu là tín hiệu.** Khung, chữ và đường nối dùng mực và xám. Mỗi khung nhìn tối đa một điểm màu, dùng cho trạng thái hoặc nhóm năng lực |
| NT-2 | **Cho xem "sản phẩm", bớt kể.** Nội dung có dạng quy trình hoặc hệ thống thì dựng giao diện giả lập (canvas, node), không dùng đoạn văn hoặc cột chữ |
| NT-3 | **Thẻ UI 3 tầng:** nhãn 11px in hoa, giãn chữ .08em → tên 15px/600 → mô tả 13px xám. Bo 12, viền 1px, bóng rất nhẹ |
| NT-4 | **Đường mảnh, góc bo.** Nét 1,5px xám, góc gập bo 10px. Nét đứt cho bước chờ và đầu ra. Không dùng gradient cho đường nối |
| NT-5 | **Chuyển động kể trạng thái.** Một chấm chạy dọc đường nối, node đang chạy sáng lên, các node khác mờ đi. Chuyển động phải có nghĩa và chỉ chạy một lần (giữ quy tắc 4 của `phase-02b`) |
| NT-6 | **Phần dày nằm trong khung.** Tiêu đề và sub ngắn đứng ngoài khung; chi tiết nằm trong canvas có viền |

## 5. Review các phần đã làm theo nguyên tắc mới

| Phần | Đánh giá | Đề xuất |
|---|---|---|
| S1 Hero ✅ | Đã hợp NT-1 và NT-6: chữ "Marketing" lớn trên nền gần trắng, màu chỉ ở gạch `--sig`. Khối avatar gradient bên trái vẫn trống vì đang chờ ảnh | **Giữ nguyên.** Còn mở: ảnh chân dung thật |
| S3 Dự án ✅ | Hợp NT-2: thẻ có ảnh mock UI (cửa sổ, điện thoại). Màu thương hiệu chỉ nằm trong vùng ảnh, đúng G-R7 | **Giữ nguyên.** Tuỳ chọn R-S3-1 (nhỏ): thanh 3 chấm cửa sổ của thẻ ★ đổi theo C-CANVAS để đồng bộ với S4. Làm khi dựng xong S4 |
| Mốc R ✅ | Token, nền xen kẽ và cỡ chữ vẫn đúng | G-D9: bỏ `--sig` khỏi đường nối S4. G5 còn 2 chỗ dùng `--sig`: gạch chân Hero và thanh đọc trang case |
| S4 Cách làm ⏳ | Bản A trong `src` vi phạm NT-1 (5 màu), NT-3 (chữ một tầng) và NT-6 (5 cột chữ trải trên nền) | **Làm lại** S-a theo hướng canvas sáng, xem mục 7 |
| Quy trình vòng S | 5 vòng S4 đều chỉ đổi bố cục và màu của cùng một khuôn chữ, chưa đổi **hình thức thể hiện** | Đề xuất P-1 → P-4 ở mục 6 |

## 6. Đề xuất chỉnh quy trình vòng S (Q-D4)

| Mã | Đề xuất |
|---|---|
| P-1 | Mỗi lần S-a phải có ít nhất **1 phương án đổi hình thức thể hiện** (ví dụ: chữ → giao diện giả lập, danh sách → bảng), không chỉ đổi bố cục |
| P-2 | Mỗi phương án ghi rõ **"điểm màu duy nhất"** của section: là gì, nằm ở đâu và vì sao (NT-1) |
| P-3 | Ảnh phương án đặt **cạnh ảnh ref** (ghép 1 ảnh), để Ngọc so trực tiếp thay vì phải nhớ ref |
| P-4 | Chụp thêm **ảnh ngữ cảnh** (section trước + section này + section sau) để soát nhịp trang, không chỉ chụp riêng một section |

## 7. Định hướng các phần tiếp theo (chưa vẽ, chờ duyệt DS)

| Phần | Hướng | Hiệu ứng chính (1 cái, chạy 1 lần) | Không lặp |
|---|---|---|---|
| **S4 Cách làm** | Canvas sáng (C-CANVAS) với 5 C-NODE, đường nối C-WIRE; "Ví dụ" thành thẻ đầu ra C-OUT treo dưới node; nét chấm vòng lặp từ 05 về 01. S-a dự kiến 3 phương án: **(a)** canvas ngang 5 node · **(b)** cột bước bên trái + canvas bên phải, sáng/mờ theo cuộn (R8) · **(c)** canvas gọn kèm vòng lặp, bên trái là mô tả | Chấm chạy dọc đường nối, node lần lượt sáng | S3 dùng thẻ ảnh và số đếm, không trùng |
| **S5 Năng lực** | Nơi màu N1–N5 có nghĩa nhất (G-R7). Hai hướng: **(a)** lưới kẻ mảnh 5 ô, mỗi ô một nhóm (lưới tính năng của ClickUp home) · **(b)** tab theo nhóm năng lực, mỗi tab có ví dụ + dự án liên quan (khối "AI solutions for every team" của ClickUp) | Đổi tab hoặc ô nổi lên | Không dùng canvas/node (đã dùng ở S4) |
| **S7 Về tôi** | Ảnh chân dung + 4 nguyên tắc; kinh nghiệm và học vấn dạng **hàng kẻ mảnh** có nhãn nhỏ in hoa (hàng số liệu "384% · $3.9M" của ClickUp, R4 Attio) | Ảnh trượt lên một lần | — |
| **S8 Liên hệ** | **Khung bo lớn** (như khối "Want us to set it all up?" của ClickUp): tiêu đề bên trái, nút email bên phải, nền trắng trên nền trang | Không có (section ngắn) | — |
| **Trang case** | C5 Cách làm **dùng lại C-NODE/C-CANVAS của S4** để nối trang chủ với trang case. Đây là lý do nên đưa các component này vào `02-components.css` thay vì để riêng trong S4. C2 Tóm tắt dùng hàng số kẻ mảnh như S7 | Thanh đọc `--sig` (đã có trong G5) | — |

## 8. Không áp dụng
- Nền tối toàn section hoặc canvas tối: xung đột G1, xem Q-D2 trong `phase-05c` mục 10.
- Neon và quầng nhiều màu sau canvas: trái NT-1.
- Tiêu đề sans đậm giãn chữ âm mạnh (−0.04em): giữ Newsreader cho H1/H2/H3 của section (D-L1). Chỉ phần chữ **trong component UI** chuyển sang Be Vietnam Pro (G-D12).


---

## 9. BỔ SUNG 18/12: 7 TRANG NGỌC GỬI THÊM (ưu tiên: hiệu ứng Lenis, phối màu Feral) · chỉ ghi ref, chưa đề xuất

**Đã mở mạng cho 7 trang** (Ngọc duyệt trên thẻ quyền). Cào ở khung 1440; ảnh lưu `refs/crawl-1812/R10…R16-*.jpg`. Trang Feral thiếu font (api.fontshare.com bị chặn), các trang còn lại tải đủ.

| Mã | Site | Thấy gì | Mượn | Không mượn |
|---|---|---|---|---|
| **R10** | Feral · feralui.dev/gradients | Công cụ tạo gradient. Mỗi preset có 4 điểm màu (lấy từ mã JS của trang). Ví dụ: Opal #F6F9FF · #9BE0E8 · #C4B5F7 · #F8B8D9; Iridescent cloud #EAF4FC · #1E50A2 · #F09199 · #895B8A; Mint ice #F2FDF9 · #A8F0DC · #52CBB0 · #147A5F. Kiểu FLOW là lưới gradient WebGL, có hạt nhiễu (grain 5–8) | **Cách phối:** 1 màu gần trắng + 1 nhạt + 1 vừa (+ 1 đậm làm neo); các sắc **liền nhau trên vòng màu**, tối đa 3 sắc; có hạt nhiễu để nền không phẳng | WebGL (nặng, khó làm bản tĩnh); các bảng màu đậm như Midnight bloom |
| **R11** | Lenis · lenis.dev | Cuộn mượt toàn trang. Tiêu đề "Why smooth scroll?" **ghim** (`sticky; top: 33%`, khung cha 2.759px), các đoạn chữ trôi qua. Dải showcase **cuộn dọc → trượt ngang** (khung ghim cao 100vh trong khung cha 6.480px). Có thanh tiến độ mảnh dưới menu. Nền đen, font Anton / Panchang | Thư viện Lenis (MIT, 22 KB, nén ~6 KB). Ghim tiêu đề, nội dung đổi theo vị trí cuộn. Trượt ngang khi cuộn (cân nhắc cho trang case) | Nền đen (G1), font chữ khối |
| R12 | tabOS · tabos.cloud | Nền xám xanh rất nhạt có lưới mờ. Ảnh mock sản phẩm có **viền gradient dày** hồng → tím → xanh. Hàng tính năng: mock bên trái, chữ + 3 ô icon bên phải. Bento kẻ mảnh, mỗi ô có mock nhỏ | **Màu nằm ở khung bao, bên trong đơn sắc**. Bento có mock nhỏ cho S5 | Gradient tím đậm |
| R13 | Robbie Tilton · Compositor | Trắng, tối giản kiểu Apple. Hero là các cửa sổ app bay quanh ảnh chính. Danh sách công cụ: icon + chữ trên hàng kẻ mảnh, cạnh ảnh tràn lề | Danh sách công cụ kẻ mảnh có icon (S5 "công cụ", S7 kinh nghiệm) | Ảnh tối |
| R14 | quynh.moe | Portfolio một màn hình, 2 panel bo góc trên nền ngà. Chữ nhỏ mono in hoa. Đồng hồ có quạt số. Ảnh dự án **xếp chồng thành cọc**, tự đổi | Cọc ảnh xếp chồng (ảnh dự án ở trang case); nhãn mono nhỏ (ủng hộ phương án E2 ở Q-D1) | Bố cục 1 màn hình |
| R15 | Sweet House · grwhret.housesweetoria.uk | Tiếng Việt, phong cách kawaii hồng: sticker, ren, băng dính washi, giấy xếp lớp | Chỉ mượn ý **thẻ giấy có lớp lệch phía sau** hoặc góc băng dính cho ảnh chân dung S7, nếu Ngọc muốn thêm cá tính | Toàn bộ phong cách (lệch hướng portfolio Product / Growth) |
| R16 | Yogi Suria · ysuriadesign.co | Phim 3D WebGL theo chương. Bộ đếm "01 / 06", **mục lục chương bên phải** sáng theo vị trí, nhãn "01 —— Chapter", tiêu đề mảnh lớn góc trái dưới | **Bộ đếm + mục lục chương** cho trang case (C1 → C9) và phần ghim S4 ("03 / 05") | 3D, âm thanh, nền tối |

### 9a. Ghi chú quan sát (18/12, không đề xuất)
- **Đo độ sáng (OKLCH) của 12 preset Feral:** mỗi bảng trải dài độ sáng. Ví dụ Opal L 0.98 → 0.86 → 0.81 → 0.85; Lagoon L 0.97 → 0.84 → 0.64 → 0.41. Năm màu `-mid` của mình đều nằm quanh L 0.76–0.83, độ đậm C 0.10–0.14, và trải khắp vòng màu (sắc 106° → 349°). Ảnh so sánh: `refs/crawl-1812/R10-feral-palettes.png`.
- **Midnight bloom** bắt đầu bằng #12142E, gần như trùng mực #12152B của mình.
- **Lenis:** easing chủ đạo của trang là `cubic-bezier(0.19, 1, 0.22, 1)` (expo out, 0.6–2s). Có video cuộn ở `R11-lenis-scroll.webm`, các khung hình tách ở `R11-lenis-scroll-frames.jpg`.
- **Yogi Suria:** trang chặn bằng màn "Enter with sound / muted". Đã vào được và chụp 5 khung (`R16-ysuria-sheet.jpg`). Các nhãn chú thích ("Branding", "3D") gắn vào cảnh bằng nét mảnh, giống C-PILL. Easing `cubic-bezier(0.2, 0.7, 0.1, 1)`.
- **quynh.moe:** nền ngà #FEF3EE / #E6E1DF, chữ #1A0902, một điểm cam #FF5610. Nhãn dùng JetBrains Mono (325 phần tử). Ảnh: `R14-quynh-00.jpg`.
