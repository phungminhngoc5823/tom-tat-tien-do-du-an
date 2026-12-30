# Portfolio Website — PHASE 05b: LAYOUT SPEC

**Ngày:** 17/12/2026 · **Phiên bản:** v0.2 (thay v0.1: bỏ nút Tải CV, 17/12) · **Trạng thái:** Mới có header, footer và component nền (L5). Layout từng section ghi vào đây khi Ngọc ghi "Duyệt {id}" ở vòng S.
**Nguyên tắc:** layout theo nội dung, không theo khuôn. Chỉ thành phần nhỏ dùng chung (mục 2); layout của section để trong file section. Hai section liền nhau không cùng pattern.

## 1. Thứ tự trang chủ
| # | id / anchor | Section | Trạng thái | Layout đã chốt |
|---|---|---|---|---|
| S0 | `header` | Header | Dựng L5, chờ duyệt | Mục 3 |
| S1 | `hero` | Hero | ✅ Duyệt 17/12 | A1p · mục 4b |
| S3 | `du-an` | Dự án | ✅ **Duyệt 18/12** (bản chốt flow D-F2 + sửa vòng 1, 2) | mục 6f (6–6e là lịch sử) |
| S4 | `cach-lam` | Cách làm | ✅ Duyệt 19/12 (A4 canvas + màu/decor, tiêu đề căn giữa ≥ 1024) | mục 7–7i |
| S5 | `nang-luc` | Năng lực | ✅ Duyệt 19/12 | D2 ma trận sống · mục 8 |
| S7 | `ve-toi` | Về tôi | ✅ Duyệt 19/12 | AC1 v5b · mục 9–9f |
| S8 | `lien-he` | Liên hệ | ✅ Duyệt 21/12 (D lá thư như đang dựng) | mục 10b–10c, 10e (10d là lịch sử) |
| S9 | `footer` | Footer | Dựng L5, chờ duyệt | Mục 3 |

## 2. Component (dùng chung, trong `src/css/02-components.css`)
| Mã | Tên | Biến thể | Quy tắc |
|---|---|---|---|
| C-BTN | Nút | `btn--primary` (nền mực, chữ trắng) · `btn--secondary` (viền mực 1.5px) · `btn--sm` (cao 40) · `btn--block` | Viên thuốc, cao 52 (mobile 48), chữ 16/600. Mỗi màn hình tối đa 1 nút đặc |
| C-LINK | Link chữ | — | Mực, 600, gạch chân 1.5px cách 4px; hover dày 2px |
| C-LANG | Công tắc VI \| EN | — | 2 nút `aria-pressed`, ngôn ngữ đang chọn gạch chân 2px; vùng chạm ≥ 36px |
| C-ICON | Icon Lucide | `icon` 1.25em · `icon--sm` 1em | Sprite `src/icons/sprite.svg`; thêm icon vào `icons.txt` rồi chạy `tools/make_sprite.py` |
| C-FIELD | Nhãn trường | `field-label` | Mục tiêu · Phạm vi · Kết quả: 12/600, chữ hoa, giãn .06em, màu ink-600. Thêm 18/12 (S3) |
| C-FRAME | Khung ảnh UI | `frame--desktop` 16:10 · `frame--mobile` 9:19.5 · `frame__ph` khung giữ chỗ sọc | Nền trắng, bo `--r-md` (mobile `--r-lg` + viền trắng 4px), bóng `--shadow-md`; ảnh `object-fit: cover` neo trên. Thêm 18/12 (S3) |

| C-TAG | Tag năng lực | `tags` (hàng) · `tag[data-n=1…5]` · `tags__end` (tag cuối + năm, không tách) · `tags__year` | Chữ 12/600 + chấm 6px màu `-mid` N1–N5. Thêm 18/12 (Mốc R, G-R5). Dùng: tag S3, S5 |
| C-STAT | Số liệu | `stats` (hàng, `--stats-cols`) · `stat` · `stat__num` · `stat__cap` | Số Newsreader 40–64px + chú thích 15px; < 768 thành dòng (số trái). Thêm 18/12 (G-R6). Dùng: S3 ★, trang case |
| — | Nền xen kẽ | `.section--alt` (`01-base.css`) | S4, S7 (G-R1) |

Sẽ thêm khi section cần: nhãn số liệu 🟢/🔵 (trang case; trang chủ không gắn nhãn, Q-R6).

## 3. Header & footer (L5)
| | Desktop ≥ 1024 | Tablet + mobile < 1024 |
|---|---|---|
| Header | Dính trên cùng, cao 72, nền trắng 92% + blur; khi cuộn hiện viền + bóng nhẹ. Trái: tên (Newsreader 22). Phải: 4 anchor (pill xám khi hover / đang xem), VI \| EN, nút "Liên hệ" viền dẫn tới S8 (nền xám nhạt khi đang xem S8) | Cao 64. Tên + VI \| EN + nút menu. Ngăn kéo: 4 link Newsreader 22 có kẻ dòng + nút "Liên hệ" đặc rộng hết khung. Đóng bằng Esc, bấm link, hoặc khi màn hình rộng ra ≥ 1024 |
| Footer | Nền `alt`, viền trên. Một dòng chia 2 cụm: trái "tên · email", phải "© 2026" (đã bỏ dòng "Tự viết, tự thiết kế và dựng cùng AI.") | Xếp dọc: tên / email / © 2026, ẩn dấu "·" |

## 4. S1 Hero · S-a v2 (17/12 chiều, chờ Ngọc chọn)
Thay bản S-a 17/12 sáng (chữ lớn "Product Marketing"). Copy đổi: chữ lớn **"Marketing"** + dòng vai trò **"Product · Brand · Growth · Strategy"** đặt giữa chữ lớn và đoạn giới thiệu.
Wireframe: `wireframe/hero.html?opt=a1|a2|b|c` (dựng bằng `tools/build_wireframe.py hero`). Ảnh: `wireframe/s1/s1-hero-1440.png`, `s1-hero-375.png`.
Cỡ chữ lớn tính theo bề rộng khung chứa: "Marketing" ≈ 4,43 em, nên 22cqi lấp gần đầy khung; có trần riêng cho từng bố cục.

| | A1 · Chữ khổng lồ, vai trò chữ thường | A2 · Chữ khổng lồ, vai trò dạng tag | B · Chia đôi, vai trò chữ thường | C · Cột giữa, vai trò dạng tag |
|---|---|---|---|---|
| Chữ lớn 1440 / 375 | 234px (86% bề ngang khung) / 73px | như A1 | 146px (lấp cột chữ 7/12) / 73px | 160px / 73px |
| Dòng vai trò | Chữ 18px đậm vừa, "·" xám, dưới gạch gradient | 4 tag viền mảnh, "·" xám giữa các tag | Chữ 18px, dưới gạch chân gradient | 4 tag căn giữa, dưới gạch gradient ngắn |
| Nút "Xem dự án" (đáy nút / mép màn đầu) | 1440: 815/900 ✅ · 375: 630/812 ✅ | 1440: 818/900 ✅ · 375: 632/812 ✅ | 1440: 717/900 ✅ · 375: 606/812 ✅ | 1440: 845/900 ✅ · 375: 728/812 ✅ |
| Cỡ phụ | 1280×800 ✅ · 1024×768 ❌ · 320×640 ❌ | 1280×800 ✅ · 1024×768 ❌ · 320×640 ❌ | 1280×800 ✅ · 1024×768 ✅ · 320×640 ❌ (lố 7px) | 1280×800 ❌ · 1024×768 ❌ · 320×640 ❌ |
| Điểm mạnh | "Marketing" là điểm nhấn tuyệt đối; dòng vai trò đọc liền như phụ đề | Bốn vai trò thành bốn "nhãn" rõ, dễ quét; nhịp hình học hơn | Gọn nhất, nút cao nhất trong màn đầu; chữ lớn vẫn rất lớn trong cột | Cân, thân thiện; tag căn giữa làm cột chữ có điểm tựa |
| Rủi ro | Dòng vai trò nhỏ so với chữ khổng lồ, dễ bị lướt qua; cột trái dưới vẫn trống ở desktop | Tag dễ bị hiểu là nút bấm (nên không có hover); ở 320 tag xuống 2 hàng | Khi chưa có ảnh, khối placeholder chiếm 40% màn đầu; mobile Hero cao gần 900px | Cao nhất trong 4 biến thể (ảnh tròn trên cùng); trượt khỏi màn đầu ở laptop 1280×800 |
| Ảnh hưởng S3 | Dùng được cả bento (a) lẫn hàng xen kẽ (b) | như A1 | Tránh hàng xen kẽ ảnh – meta (b) | S3 nên căn trái |

**Lấp khoảng trống bên phải A1 (17/12, theo câu hỏi của Ngọc):** thêm 2 biến thể, ảnh `wireframe/s1/s1-hero-a1-fill-1440.png`, `-375.png`.
- **A1x · chữ lấp đủ ngang:** "Marketing" 264px (97% bề ngang) ở màn cao ≥ 860px; màn thấp hơn mới thu theo chiều cao. Nút 842/900 ✅ · 1280×800: 785/800 ✅ · 375: 630/812 ✅.
- **A1y · A1x + ảnh tròn 112px lên góc phải**, ngang hàng badge + lời chào (lời chào bỏ ảnh nhỏ). Nút 842/900 ✅ · 1280×800: 785/800 ✅ · 375: 604/812 ✅.
- Còn một khoảng trống: góc dưới bên trái (cạnh đoạn giới thiệu, dưới dòng vai trò). Có thể chuyển dòng vai trò xuống cột trái, ngang hàng đoạn giới thiệu, nếu Ngọc muốn.
- Sửa cách chụp: ảnh toàn Hero trước đây chụp với khung nhìn kéo cao nên trần theo chiều cao không có tác dụng; ảnh A1/A2 lần giao trước vì vậy trông lấp ngang hơn thực tế. Đã chụp lại đúng 1440×900.

**Đánh đổi ở A:** cỡ chữ lớn có trần 26svh (theo chiều cao màn hình) để nút còn trong màn đầu ở laptop 1280×800. Nếu bỏ trần này, "Marketing" lấp đủ 100% bề ngang ở 1440 (≈ 264px) nhưng nút ở 1280×800 rơi ra ngoài.

### 4a. Lấp ô trống của A1 (17/12 chiều, góp ý Ngọc)
Ô trống: dưới dòng vai trò, bên trái đoạn giới thiệu (khoảng 470 × 200px ở 1440). Ảnh: `wireframe/s1/s1-hero-a1-1440.png`, `s1-hero-a1-375.png`.

| Biến thể | Cách lấp | Nút 1440 / 375 | Ghi chú |
|---|---|---|---|
| A1x | Bỏ trần chiều cao ở màn ≥ 860px cao: "Marketing" lấp 100% ngang (264px) | 842/900 · 630/812 | Chỉ lấp chỗ dư bên phải chữ lớn; ô trống dưới vẫn còn. (Có sẵn trong file nguồn, không do Claude Code thêm) |
| A1y | A1x + ảnh tròn 112px ở góc phải, ngang lời chào | 842/900 · 604/812 | Lấp góc trên phải; ô trống dưới vẫn còn. (Có sẵn trong file nguồn) |
| A1p | A1x + ảnh chân dung vuông bo 28, 220px, đặt vào ô trống; mobile quay về ảnh tròn nhỏ cạnh lời chào | 833/900 · 630/812 | Lấp đúng ô trống, thêm cảm giác "người thật" mà A thiếu. Khi chưa có ảnh là khối gradient |
| A1r | A1x + dòng vai trò dời vào ô trống, ngang hàng dòng đầu đoạn giới thiệu (kiểu chú thích · thân bài) | 797/900 · 642/812 | Hero thấp nhất, nút cao nhất. Dưới dòng vai trò vẫn còn khoảng trắng nhưng đọc như bố cục tạp chí |

### 4b. S1 Hero · CHỐT (Ngọc duyệt 17/12; sửa 18/12: vừa một màn đầu, xem cuối mục)
| Thành phần | Desktop ≥ 1024 | < 1024 |
|---|---|---|
| Bố cục | Badge → lời chào → "Marketing" lấp ngang khung → gạch gradient → dòng vai trò → hàng 5/7: ảnh vuông 220px bo 28 (trái) · đoạn giới thiệu + nút (phải) | Xếp dọc; ảnh tròn 56px (44px < 768) cạnh lời chào; khối ảnh lớn ẩn |
| Chữ lớn | Newsreader 500, `min(22cqi, 16.5rem)`, màn cao < 860px thêm trần 26svh; line-height .9 | 375: 73px |
| H1 | Lời chào + "Marketing" (section `aria-labelledby` H1) | |
| Màu | Chữ mực; vai trò màu mực (màu họ năng lực để dành S5); gạch gradient `--sig` (1/3 chỗ dùng gradient); badge chấm `--c-status-ok` | |
| Nền | Vệt sáng radial N2-50 góc phải trên + N5-50 phải dưới, mask mờ mép trên/dưới | Vệt rộng hơn, lệch phải |
| Hiệu ứng chính | Vào trang, chạy một lần ~1,9s: badge, lời chào → "Marketing" hiện từng chữ cái (mờ → rõ) → gạch vẽ từ trái → vai trò lần lượt → ảnh, đoạn, nút. Không JS / giảm chuyển động: tĩnh, hiện ngay | |
| Nút trong màn đầu | 1440×900 ✅ · 1280×800 ✅ · 1024×768 ✅ (sát) | 375×812 ✅ · 320×640 ❌ (chấp nhận) |
| File | `src/sections/hero.html`, `hero.css`, `hero.js` | |

## 5. Lựa chọn ref theo section (quy tắc 17/12, xem `phase-02b-design-refs.md`)
Mỗi section: 2–3 ref, mượn gì / bỏ gì, hiệu ứng chính (tối đa 1, chạy một lần, có bản tĩnh), phương án khuyến nghị.

| Section | Ref chọn | Mượn | Bỏ | Hiệu ứng chính (1, chạy một lần) | Khuyến nghị / chốt | Trạng thái |
|---|---|---|---|---|---|---|
| S0 Header | — | — | Nav co thành viên thuốc (R1, R5): không áp | Không | — | ✅ Duyệt trước khi có ref |
| S1 Hero | R7 · R1 · R4 (đối chiếu ngược: layout A1p chọn trước khi có ref) | R7: ý chữ lớn ghép lại khi tải · R1: chữ tiêu đề serif lớn kiểu biên tập · R4: nền hero gradient tím rất nhạt (→ vệt sáng tím → xanh rất nhạt góc phải) | R7: nền tối, pixel art · R1: mock app, nền ngà · R4: mock nhiều cửa sổ | "Marketing" hiện từng chữ cái + gạch gradient vẽ ra (một chuỗi, ~1,9s) | A1p (Ngọc chốt) | ✅ Duyệt 17/12 |
| S3 Dự án | v3 (Ngọc 18/12: "mix A–F ra 2–3 PA tối ưu"): lai từ v1 (R3 · R5 · R4) và v2 (ClickUp · CleverTap · LP 1Office). Bản cũ: `wireframe/du-an-v1.html` (A·B·C), `du-an-v2.html` (D·E·F) | **G** = A (card ★ + ảnh LP + dải 3 số, R3/R5) + F (3 hàng gập, R4) + E (Phạm vi gập). **H** = F (danh sách hiện Kết quả) + D (khung chi tiết một dự án, ClickUp). **I** = A (bento) + E (Kết quả là điểm nhấn, CleverTap) + F (chi tiết gập) | Như v1, v2; thêm: H bỏ tab ngang của D (giấu kết quả) | **G:** 3 số dự án ★ đếm lên một lần · **H:** đổi khung chi tiết mờ dần lên (theo thao tác) · **I:** số lớn mỗi ô đếm lên một lần | **G** đã dựng (18/12); Ngọc thấy chưa đẹp → thử ghim cuộn P1–P3 (mục 6d) → thử tách 4 section A/B (mục 6e) → rà flow (`phase-05d`) → **chốt D-F2: một section, 1 thẻ lớn + 3 thẻ có ảnh** (mục 6f). Ref: R3 bento + R5 số lớn (từ A/G), ảnh tạm từ bản tách B, thẻ có ảnh kiểu ClickUp/LP 1Office. Hiệu ứng chính: số Kết quả đếm lên một lần | ✅ duyệt 18/12 |
| S4 Cách làm | **LP 1Office Workflow** (đường nối ngang, ML S4) · **R4** Attio (lưới kẻ mảnh) + Catherine O'Brien Process (`phase-02`, cột Ví dụ như bằng chứng) · **R1** Granola (khung ghim khi cuộn) | A: 5 cột nối bằng gạch `--sig` (chỗ thứ 2 trong 3 chỗ G5), nút số 01–05 · B: bảng 5 hàng × Bước / Nội dung / Ví dụ, kẻ mảnh, số lớn Newsreader · C: cột trái ghim (H2 + mục lục 5 bước + đường tiến độ), cột phải 5 khối cao | R1: icon nét tay (chưa có bộ icon, không tự vẽ), mock app · R4: mock cửa sổ, ô ↗ · 1O Workflow: ảnh và chip đầu ra mỗi bước (copy mỏng hơn) · Không dùng thẻ, không đếm số (S3 đã dùng) | **A:** gạch nối vẽ từ trái sang, 5 nút hiện lần lượt (1,4s) · **B:** đường kẻ từng hàng vẽ từ trái sang, chữ hiện theo hàng · **C:** mục lục đánh dấu bước đang đọc, đường tiến độ đầy theo cuộn (theo vị trí cuộn, không phải chạy một lần) | **A khuyến nghị** | ✅ Ngọc chọn A (18/12) → làm lại 7g–7h → ✅ chọn **A4** (18/12) · ✅ Duyệt bản dựng 19/12 |
| S5 Năng lực | **R4** Attio + **R13** Compositor (lưới, danh sách kẻ mảnh) · **R8** ClickUp home (tab theo đội) · **R5** Jitter + **R10** Feral (khối bo lớn, bảng màu pastel) | **A:** ma trận 5 năng lực × 4 dự án, kẻ mảnh, chấm màu N ở ô có liên hệ · **B:** tab dọc 5 nhóm, bảng bên phải tô `-50` của nhóm, số lớn mờ · **C:** 5 dải màu xếp ngang, dải đang mở rộng ra, dải đóng hiện tên dọc | R4/R13: mock cửa sổ, ảnh · R8: nền tối, ảnh minh hoạ AI · R5: motion tự chạy · R10: mesh có hạt nhiễu · Không dùng canvas/node (S4 đã dùng), không lưới thẻ (S3) | **A:** chấm hiện lần lượt từng hàng (~1s, một lần) · **B:** bảng mờ dần lên khi đổi tab (theo thao tác) · **C:** dải giãn ra khi rê chuột/bấm (theo thao tác) | v1: A khuyến nghị (mục 8). Ngọc: "A cx ok nhưng còn gì thú vị hơn k?" → v2 D/E/F (mục 8b) → ✅ Ngọc chọn **D** (19/12), tinh chỉnh v3: D2 cột đầy đủ / D3 cột thu gọn × 3 cách phối màu (mục 8c) → ✅ Ngọc chốt **D2 pastel** (19/12), đã dựng vào src (mục 8d) | ✅ Duyệt 19/12 |
| S7 Về tôi | **R1** Granola + **R15** Sweet House (bài viết, thẻ giấy) · **R4** Attio + **R8** ClickUp (kẻ mảnh, hàng số lớn) · **R12** tabOS (thẻ giao diện) | **A:** 2 cột, thẻ ảnh giấy lệch lớp (dính khi cuộn) + giới thiệu serif lớn + 4 nguyên tắc 2×2 + dòng thời gian dọc · **B:** biểu đồ thời gian 2021–2026 (thanh theo tháng thật), chứng chỉ thành 3 số lớn, 4 nguyên tắc thành hàng chữ lớn · **C:** cửa sổ hồ sơ: cột trái ảnh tròn + tên + chứng chỉ, cột phải giới thiệu, nguyên tắc dạng checklist, kinh nghiệm dạng nhật ký | R1: mock app, nền ngà · R15: phong cách kawaii, ren, washi · R4/R8: nền tối, mock · R12: viền gradient (`--sig` chỉ 3 chỗ) · Không dùng màu N1–N5 (G-R7), không bảng kẻ có chấm (S5 vừa dùng) | **A:** thẻ ảnh trượt lên + xoay về một lần · **B:** vạch thời gian quét 2021 → 2026, thanh hiện theo vạch (1,6s, một lần) · **C:** cửa sổ nổi lên một lần | v1: B khuyến nghị (mục 9) · Ngọc: "mix A C" → v2 **AC1 khuyến nghị** (mục 9b) · Ngọc chọn AC1 → v3 → v4 → **v5b** (mục 9c–9f) | ✅ Duyệt 19/12 |
| S8 Liên hệ | **R13** Compositor + **R10** Feral (lời mời căn giữa, quầng) · **R4** Attio + R13 (kẻ mảnh, danh sách) · **R1** Granola + **R16** Yogi Suria (serif rất lớn, dòng meta) | **A:** H2 lớn căn giữa + sub + nút, quầng pastel phía sau, accordion kẻ mảnh · **B:** chia đôi: trái H2 + 4 chip vai trò (màu như Hero) + nút; phải ghi chú "Về số liệu" mở sẵn · **C:** áp phích: chấm xanh "đang tìm" + đường kẻ, H2 cỡ display 2 dòng (dòng 2 nghiêng, thụt), sub trái + nút phải, accordion toàn bề ngang | R13: ảnh, 2 nút · R10: mesh nhiễu · R4: nền tối/mock · R1: mock app · R16: nền tối 3D · Không khung cửa sổ/thẻ ảnh (S7 vừa dùng) · Không `--sig` | **A:** quầng nở một lần · **B:** 3 dòng ghi chú kẻ vạch + hiện lần lượt · **C:** 2 dòng chữ trồi lên khỏi mặt nạ + đường kẻ chạy, một lần | v1: C khuyến nghị (mục 10) · Ngọc: "nhạt nhẽo quá" → v2 D/E/F, E khuyến nghị (mục 10b) · Ngọc chọn D, bỏ "Về số liệu" (mục 10c) · Ngọc: D "giả trân" → v3 G/H/I, G khuyến nghị (mục 10d) · **21/12 Ngọc duyệt D như đang dựng** (mục 10e) | ✅ Duyệt 21/12 |
| Trang case (case 1 trước, làm khung cho case 2–4) | **R16** Yogi Suria (bộ đếm + mục lục chương) + **R1** Granola (serif biên tập, khung ghim khi cuộn) + **R4** Attio (kẻ mảnh) · **R3** Clay + **R12** tabOS + **R5** Jitter (bento, màu ở khung bao, thẻ bo lớn) · **R4** + **R14** quynh.moe + **R13** Compositor (cột thông tin, nhãn nhỏ, danh sách kẻ mảnh) | **A:** mục lục chương dính bên trái + bảng kẻ mảnh + Cách làm ghim đổi ảnh · **B:** C1 căn giữa, bento Tóm tắt, tab Ba nhóm trang, hàng xen kẽ, 3 thẻ Deep dive · **C:** cột thông tin dính cả trang, ô trang có ảnh, bảng Cách làm + dải ảnh, accordion Deep dive, dải cuộn ngang | R16: 3D, nền tối · R1: nền ngà · R3: minh hoạ đất sét · R12: gradient tím đậm · R14: bố cục 1 màn hình | **A:** Cách làm: khung ghim đổi ảnh theo bước · **B:** số Tóm tắt đếm lên · **C:** ảnh 1CRM mở từ dưới lên (mỗi khối tối đa 1) | Case 1 v1 cả trang: A khuyến nghị (mục 11) · **Ngọc 21/12: "Làm từng section 1 đi"** → làm từng khối; C1 Mở đầu v1: R1 · R13 + R4 · R14 (mục 11b) → Ngọc: A, B ổn nhưng nhạt → **v2: D khung màu (R12 + R1, khuyến nghị) · E dải màu tràn (R10 + R13) · F ảnh nghiêng (R4 + R11)** (mục 11c) → Ngọc: màu + tiêu đề như E (nhạt hơn), ảnh như A (bỏ khung), bớt cảm giác 2 câu sub → **v3: G hàng thông số · H chú thích hai bên ảnh (khuyến nghị)** (mục 11d) → Ngọc: "G sẽ ok hơn, nhưng nên trình bày sao cho đẹp hơn" → **v4: G1 thẻ thông số nổi (khuyến nghị) · G2 lưới thông số có icon** (mục 11e) → Ngọc chọn **G2**, sửa: lưới gọn 1 hàng như ở 1440, không tách 3 + 2 ở 1024 (mục 11f) | ✅ **C1 duyệt 21/12 (G2)**, đã dựng vào src (mục 11g) · C2 Tóm tắt v1: A bento (R3 + R12) · B đoạn lead + số bên lề (R1 + R16) · **C bản đồ 11 trang (R9 + R14, khuyến nghị)** (mục 11h) → Ngọc: "cái nào cũng hơi thô" → **v2: D bản đồ ảnh thật (khuyến nghị) · E đoạn + dải số pastel · F lead + hàng số kẻ mảnh** (mục 11i) · nhánh song song: Ngọc "A, B ổn nhưng thô, dài chữ" → **A2 bento tinh · B2** tách đoạn (mục 11i-b) → Ngọc chọn **A2**, sửa: nhãn "Bối cảnh dự án", rút phần lặp, chữ cùng cỡ (mục 11j) | ✅ **C2 "Bối cảnh dự án" duyệt 21/12 (A2)**, đã dựng (mục 11k) · C3 + C4 v1: A hai cột biên tập (R1 + R13) · B từ vấn đề đến kỳ vọng (R9 + R12) · **C ranh giới vai trò (R4 + R14, khuyến nghị)** (mục 11l) → Ngọc chọn **B**, đổi nhãn C3 → "Bài toán", ô 2 hẹp lại, câu 01 rút gọn (mục 11m) → ✅ **duyệt 21/12, đã dựng** (mục 11n) · Ba nhóm trang v1: **A tab 3 nhóm (R8 + R4, khuyến nghị)** · B bảng + ảnh khi rê chuột (R13 + R14) · C bức tường trang (R5 + R3) (mục 11o) → Ngọc: "Phát triển idea đẹp hơn từ A đi" → **v2: A1 tab + xem trước lớn (R8 + R14, khuyến nghị) · A2 tab dọc + lưới thẻ ảnh (R4 + R5) · A3 nút viên + sân khấu pastel (R8 + R3)** (mục 11p) → Ngọc chọn **A3**; sửa: nhóm ít thẻ căn giữa, điện thoại thành dải vuốt ngang (mục 11q) → ✅ **duyệt 21/12 (A3), đã dựng** (mục 11r) · C5 Cách làm v1: **A chương ghim + khung tài liệu (R1 + R16, khuyến nghị)** · B bảng kẻ mảnh + tài liệu thu nhỏ (R13 + R4) · C năm tờ hồ sơ (R15 + R14, P-1) (mục 11s) → Ngọc: "Tất cả đều xấu, … làm ra được cái workflow" → **v2 workflow: W1 canvas ngang, nhánh Đầu ra (R8 + R9, khuyến nghị) · W2 luồng dọc (R8 + R4)** (mục 11t) → Ngọc: "W2 ok", muốn ảnh như B, lấy từ sheet → **v3: W2 + ảnh Đầu ra chụp từ Google Sheet (B), bấm phóng to** (mục 11u) → ✅ **duyệt 22/12 (v3), đã dựng** (mục 11v) · Deep dive v1: **D1 ba thẻ hồ sơ, trường thẳng hàng (R5 + R12 + R4, khuyến nghị)** · D2 bảng so sánh kẻ mảnh (R4 + R13) · D3 chọn trang + khung trình duyệt, thẻ nổi (R1 + R4 + R12, P-1) (mục 11w) → Ngọc chọn **D2**, sửa copy ③ (không nói chấm điểm nội bộ), v2 (mục 11x) → Ngọc: ③ đổi case khác cùng cấp ①② → v3 đề xuất ③ = SME (mục 11y) → v4 viết lại bài toán SME theo Ngọc + ảnh 1SIGN bản mới (mục 11z) → v5 rút gọn ③ (mục 11z-b) → v6 bỏ hàng Claim control + Kết quả, ② Bài toán 3 dòng (mục 11z-c) → ✅ **duyệt 22/12 (v6), đã dựng** (mục 11z-e) |



## 6. S3 Dự án · S-a (17/12, chờ Ngọc chọn)
Wireframe: `wireframe/du-an.html?opt=a|b|c` (Hero thật ở trên để xem nhịp trang). Ảnh: `wireframe/s3/` (`s3-sheet-1440.jpg`, `s3-sheet-375.jpg`, `s3-c-1440-sticky.png`). Chữ nguyên văn `phase-04-copy-vi.md` S3. Tràn ngang 0 ở 6 khổ, 0 lỗi console.

| | A · Bento (khuyến nghị) | B · Danh sách kẻ mảnh | C · Thẻ xếp chồng khi cuộn |
|---|---|---|---|
| Ref | R3 + R5 | R4 | R2 + R1 |
| Bố cục 1440 | Card ★ rộng hết hàng: chữ trái 5/12, khung ảnh LP live phải 7/12, dải 3 số lớn dưới · 3 card nhỏ chia 3 cột, số đầu của Kết quả to | 4 hàng 01–04: số · tên + tag · Mục tiêu/Phạm vi · Kết quả + nút. Hàng ★ tên to hơn | 4 thẻ cao ~560px, ghim dưới header, thẻ sau trượt đè (lệch 14px để thấy mép thẻ trước) |
| Bố cục 375 | 1 cột, 4 card; card ★ có ảnh + 3 số xếp dọc | 1 cột, số nhỏ bên trái | 1 cột, tắt ghim |
| Hiệu ứng chính | Số đếm lên một lần (8 · 10 · 4 · 358) | Đường kẻ vẽ ra một lần | Ghim + trượt đè khi cuộn |
| Khác S1 | S1 = chữ hiện từng ký tự; A = số đếm, khối card | Khác | Khác |
| Chiều cao 1440 / 375 | ~1.670 / ~3.000px | ~1.400 / ~2.590px (ngắn nhất) | ~2.760 / ~3.240px (dài nhất) |
| Mạnh | Đúng hình dạng nội dung (1 ★ + 3 ngang cấp); số liệu được nhấn; chỗ cho ảnh 1CRM đang có | Gọn, đọc lướt nhanh; không cần ảnh (3/4 dự án chưa có ảnh); hợp vai Strategy | Mỗi dự án chiếm trọn màn, cảm giác "trình chiếu" |
| Rủi ro | Card nhỏ chênh độ dài (card 3 ngắn → khoảng trống cuối); ★ duy nhất có ảnh | Ít điểm nhấn thị giác; dễ giống bảng; ★ chỉ khác cỡ chữ | Thẻ 2–4 trống nửa phải (không có ảnh); cuộn dài; ghim chồng có thể khó chịu với người đọc nhanh |

**Vì sao khuyến nghị A:** nội dung S3 là 1 dự án nổi bật + 3 dự án ngang cấp, kết quả phần lớn là số ngắn → khớp bento (R3, board ghi rõ "cho S3"). Card ★ dùng được ảnh LP live đang có; 3 card còn lại không cần ảnh nên thiếu ảnh không lộ. S4 Cách làm kế tiếp (5 bước, ref R1 ghim) sẽ khác hẳn pattern card.

**Lưu ý khi dựng (bất kể chọn gì):** nút "Xem dự án →" của card ★ ở 375 đang nằm trước ảnh + số (A, C); bản dựng sẽ đưa nút xuống cuối card. Trang `/case/{slug}` chưa có → nút tạm trỏ `#`.

### 6a. S3 · S-a v2 · gọn chữ (17/12, thay mục 6; chờ Ngọc chọn)
Góp ý Ngọc: "nhiều chữ quá", tham khảo monday.com, clickup.com, clevertap.com và các LP đã làm. **Không bớt chữ nào trong copy**: gọn bằng cách chỉ hiện phần cần lướt, phần chi tiết mở khi bấm (vẫn nằm trong trang, đọc được bằng trình đọc màn hình).
Wireframe: `wireframe/du-an.html?opt=d|e|f` · ảnh `wireframe/s3/s3v2-sheet-1440.jpg`, `s3v2-sheet-375.jpg`, `s3-d-1440-tab2.png`. Bản v1 chuyển sang `wireframe/du-an-v1.html`, ảnh v1 ở `wireframe/s3/v1/`.

| | D · Tab dự án | E · Thẻ ngang, Kết quả bên phải | F · Danh sách mở rộng ⭐ |
|---|---|---|---|
| Ref | ClickUp "AI solutions for every team" · tab case khách hàng LP 1CRM/CEO | CleverTap "Your Industry. Our Solutions." | R4 hàng kẻ mảnh · accordion LP 1Office |
| Chữ hiện lúc đầu (v1: 361–372 từ) | **125** | 289 | **224** |
| Cao 1440 / 375 | 1.200 / 1.410px | 1.660 / 2.700px | 1.200 / 1.650px |
| Lướt thấy | 1 dự án; 3 dự án còn lại chỉ thấy tên ngắn trên tab | Cả 4 dự án + Mục tiêu + Kết quả; Phạm vi gập | Cả 4 tên + tag + Kết quả; dự án 01 mở sẵn Mục tiêu, Phạm vi |
| Hiệu ứng | Đổi tab: mờ dần lên (theo thao tác, không tự chạy) | Số đếm lên một lần | Hàng 01 mở ra một lần khi cuộn tới |
| Rủi ro | Người lướt không bấm tab → bỏ lỡ 3 kết quả | Vẫn dài trên mobile | Ít "ảnh"; dự án ★ chỉ khác bằng cỡ chữ + mở sẵn |

**Vì sao khuyến nghị F:** người tuyển dụng lướt thấy ngay đủ 4 dự án và **kết quả** của cả 4 (thứ cần nhất), chỉ mở chi tiết khi quan tâm; ít chữ hơn v1 ~40%; cùng một kiểu tương tác ở desktop và mobile; quen tay với accordion đã dùng ở LP 1Office. D gọn nhất nhưng giấu 3/4 kết quả sau tab.
**Nhãn tab D** dùng bộ tên ngắn đã chốt ở E6 (Landing page 1Office · Ebook B2B · AI Sales & Marketing · Vincom Retail), không thêm chữ mới.

### 6b. S3 · S-a v3 · phương án lai (18/12, thay 6a; chờ Ngọc chọn)
Ngọc: "có cách nào mix giữa a–f để ra 2–3 PA tối ưu hơn?" Wireframe `wireframe/du-an.html?opt=g|h|i` · ảnh `wireframe/s3/s3v3-sheet-1440.jpg`, `s3v3-sheet-375.jpg`, `s3-h-1440-sel3.png`. Ảnh v2 chuyển vào `wireframe/s3/v2/`.

| | G · ★ nổi bật + danh sách ⭐ | H · Danh sách + khung chi tiết | I · Lưới 2×2 kết quả |
|---|---|---|---|
| Lấy từ | A: card ★ có ảnh LP + dải 3 số lớn · F: hàng 02–04 gập, hiện tên + tag + Kết quả · E: Phạm vi gập | F: cột trái 4 hàng luôn hiện Kết quả · D: cột phải hiện chi tiết 1 dự án (đứng yên khi cuộn) | A: bento · E: Kết quả là phần to nhất của ô · F: Mục tiêu · Phạm vi gập |
| Chữ hiện lúc đầu | 212 từ | 204 từ | 207 từ |
| Cao 1440 / 375 | 1.500 / 2.040px | 1.200 / 1.900px | 1.200 / 1.900px |
| Mạnh | Giữ thứ bậc 1 ★ + 3; dự án ★ đọc trọn không cần bấm, dùng được ảnh đang có; 3 kết quả còn lại vẫn thấy | Gọn nhất ở desktop; thấy cả 4 kết quả, chi tiết từng dự án ngay bên cạnh | Đều, cân; kết quả mỗi dự án nổi nhất |
| Rủi ro | Hai kiểu hiển thị trong 1 section (card + hàng) | Cột phải đứng yên khi cuộn trùng ý "khung ghim" dự kiến cho S4 Cách làm (R1) → hai section liền nhau cùng pattern; dưới 1024 thành accordion | ★ không còn nổi bật; 4 ô dạng 2×2 phá Rule of 3; 3/4 ô chưa có ảnh |
| Hiệu ứng | Số ★ đếm lên một lần | Theo thao tác | Số đếm lên một lần |

**Vì sao khuyến nghị G:** đúng hình dạng nội dung (1 ★ + 3), người lướt thấy đủ kết quả của cả 4 dự án mà không phải bấm, ít chữ hơn v1 ~42%, và không đụng pattern dự kiến cho S4. Nếu cần ngắn hơn ở desktop thì H, nhưng khi đó S4 phải tránh khung ghim.

### 6c. S3 · S-b · dựng G (18/12, chờ duyệt)
| Phần | Bố cục ≥ 1024 | < 1024 | < 768 |
|---|---|---|---|
| Đầu section | H2 + sub, rộng tối đa 760 | như trên | khoảng cách dưới 32 |
| Dự án ★ | Khung nền `--c-alt`, bo 28, đệm 48. Lưới 5/12 chữ · 7/12 ảnh; nút "Xem dự án" dưới chữ; dải 3 số kẻ dọc mảnh ở đáy | 1 cột: chữ → ảnh → số → nút; đệm 40 | đệm 24, bo 16; 3 số xếp dọc (số trái, chú thích phải) |
| Ảnh | Khung desktop 16:10 + khung mobile 9:19.5 chồng góc phải dưới (C-FRAME); hiện là khung giữ chỗ | như trên | khung mobile rộng 26% |
| Phạm vi (★) | `<details>` gập, nhãn C-FIELD + mũi tên | như trên | như trên |
| Hàng 02–04 | Kẻ mảnh, lưới 6/11 tên · 5/11 tag + Kết quả; nút +/− tròn 36 ở mép phải; mở ra Mục tiêu · Phạm vi · nút dưới tên | như trên | 1 cột: tên → tag + Kết quả → chi tiết; thụt 32 |
| Hiệu ứng | Số dự án ★ đếm lên một lần (1,1s) khi cuộn tới. Rê chuột vào dự án ★: khung mobile nhích lên (R5 rút gọn, theo thao tác) | như trên | như trên |
| Không JS / giảm chuyển động | Không JS: hàng 02–04 mở sẵn, số hiện sẵn. Giảm chuyển động: không đếm, không chuyển động | | |

### 6d. S3 · thử kiểu ghim cuộn (18/12, chờ Ngọc chọn)
Ngọc: "tự dưng lại thấy không đẹp, hay làm theo kiểu ghim cuộn đi?" Làm 3 bản bằng token thật (không xám) để so trực tiếp với G. Bản G vẫn giữ trong `src/sections/du-an.*` cho tới khi chọn.
Xem: `wireframe/du-an.html?opt=p1|p2|p3` · ảnh `wireframe/s3/ghim/ghim-sheet-1440.jpg` (3 khung hình khi cuộn), `ghim-sheet-375.jpg` · video `p1-1440.mp4`, `p2-1440.mp4`, `p3-1440.mp4`.

| | P1 · Mục lục ghim trái ⭐ | P2 · Thẻ xếp chồng | P3 · Kết quả ghim phải |
|---|---|---|---|
| Ref | R1 Granola (cột ghim, nội dung đổi khi cuộn) | R2 Cleo (khối bo góc trượt đè) + R1 | R1 Granola đảo chiều (khung ghim bên phải) |
| Cách chạy | Cột trái ghim: H2 + sub + mục lục 4 dự án (tên ngắn E6); vạch đậm chạy theo dự án đang đọc; bấm để nhảy tới. Cột phải cuộn 4 khối: số thứ tự, tag, tên, **Kết quả** (to), Mục tiêu, Phạm vi gập, nút | Mỗi dự án là một thẻ cao ~540px, ghim dưới header, thẻ sau trượt đè, thẻ cũ thu nhỏ 3% | Chữ bên trái cuộn; khung bên phải ghim, hiện **Kết quả** của dự án đang đọc (mờ chuyển) |
| Hiệu ứng chính | Vạch mục lục đổi theo vị trí đọc | Thẻ trượt đè | Khung Kết quả đổi |
| Cao 1440 | ~3.100px | ~2.750px | ~2.600px |
| < 1024 | Bỏ ghim, ẩn mục lục, còn 4 khối | Bỏ ghim, 4 thẻ thường | Bỏ khung phải, Kết quả nằm trong từng khối |
| Mạnh | Luôn thấy đủ 4 dự án ở mục lục (cái G muốn đạt), đọc từng dự án một nên đỡ "nhiều chữ"; dễ hiểu, không gây chóng mặt | Ấn tượng nhất, mỗi dự án như một slide | Kết quả luôn đứng cạnh phần đang đọc |
| Rủi ro | Dài nhất; dự án ★ chỉ khác nhờ có ảnh | Thẻ 02–04 không ảnh nên nửa phải thưa; cuộn dài | Thẻ Kết quả chữ (03, 04) nhỏ, khung phải trống dưới; hai cột chữ dễ rối |

**Khuyến nghị P1:** sửa đúng điểm yếu của G (hai kiểu hiển thị trong một section) bằng một nhịp duy nhất, mục lục ghim giúp người lướt thấy đủ 4 dự án, và không phụ thuộc ảnh.
**Hệ quả cho S4 Cách làm:** S3 dùng ghim cuộn thì S4 (liền sau) **không dùng ghim** nữa (quy tắc không lặp pattern liền kề). Ý ban đầu "khung ghim R1 cho 5 bước" chuyển sang trang case; S4 dùng kiểu khác (ví dụ dải 5 bước ngang nối bằng gạch `--sig`).

### 6e. S3 · thử "mỗi dự án một section" (18/12, chờ Ngọc chọn)
Ngọc: "vẽ thử kiểu 4 section riêng theo 2 opt bố cục giống hoặc khác nhau theo copy; ảnh để placeholder sao cho đẹp và sáng tạo." Token thật.
Cấu trúc chung: 1 section mở đầu (`#du-an`: H2 + sub + mục lục 4 tên ngắn E6, bấm để nhảy) + 4 section dự án (`#du-an-1…4` khi dựng). Ảnh tạm dựng bằng CSS, tô nhạt theo họ năng lực của tag đầu (01 N2 · 02 N3 · 03 N1 · 04 N4; chỉ ở ảnh tạm, chữ và tag vẫn màu mực); nhãn nét đứt ghi ảnh thật nào sẽ thay vào.
Xem: `wireframe/du-an.html?opt=a|b` (thêm `&clean=1` để ẩn nhãn ảnh) · ảnh `wireframe/s3/tach/tach-sheet-1440.jpg`, `tach-sheet-375.jpg` · video hiệu ứng B `b-1440.mp4`. Bản ghim P1–P3: `wireframe/du-an-ghim.html`.

| | A · Cùng khung, xen kẽ | B · Mỗi dự án một bố cục theo copy ⭐ |
|---|---|---|
| 01 Landing page | Chữ trái 5/12, ảnh phải 7/12 (khung trình duyệt + điện thoại); 3 số dưới chữ | Tên lớn trái, Mục tiêu/Phạm vi phải; **sân khấu ảnh rộng hết khung** (trình duyệt + điện thoại); thẻ trắng 3 số đè lên mép ảnh |
| 02 Ebook | Ảnh trái (3 bìa xoè), chữ phải; nền xám | Chữ trái; phải là **số 358 cỡ rất lớn** + "3 ebook · 4 landing page", dưới là 3 bìa ebook xoè; nền xám |
| 03 AI | Chữ trái, ảnh phải (3 ô UI trong một khung) | Tên + Mục tiêu/Phạm vi ở trên; **3 ô UI = 3 kết quả** (chatbot · báo cáo · vòng điểm ICP), mỗi ô một dòng kết quả có dấu tích |
| 04 Vincom | Ảnh trái (3 bài đăng mùa lễ), chữ phải; nền xám | Ảnh trái (3 bài đăng + ô 91 chấm = 91 fanpage), chữ phải, 3 dòng Kết quả kẻ mảnh; nền xám |
| Hiệu ứng | Không có (4 section giống nhau, chạy hiệu ứng sẽ lặp 4 lần liền nhau) | Mỗi section một kiểu, chạy một lần: 01 điện thoại trượt lên · 02 số 358 đếm lên · 03 ba ô hiện lần lượt · 04 91 chấm sáng dần. Giảm chuyển động: hiện sẵn |
| Cao 1440 / 375 | ~3.700 / ~4.550px | ~4.300 / ~5.100px |
| Mạnh | Đều, dễ đọc, dễ thay ảnh | Mỗi dự án có điểm nhấn riêng đúng hình dạng copy (số liệu / số lớn / 3 sản phẩm / chuỗi kênh); không vi phạm "hai section liền nhau cùng pattern" |
| Rủi ro | 01→04 lặp một pattern 4 lần (trái quy tắc liền kề, chỉ đổi bên); dài | Dài nhất; ảnh thật cần đúng loại (3 ảnh UI cho dự án 03) |

**Khuyến nghị B.** Hệ quả: trang chủ dài thêm ~2.300px so với G; S4 Cách làm liền sau dự án 04 cần pattern khác "chữ + ảnh 2 cột".

### 6f. S3 · CHỐT (Ngọc duyệt 18/12; thay 6c–6e)
Theo `phase-05d` D-F1 → D-F3. File: `src/sections/du-an.html|css|js`. Ảnh: `wireframe/s3/final/` (1440 · 1024 · 768 · 375, `-ph` = có nhãn ảnh).

| Phần | Quy cách |
|---|---|
| Đầu section | H2 + sub căn trái, rộng tối đa 760px, cách lưới `--sp-12` |
| Lưới | 3 cột, khe `--sp-6`. Thẻ ★ trải 3 cột |
| Thẻ ★ (Landing page 1Office) | Nền `--c-alt`, bo `--r-xl`, không viền. Lưới 5/7: chữ trái (tag · tên H2-size · Mục tiêu · Kết quả 3 số lớn Newsreader 40–64px · nút), ảnh phải (cửa sổ desktop + điện thoại) |
| 3 thẻ nhỏ | Nền trắng, viền `--c-line`, bo `--r-xl`. Ảnh 4:3 trên (tô nhạt họ năng lực: Ebook N3 · AI N1 · Vincom N4), chữ dưới; nút "Xem dự án" luôn ở đáy thẻ để 3 thẻ thẳng hàng |
| Kết quả theo hình dạng copy | Ebook: số 358 lớn + "lead L1 từ một ebook", dòng phụ "3 ebook · 4 landing page" · AI: 3 dòng có dấu tích · Vincom: 3 dòng có nhãn đậm |
| Bấm | Cả thẻ là link tới `/case/{slug}` (link "Xem dự án" phủ thẻ bằng `::after`); di chuột: thẻ nhấc 4px + bóng, mũi tên dịch, ảnh tạm động nhẹ; focus bàn phím: viền focus bao cả thẻ |
| Hiệu ứng chính | Số 8 · 10 · 4 · 358 đếm lên một lần khi cuộn tới (1,1s). Giảm chuyển động / `?fx=0` / thiếu IntersectionObserver: hiện số cuối ngay. Trình đọc màn hình đọc số cuối |
| < 1024 | Thẻ ★ một cột, ảnh lên trên. 3 thẻ nhỏ thành thẻ ngang: ảnh trái 2/5 (căn giữa trên nền tô nhạt), chữ phải 3/5 |
| < 768 | Mọi thẻ xếp dọc, ảnh 16:10 trên; 3 số của thẻ ★ thành 3 dòng (số trái, chú thích phải); bo `--r-lg` |
| Ảnh | Đang là ảnh tạm vẽ bằng CSS. `?ph=1` hiện nhãn ảnh cần thay. Danh sách ảnh: `assets/README.md` |
| Không lặp với S1 | S1 là khối chữ lớn + chuỗi vào trang; S3 là lưới thẻ + số đếm. S4 kế tiếp không dùng lưới thẻ |

**Sửa vòng 1 (18/12, góp ý của Ngọc):**
| Góp ý | Đã sửa |
|---|---|
| Sub ngắt dòng mà bên phải còn trống | Bỏ giới hạn 760px; sub trải hết bề ngang khung, phải xuống dòng thì chia đều 2 dòng (`text-wrap: balance`). **Áp cho sub mọi section sau** (S4–S8). Có thể đưa thành quy tắc global ở Mốc R |
| LP 1Office theo DS 1Office, gradient cam – trắng; case khác phối lại | **D-S3-1:** vùng ảnh mỗi thẻ mang màu thương hiệu của dự án (như ảnh chụp sản phẩm), không phải token portfolio; chữ, tag, nút vẫn màu mực. ★ cả thẻ gradient trắng → đào #FFE4D6 + quầng cam #F0500A góc phải, nút trong ảnh LP màu cam · Ebook: họ Blue 1Office (#EEF4FF/#CDE0FF/#2B6AD1), vạch cam trên bìa · AI: lilac + gradient 1AI #2B6AD1 → #7250D1 · Vincom: tạm họ N4, chờ mã màu |
| Nội dung chưa đồng bộ độ dài, cách trình bày | Kết quả 3 thẻ nhỏ cùng khuôn 3 dòng "khoá + chú thích" (khoá Newsreader 22px, chú thích 14px, kẻ mảnh giữa dòng). ≥ 1024: subgrid → tag, tên, Mục tiêu, Kết quả, nút thẳng hàng giữa 3 thẻ. Chữ theo đề xuất E-S3-1 → 4 (`phase-05d` mục 7) |
| Hiệu ứng | Số đếm lên một lần áp cho mọi số trong Kết quả: 8 · 10 · 4 · 358 · 3 · 4 · 14 · 91 |

**S1 Hero · sửa 18/12 (Ngọc: "hero hơi to, chưa fit màn đầu"):** desktop ≥ 1024 và màn cao ≥ 600: Hero cao đúng một màn (100svh − header), nội dung căn giữa dọc. Chữ "Marketing" = min(22cqi, 15rem, 100svh − 560px), tối thiểu 4,5rem (trước: tối đa 16,5rem). Khoảng cách badge / chữ lớn / vạch / vai trò rút từ 24 xuống 20px, ảnh chân dung tối đa 200px (≤ 22svh). Đo nút "Xem dự án": nằm trong màn đầu ở 1902×867, 1920×950, 1536×730, 1440×800, 1366×650, 1280×720, 1024×700, 768, 390, 375; chỉ 320×568 còn tràn (máy rất nhỏ, chấp nhận). Ảnh `wireframe/s1/fit/`.

**Sửa vòng 2 (18/12):** Kết quả 3 thẻ nhỏ đổi từ khối "khoá + chú thích" (Ngọc: rời rạc) sang danh sách 3 dòng câu liền: chữ 14–15px màu ink-800, chấm tròn 5px ink-600 đầu dòng, cách dòng 8px, số chính in đậm ink-900, không kẻ giữa dòng. Hiệu ứng đếm số chỉ còn ở 3 số lớn của thẻ ★ (số trong câu không đếm). Tên thẻ Vincom: "Truyền thông Vincom Retail".

**Sau Mốc R (18/12):** thẻ ★ dùng `--fs-h3-lg` (32px); tag dùng C-TAG (chấm màu nhóm năng lực); số thẻ ★ dùng C-STAT; link thẻ "Xem chi tiết"; sub "Mỗi dự án đều bắt đầu từ insight khách hàng, rồi mới đến thông điệp và kênh triển khai." (desktop `balance`, mobile `pretty`); mobile ảnh 3 thẻ nhỏ thành dải 16:7. Hero: đệm dưới 24px khi cao một màn.

## 7. S4 Cách làm · S-a (18/12) → Ngọc chọn A
Wireframe: `wireframe/cach-lam.html?opt=a|b|c` (S3 đã dựng ở trên, khung S5 ở dưới; `&fx=0` tắt hiệu ứng). Ảnh: `wireframe/s4/` (`s4-sheet-1440.jpg`, `s4-sheet-375.jpg`, `a-1440-fx.mp4`, `b-1440-fx.mp4`, `c-1440-ghim.png`). Chữ nguyên văn copy S4; số trong Ví dụ in đậm (chỉ trình bày). Nền `--c-alt` (Mốc R). Tràn ngang 0 ở 6 khổ, 0 lỗi console.

| | A · Đường nối ngang (khuyến nghị) | B · Bảng kẻ mảnh | C · Ghim khi cuộn |
|---|---|---|---|
| Bố cục desktop | H2 + sub trên; 5 cột, nút số 01–05 trên gạch `--sig` có mũi tên cuối (gợi "vòng sau" của bước 5); mỗi cột: tên bước · câu · Ví dụ | H2 trái, sub phải; bảng 4 cột: số lớn · tên bước · nội dung · ví dụ; kẻ mảnh, đường đầu và cuối đậm | Cột trái ghim: H2, sub, mục lục 5 bước có đường tiến độ; cột phải 5 khối cao ~60% màn, số rất lớn |
| < 1024 | Dòng thời gian dọc: gạch gradient dọc bên trái, nút số trên gạch | Hàng 2 cột: số trái, chữ phải | Bỏ ghim, bỏ mục lục; 5 khối xếp dọc |
| Cao 1440 / 375 | **659 / 1.471px** | 948 / 1.482px | 2.785 / 1.830px |
| Hợp nội dung vì | 5 tên bước đọc thành một mạch trong một màn ("lướt"), ví dụ có số ngay dưới ("kỹ"). Copy mỏng (165 chữ), pattern nhẹ là đủ | Đúng cấu trúc bảng của copy (Bước · Nội dung · Ví dụ); cột Ví dụ đọc như bằng chứng | Mỗi bước có không gian riêng, đọc chậm, chữ lớn |
| Khác S3 | S3 lưới thẻ có ảnh → A dòng chảy ngang, không thẻ, không ảnh | Không thẻ; hàng kẻ mảnh | Không thẻ; ghim |
| Rủi ro | Cột hẹp (~215px ở 1440): câu dài nhất 5 dòng | Trông như tài liệu, ít điểm nhìn; gần pattern bảng của S5 nếu S5 làm hàng | Dài gấp 4 lần A cho 165 chữ; nhiều khoảng trống; cuộn nặng. Ghim đã thử ở S3 và Ngọc không chọn |

**Vì sao khuyến nghị A:** S4 là quy trình ngắn, giá trị nằm ở việc thấy cả 5 bước nối nhau trong một màn, đúng định vị "cầu nối, thể hiện qua cách làm việc". Gạch `--sig` ở đây là chỗ thứ 2 đã định trong G5 (sau gạch Hero), nối hình ảnh Hero với S4 mà không thêm màu. A cũng thấp nhất (một màn ở desktop), để S5 kế tiếp có chỗ dùng pattern hàng hoặc tab theo màu N1–N5.

### 7b. S4 · S-b bản dựng phương án A (18/12, chờ "Duyệt cach-lam")
File: `src/sections/cach-lam.html|css|js`, `sections.json` → `built`. Ảnh + video: `qa/s4/` (`s4-1440.png`, `s4-1024.png`, `s4-768.png`, `s4-375.png`, `s4-1440-context.png`, `s4-fx-1440.mp4`, `s4-fx-375.mp4`).

| Phần | Quy cách |
|---|---|
| Nền | `section--alt` (`--c-alt`), đệm `--section-y` |
| Đầu section | H2 `--fs-h2` · sub `--fs-lead`, trải hết khung, `balance` (≤ 767: `pretty`); cách dòng chảy `--sp-12` (≤ 767: `--sp-8`) |
| Dòng chảy ≥ 1024 | `<ol>` 5 cột bằng nhau, cách `--sp-8`. Gạch `--sig` 3px chạy qua tâm 5 nút, mũi tên `--n5-mid` ở cuối (ý "điều chỉnh cho vòng sau"). **Subgrid 4 hàng** (nút · tên · mô tả · Ví dụ): đường kẻ "Ví dụ" 5 cột thẳng hàng |
| Nút số | tròn 44px, nền trắng, viền 1,5px mực, Newsreader 17px "01–05" (`aria-hidden`, thứ tự đã có trong `<ol>`) |
| Tên bước | h3 Newsreader `--fs-h3` |
| Mô tả | 15px (`--fs-small`), `--c-ink-800`, `pretty` |
| Ví dụ | kẻ trên `--c-line` + nhãn C-FIELD "Ví dụ" + danh sách chấm 5px; số đầu mỗi dòng đậm (44 · 6 · 4 · 91 · 29), chỉ trình bày |
| < 1024 | dòng thời gian dọc: gạch trái 3px chuyển màu `--n1-mid → --n5-mid`, nút số bên trái, chữ lùi 68px (≤ 767: 60px), không mũi tên |
| Hiệu ứng (1 hiệu ứng chính, chạy 1 lần) | Cuộn tới 35% dòng chảy: gạch vẽ từ trái sang (dọc: từ trên xuống) 1,4s, 5 nút số hiện lần lượt cách 260ms, mũi tên hiện ở 1,3s. Chữ không ẩn. Bản tĩnh khi giảm chuyển động / `?fx=0` / không JS / thiếu IntersectionObserver |
| Không lặp S3 | S3: lưới thẻ + số đếm. S4: không thẻ, không đếm số, dải nối mở |

`vn-compounds.txt` thêm: dự án · đối thủ · khách hàng · competitive benchmark · theo category.


### 7c. S4 · vòng sửa 2: 3 concept mới (18/12, chờ Ngọc chọn)
Ngọc: 4 hướng sửa trên bản A đều xấu, cần sáng tạo hơn. Wireframe `wireframe/cach-lam-v2-{v|d|k}.html`, ảnh `wireframe/s4-v2/`. Chữ nguyên văn copy S4, token L4 giữ nguyên.

| Concept | Ref | Mượn | Bỏ | Hiệu ứng (1, chạy 1 lần) | Cao 1440 / 375 |
|---|---|---|---|---|---|
| **V · Vòng lặp** (khuyến nghị) | R1 Granola (hàng kẻ mảnh), R4 Attio (nền sạch, chi tiết chính xác) | Vòng tròn chuyển màu `--sig` (conic) với 5 nút số, mũi tên quay về 01 = "điều chỉnh cho vòng sau"; bên phải 5 hàng kẻ mảnh, Ví dụ thành chip | Mock app, icon nét tay | Vòng tự vẽ theo chiều kim đồng hồ, nút 01→05 hiện lần lượt | 1093 / 1734 |
| D · Tài liệu có bình luận | R4 Attio (mock cửa sổ / tài liệu), R1 Granola (ghi chú) | Trang giấy trắng chứa 5 bước như một bản brief, tên bước có vệt bút dạ `--sig`; Ví dụ thành bình luận ở lề phải nối bằng đường mảnh | Ô "Thinking…" tự gõ | Bút dạ quét qua 5 tên bước, bình luận trượt vào | 1109 / 1941 |
| K · Bảng dự án | R4 Attio (mock cửa sổ), sản phẩm Công việc & Dự án của 1Office | Cửa sổ app, 5 cột như bảng công việc, dải màu `--sig` đầu cột, Ví dụ thành thẻ việc | Thanh công cụ, tên người, trạng thái (không có trong copy) | Thẻ việc rơi vào từng cột | 727 / 687 |

Ghi chú: avatar "MN" ở D là trang trí, không phải chữ copy. K vẫn là 5 cột hẹp nên không giải quyết "dày chữ"; mobile cuộn ngang.

### 7d. S4 · vòng sửa 3: 2 bản mix + decor (18/12, chờ Ngọc chọn)
Ngọc: mix các phương án; phần visual/decor còn nhạt; tham khảo Cleo, monday.com. monday.com không xem được đầy đủ (CSS/ảnh nằm trên host bị mạng chặn), nên dùng ảnh R2 Cleo trong `refs/` và hiểu biết về phong cách monday. Wireframe `wireframe/cach-lam-v3-{m1|m2}.html` (có hiệu ứng; `?fx=0` bản tĩnh), ảnh + video `wireframe/s4-v3/`.

| Bản | Mix từ | Decor | Hiệu ứng (1 chuỗi, chạy 1 lần) | Cao 1440 / 375 |
|---|---|---|---|---|
| M1 · Vòng lặp + icon | V + A (nút đậm) + R1 hàng kẻ | Vòng gradient dày 5px có quầng sáng màu phía sau, lõi trắng số "5 bước" lớn, icon Lucide cho từng bước (ô trắng bóng nhẹ), vòng ghim khi cuộn danh sách | Vòng tự vẽ quanh 360°, 5 nút bật lần lượt | 1093 / 1754 |
| **M2 · Timeline dự án** (khuyến nghị) | K (cửa sổ app) + A (đường nối) + so le 4 + monday (bảng việc, con trỏ cộng tác) | Cửa sổ app nổi trên 2 quầng màu, 5 thanh việc dạng bậc thang mang màu lát cắt `--sig`, icon từng bước, đường phụ thuộc nét đứt, lưới cột mờ, con trỏ "Minh Ngọc" kiểu monday | Thanh việc kéo dài lần lượt 01→05, đường phụ thuộc hiện, con trỏ chạy theo đầu thanh và dừng ở 05 | 1105 / 1586 |

Chung cho cả hai: section bo góc trên 48px, đè 48px lên S3 (ý R2 Cleo "khối bo góc trượt lên", bản tĩnh).

**Cần duyệt vì đụng quy tắc global:**
- G-D1: quầng màu pastel (n2, n5…) làm decor không mang nghĩa nhóm năng lực → nới G-R7.
- G-D2: section nền `--c-alt` bo góc trên + đè lên section trước → pattern chuyển section mới (S4, S7).
- G-D3: thêm 5 icon Lucide vào sprite (target, search, compass, rocket, check-check).
- Chữ trang trí không có trong copy: "Minh Ngọc" (con trỏ), "MN" (avatar), "5 bước" (lấy từ sub, M1).

### 7e. S4 · vòng sửa 4: chỉnh A + Vòng lặp theo góp ý (18/12, chờ Ngọc chọn)
Ngọc: A và Vòng lặp ok; phối màu chưa đẹp; vòng tròn chữ thoáng nhưng nút đen không ổn; trái/phải không đều. Wireframe `wireframe/cach-lam-v4-{ring|a}-{p1|p2}.html`, ảnh `wireframe/s4-v4/`.
- **Phối màu:** gradient cũ đi n1→n2→n3→n4→n5 nên chỗ tím gặp vàng bị xỉn/xám. Hai bảng mới, đều trộn trong không gian `oklch` (chỗ giao màu không xám):
  - **P1 · đủ 5 họ, xếp theo vòng màu:** vàng → xanh lá → xanh ngọc → tím → hồng (n3, n1, n5, n2, n4).
  - **P2 · tông lạnh 3 màu:** xanh lá → xanh ngọc → tím (n1, n5, n2), dịu và sạch hơn.
- **Nút số:** bỏ nền đen; nút trắng, viền 2,5px lấy đúng màu của đường nối tại vị trí đó; số Newsreader màu mực. Cột danh sách bên phải dùng nút nhỏ cùng màu.
- **Cân trái/phải (Vòng lặp):** vòng nằm trong một khối trắng bo 28px cao bằng cả danh sách, vòng to ra; cột 1 : 1,15. Rê chuột vào một bước → nút cùng số trên vòng tô màu.
- **Bản A:** giữ bố cục đã dựng, chỉ đổi phối màu + nút viền màu.
- Nếu chọn P1/P2: đổi thứ tự + cách trộn của token `--sig` (`00-tokens.css`) để Hero và S4 cùng một dải màu → cần duyệt (G-D4).


### 7f. S4 · dừng để học ClickUp & monday (18/12)
Ngọc gửi 5 ảnh mẫu (monday automations, ClickUp workflows) và yêu cầu học, bổ sung DS trước khi làm tiếp. Kết quả:
- `phase-02c-ref-clickup-monday.md`: số đo, nguyên tắc NT-1 → NT-6, review các phần đã làm, định hướng S4 → trang case.
- Bảng ref thêm R8 (ClickUp) và R9 (monday).
- Đề xuất DS v1.4 ở `phase-05c` mục 10.

S4 sẽ làm lại S-a theo hướng **canvas sáng**: C-CANVAS + C-NODE + C-WIRE + C-OUT, hiệu ứng chấm chạy dọc đường nối. Dự kiến 3 phương án (a / b / c, xem `phase-02c` mục 7), **sau khi** Ngọc duyệt G-D5 → G-D12 và Q-D1 → Q-D4. Bản A vẫn nằm trong `src`, chưa duyệt.


### 7g. S4 · S-a vòng 5 · canvas (18/12, sau DS v1.4; chờ Ngọc chọn)
**Xem:**
- Trang: `wireframe/cach-lam-v5-{a|b|c}.html` (thêm `?fx=0` để xem bản tĩnh).
- Ảnh trong `wireframe/s4-v5/`:
  - `v5-{a|b|c}-{1440|1024|768|375}.png`
  - **`v5-{a|b|c}-vs-ref.jpg`** (đặt cạnh ref, P-3)
  - **`v5-context-1440.jpg`** (S3 → S4 → S5, P-4)
- Video: `v5-a-1440.mp4`, `v5-a-375.mp4`, `v5-b-1440.mp4` (cuộn), `v5-c-1440.mp4`.

**Chữ:** nguyên văn copy S4. Chữ mới duy nhất là nhãn "Bước 01…05" (Q-D3 đã duyệt).
**Kiểm tra:** tràn ngang 0 ở 1440/1280/1024/768/375 (320 chỉ lệch do script chụp ảnh, trang thật cũng vậy), 0 lỗi console.

| PA | Ref | Mượn | Bỏ | Điểm màu (P-2) | Hiệu ứng chính | Vì sao hợp |
|---|---|---|---|---|---|---|
| **A · Canvas nối bước** ⭐ | R8 khung "Human in the loop", R9 node trắng | Canvas sáng có lưới chấm; 5 C-NODE xếp 2 hàng (3 + 2) nối bằng đường gập góc bo; "Ví dụ" nằm trong node; nét chấm vòng lặp từ 05 về 01 kèm icon ↻; pill "Minh Ngọc" | Nền tối, neon, nhánh rẽ Yes/No | Pill "Minh Ngọc" (avatar pastel + chấm xanh) đứng ở node đang chạy | Chạy một lần: 5 node sáng lần lượt, chấm mực chạy dọc đường nối rồi theo vòng lặp về 01 | Đủ chữ, nhìn một lần thấy cả quy trình (nhà tuyển dụng đọc lướt). Vòng lặp khớp ý "điều chỉnh cho vòng sau" của bước 05. Mobile vẫn giữ dạng canvas dọc |
| B · Cột bước + canvas ghim | R8 khung cột bước "Start / AI / People / Flow" | Cột trái: tiêu đề + 5 bước, bước đang chạy mở mô tả và Ví dụ. Canvas phải ghim lại, node đang chạy sáng, node khác mờ | Thanh công cụ có chữ | Pill + icon xanh ở các bước đã xong | Cuộn trang làm đổi bước (sáng/mờ + chấm chạy) | Giống ref Ngọc gửi nhất, chuyển động nhiều nhất. Nhược: ghim làm trang dài thêm khoảng 2 màn hình; mobile bỏ canvas, chỉ còn danh sách |
| C · Vòng lặp + danh sách | R8 khung "Learning loops" | Bên trái là canvas vòng nét đứt, 5 node quanh vòng, giữa là số lớn Newsreader. Bên phải là danh sách kẻ mảnh, mỗi bước gồm tên, mô tả và chip Ví dụ. Hai cột cao bằng nhau | Bảng "Run 4" nền tối | Không có màu. Điểm nhấn là số lớn "01…05" | Chạy một lần: chấm chạy quanh vòng, số giữa đổi 01 → 05, hàng tương ứng nổi lên. Rê chuột vào hàng thì node sáng | Gọn và cân hai bên. Nhược: tên bước xuất hiện 2 lần (vòng + danh sách); vòng tròn đã bị chê ở vòng 2–4 (dù lần này đơn sắc) |

**Khuyến nghị A:** hợp nhất với NT-2 (cho xem sản phẩm) mà không phải giấu chữ. Có đúng một hiệu ứng chạy một lần, và không cần ghim cuộn.


### 7h. S4 · A thêm màu + decor (18/12, Ngọc: "A ok nhưng hơi nhạt, thêm decor/phối màu"; chờ Ngọc chọn)
Giữ nguyên bố cục, chữ và hiệu ứng của A (7g). Thử 3 lớp thêm, có thể bật cùng nhau:

| Bản | Thêm gì | Lấy ý từ |
|---|---|---|
| A1 · Ô icon màu | Ô icon mỗi bước tô nền `-50` + icon `-text` của một họ pastel (01 N1 · 02 N5 · 03 N2 · 04 N4 · 05 N3, xếp theo vòng màu); dấu ✓ và số trong Ví dụ cùng màu; vạch mảnh màu `-line` trên đầu thẻ. Khi chạy hiệu ứng, ô của bước đang chạy tô `-mid` | Icon màu theo loại node của ClickUp (R8) |
| A2 · Quầng màu + viền chữ ký | Quầng mờ N5 / N1 / N2 dưới đáy canvas (blur 56px). Thẻ đang chạy, và thẻ 05 khi nghỉ, có viền `--sig` 1,5px kèm bóng tím nhẹ. Chấm chạy màu tím có quầng | Quầng dưới canvas của ClickUp (R8); viền gradient cho node đặc biệt của monday (R9) |
| A3 · Con trỏ + sticker | Pill "Minh Ngọc" thành con trỏ kiểu Figma (mũi tên + nhãn tím). 3 sticker UI nhỏ trôi nhẹ ở khoảng trống bên phải tiêu đề và góc dưới trái: cửa sổ landing page, biểu đồ cột, ebook. Sticker chỉ hiện ≥ 1200px | Con trỏ cộng tác của canvas; sticker gợi lại hình ở S3 |
| **A4 · Mix 1 + 2 + 3** ⭐ | Cả ba lớp trên | — |

**Xem:**
- Trang: `wireframe/cach-lam-v6-a{1|2|3|4}.html`
- Ảnh `wireframe/s4-v6/`:
  - `v6-sheet-1440.jpg` (4 bản cạnh nhau)
  - `v6-a4-{1440|1280|1024|768|375}.png`
- Video: `v6-a4-1440.mp4`, `v6-a4-375.mp4`

**Kiểm tra:** tràn ngang 0 (section `overflow-x: clip` để quầng không gây tràn), 0 lỗi console.

**Xung đột quy tắc, cần Ngọc duyệt nếu chọn:**
- **G-D13 · màu bước (A1).** G-R7 nói N1–N5 chỉ dùng cho nhóm năng lực. A1 dùng màu N theo **thứ tự bước**, không mang nghĩa năng lực. Hai cách xử lý:
  - (a) cho phép N1–N5 làm "màu loại" trong ô icon của canvas; hoặc
  - (b) gán màu theo nhóm năng lực gần nhất với từng bước, ví dụ Research → N1, Strategy → N2, Execution → N5, QA & optimize → N3. Nhưng bước 01 "Mục tiêu & input" không có nhóm rõ ràng.
- **G-D14 · decor (A2, A3).** NT-1 nói "mỗi khung nhìn tối đa một điểm màu"; G-D1 (quầng làm decor) đã rút lại ở v1.4. A2 và A3 thêm quầng và sticker thuần trang trí.
  - Đề xuất nới: decor được phép **ngoài** canvas (quầng, sticker). **Bên trong** canvas giữ đơn sắc, trừ ô icon.


### 7i. S4 · S-b · dựng A4 (18/12, Ngọc: "Chọn A4 mix"; chờ "Duyệt cach-lam")
**File đã viết lại:** `src/sections/cach-lam.html|css|js`. Bản A cũ lưu ở scratchpad `backup-s4-a/`.

**Cấu trúc:**
- `.s-cach-lam__stage` chứa:
  - quầng `__glow`
  - 3 sticker `__stk`
  - `.canvas.s-cach-lam__canvas` → `__body` → `svg.__svg` (đường nối + chấm chạy) và `ol.s-cach-lam__flow` gồm 5 `li.node.s-cach-lam__step`
  - ↻ `__loop` và con trỏ `__cursor`
- Mỗi bước: nhãn `.eyebrow` "Bước 0x" → `h3.node__title` → `p.node__meta` → `.s-cach-lam__ex` (nhãn "Ví dụ" + `ul` của `.out`).

**Hành vi:**
- **Đường nối:** JS vẽ theo vị trí thật của các thẻ, vẽ lại khi đổi cỡ màn hình.
  - ≥ 1024: lưới 3 + 2; vòng lặp đi qua mép phải và mép trên, về thẻ 01.
  - < 1024: 1 cột; vòng lặp đi theo mép trái.
- **Hiệu ứng (chạy một lần, threshold .3, ~5s):** thẻ sáng lần lượt, con trỏ đi theo; chấm chạy từng đoạn rồi chạy hết vòng lặp. Kết thúc: thẻ 05 giữ viền `--sig`.
- **Không hiệu ứng** (giảm chuyển động / `?fx=0` / thiếu IntersectionObserver): đường nối vẽ sẵn, thẻ 05 có viền chữ ký, sticker không trôi.
- **Màu và decor:**
  - G-D13 theo cách (a): màu ô icon đi theo thứ tự bước, như bản Ngọc đã chọn.
  - G-D14: quầng và sticker chỉ nằm ngoài canvas. Section `overflow: clip` để không tràn sang section khác.
  - Sticker chỉ hiện ≥ 1200px.
- **Chống chữ lẻ cuối dòng:** `text-wrap: balance` cho Ví dụ, `pretty` cho tên và mô tả.

**Kiểm tra:**
- QA 6 cỡ × VI/EN: tổng lỗi 0, tương tác ✅. Đã cập nhật 3 kiểm tra S4 trong `browser-check.js`.
- breaks: 0.
- Ảnh và video ở `qa/s4/`:
  - `s4-{1440|1024|375}.png`
  - `s4-{1440|375}-context.png`
  - `s4-fx-{1440|375}.mp4`

### 7j. S4 · thay 3 sticker (18/12, Ngọc: "mấy cái này trông hơi xấu"; chờ Ngọc chọn)
- 3 bản thay sticker: `wireframe/cach-lam-v7-{1|2|3}.html`. Ảnh ở `wireframe/s4-v7/`, xem `v7-sheet-1440.jpg`.
- Tràn ngang 0, 0 lỗi.

| Bản | Thay bằng gì |
|---|---|
| 1 | Bỏ hẳn sticker. Giữ quầng màu + con trỏ |
| 2 | 2 lớp cửa sổ trắng xếp chồng ló sau mép trên canvas (giống node xếp lớp của monday) |
| **3** ⭐ | 5 ô icon của 5 bước (cùng màu và icon trong canvas) bay nhẹ: 3 ô cạnh tiêu đề, 2 ô ở góc dưới trái. Chỉ hiện ≥ 1200px; đứng yên khi bật giảm chuyển động |

### 7k. S4 · icon hệ khác + tiêu đề căn giữa (18/12; chờ Ngọc chọn kiểu icon)
Góp ý của Ngọc:
- Đổi sang hệ icon khác (bản ô icon cũ xấu).
- Không đặt icon cạnh tiêu đề và sub.
- Căn giữa tiêu đề và sub.
- Đặt icon vào chỗ trống phía dưới.

Đã làm:
- Tiêu đề và sub **căn giữa**, sub rộng tối đa 62ch.
- Bỏ hẳn sticker.
- 4 icon **Phosphor** (MIT; chưa dùng ở đâu trên trang) đặt ở **ô trống dưới phải của canvas**, tức hàng 2 cột 3, bên dưới nét vòng lặp. Bốn icon gợi việc marketing:
  - chart-line-up (N1)
  - megaphone (N4)
  - lightbulb (N3)
  - sparkle (N2)
- Icon bay nhẹ, đứng yên khi bật giảm chuyển động. Chỉ hiện ≥ 1024, vì bên dưới cỡ này canvas thành 1 cột và không còn ô trống.

| Kiểu | Mô tả |
|---|---|
| 1 · fill | Ô bo 30%, nền gradient theo màu họ, icon đặc trắng (kiểu icon ứng dụng) |
| 2 · duotone | Bong bóng tròn trắng ánh màu `-50`, viền `-line`, icon duotone màu `-text` |

- Trang: `wireframe/cach-lam-v8-{fill|duo}.html`
- Ảnh: `wireframe/s4-v8/v8-sheet-1440.jpg`
- Kiểm tra: tràn ngang 0, 0 lỗi.

**Ghi chú G-D14:** icon trang trí giờ nằm **trong** canvas, ở ô trống, theo yêu cầu của Ngọc. Khi chốt sẽ sửa G-D14 thành "decor được ở ngoài canvas hoặc ở ô trống của canvas, không che thẻ".
- **Vòng sau (18/12, Ngọc: "đừng nhiều màu, gọn bên dưới, ít icon, rải ra").**
  - Còn **3 icon** duotone (megaphone, lightbulb, chart-line-up), cỡ 40–48px.
  - Rải thưa theo đường chéo trong ô trống dưới phải; bong bóng trắng viền `--c-line`.
  - 2 bản:
    - `cach-lam-v8-mono.html`: icon xám mực.
    - `cach-lam-v8-tim.html`: icon một màu tím N2, cùng màu con trỏ.
  - Ảnh `wireframe/s4-v8/v9-sheet-1440.jpg`, `v9-zoom.png`.


**19/12 · Sửa theo góp ý Ngọc:** bỏ 2 sticker ở đầu section (biểu đồ, cửa sổ landing page); chuyển quyển sách sang mép phải dưới canvas (khoảng trống cạnh thẻ 05), xoay 8°; đổi màu sách từ tím N2 sang xanh ngọc N5 ("tím hơi sến"). Bản trước ở scratchpad `backup-s4-a4/`.

**19/12 · Tiêu đề S4 (Ngọc):** tiêu đề + sub **căn giữa từ 1024**, mobile/tablet giữ căn trái (so sánh `wireframe/s4-v7/s4-head-left-vs-center.jpg`). "nội dung" thêm vào `vn-compounds.txt` để không tách dòng; ở 320 sub dùng 15px để giữ 2 dòng (375 và 320: 2 dòng; ≥ 768: 1 dòng).

**19/12 · ✅ Ngọc: "Duyệt cach-lam".**


---

## 8. S5 Năng lực · S-a v1 (19/12)

Nền trắng (Mốc R). Chữ nguyên văn copy S5; số trong Ví dụ in đậm (chỉ trình bày). Tên dự án ở cột/nút dùng tên ngắn trong copy, dẫn tới `/case/{slug}`. Cả 3 phương án có cùng dải **Công cụ** (12 chip xám) ở cuối.

- Trang: `wireframe/nang-luc-v1-{a|b|c}.html` (`?fx=0` tắt hiệu ứng)
- Ảnh: `wireframe/s5-v1/` — `s5-{a,b,c}-vs-ref.jpg` (P-3), `s5-context-1440.jpg` (S4 → S5 → S7, P-4), `s5-sheet-1024.jpg`, `s5-sheet-375.jpg`, video `s5-{a,b,c}-fx-1440.mp4`
- Kiểm tra: tràn ngang 0, 0 lỗi console ở 1440/1280/1024/768/375/320.

| | A · Ma trận năng lực × dự án | B · Tab theo nhóm | C · Dải màu mở rộng |
|---|---|---|---|
| Ref | R4 Attio (lưới kẻ mảnh) + R13 Compositor (danh sách kẻ mảnh) | R8 ClickUp home ("AI solutions for every team") | R5 Jitter (khối bo lớn) + R10 Feral (bảng pastel) |
| Đổi hình thức (P-1) | **Có:** bảng ma trận thay cho danh sách; thấy ngay năng lực nào có dự án nào chứng minh | Không: tab là cách đóng gói | **Có:** accordion ngang, dải đóng chỉ hiện số + tên dọc |
| Điểm màu (P-2) | Chấm màu N1–N5 ở ô giao năng lực × dự án (+ gạch đầu dòng Ví dụ) | Nền `-50` của nhóm đang chọn + số lớn mờ | Cả 5 dải nền pastel cùng lúc |
| Bố cục ≥ 1200 | Cột Năng lực (tên Newsreader + mô tả) · cột Ví dụ · 4 cột dự án | Trái: 5 tab dọc · phải: bảng Mô tả / Ví dụ / Dự án | 5 dải cao 460px, dải mở chiếm ~50% |
| < 1200 / mobile | Hàng xếp chồng: tên, mô tả, nút dự án, Ví dụ (mất cột chấm) | < 1024: 5 bảng xếp chồng, mở hết | < 1024: accordion dọc, mở N1 |
| Hiệu ứng chính | Chấm nở lần lượt từng hàng, một lần (~1s). Giảm chuyển động / `fx=0`: hiện sẵn | Bảng mờ dần lên khi đổi tab | Dải giãn ra khi rê/bấm |
| Ẩn nội dung? | Không, thấy cả 5 nhóm | Ẩn 4/5 nhóm ở desktop | Ẩn 4/5 nhóm |
| Rủi ro | Cột Ví dụ hẹp ở 1200–1279; dạng bảng có thể "khô" | Người đọc lướt chỉ thấy N1; tab + bảng giống S3 (khung lớn) | Chữ dọc khó đọc; nhiều màu nhất (Ngọc từng thấy "màu mè"); dải bo lớn gần thẻ S3 |

**Vì sao khuyến nghị A:** nội dung S5 là quan hệ nhiều–nhiều giữa 5 năng lực và 4 dự án; ma trận là hình thức duy nhất cho thấy quan hệ này trong một cái nhìn, đúng câu sub "mỗi nhóm gắn với dự án cụ thể". Nhà tuyển dụng đọc lướt vẫn thấy đủ 5 nhóm (B, C giấu 4/5). Nền trắng kẻ mảnh tương phản với canvas chấm của S4 ngay trên. Màu N1–N5 chỉ làm tín hiệu (NT-2), đúng vai trò "màu họ năng lực để dành cho S5".


### 8b. S5 · S-a v2 (19/12) — Ngọc: "A cx ok nhưng còn gì thú vị hơn k?"

Giữ điểm mạnh của A (thấy đủ 5 nhóm, thấy quan hệ năng lực ↔ dự án), thêm tương tác hoặc hình thức mới. Chữ nguyên văn copy, không thêm nhãn mới.

- Trang: `wireframe/nang-luc-v2-{d|e|f}.html`
- Ảnh/video: `wireframe/s5-v2/` — `s5-{d,e,f}-vs-ref.jpg`, `s5-context-1440.jpg`, `s5-sheet-1024.jpg`, `s5-sheet-375.jpg`, `s5-{d,e,f}-fx-1440.mp4`
- Kiểm tra: tràn ngang 0, 0 lỗi console ở 6 khổ.

| | D · Ma trận sống | E · Sơ đồ nối | F · Danh mục chữ lớn + thẻ nổi |
|---|---|---|---|
| Ref | R4 Attio + R13 Compositor (như A) | R9 monday (đường mảnh, nền sáng) + biểu đồ nối hai cột | R13 Compositor (danh sách kẻ mảnh) + R15 Sweet House (thẻ giấy) + R1 (serif lớn) |
| Khác A ở đâu | Rê vào **cột dự án** → cột sáng, các năng lực dự án đó chứng minh sáng lên, phần còn lại mờ. Rê vào **hàng** → hàng tô màu nhóm, chấm có vòng | Cột trái 5 năng lực, cột phải 4 dự án, đường cong màu N nối giữa. Rê/bấm năng lực → đường của nó đậm, bảng dưới hiện Mô tả + Ví dụ. Rê dự án → thấy dự án đó gắn với những năng lực nào | Tên năng lực Newsreader rất lớn (48px). Rê vào hàng → hàng tô màu nhóm, tên trượt sang phải, **thẻ Ví dụ nổi theo con trỏ** (nghiêng −3°) |
| Đổi hình thức (P-1) | Có (ma trận + soi 2 chiều) | Có (sơ đồ quan hệ) | Có (danh mục kiểu tạp chí) |
| Điểm màu (P-2) | Chấm N1–N5 | Đường nối màu N1–N5 | Nền hàng + thẻ nổi màu nhóm |
| Hiệu ứng chính | Chấm nở từng hàng khi cuộn tới (một lần); soi hàng/cột theo thao tác | Đường nối vẽ ra lần lượt (một lần, ~2s); soi theo thao tác | Thẻ nổi theo con trỏ (theo thao tác) |
| Mobile | Như A: hàng xếp chồng | Danh sách: tên, mô tả, Ví dụ (chip màu), Dự án | Danh sách: Ví dụ hiện sẵn trong khung màu |
| Ẩn nội dung? | Không | Mô tả + Ví dụ chỉ hiện cho 1 nhóm đang chọn (desktop) | Ví dụ ẩn đến khi rê chuột (desktop); bàn phím/cảm ứng hiện sẵn |
| Rủi ro | Tương tác chỉ có ở ≥ 1200 | **Lặp ý "đường nối" của S4** ngay phía trên (khác kiểu: cong, màu, không chấm chạy) | Người không rê chuột không thấy Ví dụ ở desktop; tên dài chiếm nhiều chỗ |

**Vì sao khuyến nghị D:** giữ toàn bộ lợi thế của A (đọc lướt thấy đủ, không giấu nội dung) và thêm lớp "khám phá": nhà tuyển dụng rê vào một dự án là thấy ngay dự án đó chứng minh những năng lực nào, đúng định vị cầu nối Product–Brand–Growth. E đẹp và "wow" nhất nhưng lặp đường nối của S4 liền trên (trái quy tắc không lặp pattern). F hợp chất portfolio nhưng giấu Ví dụ sau thao tác.


### 8c. S5 · S-a v3 (19/12) — Ngọc chọn D, cần tối ưu

Ngọc: "Chọn D nhưng cần tối ưu hơn, phần chấm vẫn hơi thô và tôi chưa ưng màu lắm, có thể thử thêm 1 PA cân nhắc thu gọn các cột chấm lại… Dùng từ khác thay cho từ ví dụ, "91 fanpage" và "14 TTTM" có thể bỏ đi ở phần này".

**Copy (Ngọc yêu cầu, đã sửa `phase-04-copy-vi.md`):** nhãn S5 "Ví dụ" → **"Đã làm"**; bỏ số ở N4 "Customer journey cho TTTM", N5 "Make.com cho fanpage", "Implementation deck TTTM". Q-F4 đóng.

**Chấm (chung D2, D3):** từ chấm 18px có quầng mờ 5px → **chấm 12px sắc, không quầng**; ô trống còn chấm 4px màu `--c-line`. Rê chuột: chấm có vòng mảnh 1,5px cách 3px, màu `-mid` của nhóm.

**Màu (`?c=`):**
| Bản | Chấm lúc thường | Khi rê hàng | Ghi chú |
|---|---|---|---|
| `ink` (khuyến nghị) | Mực #12152B, gạch "Đã làm" xám | Chấm + gạch đổi sang màu nhóm, nền hàng `--c-alt` | Bớt cầu vồng; màu là tín hiệu khi tương tác (NT-1, NT-2). Màu nhóm vẫn ở chấm nhỏ cạnh N1–N5 |
| `deep` | Tông `-text` (đậm) từng nhóm | Nền hàng `-50` | Có màu nhưng trầm, ít "kẹo" hơn pastel |
| `pastel` | Tông `-mid` như D cũ | Nền hàng `-50` | Chỉ để so sánh |

**Bố cục:**
- **D2 · cột đầy đủ:** như D (Năng lực · Đã làm · 4 cột dự án 112px).
- **D3 · cột chấm thu gọn:** 4 cột 44px đặt ngay sau tên năng lực, tên dự án viết xiên 48° ở đầu cột (vẫn là link), "Đã làm" ở cuối hàng. Khối chấm gọn như một mini-map; cột Đã làm rộng hơn.

- Trang: `wireframe/nang-luc-v3-{d2|d3}.html?c=ink|deep|pastel`
- Ảnh/video: `wireframe/s5-v3/` — `s5-{d2,d3}-mau.jpg` (3 cách phối màu), `s5-hover.jpg`, `s5-context-1440.jpg`, `s5-sheet-1024.jpg`, `s5-sheet-375.jpg`, `s5-{d2,d3}-fx-1440.mp4`
- Kiểm tra: tràn ngang 0, 0 lỗi console ở 6 khổ. < 1200 hai bản như nhau (hàng xếp chồng, nhãn "Đã làm" hiện trên danh sách).

**Khuyến nghị: D3 + màu mực.** D3 gọn hơn, khối chấm đọc như một bản đồ nhỏ ngay cạnh tên năng lực, nhãn xiên tạo điểm nhìn mà không thêm màu. Màu mực giải quyết "chưa ưng màu": trang không còn 5 màu cùng lúc, màu nhóm chỉ hiện khi người xem tương tác. Rủi ro D3: chữ xiên khó đọc hơn chữ ngang một chút; khoảng trống bên phải cột Đã làm khá lớn ở 1440.


### 8d. S5 · S-b dựng vào src (19/12) — Ngọc chốt "D2 pastel"

- File: `src/sections/nang-luc.html|css|js`; `src/sections.json` S5 → `built`. Class tiền tố `.s-nang-luc__*`; JS chỉ chạy trong `[data-section="nang-luc"]`.
- Nhãn N1–N5 dùng component chung `.tag[data-n]` (C-TAG, G-R5) thay cho nhãn riêng ở wireframe.
- Bảng là `<table>` thật, `aria-labelledby` trỏ về H2 (không thêm caption mới). Ô có chấm: `role="img" aria-label="Có"`.
- Chỉ giữ màu pastel (bỏ biến `?c=`). Chấm 12px; khi soi có vòng 1,5px màu `-mid`.
- < 1200: mỗi năng lực một khối, nút dự án thay cho chấm, nhãn "Đã làm" hiện trên danh sách.
- Test thêm vào `tools/browser-check.js` (4 test S5: giảm chuyển động, cấu trúc bảng, hiệu ứng chấm, soi cột/hàng).
- QA: `qa.py` tổng lỗi 0 (6 khổ × VI/EN + tương tác), `breaks.py` tổng 0. Ảnh/video: `qa/s5/`.

**19/12 · Sửa theo Ngọc (S-c):** nhãn "Đã làm" → **"Việc tiêu biểu"** (copy đã sửa, lịch sử 19/12). Tiêu đề + sub **căn giữa từ 1024** (max-width 760px), cùng nhịp S4; mobile/tablet căn trái. So sánh: `qa/s5/s5-head-left-vs-center.jpg`. QA 0 lỗi, breaks 0, chụp lại `qa/s5/`.

**19/12 · ✅ Ngọc: "Duyệt nang-luc".**


---

## 9. S7 Về tôi · S-a v1 (19/12)

Nền `--c-alt` (G-R1). Chữ nguyên văn copy S7. Số chứng chỉ in đậm/số lớn (chỉ trình bày). Vị trí: phần trước " · " in đậm (chỉ trình bày).

- Trang: `wireframe/ve-toi-v1-{a|b|c}.html` (`?fx=0` tắt hiệu ứng)
- Ảnh/video: `wireframe/s7-v1/` — `s7-{a,b,c}-vs-ref.jpg`, `s7-context-1440.jpg` (S5 → S7 → S8), `s7-sheet-1024.jpg`, `s7-sheet-375.jpg`, `s7-{a,b,c}-fx-1440.mp4`
- Kiểm tra: tràn ngang 0, 0 lỗi console ở 6 khổ.

| | A · Bài viết 2 cột + thẻ ảnh | B · Biểu đồ thời gian | C · Thẻ hồ sơ |
|---|---|---|---|
| Ref | R1 Granola (serif biên tập) + R15 Sweet House (thẻ giấy lệch lớp) | R4 Attio (kẻ mảnh) + R8 ClickUp (hàng số lớn) | R12 tabOS (thẻ giao diện) |
| Đổi hình thức (P-1) | Không (bài viết + timeline quen thuộc) | **Có:** kinh nghiệm thành biểu đồ thanh theo tháng, thấy độ dài và chỗ chồng (vừa học vừa thực tập) | **Có:** "hồ sơ khách hàng" kiểu CRM |
| Điểm màu (P-2) | Ảnh (quầng `--sig` của khung giữ chỗ) | Không màu: thanh mực, học vấn sọc xám; điểm nhấn là 3 số chứng chỉ lớn | Không màu: cửa sổ trắng trên nền alt |
| Ảnh | Ảnh lớn 4:5 (cần ảnh thứ 2, khác Hero) | Không ảnh | Ảnh tròn 112px |
| Hiệu ứng | Thẻ ảnh trượt lên, xoay về | Vạch thời gian quét, thanh hiện theo | Cửa sổ nổi lên |
| Mobile | Chữ trước, ảnh + chứng chỉ cuối | Biểu đồ giữ trục năm (2021, 2023, 2025), nhãn trên thanh | Cửa sổ một cột |
| Rủi ro | Cột ảnh trống phía dưới ở desktop (ảnh dính khi cuộn); lặp ảnh Hero nếu dùng cùng ảnh | Nhãn năm trục là chữ mới (số, chỉ trình bày); không có ảnh | Khung cửa sổ gần với canvas S4; nhãn tên "Phùng Minh Ngọc" lặp header |

**Vì sao khuyến nghị B:** S7 là nơi nhà tuyển dụng đối chiếu CV. Biểu đồ cho thấy ngay độ dài từng vị trí và việc vừa học vừa thực tập, rõ hơn danh sách ngày tháng, và hợp với vai trò Product/Growth (quen đọc biểu đồ). Chứng chỉ thành 3 số lớn tạo điểm nhìn mà không cần màu. Không dùng ảnh nên không lặp ảnh Hero. Khác hẳn S5 liền trước (bảng chấm màu, nền trắng): S7 không màu, nền alt, chuyển động là vạch quét theo thời gian.

**Câu hỏi mở:**
- Q-S7-1 (Q-I8 cũ) — **đóng 19/12: đổi "Nguyên tắc làm việc"**: tiêu đề khối "Tôi làm việc thế nào" gần trùng S4 "Tôi làm một dự án như thế nào". 05a đề xuất đổi "Nguyên tắc làm việc". Giữ nguyên chữ đến khi Ngọc trả lời.
- Q-S7-2 — **đóng 19/12: S7 dùng ảnh khác Hero (chờ Ngọc gửi)**: A/C cần ảnh. Hero đã dùng ảnh chân dung; S7 dùng ảnh thứ 2 (ảnh làm việc) hay dùng lại?

## 9b. S7 Về tôi · S-a v2: lai A + C (19/12)

Ngọc: "Có phương án nào mix A C k? C nhìn gọn gàng nhưng A bắt mắt hơn chút." Giữ chữ nguyên văn copy S7. Nền `--c-alt`. Hiệu ứng chính duy nhất: thẻ ảnh trượt lên + xoay về một lần (1s); `?fx=0` hoặc giảm chuyển động → hiện sẵn.

| PA | Ref | Mượn | Bỏ | Điểm màu (P-2) |
|---|---|---|---|---|
| **AC1** hồ sơ có thẻ ảnh nhô khỏi khung | R12 tabOS (khung cửa sổ, C) + R15 Sweet House (thẻ giấy, A) | Khung cửa sổ 2 cột của C: cột trái tên + vai trò hiện tại + chứng chỉ; cột phải giới thiệu serif, 4 nguyên tắc 2×2 có số serif, kinh nghiệm dạng nhật ký. Thẻ ảnh giấy của A (xoay −3°, lớp giấy phía sau) **nhô lên khỏi mép trên khung** 96px | Ảnh tròn của C, checklist ✓ của C, viền gradient R12, họa tiết kawaii R15 | Thẻ ảnh phá khung |
| **AC2** thẻ ảnh + danh sách gọn | R1 Granola (2 cột, serif, A) + R15 (thẻ giấy) + R12 (khối gọn) | Bố cục 4/8 của A: cột trái dính khi cuộn (thẻ ảnh 330px + tên + chứng chỉ); cột phải H2 + giới thiệu serif + 1 khung trắng chứa nguyên tắc và kinh nghiệm theo kiểu gọn của C | Thẻ 2×2 có nền của A, dòng thời gian dọc dài của A | Thẻ ảnh lớn |

Mobile (< 1024): AC1 khung xếp 1 cột, ảnh 150/110px nằm cạnh tên. AC2 xếp H2 → ảnh + tên + chứng chỉ → giới thiệu → khung nguyên tắc/kinh nghiệm.

Nhãn mới (chỉ trình bày, không phải copy mới): tên "Phùng Minh Ngọc" (lấy từ footer) và dòng vai trò hiện tại (lấy từ mục kinh nghiệm đầu tiên); nhãn "Chứng chỉ" đã có từ v1.

**Vì sao khuyến nghị AC1:** giữ được độ gọn của C (mọi thứ trong một khung, đọc như hồ sơ) mà vẫn có điểm nhìn của A nhờ thẻ ảnh nhô khỏi khung. Khác S5 liền trước (bảng chấm màu nền trắng, tiêu đề căn giữa trên bảng) ở hình dạng: S7 là một khung nổi có ảnh, không màu N. AC2 đẹp ở 1440 nhưng ảnh to chiếm cả cột trái, phụ thuộc nhiều vào chất lượng ảnh Ngọc gửi.

- Wireframe: `wireframe/ve-toi-v2-{ac1,ac2}.html`
- Ảnh/video: `wireframe/s7-v2/` — `s7-{ac1,ac2}-vs-ref.jpg`, `s7-v2-context-1440.jpg` (S5 → S7 → S8), `s7-v2-sheet-1024.jpg`, `s7-v2-sheet-375.jpg`, `s7-{ac1,ac2}-fx-1440.mp4`
- Kiểm tra: 6 khổ × 2 PA, tràn ngang 0, lỗi console 0.
- Câu hỏi vẫn mở: Q-S7-1 (Q-I8), Q-S7-2 (ảnh thứ 2 hay dùng lại ảnh Hero).

## 9c. S7 Về tôi · AC1 v3 (19/12)

Ngọc: "AC1 ok nhưng phần bên trái nên dịch xuống 1 chút cho đỡ lệch và trống bên dưới. Về tôi nên có thêm 1 câu sub cho đồng bộ các phần trên và đỡ trống." Đổi nguyên tắc 04 (đã ghi `phase-04-copy-vi.md`).

- Cột trái (≥ 1024): thẻ ảnh nhô khỏi khung −96 → −40px, ảnh 250 → 276px (1024–1199: 256px). Cả cột dịch xuống khoảng 56px, phần trống dưới chứng chỉ giảm từ ~210 xuống ~110px ở 1440.
- Tiêu đề: thêm sub, cùng kiểu S4/S5 (`--fs-lead`, `--c-ink-800`, căn giữa ≥ 1024, căn trái < 1024; trước đó S7 căn giữa ở mọi khổ).
- Sub: **đề xuất, chờ Ngọc chốt** (chưa ghi vào copy). a "Nền tảng, nguyên tắc làm việc và chặng đường của tôi." · **b "Từ thương hiệu bán lẻ đến sản phẩm B2B SaaS." (khuyến nghị)** · c "Người đứng sau những dự án bạn vừa xem." Xem bản khác bằng `?sub=a|c`.
- Wireframe `wireframe/ve-toi-v3-ac1.html`; ảnh/video `wireframe/s7-v3/` (`s7-ac1-v2-vs-v3-1440.jpg`, `s7-sub-abc-1440.jpg`, `s7-ac1-v3-sheet.jpg`, `s7-ac1-v3-fx-1440.mp4`). 6 khổ: tràn ngang 0, lỗi 0.

## 9d. S7 Về tôi · AC1 v4 (19/12)

Ngọc: "Cụm bên trái dịch hẳn xuống vào trong box luôn đi", chốt sub "Nền tảng, nguyên tắc và quá trình làm việc", gửi lại 4 nguyên tắc (đã ghi `phase-04-copy-vi.md`).

- Thẻ ảnh nằm hẳn trong khung (bỏ phần nhô −40px), đệm trên 36px. Ảnh 268px (≥ 1200), 288px (1024–1199, cột phải dài hơn nên ảnh to hơn để cân). Chấm cửa sổ về mép trái 18px.
- Điểm nhấn của A còn lại: thẻ ảnh giấy xoay −3° có lớp giấy phía sau; hiệu ứng trượt lên + xoay về giữ nguyên.
- Sub dùng nguyên văn (không có dấu chấm cuối, khác sub S3/S4/S5).
- Wireframe `wireframe/ve-toi-v4-ac1.html`; ảnh/video `wireframe/s7-v4/` (`s7-ac1-v3-vs-v4-1440.jpg`, `s7-ac1-v4-sheet.jpg`, `s7-v4-context-1440.jpg`, `s7-ac1-v4-fx-1440.mp4`). 6 khổ: tràn 0, lỗi 0.

## 9e. S7 Về tôi · AC1 v5 (19/12)

Ngọc trả lời: sub thêm dấu chấm · giữ "hiệu quả" · đổi tiêu đề khối thành "Nguyên tắc làm việc" (Q-I8 đóng) · S7 dùng ảnh khác Hero · intro mới 3 câu · chứng chỉ gọn + pastel · hỏi cột trái có nên thêm thông tin cho đầy đặn.

- Copy đã cập nhật `phase-04-copy-vi.md` (sub, tiêu đề khối, intro).
- Chứng chỉ: chip nhỏ (13px, đệm 3×10px, 1 hàng ở ≥ 375), nền gradient `--n2-line` → `--n5-line`, chữ mực. **Ngoại lệ màu đề xuất (G-R7):** đây là trang trí, không gắn một nhóm N nào (giống quầng nền Hero); không dùng một họ N đơn lẻ để tránh đọc nhầm thành "nhóm năng lực". Chờ Ngọc duyệt cùng S7.
- Sửa chữ hiển thị: "HSK 5" → **"HSK5"** đúng copy (bản trước tách số để in đậm, lỡ thêm dấu cách).
- 320: ảnh 80px, tên 1.125rem để tên không chạm mép khung.
- **v5a:** giữ bố cục v4. Intro dài hơn nên cột phải cao thêm, cột trái trống ~170px dưới chứng chỉ ở 1440.
- **v5b (khuyến nghị):** chuyển dòng Học vấn (Cử nhân Quản trị Thương hiệu · ĐHQGHN · GPA 3.6 · 09/2021 – 07/2025) sang cột trái, trên Chứng chỉ. Không thêm chữ mới; chỉ **tách nhãn** "Kinh nghiệm & học vấn" → "Kinh nghiệm" (cột phải) + "Học vấn" (cột trái) — chờ Ngọc duyệt rồi mới ghi copy. Hai cột gần bằng nhau ở 1440; cột trái thành "hồ sơ" (ai, học gì, chứng chỉ gì), cột phải là "làm gì, làm thế nào".
- Wireframe `wireframe/ve-toi-v5a-ac1.html`, `ve-toi-v5b-ac1.html`; ảnh/video `wireframe/s7-v5/`. 6 khổ × 2: tràn 0, lỗi 0.

## 9f. S7 Về tôi · S-b (19/12)

Ngọc: "Duyệt v5b dựng S7" (kèm duyệt tách nhãn Kinh nghiệm / Học vấn và ngoại lệ màu chip chứng chỉ).

- `src/sections/ve-toi.{html,css,js}` (sinh từ scratchpad `gen/build_s7.py`); `sections.json` ve-toi → built. Tiền tố `.s-ve-toi__*`; JS chỉ chạy trong `[data-section="ve-toi"]`.
- Khác wireframe (chỉ kỹ thuật): khoảng cách tiêu đề → khung dùng token `--sp-20` (80px, wireframe 88px); nền cột trái `color-mix(--c-alt 50%, --c-surface)` thay mã cứng; khung ảnh giữ chỗ dùng tông `-50` (bỏ `--sig` vì `--sig` chỉ được 3 chỗ) và bỏ nhãn "Ảnh · chờ Ngọc gửi" (theo Hero); khi có ảnh đặt `<img>` vào `.s-ve-toi__img`.
- Dòng vai trò: "· chữ đầu" dính với chữ trước (nbsp) để 375 không còn "1Office" lẻ dòng (breaks.py).
- Heading: H2 → h3 nhãn khối (Học vấn, Chứng chỉ, Nguyên tắc làm việc, Kinh nghiệm) → h4 tên nguyên tắc.
- QA: `qa.py` 0 lỗi (thêm 3 kiểm tra S7: giảm chuyển động, cấu trúc + chờ hiệu ứng, cuộn tới → done); `breaks.py` 0. Ảnh `qa/s7/` (1440, 1024, 375, ngữ cảnh 1440/375, video hiệu ứng).

**19/12 · ✅ Ngọc: "Duyệt ve-toi".** S7 chốt theo `src/sections/ve-toi.*` (AC1 v5b). Còn chờ: ảnh S7 (khác Hero).

## 10. S8 Liên hệ · S-a v1 (19/12)

Nền trắng (G-R1), footer `--c-alt` phía dưới. Chữ nguyên văn copy S8, đọc thẳng từ `phase-04-copy-vi.md`. Nút "Gửi email cho tôi" → `mailto:` email ở footer. "Về số liệu" là `<details>` (không cần JS), mặc định đóng ở A, C.

| PA | Mượn | Bỏ | Điểm màu (P-2) | Hiệu ứng |
|---|---|---|---|---|
| A · Lời mời căn giữa | R13: khối chữ căn giữa, 1 nút đặc · R10: quầng 3 điểm màu tông `-50` | Ảnh, nút phụ của R13; hạt nhiễu R10 | Quầng pastel sau chữ (trang trí, như quầng Hero) | Quầng nở ra một lần (1,4s) |
| B · Chia đôi, ghi chú mở sẵn (đổi hình thức: accordion → ghi chú luôn mở) | R4/R13: danh sách kẻ mảnh trong khối nền alt | Mock, nền tối | 4 chip vai trò màu theo đúng dòng vai trò Hero (Product N2, Brand N4, Growth N3, Strategy N1) | 3 dòng ghi chú kẻ vạch rồi hiện lần lượt |
| **C · Áp phích chữ lớn** (P-1: đổi hình thức, gợi lại Hero) | R1: serif rất lớn · R16: dòng meta mảnh trên tiêu đề | Nền tối, 3D, bộ đếm chương | Chấm xanh "đang tìm" (`--c-status-ok`, giống badge Hero) + dòng 2 nghiêng | 2 dòng chữ trồi lên + đường kẻ chạy, một lần (1,5s) |

**Vì sao khuyến nghị C:** S8 là lời kết, chỉ có 1 lời mời + 1 hành động, nên chữ là hình ảnh chính. C khép lại trang bằng đúng cách Hero mở đầu (chữ rất lớn + chấm xanh "Đang tìm cơ hội mới") nhưng không lặp bố cục Hero. Khác hẳn S7 liền trước (khung hồ sơ có viền, nền alt): C mở, không khung, nền trắng. A theo đúng kế hoạch Mốc R (chữ lớn căn giữa) nhưng S4/S5/S7 đã căn giữa tiêu đề nên A ít khác biệt; quầng pastel cũng gần quầng Hero. B rõ ràng nhất về bằng chứng số liệu nhưng làm ghi chú nổi ngang lời mời.

Trình bày (không đổi chữ): A/C ngắt sub sau "Strategy." (≥ 600); B tách phần vai trò của sub thành 4 chip (`aria-label` giữ câu gốc); C tách H2 thành 2 dòng.

- Wireframe: `wireframe/lien-he-v1-{a,b,c}.html`
- Ảnh/video: `wireframe/s8-v1/` — `s8-{a,b,c}-vs-ref.jpg`, `s8-context-1440.jpg` (S7 → S8 → footer), `s8-sheet-1024.jpg`, `s8-sheet-375.jpg`, `s8-{a,b,c}-fx-1440.mp4`
- Kiểm tra: 6 khổ × 3 PA, tràn ngang 0, lỗi console 0.

**Câu hỏi:**
- Q-I12 (mở từ L1): dòng 2 "Về số liệu" chưa có 🔵 (dòng 1 có 🟢); thêm 🔵 cho đối xứng? Có thêm liên kết nhỏ từ S3 xuống ghi chú này không (cần nhãn mới)?
- Q-S8-1: B dùng màu N cho 4 vai trò (như Hero) — ngoại lệ G-R7 giống Hero; chỉ hỏi nếu chọn B.

## 10b. S8 Liên hệ · S-a v2 (19/12)

Ngọc (về v1 A/B/C): "nhạt nhẽo quá". v2 thêm màu và đồ trang trí, vẫn trên nền trắng (G1, G-R1), không dùng `--sig`, chữ nguyên văn copy S8.

| PA | Ref · mượn | Bỏ | Điểm màu (P-2) | Hiệu ứng (một lần) |
|---|---|---|---|---|
| D · Lá thư | R15 Sweet House: thẻ giấy, tem · R10 Feral: phong bì tông `-line`/`-50` | Ren, họa tiết kawaii | Phong bì pastel + tem có chấm xanh "đang tìm" | Lá thư trượt lên khỏi phong bì (1,3s) |
| **E · Bento pastel + con trỏ** (khuyến nghị) | R3 Clay: bento ô lớn + ô nhỏ · R5 Jitter: thẻ bo lớn, nhiều màu | Minh hoạ 3D, logo | Ô chính nền mesh pastel + 4 ô vai trò màu theo dòng vai trò Hero (Product N2, Brand N4, Growth N3, Strategy N1) | Các ô hiện lần lượt, con trỏ "Minh Ngọc" (như S4) bay tới và bấm nút "Gửi email cho tôi" (2,5s) |
| F · Băng dính chữ | R11 Lenis: chữ trượt ngang · R16: chữ rất lớn | Cuộn liên tục, nền tối | 2 băng dính chéo `--n2-line`, `--n5-line`, chữ vai trò màu N | 2 băng trượt ngược chiều rồi dừng (1,7s) |

**Vì sao khuyến nghị E:** nhiều màu nhất mà vẫn gọn; 4 ô vai trò lặp lại đúng màu dòng vai trò ở Hero nên trang mở và kết bằng cùng một bộ màu; con trỏ "Minh Ngọc" bấm nút là cách kể "gửi email cho tôi" bằng hình, dẫn mắt thẳng vào hành động duy nhất của section. Khác S7 liền trước (một khung cửa sổ trắng trên nền alt): E là bento nhiều ô màu trên nền trắng. D dễ thương, hợp chữ "email" nhưng chiếm nhiều chiều cao; F bắt mắt nhất nhưng chữ trên băng lặp lại sub.

Trình bày (không đổi chữ): E tách phần vai trò của sub thành 4 ô (`aria-label` giữ câu gốc), phần còn lại "Toàn thời gian, onsite hoặc remote." nằm trong ô chính. F: chữ trên băng là trang trí (`aria-hidden`), sub vẫn hiện đủ bên dưới. Con trỏ "Minh Ngọc" (E) lặp lại trang trí của S4, không liền kề.

**Ngoại lệ màu cần duyệt (G-R7):** D/E/F dùng màu N cho 4 vai trò hoặc nền trang trí — giống dòng vai trò Hero.

- Wireframe: `wireframe/lien-he-v2-{d,e,f}.html`
- Ảnh/video: `wireframe/s8-v2/` — `s8-{d,e,f}-vs-ref.jpg`, `s8-v2-context-1440.jpg`, `s8-v2-sheet-1024.jpg`, `s8-v2-sheet-375.jpg`, `s8-{d,e,f}-fx-1440.mp4`
- Kiểm tra: 6 khổ × 3 PA, tràn ngang 0, lỗi console 0.

## 10c. S8 Liên hệ · S-b (19/12)

Ngọc: "D nha, bỏ phần về số liệu đi". Copy S8 bỏ accordion "Về số liệu" (Q-I12 đóng); section còn H2 + sub + 1 nút.

- `src/sections/lien-he.{html,css,js}` (sinh từ scratchpad `gen/build_s8.py`); `sections.json` lien-he → built (6/6). Tiền tố `.s-lien-he__*`; JS chỉ chạy trong `[data-section="lien-he"]`.
- Bố cục: phong bì (mặt sau + nắp chữ V, tông `-50`/`-line` của N2, N4, N5) ôm lá thư trắng xoay −1°; tem viền đứt tông N1 chứa chấm xanh "đang tìm" (`--c-status-ok`, như badge Hero). Phong bì, tem: `aria-hidden`. Nút "Gửi email cho tôi" → `mailto:` email ở footer. Không dùng `--sig`.
- Hiệu ứng chính duy nhất: lá thư trượt lên khỏi phong bì (1,1s, xong ở 1,3s), một lần, ngưỡng 35%. `?fx=0`, giảm chuyển động hoặc thiếu IntersectionObserver → lá thư nằm sẵn.
- Khác wireframe (chỉ kỹ thuật): bỏ accordion; sub giữ nbsp ở "Growth · Strategy." để 320 không còn "Strategy." lẻ dòng; thêm cụm "thời gian" vào `src/vn-compounds.txt` để 375 không tách "thời / gian" (bản trước: scratchpad `vn-compounds.before-s8.txt`).
- QA: `qa.py` 0 lỗi (thêm 3 kiểm tra S8: giảm chuyển động, cấu trúc + chờ hiệu ứng, cuộn tới → done + nút không bị nắp phong bì che); `breaks.py` 0. Ảnh `qa/s8/` (1440, 1024, 375, ngữ cảnh 1440/375, video hiệu ứng).

## 10d. S8 Liên hệ · v3 (19/12)

Ngọc (về D đã dựng): "trông bức thư hơi giả trân mà hiệu ứng cx giả trân". Lý do: D mô phỏng vật thật (phong bì, tem, giấy nghiêng −1°) trong khi cả trang phẳng và gọn; lá thư trượt dài 150px giống hoạt hình. v3 bỏ vật thể mô phỏng, giữ màu; hiệu ứng ngắn (dịch ≤ 16px hoặc vẽ một nét). Bỏ chấm xanh đứng một mình (không có chữ đi kèm nên không có nghĩa). Chữ nguyên văn copy S8, không accordion, nền section trắng, không `--sig`.

| PA | Ref · mượn | Bỏ | Điểm màu (P-2) | Hiệu ứng (một lần) |
|---|---|---|---|---|
| **G · Thẻ màu mesh** (khuyến nghị) | R10 Feral: mesh 4 điểm màu sắc liền kề + hạt nhiễu nhẹ · R9 monday: dải lời mời cuối trang căn giữa · R5 Jitter: thẻ bo lớn | Gradient đậm, nút màu, ảnh | Cả thẻ: mesh tông `-line`/`-50` của N2, N5, N4, N1 | Thẻ hiện lên 16px, mesh xoay nhẹ về chỗ (1,5s) |
| H · Chữ lớn + bút dạ | R1 Granola: serif lớn biên tập · R16 Yogi Suria: chữ là hình chính | Dòng meta, nền tối | Nét bút dạ pastel (N2 → N5) dưới "cơ hội mới" + 4 chip vai trò màu như Hero | Nét bút dạ vẽ từ trái sang (0,9s) |
| I · Bento (E bỏ con trỏ) | R3 Clay: bento ô lớn + ô nhỏ · R5 Jitter: thẻ bo lớn nhiều màu | Con trỏ "Minh Ngọc" bấm nút (dễ giả như D) | Ô chính mesh + 4 ô vai trò màu như Hero | Các ô hiện lần lượt, dịch 14px (1,2s) |

**Vì sao khuyến nghị G:** đây là cách kết trang quen thuộc của web SaaS (monday, ClickUp): một khối màu, một câu mời, một nút. Không có vật thể giả nên không "giả trân", màu vẫn đủ để không nhạt. Khác S7 liền trước (khung trắng viền, nền alt): G là thẻ màu đặc trên nền trắng, không viền, không chia cột. H nhẹ nhất, mở lại Hero (chữ lớn + nét màu) nhưng gần với S7 về độ "trắng". I nhiều màu nhất nhưng lặp kiểu bento và nhiều khối hơn mức một lời mời cần.

Trình bày (không đổi chữ): H và I tách phần vai trò của sub thành 4 chip/ô (`aria-label` giữ câu gốc). G giữ sub nguyên câu. **Ngoại lệ màu (G-R7):** màu N làm nền trang trí (G) hoặc theo vai trò như Hero (H, I).

- Wireframe: `wireframe/lien-he-v3-{g,h,i}.html` (sinh từ scratchpad `gen/gen_s8v3.py`)
- Ảnh/video: `wireframe/s8-v3/` — `s8-{g,h,i}-vs-ref.jpg`, `s8-v3-context-1440.jpg`, `s8-v3-sheet-1024.jpg`, `s8-v3-sheet-375.jpg`, `s8-{g,h,i}-fx-1440.mp4`
- Kiểm tra: 6 khổ × 3 PA, tràn ngang 0, lỗi console 0.
- `src/sections/lien-he.*` vẫn là D; chọn xong sẽ dựng lại.

## 10e. S8 Liên hệ · chốt (21/12)

Ngọc: "Duyệt lien-he", hỏi lại vì v3 đang chờ → "Duyệt D như đang dựng". S8 chốt theo `src/sections/lien-he.*` (D lá thư, mục 10c), gồm ngoại lệ màu phong bì/tem (G-R7, trang trí như Hero). v3 G/H/I (mục 10d) không dùng, giữ làm lịch sử. Chú thích nhãn 🟢/🔵 chuyển sang trang case (chờ chốt vị trí).

## 11. Trang case · Case 1 `/case/landing-page-1office` · S-a v1 (21/12)

Ngọc: "Làm case 1". Case 1 dài nhất (~1.270 chữ, có thêm Ba nhóm trang + Deep dive), chọn xong sẽ làm khung cho case 2–4. Phương án vẽ **cả trang** vì các khối phải khác pattern với khối liền kề. Chữ đọc thẳng từ `phase-04-copy-vi.md` (CASE 1), nguyên văn; nhãn khối là tên tiếng Việt trong copy, không hiện mã C1–C9. Màu: tông `-50`/`-line` của **N2 + N1** = đúng 2 tag năng lực của case 1 (Product Marketing · Research & Strategy), nên màu vẫn mang nghĩa nhóm năng lực (G-R7). `--sig` chỉ ở thanh tiến độ đọc trên cùng (đúng chỗ đã cho phép). Nền: trắng, có dải `--c-alt` (G-R1, G1).

| PA | Ref · mượn | Bỏ | Điểm màu (P-2) | Hiệu ứng | Pattern từng khối |
|---|---|---|---|---|---|
| **A · Chương biên tập** (khuyến nghị) | R16: bộ đếm "04 / 07" + mục lục chương sáng theo vị trí · R1: serif biên tập, khung ghim khi cuộn · R4: bảng kẻ mảnh | 3D, nền tối, nền ngà | Khung ảnh 1CRM trên nền mesh N2 → N1 | C1: ảnh hiện lên 16px khi tải · **Cách làm: khung ghim bên phải đổi ảnh theo bước đang đọc** (hiệu ứng chính) | C1 chữ trái / ảnh phải · Tóm tắt: đoạn serif lớn + 3 số xếp dọc · Bối cảnh + Vai trò: một dải nền alt 2 cột · Ba nhóm trang: 3 cụm bảng kẻ mảnh, câu hỏi làm tiêu đề, ảnh nhỏ từng trang · Cách làm: ghim · Deep dive: bảng so sánh 3 cột, trường thẳng hàng · Sản phẩm đầu ra: lưới ảnh bất đối xứng · Kết quả & bài học: dải kết quả + danh sách đánh số · Dự án tiếp: chữ rất lớn |
| B · Bento tươi | R3: bento ô chữ + ô số · R12: màu ở khung bao (viền gradient N2 → N1 quanh ảnh) · R5: thẻ bo lớn | Minh hoạ 3D, gradient tím đậm | Viền khung ảnh C1 + ô Tóm tắt mesh N2/N1 + thẻ Kết quả | **Số Tóm tắt đếm lên một lần** | C1 căn giữa, meta thành chip · Tóm tắt bento · Bối cảnh / Vai trò 2 thẻ · Ba nhóm trang: tab (WAI-ARIA), mỗi trang 1 thẻ có ảnh · Cách làm: hàng xen kẽ chữ – ảnh · Deep dive: 3 thẻ có ảnh trang, trường thẳng hàng (subgrid) · Sản phẩm đầu ra: mosaic · Kết quả: thẻ kết quả dính trái + bài học thành thẻ · 2 thẻ cuối |
| C · Hồ sơ dự án | R4: trắng–đen, kẻ mảnh · R14: nhãn nhỏ, ảnh xếp · R13: danh sách kẻ mảnh | Bố cục 1 màn hình, ảnh tối | Khung ảnh 1CRM nền N2 → N1 | **Ảnh 1CRM mở từ dưới lên khi tải** | Cột thông tin (tag, meta, nút, mục lục) dính bên trái suốt trang · Tóm tắt: đoạn lớn + 3 số hàng ngang · Bối cảnh / Vai trò: bảng 2 cột · Ba nhóm trang: lưới ô có ảnh trang · Cách làm: bảng gọn + dải 4 ảnh tài liệu · Deep dive: accordion, mở sẵn ① · Sản phẩm đầu ra: dải cuộn ngang có nút · Bài học: câu đậm cỡ lớn như câu trích |

**Vì sao khuyến nghị A:** case 1 dài gấp đôi các case khác. Mục lục chương với bộ đếm giúp nhà tuyển dụng biết mình đang ở đâu và nhảy thẳng tới Deep dive hoặc Kết quả. Mọi chữ hiện đủ, không giấu sau tab hay accordion; Ba nhóm trang vẫn lướt được nhờ câu hỏi làm tiêu đề và ảnh nhỏ từng trang. Cách làm (phần thể hiện hướng C rõ nhất) có khung ghim đổi ảnh tài liệu theo bước, đúng gợi ý R1 trên ref board, và ảnh tài liệu thiếu vẫn không làm trống nửa trang. Deep dive dạng bảng so sánh để đọc ngang 3 trang. B tươi và nhiều màu nhất nhưng giấu 8/11 trang sau tab và lặp kiểu bento của S3. C gọn, giống "hồ sơ", nhưng cột trái chiếm chỗ ở 1024–1279 và Deep dive phải bấm mới đọc được ② ③.

**Trình bày (không đổi chữ):** meta C1 tách 3 trường không nhãn (1Office · vai trò · thời gian) và 2 trường có nhãn (Phối hợp, Công cụ); "Phụ trách" tách theo dấu phẩy thành chip (A) hoặc danh sách (B); "Kết quả" tách theo "·" thành 3 mục; dòng Conversion chỉ hiện cờ [CHỜ], bỏ ghi chú nội bộ "— xem đề xuất…". Cờ [XÁC NHẬN] / [CHỜ] hiện thành nhãn vàng ở wireframe để Ngọc thấy, **gỡ trước khi phát hành**. 🟢 hiện thành chấm xanh "Số đo được".

**Chú thích 🟢 (đề xuất copy, chờ Ngọc):** đặt một dòng dưới Deep dive (nơi đầu tiên có nhãn 🟢), dùng lại câu cũ của "Về số liệu": "Số tự đo, lấy từ kế hoạch website, CRM và file làm việc."

**Ảnh:** dùng ảnh màn đầu live (công khai) ở `assets/live/` → `wireframe/case1-v1/img/*.webp`; 1SIGN là bản cũ. Hệ nhân vật Nhân sự số: ảnh xem trước của bộ DE Web Kit (4 vai trò × 4 phong cách). Chưa có: 4 ảnh master layout, ảnh tài liệu nội bộ cho Cách làm (giữ chỗ đúng tỉ lệ, ghi tên tài liệu), ảnh toàn trang.

- Wireframe: `wireframe/case1-v1-{a,b,c}.html` (sinh từ scratchpad `gen/gen_case1_{a,b,c}.py` + `case1_common.py`)
- Ảnh/video: `wireframe/case1-v1/` — `case1-{a,b,c}-vs-ref.jpg`, `case1-v1-sheet-1440.jpg`, `case1-v1-sheet-375.jpg`, `case1-{a,b,c}-fx-1440.mp4`
- Kiểm tra: 3 PA × 6 khổ, tràn ngang 0, lỗi console 0.

## 11b. Case 1 · C1 Mở đầu · S-a v1 (21/12)

Ngọc (về 3 phương án cả trang ở mục 11): "Làm từng section 1 đi". Từ đây trang case làm **từng khối** theo vòng S như trang chủ: C1 → C2 → C3+C4 → Ba nhóm trang → C5 → Deep dive → C7 → C8 → C9. Mục 11 giữ làm tham khảo (gợi ý pattern từng khối). Mỗi wireframe có header thật phía trên và khung giữ chỗ các khối sau.

Hình dạng nội dung C1 (`phase-05a`): 1 tiêu đề lớn + 1 câu phụ + hàng 5 trường meta ngắn + 1 nút link ngoài + 1 ảnh lớn (1CRM trong khung trình duyệt). Không có khối liền trước trên trang này (chỉ có header), khối sau là Tóm tắt.

| PA | Ref · mượn | Bỏ | Điểm màu (P-2) | Hiệu ứng (một lần, khi tải) |
|---|---|---|---|---|
| A · Chữ trái, ảnh phải | R1 Granola: serif lớn bên trái, sản phẩm bên phải | Nền ngà, mock app | Nền mesh N2 → N1 sau khung 1CRM | Khung desktop + mobile hiện lên 16px (0,9s) |
| B · Căn giữa, hàng trường, cửa sổ chính (đổi hình thức, P-1) | R13 Compositor: tiêu đề căn giữa + "← Portfolio", cửa sổ chính có cửa sổ phụ · R4 Attio: mock lộ ở đáy màn | Ảnh tối, nhiều cửa sổ phụ | Quầng N2/N1 sau khung 1CRM | Khung 1CRM trượt lên 40px, khung mobile trượt vào từ phải (0,9s) |
| **C · Cọc ảnh các trang** (khuyến nghị, đổi hình thức ảnh, P-1) | R14 quynh.moe: ảnh dự án xếp chồng thành cọc | Bố cục 1 màn hình, nền ngà, chữ mono | Nền mesh N2 → N1 sau cọc ảnh | Cọc ảnh xoè ra một lần: 4 trang phía sau tách khỏi 1CRM (1s) |

**Vì sao khuyến nghị C:** H1 nói "hệ thống landing page", nên ảnh nên cho thấy nhiều trang chứ không chỉ một. C giữ 1CRM ở trước trong khung trình duyệt (đúng [ẢNH] trong copy), phía sau xoè 4 trang live khác (1WORK, Nhân sự, SME, Thiết kế – Thi công), nhìn là hiểu "một hệ thống nhiều trang". Chữ giữ bố cục A (đọc nhanh, quen mắt). Hiệu ứng ngắn, chỉ tách lớp, không mô phỏng vật thể. A an toàn nhất nhưng ảnh chỉ nói về 1CRM. B rõ nhất về meta (5 trường thẳng hàng) nhưng cần thêm 3 nhãn mới và đẩy ảnh xuống dưới màn đầu.

**B cần đề xuất sửa copy:** 3 nhãn "Công ty", "Vai trò", "Thời gian" cho 3 trường meta đầu (copy chỉ có nhãn "Phối hợp", "Công cụ"). Đánh dấu ĐX trên wireframe.

**Trình bày (không đổi chữ):** meta tách 3 trường không nhãn in đậm + 2 trường có nhãn (A, C). Nút "Xem 1CRM ↗" là nút viền (nút đặc duy nhất của trang để ở cuối trang: "Gửi email cho tôi"). Ảnh trang live công khai, không cần che; ảnh 1SIGN là bản cũ nên không đưa vào cọc.

- Wireframe: `wireframe/case1-c1-v1-{a,b,c}.html` (sinh từ scratchpad `gen/gen_case1_c1.py`)
- Ảnh/video: `wireframe/case1-c1-v1/` — `c1-{a,b,c}-vs-ref.jpg` (kèm header + khối sau), `c1-sheet-1024.jpg`, `c1-sheet-375.jpg`, `c1-{a,b,c}-fx-1440.mp4`
- Kiểm tra: 3 PA × 6 khổ, tràn ngang 0, lỗi console 0.

## 11c. Case 1 · C1 Mở đầu · S-a v2 (21/12)

**Góp ý của Ngọc về v1:** "A và B ok nhưng đang nhạt nhẽo quá, A thì show đc hết trên màn hình đầu nhưng head lại quá dài và tốn nhiều dòng, B thì không đẹp bằng và hình phải scroll xuống nhưng lại thoáng và xử lý white space tốt hơn." (Không nhắc C.)

**Áp chung cho v2:** H1 trải hết bề ngang, cân dòng (`text-wrap: balance`) → **2 dòng từ khổ 768 trở lên** (A cũ: 4 dòng). Cỡ H1 64px ở 1440, 34px ở 375 (4 dòng ở điện thoại là giới hạn của độ dài tiêu đề). Thêm màu bằng các họ N2 (tím) và N1 (xanh lá), có hạt nhiễu kiểu R10; không dùng `--sig`. Ảnh trang live để ở khung 16:9 cho thấp hơn.

| PA | Ref · mượn | Bỏ | Điểm màu (P-2) | Hiệu ứng (một lần, khi tải) | Màn đầu 1440 × 900 |
|---|---|---|---|---|---|
| **D · Tiêu đề ngang + khung màu** (khuyến nghị) | R12 tabOS: màu nằm ở khung bao dày quanh ảnh, bên trong giữ nguyên · R1 Granola: serif lớn, chữ trái ảnh phải | Nền lưới, tím đậm | Khung gradient tím → xanh lá có hạt, ôm ảnh 1CRM | Khung mở từ giữa ra, ảnh và điện thoại nhích lên (1,1s) | Trọn khối (đáy ≈ 905) |
| E · Dải màu tràn + cửa sổ phụ | R10 Feral: nền mesh 3 sắc liền kề có hạt · R13 Compositor: cửa sổ chính, cửa sổ phụ bay quanh | WebGL, ảnh tối | Cả dải nền đầu trang tím → xanh lá | Cửa sổ 1WORK và điện thoại tách ra hai bên từ sau ảnh 1CRM (1,2s) | Thấy chữ, nút và khoảng 2/3 ảnh |
| F · Ảnh nghiêng trải rộng (đổi hình thức ảnh, P-1) | R4 Attio: ảnh sản phẩm lộ ở đáy màn · R11 Lenis: easing expo | Nền trắng–đen, nhiều cửa sổ | Quầng tím/xanh lá dưới ảnh | Ảnh nghiêng ngả về sau rồi dựng lại một phần (1,3s) | Thấy chữ, hàng thông tin và nửa trên ảnh (mờ dần ở đáy) |

**Vì sao khuyến nghị D:** giữ điểm mạnh của A (mọi thứ nằm trong màn đầu ở 1440 × 900), sửa điểm yếu của A (tiêu đề 2 dòng thay vì 4), và lấy khoảng thở của B (tiêu đề tách hàng riêng, chữ phụ và ảnh xếp bên dưới). Màu nằm ở khung ảnh nên đậm vừa đủ mà chữ vẫn trên nền trắng, dễ đọc. E đẹp và thoáng nhất nhưng ảnh vẫn bị cắt ở màn đầu (như B). F có chiều sâu nhất nhưng ảnh chỉ lộ nửa.

**Copy:** không đổi chữ. E và F không cần nhãn mới (đã bỏ đề xuất "Công ty / Vai trò / Thời gian" của B). E gộp meta thành 2 dòng có dấu "·" như copy gốc.

- Wireframe: `wireframe/case1-c1-v2-{d,e,f}.html` (sinh từ scratchpad `gen/gen_case1_c1v2.py`)
- Ảnh/video: `wireframe/case1-c1-v2/` — `c1-{d,e,f}-vs-ref.jpg`, `c1-v2-sheet-{1440,1024,375}.jpg` (vạch đỏ: hết màn đầu), `c1-{d,e,f}-fx-1440.mp4`
- Kiểm tra: 3 PA × 6 khổ, tràn ngang 0, lỗi console 0.

## 11d. Case 1 · C1 Mở đầu · v3 (21/12)

**Góp ý của Ngọc về v2:** "Phối màu & headline như E (nhạt hơn chút), màn hình như A (bỏ viền khung ngoài), tuy nhiên đang có tận 2 câu sub nên trông sai sai."

**Cách hiểu "2 câu sub":** ở E, câu sub và 2 dòng thông tin dự án (meta) cùng căn giữa, cùng cỡ chữ, xếp liền nhau, nên đọc như hai câu phụ. v3 giữ câu sub, **đưa meta ra khỏi cột chữ giữa** và trình bày như dữ liệu.

**Áp chung (G và H):**
- Dải màu E nhạt hơn: điểm màu `-line` còn khoảng 55%, nền `-50` pha trắng 30%, hạt nhiễu .22 → .14.
- Tiêu đề E: căn giữa, 2 dòng từ khổ 768 trở lên (3 dòng ở 375).
- Ảnh như A: khung desktop 1CRM, khung mobile chồng góc phải dưới. **Bỏ khung nền** mesh phía sau ảnh.
- Hiệu ứng như A: ảnh desktop rồi mobile nhích lên 20px, một lần khi tải.
- Câu sub cân dòng. Thêm cụm "triển khai" vào `src/vn-compounds.txt` để không tách dòng giữa cụm (breaks.py trang chủ vẫn 0).
- Đây là vòng hội tụ theo hướng Ngọc đã chọn, nên không thêm phương án đổi hình thức (P-1).

| PA | Meta trình bày thế nào | Ref | Màn đầu 1440 × 900 |
|---|---|---|---|
| G · Hàng thông số dưới ảnh | 1 hàng kẻ mảnh trên/dưới, 5 ô chia bằng vạch dọc. Ở khổ dưới 1280 xếp thành 3 + 2 ô, trên điện thoại thì xếp dọc | R4 Attio: hàng kẻ mảnh | Thấy chữ và ảnh. Hàng thông số nằm ngay dưới vạch màn đầu |
| **H · Chú thích hai bên ảnh** (khuyến nghị) | Trái: 1Office / vai trò / thời gian (đậm, căn phải). Phải: Phối hợp / Công cụ. Mỗi bên nối vào ảnh bằng một nét mảnh. Ở khổ dưới 1280: dưới ảnh, chia 2 cột | R16 Yogi Suria: nhãn chú thích gắn nét mảnh vào cảnh | **Trọn khối** (đáy ≈ 890) |

**Vì sao khuyến nghị H:**
- Meta tách hẳn khỏi câu sub, đọc như chú thích cho ảnh chứ không như câu thứ hai.
- Toàn khối nằm trong màn đầu (điểm Ngọc thích ở A).
- Bố cục đối xứng, hợp với tiêu đề căn giữa.

G gọn và quen mắt hơn, nhưng hàng thông số rơi xuống dưới màn đầu.

**Copy:** không đổi chữ, không thêm nhãn mới.

- Wireframe: `wireframe/case1-c1-v3-{g,h}.html` (sinh từ scratchpad `gen/gen_case1_c1v3.py`)
- Ảnh/video: `wireframe/case1-c1-v3/` — `c1-{g,h}-vs-ref.jpg`, `c1-v3-sheet-{1440,1024,375}.jpg` (vạch đỏ: hết màn đầu), `c1-{g,h}-fx-1440.mp4`
- Kiểm tra: 2 PA × 6 khổ, tràn ngang 0, lỗi console 0.

## 11e. Case 1 · C1 Mở đầu · v4 (21/12)

**Ngọc về v3:** "G sẽ ok hơn, nhưng nên trình bày sao cho đẹp hơn."

**Giữ nguyên từ v3 G:** dải màu nhạt, tiêu đề căn giữa 2 dòng, câu sub, nút, ảnh desktop + mobile. Chỉ làm đẹp hàng thông tin (meta):
- Mỗi ô có **icon nét Lucide** trong vòng tròn xám nhạt: tòa nhà (1Office), cặp (vai trò), lịch (thời gian), nhóm người (Phối hợp), cờ lê (Công cụ).
- "Phối hợp" và "Công cụ" thành **nhãn nhỏ phía trên** giá trị (cùng chữ trong copy, chỉ đổi cách xếp). Ba ô đầu in đậm, không nhãn.
- Hàng thông tin hiện sau ảnh 0,4s trong cùng hiệu ứng (vẫn 1 hiệu ứng).
- Không thêm chữ mới.

| PA | Trình bày | Ref | Màn đầu 1440 × 900 |
|---|---|---|---|
| **G1 · Thẻ thông số nổi** (khuyến nghị) | Thẻ trắng kính mờ, bo 20px, viền mảnh + bóng mềm, **đè lên mép dưới ảnh 48px**, rộng hơn ảnh như một bệ đỡ. 5 ô trên 1 hàng, vạch chia ngắn giữa các ô. Ở khổ dưới 1280: 3 + 2 ô. Trên điện thoại: danh sách dọc trong thẻ | R12 tabOS: thẻ trắng viền mảnh, bóng mềm · R13 Compositor: hàng icon + chữ | **Trọn khối** (thẻ nằm ở 790–890) |
| G2 · Lưới thông số có icon | Lưới 5 cột dưới ảnh, vạch đậm mực ở trên, vạch dọc mảnh giữa các cột; icon ở trên, chữ ở dưới | R4 Attio: lưới kẻ mảnh · R13 Compositor | Lưới nằm dưới vạch màn đầu |

**Vì sao khuyến nghị G1:** thẻ đè lên ảnh nên ảnh và thông tin dự án gắn thành một cụm, cả khối vẫn nằm trong màn đầu. Thẻ trắng nổi trên dải màu cũng tạo thêm một lớp chiều sâu, đỡ "nhạt" hơn một hàng chữ kẻ mảnh.

**Khi dựng vào src:**
- Thêm 5 icon Lucide (building-2, briefcase, calendar, users, wrench) vào `src/icons/sprite.svg`. Đây là file chung nên cần Ngọc duyệt. Wireframe đang nhúng icon tạm.
- Đã thêm "sản phẩm" vào `src/vn-compounds.txt` (trước đó "team phát triển sản / phẩm" bị tách dòng). Trang chủ: breaks 0, qa 0.

- Wireframe: `wireframe/case1-c1-v4-g{1,2}.html` (sinh từ scratchpad `gen/gen_case1_c1v4.py`)
- Ảnh/video: `wireframe/case1-c1-v4/` — `c1-g{1,2}-vs-ref.jpg` (kèm G v3 để so), `c1-v4-sheet-{1440,1024,375}.jpg`, `c1-g{1,2}-fx-1440.mp4`
- Kiểm tra: 2 PA × 6 khổ, tràn ngang 0, lỗi console 0.

## 11f. Case 1 · C1 Mở đầu · G2 sửa (21/12)

**Ngọc:** chọn G2 (lưới thông số có icon), kèm ảnh so 1024 và 1440: "Lưới icon mà gọn như hình 2 thôi nhé, đừng tràn như hình 1." Hình 1 là khổ 1024: lưới tách thành 3 + 2 ô, các ô rộng và trống. Hình 2 là khổ 1440: 1 hàng 5 cột.

**Đã sửa (`wireframe/case1-c1-v4-g2.html`):**
- **Từ 768 trở lên luôn 1 hàng 5 cột**, bỏ kiểu 3 + 2 ở khổ dưới 1280.
- Ở 1024–1279 đệm ô 14px. Ở 768–1023 chữ nhỏ một bậc (`--fs-label`), icon 32px.
- Dưới 768 (điện thoại) vẫn là danh sách dọc: icon trái, chữ phải.
- Khoảng cách từ ảnh đến lưới 56 → 48px.
- Đo bằng script: số hàng của lưới là 1 ở 1440 / 1280 / 1024 / 768. Tràn ngang 0, lỗi console 0 ở cả 6 khổ.

**G2 như bản hiện tại:**
- Dải màu E nhạt hơn (N2 → N1, hạt nhiễu .14).
- Tiêu đề căn giữa, 2 dòng từ 768 trở lên. Câu sub cân dòng. Nút viền "Xem 1CRM ↗".
- Ảnh desktop + mobile như A, không khung nền.
- Lưới 5 ô có icon Lucide: vạch mực ở trên, vạch dọc mảnh giữa các ô; "Phối hợp" và "Công cụ" là nhãn nhỏ.
- Hiệu ứng: ảnh nhích lên rồi lưới hiện sau 0,4s, một lần khi tải. Có bản tĩnh khi bật giảm chuyển động.

- Ảnh: `wireframe/case1-c1-v4/c1-g2-fix-sheet.jpg` (1440 / 1024 / 768 / 375, có vạch hết màn đầu). Video: `c1-g2-fx-1440.mp4` (quay lại).

## 11g. Case 1 · C1 Mở đầu · S-b dựng vào src (21/12)

Ngọc: "Duyệt C1 G2". Đã dựng đúng wireframe `case1-c1-v4-g2.html`.

**Trang case mới:**
- `src/sections.json` thêm trang `case-landing-page-1office`, xuất ra `dist/case/landing-page-1office/index.html` (URL `/case/landing-page-1office/`).
- Trang có khoá `"home": "../../index.html"`.
- Thứ tự khối:
  - C1 `case1-mo-dau` (đã dựng)
  - Khung giữ chỗ: `case1-tom-tat`, `case1-boi-canh` (C3 · C4), `case1-ba-nhom`, `case1-cach-lam`, `case1-deep-dive`, `case1-dau-ra`, `case1-ket-qua`, `case1-dieu-huong`
- Trang chủ giữ nguyên (đã đối chiếu cấu hình `index`).

**File đã thêm hoặc sửa:**

| File | Thay đổi |
|---|---|
| `src/sections/case1-mo-dau.{html,css,js}` | Khối C1. CSS tiền tố `.s-case1-mo-dau`. JS chỉ chạy trong `[data-section="case1-mo-dau"]`: hiệu ứng tải trang một lần (ảnh desktop → mobile → lưới nhích lên 20px, xong ở 1,6s). Bỏ qua khi `?fx=0` hoặc giảm chuyển động. |
| `src/img/case1/1crm-{desktop,mobile}.webp` | Từ `assets/live/1crm-*-fold.png`. Desktop 1400px (61 KB), mobile 390px (36 KB). Trang live công khai, không cần che. |
| `src/icons/sprite.svg` + `icons.txt` | Thêm 5 icon Lucide 1.93.0: building-2, briefcase, calendar, users, wrench (Ngọc duyệt cùng C1). Các symbol cũ giữ nguyên byte. `icons.txt` đồng bộ đủ 18 icon (trước đó thiếu 7 tên). |
| `tools/build.py` | (1) `src="@img/…"` → nhúng base64 (giữ một file mỗi trang). (2) Trang có `home`: link `<a href="#…">` của header/footer → `../../index.html#…`; `#top` → trang chủ; `#main` và `<use href="#i-…">` giữ nguyên. |
| `tools/browser-check.js` | Test menu theo trang: trang chủ giữ 3 test cũ; trang case thay bằng 3 test (link về trang chủ, bóng header, bấm "Dự án" về `#du-an`). Thêm 4 test C1: cấu trúc, lưới 1 hàng, giảm chuyển động, hiệu ứng tải trang. |
| `src/vn-compounds.txt` | Đã thêm "triển khai", "sản phẩm" (vòng S-a). |

**Ghi chú trình bày:**
- Nút "Xem 1CRM ↗" giữ ký tự ↗ của copy. Link tạm `#` (`data-todo`); khi có link sẽ thêm `target="_blank"`.
- Hai alt ảnh ("Trang 1CRM trên 1office.vn, màn đầu desktop/mobile") là chữ cho trình đọc màn hình, không hiển thị.
- Link "← Dự án" về `../../index.html#du-an`.
- "Figma, HTML/CSS" nối bằng U+00A0 để "HTML/CSS" không đứng một mình ở dòng cuối.
- Thanh tiến độ đọc (`--sig`) của trang case chưa dựng: để khi đủ các khối, cần đề xuất vì là thành phần cấp trang.

**QA:**
- Trang case: `qa.py` tổng lỗi 0 (6 khổ × VI/EN, 15 test tương tác); `breaks.py` 0. Báo cáo: `qa/qa-report-case1.md`, `qa/breaks-report-case1.md`.
- Trang chủ chạy lại: qa 0, breaks 0.
- Ảnh: `qa/case1/c1-{1440,1024,768,375}-{fold,context}.png`, video `qa/case1/c1-fx-1440.mp4`.

## 11h. Case 1 · C2 Tóm tắt · S-a v1 (21/12)

Ngọc: "Làm C2 Tóm tắt". Hình dạng nội dung (phase-05a): 3 số ngang hàng (số + nhãn + 1 dòng) + 1 đoạn; vai trò "đọc 10 giây"; không có ảnh. Chữ nguyên văn copy CASE 1 (3 số + đoạn Tóm tắt). Nền `section--alt` để tách khỏi C1 (nền trắng + dải màu). Khác C1: C1 dùng hàng icon kẻ mảnh + hiệu ứng nâng lên khi tải; C2 không dùng hàng icon, hiệu ứng chạy khi cuộn tới (IntersectionObserver, ngưỡng .35), có bản tĩnh khi giảm chuyển động / `?fx=0`. Wireframe đặt C2 thật dưới C1 đã dựng: `wireframe/case1-c2-v1-{a,b,c}.html`; ảnh và video ở `wireframe/case1-c2-v1/`.

| | A · Bento số + đoạn | B · Đoạn lead + số bên lề | C · Bản đồ 11 trang ★ |
|---|---|---|---|
| Ref | **R3** Clay + **R12** tabOS | **R1** Granola + **R16** Yogi Suria | **R9** monday + **R14** quynh.moe |
| Mượn | R3: bento xen ô số liệu, thẻ bo lớn · R12: màu nằm ở khối, nền mesh | R1: serif biên tập cỡ lớn, nhiều khoảng trắng · R16: số lớn xếp dọc bên lề | R9: sơ đồ ô nhỏ có trạng thái · R14: nhãn nhỏ, ô xếp lưới gọn |
| Bỏ | R3: minh hoạ đất sét · R12: gradient tím đậm | R1: nền ngà · R16: 3D, nền tối | R9: màu tím thương hiệu, nhiều chữ · R14: bố cục 1 màn hình |
| Bố cục | 7/5: thẻ trắng chứa đoạn (serif ~30px) · bên phải: ô "11" mesh N2→N1 cả hàng, dưới là ô "4" (vạch N1 đáy) + ô "8" (chấm xanh) | 4/8: trái H2 + 3 số xếp dọc, vạch trái N2 / N1 / xanh · phải: đoạn serif lớn, đánh dấu "11 landing page", "3 nhóm …", "master layout" | Trái H2 + đoạn · phải: bảng trắng, 3 cột nhóm (Product 3 · Solution 6 · AI & No-code 2), mỗi trang 1 ô nhỏ: Live = ô pastel + chấm xanh, chưa Live = ô nét đứt · dưới: 3 số |
| Điểm màu | Ô "11" mesh N2→N1 | Bút dạ N2→N1 trên 3 cụm chữ | 8 chấm xanh trên ô Live |
| Hiệu ứng (1, chạy 1 lần) | Số đếm lên | Bút dạ quét từ trái qua (lệch .35s) | Ô trang hiện lần lượt, sau đó chấm xanh bật |
| Đổi hình thức (P-1) | — | — | ✅ số liệu thành sơ đồ |
| Cao ở 1440 | 628 | 634 | 469 |

**Khuyến nghị C:** "11 trang · 3 nhóm · 8 go-live" hiện thành hình, người đọc thấy ngay quy mô "hệ thống" trong 10 giây, đúng định vị case (hệ thống landing page). Gọn nhất (469px), không nhạt vì có ô màu + chấm xanh, và đổi hình thức so với C1 (C1 là ảnh + hàng thông số). Rủi ro: khối "Ba nhóm trang" phía sau cũng nói 3 nhóm và trạng thái → khi làm khối đó sẽ trình bày chi tiết (tên trang, ảnh, trạng thái chữ), không lặp dạng ô.

Soát: 6 khổ (1440/1280/1024/768/375/320) tràn 0, lỗi console 0.

## 11i. Case 1 · C2 Tóm tắt · v2 (21/12)

Ngọc: "hình như trông cái nào cũng hơi thô thô nhỉ?". Chẩn đoán v1: (1) ô trang ở C là khung xương xám + ô nét đứt, trông như bản nháp; (2) số serif rất to đặt cùng hàng với nhãn sans đậm nhỏ, cộng chú thích xám nhỏ → 3 cỡ chữ nhảy gắt, lệch nhịp; (3) quá nhiều khung, viền, bóng và chi tiết lẻ (A: 4 thẻ, vạch xanh đáy thẻ, chấm lơ lửng góc; B: bút dạ trông như tô tay). Sửa chung ở v2: **ảnh chụp thật** của 8 trang Live (`assets/live/*-desktop-fold.png`, thu 400 × 250 WebP); **một hệ chữ số liệu** dùng chung (số serif / nhãn đậm / chú thích, xếp dọc, cùng lề trái, ngăn bằng kẻ mảnh `--c-line`); mỗi phương án tối đa 1 khối có nền, bỏ bóng chồng. Chữ giữ nguyên văn copy; trạng thái "Sắp ra mắt" / "Đang hoàn thiện" lấy từ bảng Ba nhóm trang. Wireframe `wireframe/case1-c2-v2-{d,e,f}.html`; ảnh, video, ảnh trước/sau ở `wireframe/case1-c2-v2/`.

| | D · Bản đồ ảnh thật ★ (từ C) | E · Đoạn + dải số pastel (từ A) | F · Lead + hàng số kẻ mảnh (từ B) |
|---|---|---|---|
| Ref | **R9** monday + **R14** quynh.moe | **R12** tabOS + **R1** Granola | **R1** Granola + **R4** Attio |
| Mượn | R9: sơ đồ ô có trạng thái · R14: nhãn nhỏ, lưới gọn | R12: màu dồn vào một dải · R1: serif biên tập, căn giữa thoáng | R1: đoạn serif lớn · R4: kẻ mảnh chia cột |
| Bỏ | R9: tím thương hiệu, nhiều chữ · R14: bố cục 1 màn hình | R12: gradient tím đậm · R1: nền ngà | R1: nền ngà · R4: bảng dày |
| Bố cục | Trái: H2 + đoạn + 3 số xếp hàng dọc (số trái, nhãn + chú thích phải). Phải: bảng nền trắng ánh N2/N1, 3 hàng nhóm (Product 3 · Solution 6 · AI & No-code 2); trang Live = ảnh thật + chấm xanh + tên; chưa Live = ô xám ghi trạng thái | Nhãn "TÓM TẮT" nhỏ + đoạn serif căn giữa (tối đa 30em) + một dải pastel N2→N1 chứa 3 số căn giữa, ngăn bằng kẻ mảnh | Trái: H2. Phải: đoạn serif lớn + vạch N2→N1 + 3 số ngang, ngăn kẻ mảnh |
| Điểm màu | 8 ảnh trang thật + chấm xanh Live | Dải pastel N2→N1 | Vạch chuyển màu N2→N1 trên hàng số |
| Hiệu ứng (1 lần, khi cuộn tới) | Ảnh trang hiện lần lượt, sau đó chấm xanh bật | Số đếm lên | Vạch kẻ chạy từ trái qua, số hiện theo |
| Cao ở 1440 / 375 | 677 / 1215 | 669 / 798 | 581 / 806 |

**Khuyến nghị D:** ảnh thật làm bằng chứng ("tôi đã làm những trang này"), hết cảm giác bản nháp, vẫn giữ ý "hệ thống 11 trang" trong 10 giây. E và F gọn, sạch, nhưng chỉ là chữ và số. Lưu ý D: ở ≤ 1279 bảng ảnh xuống dưới, khối cao hơn (~ 966 ở 1024); khối "Ba nhóm trang" phía sau cần trình bày khác (chi tiết từng trang, không lặp lưới ảnh nhỏ).

Soát: 6 khổ tràn 0, lỗi console 0.

## 11i-b. Case 1 · C2 Tóm tắt · v2 A2 / B2, tách đoạn (21/12, nhánh song song với 11i)

Ngọc: "A với B ok nhưng đang hơi thô và bị dài chữ, nên tách đoạn k nhỉ?" → **Có tách.** Chữ giữ nguyên văn, chỉ ngắt đoạn theo 3 câu: câu 1 (bối cảnh 1Office) làm đoạn dẫn serif, câu 2 (phạm vi của tôi) và câu 3 (master layout) thành 2 đoạn chữ thường. Bỏ C (bản đồ 11 trang). Wireframe `wireframe/case1-c2-v2-{a2,b2}.html`, ảnh/video `wireframe/case1-c2-v2/`.

Vì sao v1 "thô": cả đoạn 3 câu đặt chung một cỡ serif lớn (A ~30px trong thẻ có viền, B ~36px) → 7–9 dòng chữ to; A viền thẻ 1px khắp nơi; B vạch màu 3px dày + bút dạ to.

| | A2 · Bento tinh ★ | B2 · Lead + số bên lề, tinh |
|---|---|---|
| Ref (giữ từ v1) | R3 Clay + R12 tabOS | R1 Granola + R16 Yogi Suria |
| Chữ | Trái: H2 → câu 1 serif ~28px (3 dòng) → kẻ mảnh → câu 2, câu 3 chữ thường 17px | Phải: câu 1 serif ~38px (3 dòng) → kẻ mảnh → câu 2, câu 3 thành 2 cột chữ thường |
| Số | Bento bên phải: thẻ "11" màu N2→N1 (nhạt hơn v1), "4" + "8" thẻ trắng không viền, bóng mềm; chú thích 2 dòng | Trái: danh sách kẻ mảnh, chấm màu N2 / N1 / xanh thay vạch dày |
| Điểm màu | Thẻ "11" N2→N1 | Bút dạ mảnh trên "11 landing page" và "master layout" |
| Hiệu ứng | Số đếm lên khi cuộn tới | Bút dạ quét khi cuộn tới |
| Cao ở 1440 | 548 (v1: 628) | 600 (v1: 634) |

**Khuyến nghị A2:** có màu nên không nhạt, gọn hơn v1 80px, đoạn chữ đọc nhẹ. B2 thoáng hơn nhưng danh sách số kẻ mảnh có viền trên đậm giống hàng thông số của C1 ngay trên → hai khối liền nhau dễ cùng pattern.

Điểm copy cần Ngọc xem (không tự sửa): chú thích số "thuộc 3 nhóm Product, Solution, AI & No-code" lặp gần nguyên câu 2 "Tôi phụ trách 11 landing page thuộc 3 nhóm Product, Solution và AI & No-code." → đây là một phần cảm giác "dài chữ".

Soát: 6 khổ tràn 0, lỗi console 0. "AI & No-code" giữ trên một dòng.

## 11j. Case 1 · C2 · A2 sửa (21/12)

Ngọc: "A2 ok nhưng đổi tóm tắt thành bối cảnh dự án. rút gọn phần bị lặp và để text cùng cỡ nhé". Đã sửa (copy đổi theo yêu cầu, ghi ở `phase-04-copy-vi.md`):
- Nhãn khối "Tóm tắt" → **"Bối cảnh dự án"** (case 1).
- Rút phần lặp: câu 2 còn **"Tôi phụ trách 11 landing page."**; "3 nhóm Product, Solution, AI & No-code" chỉ còn ở chú thích thẻ 11.
- Chữ cùng cỡ: cả đoạn dùng `--fs-lead` (16 → 18), cùng màu, không còn câu dẫn serif lớn và đường kẻ. Đoạn 1 = bối cảnh 1Office, đoạn 2 = phần tôi phụ trách + master layout.
- Bento giữ như A2. Cao ở 1440: 511 (A2 v2: 548).

Wireframe `wireframe/case1-c2-v3-a2.html`, ảnh/video `wireframe/case1-c2-v3/`. Tràn 0, lỗi 0 ở 6 khổ.

Cần Ngọc xem: khối ngay sau là C3 "Bối cảnh" → hai khối liền nhau cùng chữ "Bối cảnh".

## 11k. Case 1 · C2 Bối cảnh dự án · S-b dựng vào src (21/12)

Ngọc: "Duyệt A2 dựng src".
- `src/sections/case1-tom-tat.{html,css,js}` (mã khối giữ `case1-tom-tat`, neo `#tom-tat`; nhãn hiển thị "Bối cảnh dự án"). Nền `section--alt` (`"bg": "alt"` trong `sections.json`).
- Trái: H2 + 2 đoạn cùng cỡ `--fs-lead`. Phải: bento 3 thẻ (11 trải cả hàng, nền N2 → N1; 4 có vạch N1; 8 có chấm Live `aria-hidden`). ≤ 1023 xếp dọc; ≤ 479 thẻ 4 / 8 mỗi thẻ một hàng.
- Hiệu ứng: 3 số đếm lên một lần khi cuộn tới (IntersectionObserver .35, 1.1s). Bỏ qua khi `?fx=0`, thiếu IO, giảm chuyển động. Số có `aria-label` là số cuối.
- "AI & No-code" ở chú thích thẻ 11 dùng nbsp (không tách dòng). Thêm **"chuẩn hoá"** vào `src/vn-compounds.txt` (trước đó tách "chuẩn / hoá" ở 1440; trang chủ có 2 chỗ đổi theo, qa 0, breaks 0).
- `tools/browser-check.js`: +3 test C2 (giảm chuyển động; cấu trúc + cùng cỡ chữ + số = 0 trước khi cuộn; cuộn tới đếm đúng 11 · 4 · 8).
- QA trang case: qa 0 (gồm 3 test C2), breaks 0. Trang chủ chạy lại: qa 0, breaks 0. Ảnh `qa/case1/c2-*.png`, `c2-dist-sheet.jpg`, video `c2-fx-1440.mp4`.

## 11l. Case 1 · C3 Bối cảnh + C4 Vai trò · S-a v1 (21/12)

Ngọc: "Làm C3 C4". Theo phase-05a: C3 = 3 ý, ý cuối là kết (Outcome kỳ vọng), vai trò "đọc kỹ"; C4 = 2 nhóm không cân (Phụ trách 6 việc / Phối hợp 2 bên), vai trò "lướt", người tuyển dụng cần thấy ranh giới "tôi làm / người khác làm"; C4 case 1 mỏng (34 chữ) → gộp chung một dải với C3. Nền trắng (C2 nền xám). Khác C2: không dùng bento thẻ số, không đếm số. Chữ nguyên văn; chỉ tách "Phụ trách" theo dấu phẩy thành 6 nhãn và "Phối hợp" theo dấu "·" thành 2 dòng (bỏ dấu chấm cuối). Wireframe `wireframe/case1-c34-v1-{a,b,c}.html`, ảnh/video `wireframe/case1-c34-v1/`.

| | A · Hai cột biên tập | B · Từ vấn đề đến kỳ vọng | C · Ranh giới vai trò ★ |
|---|---|---|---|
| Ref | **R1** Granola + **R13** Compositor | **R9** monday + **R12** tabOS | **R4** Attio + **R14** quynh.moe |
| Mượn | R1: chữ biên tập, khoảng trắng · R13: danh sách số kẻ mảnh | R9: node trắng nối bằng đường đứt, node đặc biệt nổi bật · R12: viền gradient | R4: vùng rõ ràng, kẻ mảnh · R14: nhãn nhỏ |
| Bỏ | R1: nền ngà · R13: nền tối | R9: tím thương hiệu · R12: gradient đậm | R4: mock nhiều cửa sổ · R14: bố cục 1 màn hình |
| Bố cục | 7/5. Trái: Bối cảnh 01 · 02 kẻ mảnh + ô Outcome màu. Phải: khung xám "Vai trò", 6 nhãn Phụ trách, 2 dòng Phối hợp có icon | Bối cảnh thành 3 ô nối nhau (01 → 02 → Outcome viền màu). Dưới: thanh 2 ngăn, Phụ trách nền pastel / Phối hợp nét đứt | 5/7. Trái: Bối cảnh 3 gạch đầu dòng, Outcome có chấm xanh. Phải: vùng nét đứt (Phối hợp) bao quanh vùng màu (Phụ trách) |
| Đổi hình thức (P-1) | — | ✅ danh sách thành sơ đồ | ✅ vai trò thành vùng lồng nhau |
| Điểm màu | Ô Outcome N1 → N2 | Viền gradient ô Outcome | Vùng Phụ trách N2 → N1 |
| Hiệu ứng (1 lần, khi cuộn tới) | Nền ô Outcome quét từ trái | Đường nối chạy, 3 ô hiện lần lượt | 6 nhãn Phụ trách bật lần lượt |
| Cao ở 1440 | 635 | 752 | 561 |

**Khuyến nghị C:** hiện đúng điều người tuyển dụng cần ở C4 (ranh giới "tôi làm / người khác làm") bằng hình, không cần đọc. Gọn nhất. Khác C2 (thẻ số) và không lặp dạng sơ đồ bước mà C5 Cách làm có thể dùng (rủi ro của B).

Cần Ngọc xem: (1) nhãn C3 "Bối cảnh" đứng ngay sau C2 "Bối cảnh dự án" → đề xuất đổi C3 thành "Bài toán" (chờ Ngọc). (2) Phối hợp "team phát triển sản phẩm" đã có ở hàng thông số C1; C4 nói rõ hơn (triển khai trang lên website), giữ.

Soát: 6 khổ tràn 0, lỗi console 0.

## 11m. Case 1 · C3 + C4 · chọn B, đổi nhãn (21/12)

Ngọc: "Chọn B, đổi thành bài toán". Nhãn C3 "Bối cảnh" → **"Bài toán"** (copy case 1 đã sửa ở `phase-04-copy-vi.md`). Bố cục B giữ nguyên: 3 ô nối nhau (01 → 02 → Outcome kỳ vọng viền N2 → N1), dưới là thanh 2 ngăn Phụ trách (nền pastel, 6 nhãn) / Phối hợp (nét đứt, 2 dòng). Hiệu ứng: đường nối chạy, 3 ô hiện lần lượt khi cuộn tới. Wireframe `wireframe/case1-c34-v2-b.html`, ảnh `wireframe/case1-c34-v2/`. Tràn 0, lỗi 0 ở 6 khổ. Lưu ý khi làm C5 Cách làm: không dùng lại dạng ô nối nhau.

**Sửa 21/12** (Ngọc: "có nên thu nhỏ box 2 lại chút cho 3 box đều về text ko?"): cột 3 ô đổi từ 1 : 1 : 1 → **1 : 0,75 : 1,25** (ô 2 chữ ngắn nhất nên hẹp lại, ô Outcome có thêm dòng nhãn nên rộng ra). Đo số dòng chữ ô 1 / 2 / 3: 1440 = 4 / 3 / 3 + nhãn (trước 4 / 2 / 4 + nhãn) · 1024 = 5 / 4 / 4 + nhãn (trước 5 / 3 / 5 + nhãn). ≤ 767 vẫn xếp dọc. Tràn 0, lỗi 0 ở 6 khổ. Ảnh trước / sau `wireframe/case1-c34-v2/c34-b-box2-truoc-sau.jpg`.

**Đề xuất sửa copy 21/12** (Ngọc: "01 có rút gọn đc ko nhỉ"): ô 01 bỏ ngoặc liệt kê phân hệ → "1Office là nền tảng quản trị doanh nghiệp nhiều phân hệ, phục vụ nhiều quy mô và ngành." (25 → 17 chữ; các phân hệ đã hiện ở Ba nhóm trang ngay sau). Giữ cột 1 : 0,75 : 1,25 → số dòng 3 ô: 1440 = 3 / 3 / 3 + nhãn, 1024 = 4 / 4 / 4 + nhãn. Wireframe `wireframe/case1-c34-v3-b.html`, ảnh `wireframe/case1-c34-v3/c34-b-01-truoc-sau.jpg`. Tràn 0, lỗi 0 ở 6 khổ. **Chưa ghi vào `phase-04-copy-vi.md`**, chờ Ngọc duyệt.

## 11n. Case 1 · C3 Bài toán + C4 Vai trò · S-b dựng vào src (21/12)

Ngọc: "Duyệt, dựng src" (duyệt luôn câu 01 rút gọn → đã ghi vào `phase-04-copy-vi.md`).
- `src/sections/case1-boi-canh.{html,css,js}` (mã khối giữ `case1-boi-canh`, neo `#bai-toan`; `sections.json` nhãn "C3 · Bài toán · C4 · Vai trò"). Nền trắng.
- Bài toán: 3 ô nối đường đứt, cột 1 : 0,75 : 1,25; ô 3 viền N2 → N1 + nhãn "Outcome kỳ vọng". ≤ 767 xếp dọc, đường nối dọc.
- Vai trò: thanh 2 ngăn 7 / 5, Phụ trách nền pastel (6 nhãn, `lang` theo chữ), Phối hợp 2 dòng. ≤ 767 xếp dọc.
- Hiệu ứng: đường nối chạy + 3 ô hiện lần lượt khi cuộn tới (IO .35); bỏ qua khi `?fx=0`, thiếu IO, giảm chuyển động.
- "lên website" dùng nbsp (1024 từng để "website" lẻ dòng).
- `tools/browser-check.js` +3 test C3 + C4. QA trang case: qa 0, breaks 0; trang chủ chạy lại: qa 0, breaks 0. Ảnh `qa/case1/c34-*.png`, `c34-dist-sheet.jpg`, video `c34-fx-1440.mp4`.

## 11o. Case 1 · Ba nhóm trang · S-a v1 (21/12)

Ngọc: "Làm Ba nhóm trang". Theo phase-05a: khối dày nhất site (11 hàng, ~300 chữ), 3 nhóm không đều (3 · 6 · 2), mỗi nhóm có câu hỏi làm tiêu đề; vai trò "lướt (câu hỏi + tên trang + Live) → kỹ (key message)". Nền `section--alt` (C3 + C4 nền trắng). Khác C3 + C4: không ô nối, không thanh 2 ngăn. Chữ nguyên văn; cờ [XÁC NHẬN] (1WORK, Vận hành) và [CHỜ] (DE Templates) **ẩn trên web**, vẫn giữ trong copy. Không thêm chữ mới: số trang / số Live hiện bằng chấm (● Live, ○ chưa Live). Ảnh: màn đầu desktop 8 trang Live (`assets/live/*-desktop-fold.png` → webp 640 × 400, 144 KB); 1SIGN (bản cũ), DE Templates, No-code dùng ô kẻ chéo. Link "Live ↗" chưa có, để `data-todo`. Wireframe `wireframe/case1-ba-nhom-v1-{a,b,c}.html`, ảnh/video `wireframe/case1-ba-nhom-v1/`.

| | A · Tab 3 nhóm ★ | B · Bảng 3 cụm + ảnh khi rê chuột | C · Bức tường trang |
|---|---|---|---|
| Ref | **R8** ClickUp + **R4** Attio | **R13** Compositor + **R14** quynh.moe | **R5** Jitter + **R3** Clay |
| Mượn | R8: tab theo nhóm, tab chọn nổi lên · R4: hàng kẻ mảnh gọn | R13: danh sách kẻ mảnh · R14: ảnh hiện theo con trỏ | R5: thẻ có ảnh bo lớn · R3: lưới thẻ |
| Bỏ | R8: nền tối, nhiều màu · R4: mock nhiều cửa sổ | R13: nền tối · R14: bố cục 1 màn hình | R5: chữ sans đậm rất lớn · R3: minh hoạ đất sét |
| Bố cục | 3 tab = tên nhóm + câu hỏi + chấm Live; khung trắng 2 cột hàng (ảnh 168px + tên + key message + trạng thái). Khung giữ chiều cao lớn nhất, đổi tab không nhảy trang (≤ 767 theo nội dung) | Mỗi nhóm 4/8: trái câu hỏi + chấm (dính khi cuộn), phải bảng tên · key message · trạng thái. Rê chuột hàng Live → ảnh trang bay theo con trỏ | 3 cột nhóm (1 : 2 : 1), mỗi trang 1 thẻ ảnh + tên + key message + trạng thái; hiện đủ 11 trang |
| Đổi hình thức (P-1) | — | — | ✅ bảng thành bức tường ảnh |
| Điểm màu | Gạch tím → xanh dưới tab đang chọn + chấm Live | Ảnh trang khi rê chuột | Ảnh 8 trang thật |
| Hiệu ứng (1 lần) | Hàng trong tab hiện lần lượt khi cuộn tới (đổi tab là tương tác) | Không có hiệu ứng cuộn; ảnh khi rê chuột là tương tác | Thẻ hiện lần lượt khi cuộn tới |
| Cao ở 1440 / 375 | 860 / 1168 | 1416 / 2378 | 1322 / 2094 |

**Khuyến nghị A:** khối dày nhất site mà vẫn gọn (860px ở 1440, ngắn nhất cả ở điện thoại); 3 câu hỏi + chấm Live luôn hiện nên vẫn "lướt" được cả 3 nhóm; có ảnh thật. Tab theo chuẩn WAI-ARIA (mũi tên / Home / End). C là bằng chứng mạnh nhất (thấy đủ 11 trang) nhưng dài gấp rưỡi.

Soát: 6 khổ tràn 0, lỗi console 0.

## 11p. Case 1 · Ba nhóm trang · v2 phát triển từ A (21/12)

Ngọc: "Phát triển idea đẹp hơn từ A đi". Giữ lõi A (3 tab = nhóm + câu hỏi + chấm Live), làm 3 hướng đẹp hơn. Chữ, cờ ẩn, ảnh như 11o. Bỏ cách "khung giữ chiều cao lớn nhất" của v1 (nhóm Product chỉ 3 trang nên bị hở lớn khi khung theo nhóm Solution 6 trang) → khung theo nội dung từng tab. Wireframe `wireframe/case1-ba-nhom-v2-{a1,a2,a3}.html`, ảnh/video `wireframe/case1-ba-nhom-v2/`.

| | A1 · Tab + xem trước lớn ★ | A2 · Tab dọc + lưới thẻ ảnh | A3 · Nút viên + sân khấu pastel |
|---|---|---|---|
| Ref | **R8** ClickUp + **R14** quynh.moe | **R4** Attio + **R5** Jitter | **R8** ClickUp + **R3** Clay |
| Mượn | R8: tab nổi lên + ảnh sản phẩm lớn · R14: ảnh đổi theo hàng đang chọn | R4: tab dọc, thanh nhấn trái · R5: thẻ ảnh bo lớn | R8: nút chọn dạng viên · R3: nền pastel, thẻ nổi |
| Bỏ | R8: nền tối · R14: ảnh bay theo con trỏ (thay bằng khung cố định) | R4: mock nhiều cửa sổ · R5: chữ sans rất lớn | R8: nhiều màu · R3: minh hoạ đất sét |
| Bố cục | 3 tab ngang (tab chọn nền pastel tím → xanh + mũi nhọn chỉ xuống); khung trắng 5/7: trái danh sách trang (tên + nhãn + trạng thái + key message), phải khung trình duyệt lớn, dính khi cuộn. Rê chuột / bấm / tab bàn phím vào trang → ảnh đổi (mờ dần). Trang chưa Live: ô kẻ chéo + nhãn trạng thái. ≤ 1023: ảnh lên trên danh sách | Cột trái 4/12: H2 + lead + 3 tab dọc (tab chọn nổi trắng + gạch tím → xanh); phải 8/12: lưới 3 cột thẻ ảnh (ảnh trên, tên + key message + trạng thái dưới). ≤ 1023: tab thành 3 cột, lưới 2 cột | Đầu khối căn giữa; nút viên 3 nhóm (đang chọn nền mực); sân khấu pastel tím → xanh bo 28: câu hỏi serif căn giữa + lưới 3 cột thẻ ảnh |
| Đổi hình thức (P-1) | ✅ hàng chữ thành danh sách + ảnh xem trước | — | — |
| Điểm màu | Khung trình duyệt lớn với ảnh trang thật | Thanh tím → xanh ở tab dọc + ảnh trên thẻ | Nền sân khấu pastel |
| Hiệu ứng (1 lần) | Khung ảnh nổi lên, nghiêng nhẹ rồi thẳng khi cuộn tới | Thẻ hiện lần lượt khi cuộn tới | Thẻ hiện lần lượt khi cuộn tới |
| Cao 1440 Product / Solution | 900 / 1097 | 707 / 890 | 959 / 1325 |
| Cao 375 Product / Solution | 1235 / 1609 | 1706 / 2842 | 1650 / 2726 |

**Khuyến nghị A1:** ảnh trang thật lớn nhất (đúng "bằng chứng"), câu hỏi + chấm Live vẫn luôn hiện; ở điện thoại ngắn nhất (1 ảnh dùng chung cho cả nhóm thay vì 1 ảnh mỗi thẻ). A2 gọn nhất ở 1440 nhưng ảnh nhỏ, dài ở điện thoại. A3 đẹp, nhiều màu nhất nhưng cao nhất. Tab theo chuẩn WAI-ARIA (A2 dùng mũi tên lên / xuống).

Soát: 6 khổ tràn 0, lỗi console 0 (cả 3 phương án).

## 11q. Case 1 · Ba nhóm trang · chọn A3, sửa (21/12)

Ngọc chọn **A3** (nút viên + sân khấu pastel, R8 + R3). Sửa trước khi dựng, không đổi chữ:
- Nhóm ít thẻ (AI & No-code: 2 thẻ) **căn giữa** thay vì lệch trái (lưới đổi sang flex 3 cột, 768–1023: 2 cột).
- **Điện thoại (≤ 767): thẻ thành dải vuốt ngang**, mỗi thẻ rộng 84% nên thấy mép thẻ sau. Cuộn hít từng thẻ, có chấm chỉ vị trí bên dưới (chấm chỉ để nhìn, `aria-hidden`). Dải nhận bàn phím (`tabindex="0"`, `aria-label`). Cao ở 375: tab Product 1650 → **921**, Solution 2726 → **906**.
- Giữ: đầu khối căn giữa, nút viên (đang chọn nền mực), câu hỏi chữ có chân, nền pastel tím → xanh bo 28, thẻ hiện lần lượt khi cuộn tới (1 lần), tab WAI-ARIA.

Wireframe `wireframe/case1-ba-nhom-v3-a3.html`, ảnh/video `wireframe/case1-ba-nhom-v3/`. Soát: 6 khổ tràn 0, lỗi 0 (đã sửa 1 lỗi tràn 12px ở 375 do lưới khung tab không có `minmax(0, 1fr)`).

## 11r. Case 1 · Ba nhóm trang · S-b dựng vào src (21/12)

Ngọc: "Duyệt A3 dựng src". Dựng đúng 11q.
- `src/sections/case1-ba-nhom.{html,css,js}`, `id="ba-nhom"`, `data-section="case1-ba-nhom"`, nền `section--alt` (`sections.json`: built, bg alt).
- Ảnh: 8 webp 640 × 400 ở `src/img/case1/ba-nhom/` (144 KB), nhúng qua `@img/`; 1SIGN, DE Templates, No-code là ô kẻ chéo (`aria-hidden`).
- Chữ: mọi đoạn chữ có `data-vi` / `data-en`; tên tiếng Anh có `lang="en"`; câu hỏi nhóm là `h3` trong panel. Cờ [XÁC NHẬN] / [CHỜ] ẩn.
- Trạng thái "Live": chưa có link nên hiện dạng chữ (`data-todo="link trang live"`). Khi có link: đổi `span` thành `a href target="_blank" rel="noopener"`, CSS tự thêm ↗.
- Tab WAI-ARIA (← → Home End, `tabindex` lăn). Dải thẻ ≤ 767: cuộn ngang, hít từng thẻ, nhận bàn phím (`tabindex="0"`, `aria-label` = tên nhóm); chấm vị trí do JS thêm (`aria-hidden`).
- Hiệu ứng: thẻ của nhóm đang mở hiện lần lượt một lần khi cuộn tới (threshold .2, xong ở 1600ms); bỏ khi `?fx=0` / giảm chuyển động / thiếu IO.
- browser-check +6 test. QA trang case: qa 0, breaks 0; trang chủ: qa 0, breaks 0.

## 11s. Case 1 · C5 Cách làm · S-a v1 (21/12)

Ngọc: "Làm C5 Cách làm". Theo phase-05a: 5 bước tuần tự, mỗi bước có bước · việc chính (dài nhất 38 chữ, Strategy) · đầu ra (1–3 tài liệu) và ảnh tài liệu ở bước 2–5 ([ẢNH]). **Chưa có ảnh tài liệu nào**, nên cả 3 phương án dùng "tài liệu thu nhỏ" vẽ bằng CSS (chỉ có tên đầu ra lấy từ copy, phần thân là vạch / ô pastel theo loại: bảng, bản đồ, layout, văn bản, log, trình duyệt, bình luận, checklist, đều `aria-hidden`). Khi có ảnh đã che (D12) thì thay bằng ảnh. Nền trắng (Ba nhóm trang nền `alt`). Khác hai khối trước: không ô nối (C3), không tab và không sân khấu pastel chứa thẻ (Ba nhóm trang). Màu bước: 5 bước chuyển dần N2 tím → N1 xanh (`color-mix` oklch). Chữ nguyên văn; nhãn cột "Bước / Việc chính / Đầu ra" lấy từ tiêu đề bảng copy. Wireframe `wireframe/case1-c5-v1-{a,b,c}.html`, ảnh/video `wireframe/case1-c5-v1/`.

| | A · Chương ghim + khung tài liệu ★ | B · Bảng kẻ mảnh + tài liệu thu nhỏ | C · Năm tờ hồ sơ |
|---|---|---|---|
| Ref | **R1** Granola + **R16** Yogi Suria | **R13** Compositor + **R4** Attio | **R15** Sweet House + **R14** quynh.moe |
| Mượn | R1: khung ghim khi cuộn, nội dung trong khung đổi (đúng ghi chú ref-board "khung ghim khi cuộn ở trang case") · R16: bộ đếm chương "03 / 05" + thanh tiến độ | R13: danh sách kẻ mảnh, cột rõ · R4: lưới chính xác, nhãn cột nhỏ | R15: thẻ giấy, tem, nghiêng nhẹ · R14: các tờ xếp chồng mép |
| Bỏ | R1: nền ngà · R16: 3D, nền tối | R13: nền tối · R4: mock nhiều cửa sổ | R15: hoạ tiết kẹo ngọt, nhiều màu hồng · R14: bố cục 1 màn hình |
| Bố cục | 6/6: trái 5 bước (số màu · tên serif · việc chính · nhãn đầu ra); phải khung pastel ghim (top 112) chứa tài liệu của bước đang đọc + bộ đếm. ≤ 1023: bỏ khung ghim, tài liệu thu nhỏ nằm ngay dưới mỗi bước | Bảng 3 cột 3/6/3, đầu bảng kẻ đậm, hàng kẻ mảnh; cột Đầu ra có tài liệu thu nhỏ + tên. ≤ 1023: 2 cột, đầu ra thành dòng chữ; ≤ 767: 1 cột | 5 tờ giấy một hàng, mép chồng nhau, nghiêng xen kẽ, viền trên + tai số theo màu bước; chân tờ "Đầu ra" + tem. ≤ 1199: 3 + 2 (hàng 2 căn giữa); ≤ 767: 1 cột |
| Đổi hình thức (P-1) | — | — | ✅ bảng thành 5 tờ hồ sơ |
| Điểm màu | Khung pastel với tài liệu đổi theo bước | Số bước màu chuyển tím → xanh | Tai số + tem theo màu bước |
| Hiệu ứng | Theo cuộn: bước giữa màn hình rõ, bước khác mờ; khung đổi tài liệu + bộ đếm. Giảm chuyển động: không mờ chữ, khung đổi ngay | 1 lần: hàng hiện lần lượt, kẻ mảnh chạy từ trái | 1 lần: 5 tờ từ một xấp trải ra hàng |
| Cao 1440 / 1024 / 375 | 1443 / 1472 / 2167 | 1206 / 1193 / 1382 | 691 / 934 / 1757 |

**Khuyến nghị A:** C5 là phần "kỹ" và thể hiện hướng C rõ nhất; khung ghim cho mỗi bước một tài liệu đúng hình dạng nội dung (bước → đầu ra), khi có ảnh thật chỉ cần thay vào khung. C gọn nhất và lạ nhất (P-1) nhưng chữ hẹp, ảnh thật khó đặt vào. B rõ ràng, dễ quét nhưng gần kiểu bảng thường.

Soát: 6 khổ tràn 0, lỗi console 0.

## 11t. Case 1 · C5 Cách làm · v2 workflow (21/12)

Ngọc: "Tất cả đều xấu, chọn phương án nào mà làm ra được cái workflow chứ" → bỏ A/B/C v1, làm C5 thành **sơ đồ workflow thật**: nút bước nối mũi tên, mỗi bước rẽ nhánh ra 1 nút "Đầu ra" (tài liệu thu nhỏ + tên), vòng lặp ↻ từ QA & optimize về Execution (ứng với "ghi changelog mỗi vòng"). Không thêm chữ: nhãn nút "Bước 0X" và "Đầu ra" lấy từ tiêu đề bảng copy; icon 5 bước dùng lại sprite của S4 (target, search, compass, send, circle-check). Nền canvas: lưới kẻ ô mờ + pastel N2/N1 ở 2 góc, **không** có khung cửa sổ (khác canvas chấm có khung cửa sổ của S4 trang chủ). Ghi chú: v1 tránh dạng "ô nối nhau" vì C3; nay Ngọc yêu cầu rõ workflow nên dùng lại, và khác C3 ở 5 nút + nhánh đầu ra + vòng lặp. Wireframe `wireframe/case1-c5-v2-{w1,w2}.html`, ảnh/video `wireframe/case1-c5-v2/`.

| | W1 · Canvas ngang, nhánh Đầu ra ★ | W2 · Luồng dọc, nhánh Đầu ra bên phải |
|---|---|---|
| Ref | **R8** ClickUp workflows (nút nối ngang, rẽ nhánh, nút Output) + **R9** monday (nút trắng viền 1px) | **R8** ClickUp workflows (cột bước + canvas) + **R4** Attio (kẻ mảnh) |
| Bố cục | ≥ 1200: 5 nút bước 1 hàng (chip "Bước 0X" + icon, tên, việc chính), mũi tên giữa các nút; mỗi nút có đường xuống nút Đầu ra; vòng lặp ↻ phía trên nút 04 – 05. 768–1199: luồng dọc, nút bước trái 7/12, nhánh ngang sang Đầu ra 5/12. ≤ 767: 1 cột, Đầu ra thụt vào dưới mỗi bước | Trục dọc có 5 chấm icon; nút bước 7/12 + nhánh ngang có mũi tên sang nút Đầu ra 4/12 (tài liệu thu nhỏ lớn hơn); vòng lặp ↻ bên trái trục giữa bước 04 – 05. ≤ 767: 1 cột |
| Điểm màu | Chip + viền nút Đầu ra theo màu bước tím → xanh, canvas pastel 2 góc | Trục tô màu tím → xanh, chấm icon theo màu bước |
| Hiệu ứng (1 lần) | Chấm sáng chạy dọc đường chính; 5 nút sáng lần lượt (viền màu bước) rồi nhánh Đầu ra thả xuống | Trục tô màu từ trên xuống; nút + nhánh + Đầu ra hiện lần lượt |
| Cao 1440 / 1024 / 375 | 880 / 1296 / 2176 | 1251 / 1236 / 2282 |

**Khuyến nghị W1:** nhìn vào là thấy ngay một workflow (đi từ trái sang phải, có rẽ nhánh và vòng lặp), gọn nhất ở 1440 (880px), cả 5 bước và đầu ra nằm trong một màn. W2 dễ đọc chữ hơn nhưng dài hơn và giống timeline hơn workflow.

Soát: 6 khổ tràn 0, lỗi console 0.

## 11u. Case 1 · C5 Cách làm · v3 W2 + ảnh thật (21/12)

Ngọc: "W2 ok nhưng phần ảnh có nên tham khảo B ko nhỉ? tôi vẫn muốn trình bày ảnh ở phần này, có thể lấy từ sheet …" → giữ nguyên W2 (trục dọc, 5 chấm icon, nhánh ngang, vòng lặp ↻ 04 – 05, hiệu ứng trục tô màu). Đổi nút Đầu ra: tài liệu vẽ CSS → **ảnh chụp thật** dựng lại từ sheet "PMM | Customer Use Case & Segment Discovery", kiểu B (ảnh thu nhỏ, tên dưới ảnh). Bấm ảnh mở khung phóng to (`<dialog>`, Esc/nút × đóng, trả focus về ảnh). Không thêm chữ trên trang: tên dưới ảnh = tên đầu ra trong copy; nguồn ảnh chỉ ghi trong alt và chú thích khung phóng to. Cột: bước 5/11, Đầu ra 6/11 (W2 v2: 7/4). Wireframe `wireframe/case1-c5-v3-w2.html`, ảnh/video `wireframe/case1-c5-v3/`.

| Đầu ra | Nguồn trong sheet | Phần lấy · phần che (D12) |
|---|---|---|
| Brief từng trang | tab 12. Solution – Thiết kế/Thi công, dòng 1–15 | Mã · Thành phần · Nội dung · Link/Ảnh (khối Header, Hero, Điểm nghẽn). Link demo rút về đường dẫn tương đối |
| Bảng Hero Anatomy | Competitor LP Research | Loại LP · LDP · Positioning · HERO · CẤU TRÚC, rút gọn mỗi ô. Tên đối thủ là thông tin công khai |
| pain point map | 03_Use Case & Ưu tiên | Use case · Phân khúc · Trigger → Use case → Kết quả · Buying roles. **Bỏ** cột "Quan sát & Case" (tên khách hàng) và "Diễn giải" (giá trị hợp đồng) |
| Master layout | Master LP Layout, phần 1 | Loại LP · Hero · Section flow · CTA. Bỏ cột link Canva |
| messaging doc | Guidelines (Product Positioning) | Toàn bộ bảng 5 loại trang |
| decision log | 03_Use Case & Ưu tiên | Use Case ID · Tin cậy & Gap · Ưu tiên đề xuất · Quyết định duyệt. Giữ mã CASE-xx, không tên khách |
| Copy | tab 12, khối 03 Vòng đời một dự án | Mã · Thành phần · Nội dung (full copy) · Link/Ảnh |
| bản demo HTML | `assets/live/thiet-ke-thi-cong-desktop-fold.png` | Màn đầu LP Thiết kế – Thi công |
| Tab duyệt | tab 12, cột Comment + Trạng thái xử lý | Dòng 1.2 – 2.6, chip Done / OK |
| báo cáo QA | — chưa có tab | Khung kẻ sọc giữ chỗ, `data-todo` |

Ảnh: bảng tính dựng lại bằng HTML (kiểu Google Sheets: chữ cột, số dòng, thanh tab dưới, tab đang mở tô xanh) rồi chụp, WebP 1400px, 9 ảnh ~800 KB (sẽ nén thêm khi dựng src). Ô dài được rút gọn, không sửa chữ trong ô. Ảnh thu nhỏ phóng 150% góc trái trên để đọc được tiêu đề cột; ảnh demo hiện nguyên.

| | v3 |
|---|---|
| Ref | R8 ClickUp workflows + R4 Attio (giữ của W2) · ảnh thu nhỏ theo **B v1** (mục 11s) |
| Điểm màu | Trục tô tím → xanh, chấm icon + viền nút Đầu ra theo màu bước; ảnh bảng tính xanh lá đậm ở hàng tiêu đề |
| Hiệu ứng (1 lần) | Giữ W2: trục tô màu từ trên xuống, nút + nhánh + Đầu ra hiện lần lượt. Rê chuột ảnh: nhấc 2px + viền màu bước + nút ↗ |
| Cao 1440 / 1024 / 375 | 1629 / 1400 / 2435 (v2 W2: 1251 / 1236 / 2282) |

Soát: 6 khổ tràn 0, lỗi console 0; phóng to mở/đóng đúng, focus trả về ảnh.

## 11v. Case 1 · C5 Cách làm · S-b dựng vào src (22/12)

Ngọc: "Duyệt v3 dựng src". File `src/sections/case1-cach-lam.{html,css,js}` (tiền tố `.s-case1-cach-lam`, `data-section="case1-cach-lam"`, `id="cach-lam"`, nền trắng), sinh từ `gen_src_c5.py` (scratchpad). `src/sections.json`: `case1-cach-lam` → built.

- Ảnh: `src/img/case1/cach-lam/` 9 WebP 1120px, q72, tổng 503 KB (nhúng base64 qua `@img/`). Trang case 1 hiện 1470 KB.
- Chữ: tên bước, việc chính, nhãn "Đầu ra", tên đầu ra lấy đúng copy (`data-vi`, `data-en` trống). alt ảnh = "tên đầu ra · nguồn" (dịch qua `data-i18n-attr="alt"`); khung phóng to dùng alt làm chú thích.
- Cấu trúc sửa so với wireframe: trục dọc đặt ngoài `<ol>` (trong wrapper `__flow`) cho đúng HTML; bỏ chip "Bước 0X" (W2 vốn ẩn). Khung phóng to lấy ảnh từ chính ảnh thu nhỏ (không nhúng ảnh 2 lần).
- Dàn ảnh: ≥ 1200 bước 5/11 · Đầu ra 6/11, ảnh chia theo số đầu ra; ≤ 1199 bước 03 (3 ảnh): ảnh đầu cả hàng + 2 ảnh chia đôi; ≤ 767 ảnh 2 cột, 320 tự xuống 1 cột (`auto-fit minmax(108px)`) để tên không tràn.
- `src/vn-compounds.txt` +10 cụm: pain point map, Hero Anatomy, Master layout, messaging doc, decision log, demo HTML, báo cáo QA, Brief từng trang, Tab duyệt, pain point.
- Vòng lặp ↻ đặt lại khi đổi khổ (resize + ResizeObserver) và sau khi hiệu ứng xong.
- `tools/browser-check.js` +6 test: cấu trúc 1440 (H2, 5 h3 đúng copy, 9 ảnh data: có alt, 1 ô chờ ảnh, vòng lặp giữa chấm 04 – 05) · cuộn tới → data-anim done · bấm ảnh → dialog modal, ảnh lớn, chú thích = alt · Esc → đóng, focus về ảnh · giảm chuyển động · 375 (1 cột, Đầu ra dưới bước, ảnh 2 cột, không tràn).
- QA: trang case qa 0 · breaks 0 ("section đã dựng 5/9"); trang chủ qa 0 · breaks 0. Ảnh `qa/case1/c5-{1440,1024,375}.png`, `c5-ctx-*.png`, `c5-zoom-1440.png`, `c5-dist-sheet.jpg`, video `c5-fx-1440.mp4`.
- Còn mở: ảnh "báo cáo QA" (`data-todo`); messaging doc (tab Guidelines) ảnh thưa.

## 11w. Case 1 · Deep dive · S-a v1 (22/12)

Hình dạng nội dung (`phase-05a`): 3 mục ngang cấp ①②③, mỗi mục 4 trường có nhãn (Bài toán · Positioning · Claim control / **Proof** ở ③ · Kết quả), ~100 chữ mỗi mục, nên đọc ngang để so sánh. Chữ nguyên văn copy; "Kết quả" tách theo dấu " · " thành từng dòng (không đổi chữ), 🟢 thành chấm xanh; cờ [XÁC NHẬN] chỉ hiện ở wireframe. Ảnh: màn đầu 3 trang live (`assets/live/*-desktop-fold.png`, công khai, cắt 1440 × 750). Nền section `--c-alt` (C5 phía trên nền trắng). Dòng chú thích 🟢 dưới khối là **đề xuất** (câu cũ của "Về số liệu"), đánh dấu ĐỀ XUẤT. Màu mỗi mục: N2 → N1 theo thứ tự (cùng cách pha của C5). Wireframe `wireframe/case1-dd-v1-{d1,d2,d3}.html`, ảnh/video `wireframe/case1-dd-v1/`.

| | D1 · Ba thẻ hồ sơ, trường thẳng hàng ★ | D2 · Bảng so sánh kẻ mảnh | D3 · Chọn trang + khung trình duyệt, thẻ nổi (P-1) |
|---|---|---|---|
| Ref · mượn | **R5** Jitter: thẻ bo lớn, ảnh ở trên · **R12** tabOS: màu ở khung bao quanh ảnh · **R4** Attio: nhãn trường + kẻ mảnh | **R4** Attio: bảng trắng–đen kẻ mảnh · **R13** Compositor: hàng kẻ mảnh, nhãn nhỏ cột trái | **R1** Granola: danh sách trái, mock app phải · **R4** Attio: cửa sổ + thẻ nổi đè lên · **R12** tabOS: viền gradient quanh mock |
| Bỏ | R5: motion tự chạy, chữ sans đậm · R12: gradient tím đậm | R4: mock nhiều cửa sổ · R13: nền tối | R1: nền ngà, nav viên thuốc · R4: ô "Thinking…" |
| Bố cục | 3 thẻ cao bằng nhau, subgrid: ảnh · số + tên trang + tiêu đề · 4 trường thẳng hàng giữa 3 thẻ; Kết quả ở ô xanh nhạt đáy thẻ. 768–899: thẻ ngang (ảnh trái); ≤ 767: thẻ dọc | Bảng 4 hàng (trường) × 3 cột (trang), đầu cột có ảnh + tiêu đề; ô "Proof" của ③ có nhãn riêng. role=table. ≤ 899: từng trang xếp dọc, nhãn trường hiện trong ô | Trái: 3 tab dọc (số + tên trang + tiêu đề, WAI-ARIA, ← → ↑ ↓ Home End); phải: khung trình duyệt viền gradient + 4 thẻ trường nổi đè mép dưới. ≤ 1199: tab thành hàng 3 nút; ≤ 767: thẻ 1 cột |
| Điểm màu | Khung bao ảnh pastel theo mục + số ①②③ màu mục; ô Kết quả xanh | Đầu cột nền pastel theo mục; hàng Kết quả xanh | Viền gradient N2 → N1 quanh khung trình duyệt; tab đang chọn viền màu mục; thẻ Kết quả xanh |
| Hiệu ứng (1 lần) | Ảnh trang mở từ dưới lên lần lượt | Đường kẻ chạy trái → phải từng hàng, ảnh đầu cột nhô lên | 4 thẻ trường nổi lên lần lượt (lần đầu) |
| Cao 1440 / 1024 / 375 | 1200 / 1217 / 2836 | 1182 / 1155 / 2732 | 944 / 1082 / 1186 |
| Khác C5 liền trên | C5 trục dọc + nút trên canvas lưới → D1 thẻ ngang hàng trên nền alt | → bảng | → tab + khung trình duyệt |

**Khuyến nghị D1:** đúng hình dạng "3 mục cùng 4 trường, đọc ngang để so sánh": cả 3 trang hiện cùng lúc, 4 trường thẳng hàng nên mắt đi ngang được (Positioning ① cạnh ② cạnh ③). Ảnh trang thật ở đầu mỗi thẻ cho biết ngay đang nói về trang nào. D2 so sánh chặt nhất nhưng giống bảng tài liệu, khô hơn. D3 gọn nhất (944px) và "thật" nhất nhờ khung trình duyệt, nhưng giấu ② ③ sau tab.

Soát: 6 khổ tràn 0, lỗi console 0.

## 11x. Case 1 · Deep dive · S-c v2 (22/12)

Ngọc: "D2 nhưng content cần sửa, không nói về việc chấm điểm nội bộ". Giữ nguyên bố cục D2 (mục 11w). Chuyện chấm điểm chỉ có ở mục ③ → **đề xuất sửa copy** (áp tạm trên wireframe, gạch sóng vàng; chưa ghi vào `phase-04-copy-vi.md`):

| Chỗ | Bản cũ | Đề xuất |
|---|---|---|
| Tiêu đề ③ | Từ 7/10 lên bản duyệt | **Đưa trang về đúng lời hứa ở Hero** |
| Bài toán ③ | manager chấm content 7/10. Hero hứa 2 bài toán… | Bỏ câu đầu: "Hero hứa 2 bài toán nhưng phần giữa lan sang quản lý dự án và tài chính; proof nghiêng về HR." |

Phương án tiêu đề khác: "Thu hẹp trang về đúng 2 bài toán" (lặp "đúng 2 bài toán" với Positioning và Proof). Wireframe `wireframe/case1-dd-v2-d2.html`; ảnh `wireframe/case1-dd-v1/dd-v2-d2-{1440,375}.png`. Tràn 0, lỗi 0 ở 6 khổ.

## 11y. Case 1 · Deep dive · S-c v3 (22/12)

Ngọc: "số 3 đổi case khác nhé, đang không cùng cấp với 2 case còn lại, 2 case còn lại là nói về bài toán của sản phẩm, output…". Bản sửa ③ ở v2 (mục 11x) bỏ. Bố cục D2 giữ nguyên. **Đề xuất sửa copy, chưa ghi vào `phase-04-copy-vi.md`:** ③ = **SME**. Dữ kiện lấy từ case pool (`phase-01b` mục A: "6 pain lặp ở ≥ 3 ICP từ 2 bộ tài liệu sales; loại 3 claim không có nguồn"), key message ở copy Ba nhóm trang và brief tab "6. Solution - SME". Trường thứ 3 là "Claim control" như ①②, nên bảng hết ngoại lệ "Proof".

- **③ SME · Một thông điệp cho nhiều nhóm khách hàng**
- **Bài toán:** SME gồm nhiều nhóm khách hàng với nhu cầu khác nhau; trang cần một thông điệp chung mà vẫn đúng với từng nhóm. [XÁC NHẬN]
- **Positioning:** "Công việc, nhân sự, khách hàng trên một nền tảng, thay cho công cụ rời rạc"; pain chọn từ 2 bộ tài liệu sales, chỉ giữ pain lặp lại ở ít nhất 3 ICP.
- **Claim control:** loại 3 claim không có nguồn trước khi đưa lên trang.
- **Kết quả:** trang live 🟢 · 6 pain lặp ở ≥ 3 ICP làm khung cho phần bài toán trên trang 🟢

Phương án khác: **Sản xuất** (positioning "không thay hệ thống sản xuất lõi"; cân lại 1WORK – 1HRM theo dữ liệu sử dụng thật; tách khác biệt với LP Logistics). Yếu hơn vì chưa có số 🟢. Ảnh `wireframe/case1-dd-v1/img/sme.webp` (màn đầu trang live). Wireframe `wireframe/case1-dd-v3-d2.html`, ảnh `wireframe/case1-dd-v1/dd-v3-d2-{1440,375}.png`. Tràn 0, lỗi 0 ở 6 khổ; cao 1440 = 1128.

## 11z. Case 1 · Deep dive · S-c v4 (22/12)

Ngọc: bài toán SME là thường vướng ở một bài toán, không có tiền dùng all-in-one, vừa làm vừa dò → nhấn tính linh hoạt "bắt đầu từ nhu cầu đầu tiên", sau đó mở rộng; gửi bản markdown trang SME mới + HTML 1SIGN bản mới. Bản ③ ở mục 11y bỏ. **Đề xuất sửa copy, chưa ghi vào `phase-04-copy-vi.md`:**

- **③ SME · Định vị cho doanh nghiệp vừa làm vừa dò**
- **Bài toán:** SME thường vướng ở một bài toán cụ thể như chốt công, duyệt đề xuất hay theo dõi việc; chưa sẵn ngân sách cho cả bộ all-in-one và chọn công cụ theo kiểu vừa làm vừa dò.
- **Positioning:** headline "Quản lý vận hành trên một nền tảng, bắt đầu từ nhu cầu ưu tiên", nhấn tính linh hoạt: chọn một nghiệp vụ triển khai trước, bổ sung phân hệ khi mở rộng, chi phí theo phạm vi sử dụng.
- **Claim control:** chỉ giữ pain lặp lại ở nhiều ICP trong 2 bộ tài liệu sales; loại claim không có nguồn.
- **Kết quả:** trang live 🟢 · 6 pain lặp ở ≥ 3 ICP 🟢 · loại 3 claim không có nguồn 🟢

Nguồn: H1, "Chọn một nghiệp vụ để triển khai trước", "Triển khai theo nhu cầu hiện tại, mở rộng khi doanh nghiệp cần", "Chi phí theo phạm vi sử dụng" (trang SME bản mới); số từ case pool. 3 ví dụ bài toán = 3 pain card trên trang (chốt công, đề xuất chờ duyệt, theo dõi tiến độ). "all-in-one" giữ trên một dòng (khi dựng src: thêm quy tắc không tách ở dấu gạch nối).

**Ảnh 1SIGN bản mới:** chụp từ HTML Ngọc gửi (1440 × 900, DSF 2; ẩn nút nổi Zalo/gọi) → `assets/live/1sign-v2-{desktop,mobile}-fold.png` (bản cũ giữ nguyên tên cũ); ảnh wireframe `wireframe/case1-dd-v1/img/1sign.webp`. Wireframe `wireframe/case1-dd-v4-d2.html`, ảnh `wireframe/case1-dd-v1/dd-v4-d2-{1440,375}.png`. Tràn 0, lỗi 0 ở 6 khổ; cao 1440 = 1176.

### 11z-b. Deep dive · v5 (22/12)

Ngọc: "đang hơi dài quá so với 2 case còn lại, rút bớt, phần positioning nên nói về định vị tổng và đề cập đến head, ko focus quá". Số chữ: ① 81 · ② 88 · ③ v4 ~100 → **v5 79**. Đề xuất (chưa ghi copy):

- **③ SME · Định vị cho doanh nghiệp vừa làm vừa dò**
- **Bài toán:** SME thường vướng ở một bài toán cụ thể, chưa sẵn ngân sách cho all-in-one và chọn công cụ theo kiểu vừa làm vừa dò.
- **Positioning:** nền tảng linh hoạt, bắt đầu từ một nghiệp vụ và mở rộng khi cần; headline nhấn "bắt đầu từ nhu cầu ưu tiên".
- **Claim control:** chỉ giữ pain lặp lại ở nhiều ICP trong tài liệu sales; loại 3 claim không có nguồn.
- **Kết quả:** trang live 🟢 · 6 pain lặp ở ≥ 3 ICP 🟢

Wireframe `wireframe/case1-dd-v5-d2.html`, ảnh `wireframe/case1-dd-v1/dd-v5-d2-{1440,375}.png`. Tràn 0, lỗi 0 ở 6 khổ; cao 1440 = 1128.

### 11z-c. Deep dive · v6 (22/12)

Ngọc: "bỏ áp toàn bộ cmt…, rút gọn rủi ro pháp lý nếu khách hàng nhầm… cho đều 3 dòng như 2 case còn lại, claim control có thể bỏ đi, kết quả có thể bỏ ở phần này, tôi đang có ý định review lại flow toàn trang và có thể sẽ add section outcome riêng".

- Bảng D2 còn **2 hàng: Bài toán · Positioning**. Bỏ hàng Claim control và Kết quả (gồm "áp toàn bộ comment của manager trong một vòng"), bỏ luôn dòng chú thích 🟢 vì khối không còn số.
- **② Bài toán** (đề xuất): "sản phẩm mới, chưa có tài liệu positioning riêng; rủi ro pháp lý nếu khách nhầm 1Office là nhà cung cấp chữ ký số (CA)." → 3 dòng ở 1440 như ① ③.
- ③ giữ bản v5 (Bài toán + Positioning).
- Phần bỏ khỏi bảng (Claim control, Kết quả của ①②③) đề xuất **giữ trong copy, đánh dấu "dời sang section Outcome (dự kiến)"**, chưa xoá.
- Cao 1440: 1128 → **824**. Wireframe `wireframe/case1-dd-v6-d2.html`, ảnh `wireframe/case1-dd-v1/dd-v6-d2-{1440,375}.png`. Tràn 0, lỗi 0 ở 6 khổ.

### 11z-d. Ngọc trả lời 3 câu (22/12)

- **Positioning ③ thêm chủ ngữ** (đề xuất, chưa ghi copy, nằm trong v6): "1Office là nền tảng linh hoạt, bắt đầu từ một nghiệp vụ và mở rộng khi cần; headline nhấn "bắt đầu từ nhu cầu ưu tiên"." Wireframe `wireframe/case1-dd-v6-d2.html` đã cập nhật.
- **Ba nhóm trang (src, đã dựng):** key message SME → "Quản lý vận hành trên một nền tảng, bắt đầu từ nhu cầu ưu tiên" (đã ghi `phase-04-copy-vi.md`, lịch sử 22/12).
- **Ba nhóm trang: thẻ 1SIGN có ảnh** `src/img/case1/ba-nhom/1sign.webp` (640 × 400, từ `assets/live/1sign-v2-desktop-fold.png`). Ảnh nhúng 8 → 9, ô kẻ chéo 3 → 2 (còn DE Templates, No-code); test `browser-check.js` cập nhật. Ghi chú: `gen_src_bn.py` (scratchpad) không còn khớp src, không chạy lại.
- QA trang case: qa 0, breaks 0, 1494 KB, 5/9. Ảnh `qa/case1/bn-1sign-sme-1440.jpg`.

### 11z-e. Deep dive ✅ duyệt 22/12 (v6) → dựng src

Ngọc: "Duyệt v6 dựng src".

- **Copy** (`phase-04-copy-vi.md`, lịch sử 22/12): Deep dive hiển thị Bài toán · Positioning; ② Bài toán rút; ③ Thiết kế – Thi công → SME; Claim control + Kết quả (và case cũ ③) chuyển xuống mục con "Dời sang section Outcome (dự kiến, chưa hiển thị)".
- **Files:** `src/sections/case1-deep-dive.{html,css,js}` (sinh bằng scratchpad `gen/gen_src_dd.py`). `src/sections.json`: `case1-deep-dive` built, `bg: alt`.
- **Cấu trúc:** section `.s-case1-deep-dive#deep-dive[data-section="case1-deep-dive"]` → H2 → `__wrap[data-fx-target]` → `<table>` thật, xếp bằng CSS grid (`thead/tbody/tr` display: contents). `thead`: ô góc trống + 3 `th scope=col` (ảnh `__th` + số ①②③ `aria-hidden` + tên trang `__pg` + tiêu đề `__tt`). `tbody`: 2 hàng, `th scope=row` (Bài toán · Positioning) + 3 `td` (nhãn `__ml` aria-hidden chỉ hiện ≤ 899 + `p.__v`). Tiêu đề trong `th` là span (th không chứa heading).
- **Lưới:** ≥ 1200 `150px repeat(3, 1fr)`; 900–1199 `110px …`; ≤ 899 1 cột, sắp theo `order` (đầu cột trang k → 2 ô của trang k), cột nhãn ẩn.
- **"all-in-one"** không tách dòng: ô dùng `data-i18n-html`, cụm bọc `span.__nw` (nowrap); font Be Vietnam Pro không có ký tự gạch nối không ngắt U+2011.
- **Ảnh:** `src/img/case1/deep-dive/{1crm,1sign,sme}.webp` (960 × 500, 77 KB; 1SIGN từ bản mới), alt rỗng (tên trang ngay dưới).
- **Hiệu ứng (1 lần, threshold .2, xong 1,6 s):** ảnh đầu cột nhô lên (lệch 120 ms), đường kẻ từng hàng chạy trái → phải. Bỏ qua khi `?fx=0`, giảm chuyển động, thiếu IntersectionObserver.
- **Test** `tools/browser-check.js` +4: 375 (1 cột, thứ tự, nhãn trong ô, không tràn) · giảm chuyển động · 1440 cấu trúc (table, th scope, tiêu đề đúng copy, 6 ô, 3 ảnh data:, hàng thẳng, all-in-one 1 dòng) · cuộn tới → done.
- **QA:** trang case qa 0, breaks 0, 1611 KB, 6/9; trang chủ qa 0, breaks 0. Ảnh/video `qa/case1/dd-{1440,1024,375}.png`, `dd-ctx-*.png`, `dd-fx-1440.mp4`. Cao 1440 / 1024 / 375: 824 / 797 / 1892.

### 11z-f. Deep dive · đổi số đầu cột (22/12)

Ngọc: "tự dưng nhìn lại thấy số 123 hơi xấu" → 3 cách (ảnh `wireframe/case1-dd-v1/dd-so-abc.jpg`): A bỏ số · **B 01 02 03 chữ nhỏ + gạch mảnh** · C chấm tròn đặc. Ngọc chọn **B**. `__no`: chữ `--fs-label`/600, cách chữ .06em, số đều, màu chữ của cột; `::after` gạch 18 × 1px màu `--sl` nối sang tên trang. Ký tự ①②③ trong copy vẫn giữ làm mốc thứ tự (web hiện 01 02 03, `aria-hidden`). Cao 1440 / 1024 / 375: 818 / 791 / 1873. QA case 0, breaks 0.

### 11z-g. C7 Sản phẩm đầu ra · S-a v1 (22/12)

**Nội dung (copy, giữ nguyên chữ):** 3 dòng [ẢNH] dùng làm chú thích: 4 master layout · mỗi nhóm 1–2 trang (desktop toàn trang + 2–3 khung mobile) · hệ nhân vật Nhân sự số. Hình dạng nội dung (phase-05a): bộ sưu tập ảnh có nhóm, chữ mỏng là đúng loại khối.
**Ảnh đã chuẩn bị** (`wireframe/case1-c7-v1/img/`): toàn trang desktop 1CRM, 1SIGN (bản V2 Ngọc gửi), Thiết kế – Thi công, SME (chụp 1440, ghép từng màn để không mất đoạn hiệu ứng cuộn, gộp khoảng trắng dài, ẩn nút Zalo/gọi); 3 khung mobile mỗi trang (390 × 844); hệ nhân vật cắt từ trang Nhân sự số (4 vai trò); sơ đồ 4 master layout dựng lại từ tab "Master LP Layout" (Phần 1 · Section flow), khác ảnh sheet đã dùng ở C5.
**Section liền trước:** Deep dive (bảng, hiệu ứng kẻ mảnh). C7 không dùng bảng, không dùng hiệu ứng kẻ mảnh.

| PA | Ref | Mượn | Bỏ | Hiệu ứng chính (1 lần · có bản tĩnh) | Điểm màu |
|---|---|---|---|---|---|
| **E1 Trình chiếu toàn trang ★** | R12 tabOS, R1 Granola, R4 Attio | Viền gradient quanh mock (R12); một khung, đổi nội dung theo mục chọn (R1); danh sách kẻ mảnh bên trái (R4) | Nền tối, nav thuốc, ghim khi cuộn | Khung trình duyệt tự cuộn hết trang 1CRM một lần (7 giây), dừng khi người xem chạm vào | Viền gradient đổi màu theo nhóm (Product tím, Solution xanh lá) |
| E2 Tờ in toàn trang | R3 Clay, R14 quynh.moe | Bento ô màu theo nhóm (R3); cọc ảnh: 3 khung mobile xòe lên tờ in (R14) | Minh hoạ 3D, nền ngà | Các dải trang "in" dần từ trên xuống, lệch nhịp từng ô | Mỗi trang cắt thành 3–4 dải đặt cạnh nhau: thấy trọn trang trong một ô |
| E3 Dải phim ngang | R11 Lenis, R16 Yogi Suria | Cuộn ngang có snap (R11); bộ đếm 01 / 06 (R16) | Nền đen, chữ gothic, cuộn dọc ép thành ngang | Dải trượt hé 72px rồi về chỗ, gợi ý vuốt | Thanh tiến độ gradient tím → xanh lá |

**Khuyến nghị E1:** copy nhấn "desktop toàn trang"; E1 cho xem thật từ đầu đến cuối trang (tự cuộn + cuộn tay trong khung), vẫn gọn một màn. P-1: E2 đổi cách trình bày (trang thành tờ in nhiều dải). E1 có tab giống Ba nhóm trang về chức năng nhưng khác hình thức (danh sách dọc kẻ mảnh, không phải nút viên), và không liền kề.
**Đo (wireframe, ?fx=0):** không tràn ngang ở 1440 / 1280 / 1024 / 768 / 375 / 320, không lỗi console. Cao 1440 / 1024 / 375: E1 1341 / 1238 / 1577 · E2 1114 / 926 / 2723 · E3 823 / 786 / 915.
**File:** `wireframe/case1-c7-v1-{e1,e2,e3}.html`; ảnh so ref `case1-c7-v1/c7-{e1,e2,e3}-vs-ref.jpg`, ngữ cảnh `c7-*-ctx.jpg`, video hiệu ứng E1 `c7-e1-fx.mp4`.

### 11z-h. C7 · S-c v2 (22/12)

**Ngọc (về v1):** E1 đẹp nhưng bỏ 3 khung bên phải, hoặc để dạng điện thoại hiện bản mobile; chọn LP khác các trang đã nhắc nhiều; bỏ master layout; DE tách ra, trình bày hấp dẫn hơn; AI & No-code tạm trống (gửi file sau). Gửi kèm bộ **DE Web Kit** (4 vai trò × 4 phong cách, nền trong suốt) và **DE HR02**.
**Đã sửa:**
- Copy: bỏ dòng "[ẢNH] 4 master layout…" (Ngọc yêu cầu; lịch sử ghi ở đầu `phase-04`).
- Khối trang: 1 điện thoại (khung mực #12152B) hiện **bản mobile toàn trang**, đặt chồng mép phải khung desktop. Trang mới: **1WORK** (Product) · **CEO / Chủ DN**, **Sản xuất** (Solution). AI & No-code không hiện.
- Hiệu ứng chính (giữ 1): desktop và điện thoại **cùng tự cuộn** hết trang một lần (8 giây), dừng khi người xem chạm. Cả hai khung cuộn tay được.
- Khối DE tách riêng, 3 cách (đều chỉ đổi khi bấm, không thêm hiệu ứng tự chạy):

| PA | Ref | Cách trình bày | Điểm màu |
|---|---|---|---|
| **Da Đổi phong cách ★** | R3 Clay (nhân vật trên nền màu), R5 Jitter (thẻ bo lớn) | Thẻ pastel lớn: 4 nhân vật đứng cạnh nhau trên vòng tròn màu riêng (N4/N1/N5/N3), nhãn vai trò; 4 nút chọn phong cách (Line art · 2D · 3D · Line art nền tối), chọn nền tối thì cả thẻ chuyển mực | Cả thẻ đổi sang nền mực khi chọn Line art nền tối |
| Db Bảng mẫu 4 × 4 | R4 Attio (lưới), kiểu bảng mẫu chữ | Lưới 4 hàng phong cách × 4 cột vai trò, ô vuông màu theo vai trò, hàng cuối nền mực | Thấy trọn hệ 16 nhân vật trong một màn |
| Dc Một nhân vật, bốn lớp | R10 Feral (dải màu liền kề) | Một nhân vật cắt thành 4 dải dọc, mỗi dải một phong cách; 4 avatar tròn để đổi vai trò | Dải nền trắng → tím → xanh lá → mực |

**Khuyến nghị Da:** đúng câu copy "4 vai trò × 4 phong cách" (thấy đủ 4 vai trò, bấm để xem 4 phong cách), gọn, nhân vật lớn. Dc ấn tượng nhất nhưng mỗi lần chỉ thấy 1 vai trò.
**Đo (?fx=0):** không tràn ngang 6 khổ, không lỗi console. Cao 1440 / 1024 / 375: Da 1359 / 1254 / 1154 · Db 1555 / 1577 / 1375 · Dc 1540 / 1321 / 1402.
**File:** `wireframe/case1-c7-v2-d{a,b,c}.html`, ảnh `case1-c7-v2/c7v2-d{a,b,c}.jpg`, video `c7v2-da-fx.mp4`. Ảnh DE dùng bản 512 của Web Kit (`assets/de/{line-art-trang,2d,3d,line-art-den}`); chưa dùng HR02.

### 11z-i. C7 · S-c v3 (22/12)

**Ngọc (về v2):** điện thoại để màn tĩnh, không cần cuộn; sắp xếp DE vẫn xấu, có thể làm bố cục khác hẳn khối trang.
**Đã sửa:** điện thoại hiện **màn đầu bản mobile** (chụp lại 390 × 844 @2x, ẩn nút Zalo/gọi), không cuộn; chỉ khung desktop tự cuộn (hiệu ứng chính giữ nguyên). Khối DE bố cục mới, tiêu đề căn giữa hoặc đặt bên phải, không dùng danh sách + khung như khối trang:

| PA | Ref | Cách trình bày | Điểm màu |
|---|---|---|---|
| **Dd Thẻ nhân viên ★** | R15 Sweet House (thẻ giấy), R14 (cọc ảnh) | 4 thẻ đeo có dây và kẹp, nghiêng nhẹ, rê chuột thì thẳng lại; mỗi thẻ: chân dung 3D, vai trò, "Nhân sự số", 4 ô nhỏ để đổi phong cách ngay trên thẻ | Ẩn dụ "nhân viên số": mỗi DE là một thẻ nhân viên, dây đeo theo màu vai trò |
| De Chồng bốn lớp | R12 tabOS (lớp chồng), R10 Feral | 4 tấm ảnh nhóm (Line art tối → Line art → 2D → 3D) xếp bậc thang; bấm tấm nào thì tấm đó lên trên; bên phải là tiêu đề + 4 nhãn vai trò | Thấy cả 4 phong cách cùng lúc |
| Df Ảnh nhóm + dải phong cách | R3 Clay | Ảnh nhóm 3D lớn trên nền pastel, tên vai trò dưới chân; dải 4 ô phong cách bên dưới, bấm để đổi ảnh lớn (Line art tối đổi cả nền) | Nhân vật lớn nhất trong 3 bản |

**Khuyến nghị Dd:** khác hẳn khối trang và các section trước, hợp với ý "nhân sự số", thấy đủ 4 vai trò và đổi được 4 phong cách. Ảnh nhóm (De, Df) lấy từ `assets/group` của Web Kit.
**Đo (?fx=0):** không tràn ngang 6 khổ, không lỗi console. Cao 1440 / 1024 / 375: Dd 1561 / 1427 / 1654 · De 1453 / 1664 / 1438 · Df 1810 / 1629 / 1380.
**File:** `wireframe/case1-c7-v3-d{d,e,f}.html`, ảnh `case1-c7-v3/c7v3-d{d,e,f}.jpg`.

### 11z-j. C7 · v4 (22/12): Ngọc chọn Df

Ghép khối trang (điện thoại màn tĩnh, desktop tự cuộn) + **Df ảnh nhóm + dải phong cách**. Thu gọn ảnh nhóm còn tối đa 860px. Cao 1440 / 1024 / 375: 1747 / 1612 / 1376; không tràn 6 khổ, không lỗi console. File `wireframe/case1-c7-v4-df.html`, ảnh `case1-c7-v3/c7v4-df.jpg`, ngữ cảnh `c7v4-df-ctx.jpg`. Chờ duyệt để dựng src; còn hỏi: nhãn ĐỀ XUẤT, câu copy "2–3 khung mobile".

### 11z-k. C7 · đã dựng src (22/12)

**Ngọc:** "Xóa luôn phần copy mỗi nhóm... đi là duyệt dựng" → bỏ dòng "[ẢNH] Mỗi nhóm 1–2 trang…" khỏi copy; ghi vào copy các chữ hiển thị của v4 (tên trang, "Nhân sự số", nhãn vai trò, nhãn phong cách) để bỏ cờ ĐỀ XUẤT.
**File:** `src/sections/case1-dau-ra.{html,css,js}` (sinh từ `gen_src_c7.py`, đọc chữ từ copy), ảnh `src/img/case1/dau-ra/` (14 ảnh, 1,3 MB: desktop toàn trang 880w, màn mobile 400w, ảnh nhóm 1320w + ảnh nhỏ 440w). `sections.json`: case1-dau-ra → built.
**Cấu trúc:** tablist dọc (mũi tên, Home, End) · khung desktop cuộn được, tự cuộn 8 giây một lần khi cuộn tới (dừng khi người xem chạm/cuộn/đổi tab; tắt khi `?fx=0` hoặc giảm chuyển động) · điện thoại tĩnh · khối Nhân sự số: 4 ảnh nhóm chồng nhau, nút `aria-pressed` đổi ảnh; "Line art nền tối" đổi nền thành màu mực. ≤ 899: tab thành nút viên ngang, điện thoại 132px, dải phong cách 2 cột, nhãn vai trò không ngắt dòng.
**Đo:** cao 1440 / 1280 / 1024 / 768 / 375 / 320 = 1698 / 1686 / 1570 / 1642 / 1261 / 1208. QA trang case 0 lỗi (thêm 6 test C7), breaks 0; QA trang chủ 0 lỗi. Ảnh `qa/case1/c7-{1440,1024,375}.png`, `c7-ctx-*.png`, `c7-src.jpg`.

### 11z-l. C8 Kết quả & bài học · S-a v1 (22/12)

**Hình dạng nội dung** (phase-05a): 1 cụm kết quả (chuỗi 3 số) + dòng Conversion [CHỜ] + 3 bài học ngang cấp, mỗi bài có câu đậm đầu. Không ảnh. Nền `alt` (C7 phía trên nền trắng).
**Tránh lặp:** C7 ngay trên là khối ảnh lớn (tab dọc + khung trình duyệt, thẻ pastel ảnh nhóm); C2 đã dùng ô số dạng bento → C8 không dùng ô số to, không dùng ảnh.

| PA | Ref | Mượn | Bỏ | Điểm màu | Hiệu ứng (một lần) |
|---|---|---|---|---|---|
| **K1 Thẻ bài học ba màu ★** | R3 Clay (ô màu xen), R15 Sweet House (thẻ giấy bo lớn, câu đậm đầu) | Hàng 3 số kẻ mảnh cạnh tiêu đề; 3 thẻ bài học cùng cỡ | Minh hoạ 3D, ô logo | 3 thẻ theo 3 họ pastel (tím · xanh lá · xanh lam), số đầu thẻ 01/02/03 như Deep dive | Thẻ nhô lên lần lượt |
| K2 Ghi chép hai cột | R16 Yogi Suria (nhãn "01 ——"), R4 Attio (kẻ mảnh) | Cột trái dính: tiêu đề + phiếu kết quả; cột phải 3 bài học tiêu đề serif lớn | Nền tối, 3D | Viền trên phiếu chuyển màu 3 họ; vạch màu đầu mỗi bài học | Vạch màu chạy ra lần lượt |
| K3 Câu kết lớn (đổi hình thức, P-1) | R1 Granola (serif biên tập), R6 Tennr (serif mảnh lớn) | Kết quả viết thành một câu serif lớn; bài học thành 3 hàng: số lớn · câu đậm · đoạn giải thích | Ảnh người, tông be | Bút dạ quang pastel sau 3 con số | Bút dạ quang quét qua số |

**Khuyến nghị K1:** gọn, cân, đủ màu (không nhạt); 3 bài học ngang cấp đặt 3 thẻ cùng cỡ là dễ đọc nhất; khác hẳn khối ảnh của C7.
**Đo (?fx=0):** không tràn 6 khổ. Cao 1440 / 1024 / 375: K1 755 / 833 / 1433 · K2 808 / 807 / 1351 · K3 916 / 890 / 1282.
**Điểm lệch copy (chờ Ngọc):** (1) Kết quả lặp đúng 3 số của C2 (8 trang go-live · 10 bản demo ~5 tuần · 4 master layout); (2) bài học 2 ghi "10 trang hoàn thành", C2/Kết quả ghi "10 bản demo" (Q-I5 đã chọn "10 bản demo"); (3) bài học 1 nhắc "bản đầu của Thiết kế – Thi công", nhưng case này đã rời Deep dive (22/12); (4) Conversion [CHỜ]; (5) các mục "Dời sang section Outcome" chưa có chỗ.
**File:** `wireframe/case1-c8-v1-k{1,2,3}.html`, ảnh `case1-c8-v1/c8-k{1,2,3}.jpg`, ngữ cảnh `c8-ctx-3pa.jpg`.

### 11z-m. C8 · S-c v2 (22/12)

**Ngọc (về v1):** "Trang outcomes cần nổi bật nhất thì làm chán nhất." → v2 đẩy C8 thành điểm nhấn của trang: số rất lớn, màu đậm, và thêm khối **"Theo từng trang"** (1CRM · 1SIGN · SME: Kết quả 🟢 + Claim control). Chữ lấy nguyên văn từ mục "Dời sang section Outcome" trong copy, gắn cờ ĐỀ XUẤT chờ Ngọc; bỏ ghi chú biên tập "(đã bỏ …)" của 1SIGN.

| PA | Ref | Cách trình bày | Điểm màu | Hiệu ứng (một lần) |
|---|---|---|---|---|
| **O1 Sân khấu tối ★** | R8 ClickUp (nền tối, ánh màu), R16 Yogi Suria (số lớn, nhãn mảnh) | Section duy nhất nền mực #12152B của trang: 3 số serif ~136px chuyển màu trắng → pastel, kẻ mảnh; 3 thẻ kính "Theo từng trang"; 3 bài học có vạch màu trên | Ánh pastel loang trên nền mực, số chuyển màu theo 3 họ | Số đếm lên từ 0 + nhô lên |
| O2 Khung màu loang | R10 Feral (màu loang có hạt), R3 Clay | Khung lớn nền màu loang tím–hồng–xanh, 3 số mực rất lớn kèm chấm màu; thẻ trang có ảnh nhỏ màn đầu; bài học dưới khung | Màu loang có hạt | Màu loang hiện dần + số đếm lên |
| O3 Bento kết quả | R3 Clay (bento xen ô màu), R5 Jitter (ô bo lớn) | Ô tối lớn "8 trang live" + 2 ô pastel cho 10 / 4; hàng 3 thẻ trang có ảnh; hàng 3 thẻ bài học | Ô mực đặt cạnh ô pastel | Các ô hiện lần lượt + số đếm lên |

**Khuyến nghị O1:** cả trang đang nền sáng, nên một section tối duy nhất ở cuối là thứ người đọc nhớ nhất. Số to nhất trang và chữ vẫn đọc tốt (tương phản AA). O3 mạnh nhưng gần với bento của C2.
**Đo (?fx=0):** không tràn 6 khổ. Cao 1440 / 1024 / 375: O1 1075 / 1264 / 2081 · O2 1093 / 1276 / 2039 · O3 1322 / 1315 / 2682.
**File:** `wireframe/case1-c8-v2-o{1,2,3}.html`, ảnh `case1-c8-v2/c8v2-o{1,2,3}.jpg`, ngữ cảnh `c8v2-ctx-3pa.jpg`. Các điểm lệch copy của mục 11z-l vẫn chờ Ngọc.

**22/12 · C8 tạm dừng:** Ngọc đi lấy số liệu rồi quay lại. Giữ nguyên wireframe v1 (K1–K3) và v2 (O1–O3); src vẫn là khung giữ chỗ. Khi quay lại cần: số Conversion (traffic, demo request), xác nhận 2 dòng SME [XÁC NHẬN], quyết định khối "Theo từng trang", và 5 điểm lệch copy ở mục 11z-l.

### 11z-n. C9 Điều hướng · S-a v1 (22/12)

**Hình dạng nội dung:** 1 liên kết dự án tiếp ("Dự án tiếp: Ebook lead generation B2B →") + 1 nút "Gửi email cho tôi". Rất ngắn, nằm ngay trên footer. Nền trắng (C8 nền alt; nếu C8 chọn O1 tối thì C9 sáng là hợp).
**Chữ thêm (ĐỀ XUẤT, chờ Ngọc):** tag và câu Mục tiêu lấy từ thẻ Ebook ở S3 trang chủ (N1); nhãn "Liên hệ" + địa chỉ email (N2). Bìa ebook là ảnh tạm giống S3, chờ bìa thật. Link `/case/ebook-lead-generation` giống S3; trang case 2 chưa dựng.

| PA | Ref | Cách trình bày | Điểm màu | Hiệu ứng (một lần) |
|---|---|---|---|---|
| **N1 Thẻ dự án tiếp ★** | R5 Jitter (thẻ bo lớn, rê chuột thì chuyển động), R1 Granola (tiêu đề serif) | Cả thẻ là một link: trái tên dự án + tag + mục tiêu + nút tròn; phải vùng ảnh xanh ebook với 3 bìa; nút email đặt giữa bên dưới | Xanh ebook trong vùng ảnh (giống thẻ S3) | 3 bìa xoè ra |
| N2 Hai nửa | R4 Attio, R12 tabOS | Nửa trái: dự án tiếp + bìa; nửa phải nền mực: email + nút trắng | Nửa mực cạnh nửa xanh nhạt | Nút mũi tên trượt vào |
| N3 Tiêu đề lớn (đổi hình thức, P-1) | R16 Yogi Suria (tiêu đề mảnh lớn), R1 Granola | Kẻ ngang đậm, tên dự án serif rất lớn kèm nút tròn; tag trái, nút email phải | Nút tròn chuyển màu xanh lam → tím | Chữ trồi lên từng từ |

**Khuyến nghị N1:** người đọc thấy ngay dự án sau là gì (giống thẻ ở trang chủ nên quen mắt) và vẫn có lối liên hệ; khác pattern C8.
**Đo (?fx=0):** không tràn 6 khổ. Cao 1440 / 1024 / 375: N1 654 / 605 / 728 · N2 495 / 442 / 693 · N3 528 / 368 / 377.
**File:** `wireframe/case1-c9-v1-n{1,2,3}.html`, ảnh `case1-c9-v1/c9-n{1,2,3}.jpg`, ngữ cảnh `c9-ctx-3pa.jpg`.

**22/12 · Ngọc chọn N1.** Ghép thử N1 dưới C8 O1 để xem nhịp cuối trang: `wireframe/case1-c9-v2-n1-voi-c8-o1.html`, ảnh `case1-c9-v1/c9-n1-flow.jpg`. Chờ duyệt dựng src + quyết định giữ tag / câu mục tiêu (ĐỀ XUẤT).

### 11z-o. C9 · S-c v2 (22/12)

**Ngọc:** "ok mà trông có hơi nhạt k" → 3 biến thể của N1 (vẫn 1 hiệu ứng: 3 bìa xoè ra một lần):
- **N1a Thẻ xanh, bìa tràn:** cả thẻ nền xanh ebook loang tím, chấm lưới mờ bên phải; 3 bìa to hơn, tràn lên khỏi mép trên thẻ; nút "Xem dự án ↗" dạng viên.
- **N1b Thêm số kết quả:** giữ N1, thêm hàng 3 số kết quả của Ebook (358 · 3 · 4), số serif xanh lớn ở trên, câu copy nguyên văn ở dưới.
- **N1c Thẻ xanh + số ★:** N1a + N1b. Đậm nhất, và có số liệu để người đọc muốn bấm sang dự án tiếp.
Chữ thêm "Xem dự án" (nhãn nút trong thẻ) + 3 dòng Kết quả và câu Mục tiêu lấy nguyên văn từ thẻ Ebook ở S3 trang chủ (ĐỀ XUẤT). Nền dưới C8 O1 khi ghép thử.
**Đo (?fx=0):** không tràn 6 khổ. Cao 1440 / 1024 / 375: N1a 707 / 658 / 735 · N1b 782 / 733 / 928 · N1c 838 / 789 / 938.
**File:** `wireframe/case1-c9-v2-n1{a,b,c}.html`, ảnh `case1-c9-v2/c9v2-n1{a,b,c}.jpg`, ngữ cảnh `c9v2-ctx-3pa.jpg`.

**22/12 · Ngọc chọn N1 thẻ dự án tiếp.** Đã kiểm hiệu ứng: cuộn tới thì 3 bìa xoè ra một lần; khi giảm chuyển động, bìa xoè sẵn và không gắn `is-fx`. Chờ duyệt dựng src và trả lời về chữ thêm (tag + câu Mục tiêu từ thẻ S3).

### 11z-o. C9 · đã dựng src (22/12)

**Ngọc:** "Duyệt giữ tag mục tiêu" → copy C9 thêm "Tag dự án tiếp" + "Mục tiêu dự án tiếp" (nguyên văn thẻ Ebook ở S3).
**File:** `src/sections/case1-dieu-huong.{html,css,js}` (sinh từ `gen_src_c9.py`, đọc chữ từ copy); `sections.json` → built. Không thêm ảnh (bìa vẽ bằng CSS).
**Cấu trúc:** cả thẻ là một `<a>` (tên đọc: "Dự án tiếp" + tên dự án), tên dự án là heading cấp 2; "generation B2B" giữ liền dòng (nbsp). Nút "Gửi email cho tôi" dùng `.btn--primary` chung. ≤ 899: thẻ 1 cột, vùng bìa lên trên. Hiệu ứng: 3 bìa xoè ra một lần; giảm chuyển động / `?fx=0` thì bìa nằm xoè sẵn.
**Đo:** cao 1440 / 1280 / 1024 / 768 / 375 / 320 = 654 / 636 / 605 / 693 / 728 / 728. QA trang case 0 lỗi (+4 test C9), breaks 0 (đã sửa "B2B" đứng một mình), QA trang chủ 0. Ảnh `qa/case1/c9-{1440,1024,375}.png`, `c9-ctx-*.png`, `c9-src.jpg`.
**Còn:** link `/case/ebook-lead-generation` chờ trang case 2; bìa ebook thật chờ Ngọc.

---

## 12. Case 2 · Ebook lead generation B2B · S-a v1 (22/12)

> **⏸ Tạm dừng 22/12.** Ngọc: "Đừng dùng LP B2B làm main nữa, có thể bỏ luôn cũng được, phần này cần xác định lại trọng tâm của case, mục đích muốn thể hiện là gì đã, chưa làm vội ngay." → Wireframe v1 dưới đây chỉ để tham khảo; chốt trọng tâm case trước rồi mới làm lại S-a.

> Ngọc: "Làm case 2 Ebook, làm toàn bộ các section, mỗi section 3 opt như cũ." Mỗi section có 3 phương án A / B / C. Chữ lấy nguyên văn từ `phase-04-copy-vi.md` (CASE 2), máy tự đọc copy, không gõ tay.
> Mở trang wireframe: `wireframe/case2-v1-a.html`, `-b.html`, `-c.html` (mỗi trang dùng một chữ cái cho cả 8 section, nên xem được từng phương án cạnh khối trên và khối dưới). `wireframe/case2-v1-rec.html` là tổ hợp khuyến nghị. Bảng so sánh: `wireframe/case2-v1/shots/sheet-{section}.jpg` (1440 + 375).
> Ảnh thật hiện có: trang 1office.vn/dich-vu-b2b (chụp 22/12, desktop toàn trang + màn đầu mobile; trang công khai, không cần che). Bìa ebook là **ảnh tạm dựng bằng CSS** (màu pastel N3 / N1 / N2, tên ebook đúng copy). Ads, email, CRM là khung xương, ghi "chờ ảnh".

| Section | A | B | C | Khuyến nghị |
|---|---|---|---|---|
| C1 Mở đầu | Căn giữa, ảnh LP + cọc 3 bìa ebook xoè (R1 chữ serif, R14 cọc ảnh). Điểm màu: nền loang N5/N2 nhạt | Chia đôi; bên phải chồng 4 thẻ theo chặng Ads → LP → Email → CRM + bìa ebook (R4 nhiều cửa sổ, R3). **Đổi hình thức (P-1):** kể funnel ngay ở hero. Điểm màu: dải N5 | Dải xanh ebook bo lớn, chữ trắng, 3 bìa trượt vào (R5 card bo lớn). Điểm màu: xanh brand ebook #2B6AD1 | **B** — tiêu đề nói "từ quảng cáo đến lead", 4 thẻ cho thấy funnel trong 3 giây; khác C1 case 1 (căn giữa) |
| C2 Tóm tắt | Đoạn trái + bento số (358 lớn N3, 3 và 4 thẻ nhỏ) (R3 bento) | Một số 358 cực lớn ở giữa, 3 và 4 thành hàng nhỏ (R7 ý chữ lớn). **Đổi hình thức** | Câu dẫn serif lớn + cột số kẻ mảnh (R13 danh sách kẻ mảnh) | **A** — cân bằng chữ và số, 358 nổi mà không lấn C8 |
| C3 Bối cảnh | 3 thẻ ebook có bìa + dải Thách thức nền mực (R3, R12 viền) | Hai cột: Thách thức dạng trích dẫn lớn / danh sách 3 ebook kẻ mảnh (R4 hairline) | 3 bìa nhỏ + sơ đồ "1 thông điệp → 6 kênh" (R9 canvas sáng). **Đổi hình thức** | **A** — 3 bìa là thứ duy nhất nhìn thấy được của "mỗi tháng một ebook" |
| C4 Vai trò | Thẻ Phụ trách (icon) + thẻ Phối hợp N5 | Bảng làn: cột chặng Ads / LP / Email / CRM, việc nằm đúng chặng (R8 làn quy trình). **Đổi hình thức** | 4 thẻ số 01–04 ngang, Phối hợp một dòng trên | **B** — cho thấy tôi phủ cả funnel, khác C3 (thẻ) liền trên |
| C5 Cách làm | Trục dọc 5 bước, đường màu chạy xuống, ảnh ở bước 4–5 (R8) | Tab 5 bước + bảng nội dung, số viền lớn khi bước không có ảnh. **Đổi hình thức** | 5 cột ngang nối đường, Strategy tô N3 + chuỗi Ads → LP → email (R9) | **A** — đọc liền mạch, 2 ảnh có chỗ; khác C5 case 1 (W2) ở chỗ ảnh nằm trong thẻ bước |
| C7 Sản phẩm đầu ra | Tab dọc 5 nhóm + sân khấu (trình duyệt tự cuộn 8 s + điện thoại tĩnh) (như C7 case 1, R1 ghim) | Bàn làm việc: LP, điện thoại, bìa, Ads, email xếp nghiêng (R14 cọc ảnh, R15 thẻ giấy). **Đổi hình thức** | Dải phim kéo ngang 5 thẻ (R11 trượt ngang) | **A** — mỗi nhóm có chỗ riêng, nhóm chưa có ảnh không làm trống cả khối; khi đủ ảnh có thể chuyển B |
| C8 Kết quả & bài học | Sân khấu tối, số 136px gradient đếm lên, 3 bài học viền màu (như O1 case 1) | Hàng số kẻ mảnh + 3 thẻ bài học pastel | Câu kết quả serif lớn, số tô nền + bài học dạng hàng 1–2–3 (R16 bộ đếm). **Đổi hình thức** | **A** — section outcome phải nổi nhất (Ngọc 22/12); nền tối tách hẳn khỏi C7 sáng |
| C9 Điều hướng | Link "Dự án trước" + thẻ dự án tiếp (tag, mục tiêu, ảnh chat) (như N1 case 1) | Hai thẻ trước / tiếp, thẻ tiếp nền mực | Tiêu đề dự án tiếp cực lớn, chữ trồi lên (R7). **Đổi hình thức** | **A** — giống C9 case 1 đã duyệt, người đọc quen điều hướng |

**Hiệu ứng:** mỗi section 1 hiệu ứng chạy một lần (`data-fx-target` → `is-fx` → `data-anim`); bỏ khi `?fx=0`, giảm chuyển động hoặc không có IntersectionObserver. Không lặp giữa hai section liền nhau trong tổ hợp khuyến nghị: C1 thẻ trồi lên · C2 ô bento hiện dần · C3 thẻ ebook lần lượt · C4 việc trượt vào làn · C5 trục màu chạy xuống · C7 trình duyệt tự cuộn · C8 số đếm lên · C9 ảnh chat trồi lên.
**Token:** không đổi. Màu xanh ebook chỉ dùng ở C1 C (như vùng ảnh S3).
**QA wireframe:** 1440 / 1024 / 768 / 375 / 320 không tràn ngang, không lỗi console (C2 A ở 320 đã sửa).

**Copy cần Ngọc xác nhận (không sửa chữ):**
1. C8 Kết quả lặp lại đúng 3 số của C2 (358 · 3 · 4).
2. C9: copy có "← Hệ thống landing page 1Office" (dự án trước). Tag + mục tiêu dự án tiếp lấy từ thẻ S3 như C9 case 1 → thêm vào copy?
3. C3 "Thách thức" bắt đầu bằng chữ thường ("mỗi ebook…") vì đứng sau dấu hai chấm; B / C hiển thị kèm nhãn "Thách thức:" nên giữ nguyên.
4. Ebook 3 "Rà soát tuân thủ Luật Lao động 2026" không ghi ngành như 2 ebook kia.
5. Nhãn đề xuất (không có trong copy): tên chặng "Ads · Landing page · Email · CRM" (C1 B, C4 B), "1 thông điệp" (C3 C), "Dự án trước / Dự án tiếp" (C9).

**Ảnh còn thiếu:** bìa 3 ebook · 3 landing page ebook · mẫu Ads · mẫu email · ảnh lead trên CRM theo nguồn (che dữ liệu cá nhân, D12) · ảnh chatbot 1AI cho thẻ C9 (hoặc dùng ảnh có sẵn của case 3).

---

## 12b. Case 2 · S-a v2 · trọng tâm funnel + ảnh thật (23/12)

> Thay cho v1 (mục 12). Theo trọng tâm `phase-05f` mục 2: hiểu chủ đề · thông điệp theo chặng · đa kênh · làm từ đầu đến cuối funnel. Copy đã sửa E1–E13 (23/12). Không còn trang dịch vụ B2B.
> Wireframe: `wireframe/case2-v2-a.html`, `-b.html`, `-c.html`, tổ hợp khuyến nghị `case2-v2-rec.html`. Bảng so sánh (1440 + 375): `wireframe/case2-v2/shots/sheet-{section}.jpg`. Ảnh: 13 ảnh thật đã lọc (`assets/case2-pick/` → `wireframe/case2-v2/img/`); ảnh còn thiếu để ô "chờ ảnh".

| Section | A | B | C | Khuyến nghị |
|---|---|---|---|---|
| C1 Mở đầu | Chia đôi; bên phải 3 ảnh thật đánh số 01 Facebook Ads → 02 Landing page → 03 Email nối nét đứt (R4 nhiều cửa sổ, R9 nối node). Điểm màu: loang N5/N2. **Đổi hình thức (P-1):** kể funnel ngay ở hero | Căn giữa + 3 thẻ ebook (ảnh bìa / ảnh quảng cáo thật) (R1, R3) | Chữ trái + chip 6 kênh; bên phải LP + Ads + email xếp chồng (R14 cọc ảnh). Điểm màu: dải N3 | **A** — 3 giây thấy ngay "từ quảng cáo đến CRM" bằng sản phẩm thật |
| C2 Tóm tắt | Bento: 358 lớn, ô "5 kênh content" có chip từng kênh (R3) | 358 cực lớn giữa + hàng nhỏ | Câu dẫn lớn + cột số kẻ mảnh (R13) | **A** |
| C3 Bối cảnh | 3 thẻ ebook có ảnh thật + dải Thách thức | Thách thức trích dẫn / danh sách ebook có ảnh nhỏ (R4) | 3 ebook + sơ đồ 1 thông điệp → kênh (R9). **Đổi hình thức** | **A** |
| C4 Vai trò | (như v1) thẻ Phụ trách + Phối hợp | Bảng làn theo chặng Ads / LP / Email / CRM (R8). **Đổi hình thức** | 4 thẻ số | **B** — thể hiện "từ đầu đến cuối funnel" |
| C5 Cách làm | Trục dọc 5 bước; **Strategy mở thành chuỗi 3 ảnh của cùng ebook Xây dựng**, dưới mỗi ảnh là đúng một vế của câu Strategy; Execution có 3 ảnh, QA chờ ảnh CRM (R8) | Bảng funnel 4 chặng có ảnh ở trên, 5 bước gọn ở dưới. **Đổi hình thức** | Tab 5 bước, mở sẵn Strategy | **A** — cho thấy hiểu thông điệp theo chặng bằng ảnh thật; khác C5 case 1 |
| C7 Sản phẩm đầu ra | Tab theo ebook (3) + dải email chung | **Tab theo chặng: Facebook Ads (3) · LinkedIn (2) · landing page (3) · email ABM (4)**, mỗi ảnh gắn nhãn ebook (R5 card bo lớn) | Ma trận ebook × kênh, ô trống hiện "—" | **B** — đi đúng thứ tự funnel, ảnh to dễ xem; email chưa rõ ebook vẫn trình bày được |
| C8 Kết quả & bài học | Sân khấu tối, "Trung bình" nhỏ trên số 358 | Hàng số + 3 thẻ | Câu kết quả serif lớn | **A** — outcome nổi nhất |
| C9 Điều hướng | (như v1) | | | **A** |

**Hiệu ứng (tổ hợp khuyến nghị, không lặp liền kề):** C1 thẻ chặng hiện lần lượt 01→03 · C2 ô bento hiện dần · C3 thẻ ebook lần lượt · C4 việc trượt vào làn · C5 trục màu chạy xuống · C7 ảnh trồi lên theo tab · C8 số đếm lên · C9 ảnh chat trồi lên.
**QA wireframe:** 1440 / 1024 / 768 / 375 / 320 không tràn ngang, không lỗi console.
**Cần Ngọc xác nhận:** Q6 tên ebook Sản xuất (bìa ghi "Workforce Management Playbook" nhỏ + tiêu đề "Xây dựng nền tảng dữ liệu giúp tối ưu quản trị & vận hành nhân sự thời AI") · 4 email ABM thuộc ebook nào · nhãn đề xuất: tên chặng 01–03, "1 thông điệp".
**Ảnh còn thiếu:** email của ebook Xây dựng (cho chuỗi Strategy) · LP ebook Luật Lao động · ảnh CRM (che dữ liệu cá nhân) · ảnh chatbot cho C9.

---

## 12c. Case 2 · S-a v3 · khung 6 section (24/12)

> Thay cho 12b. Theo khung chung `phase-05g` (D-K1 → D-K3) và copy đã sửa F1–F8 (24/12). Ảnh dùng lại `wireframe/case2-v2/img/`.
> Wireframe: `wireframe/case2-v3-a.html`, `-b.html`, `-c.html`, tổ hợp khuyến nghị `case2-v3-rec.html`. Bảng so sánh (1440 + 375): `wireframe/case2-v3/shots/sheet-{section}.jpg`.

| Section | A | B | C | Khuyến nghị |
|---|---|---|---|---|
| 1 Mở đầu | Hero chia đôi (chữ + Ads đè lên landing page) + **dải kết quả** bên dưới: ô 358 lớn, 3, 5, trạng thái + câu dẫn (R3 bento). Điểm màu: ô 358 pastel N3 | Kết quả làm trung tâm: 358 cỡ lớn giữa 3 và 5, ảnh xuống dưới (R1 căn giữa). **Đổi hình thức** | Hero chia đôi + dải tối đếm số (học C8 O1). Điểm màu: nền mực + chữ số chuyển sắc | **A** — kết quả nổi ngay màn đầu nhưng hero vẫn có ảnh thật; dải tối để dành cho Bài học |
| 2 Bài toán & vai trò | 3 thẻ ebook có ảnh + hàng dưới: thẻ tối Thách thức · thẻ Phụ trách / Phối hợp | Thách thức trích dẫn + danh sách ebook; bảng làn theo chặng (Ads / LP / Email / CRM) | Thách thức đầu section + 2 thẻ "Bối cảnh" · "Vai trò" đặt cạnh nhau | **A** — đủ 3 ý trong 1 màn, ảnh bìa cho thấy hiểu chủ đề |
| 3 Cách làm | Trục dọc 5 bước | Tab 5 bước | **5 cột ngang, Strategy nổi màu + chip Ads → landing page → email** | **C** — gọn nhất, chỉ chữ (K-4), Strategy là điểm nhấn tư duy |
| 4 Sản phẩm đầu ra | **Tab theo chặng:** Quảng cáo (5) · Landing page (3) · Email ABM (4) · CRM (chờ ảnh); nhãn kênh + ebook dưới ảnh | Các hàng theo chặng trên một trục, ảnh vuốt ngang. **Đổi hình thức** | Ma trận chặng × ebook; email và CRM trải ngang | **A** — gọn, ảnh to; B hợp nếu muốn thấy hết không cần bấm |
| 5 Bài học | **Sân khấu tối, 3 cột số viền** | 3 thẻ pastel | Danh sách số lớn | **A** — kết thúc trang có điểm nhấn, không trùng màu với hero A |
| 6 Điều hướng | Thẻ dự án tiếp (như case 1) | Hai nửa | Tiêu đề lớn | **A** |

**Hiệu ứng (tổ hợp khuyến nghị):** Mở đầu ô số hiện lần lượt + 358 đếm lên · Bài toán thẻ ebook hiện lần lượt · Cách làm đường nối chạy ngang · Đầu ra ảnh trồi lên theo tab · Bài học cột hiện lần lượt · Điều hướng khung chat trồi lên.
**QA wireframe:** 1440 / 1024 / 768 / 375 / 320 không tràn ngang, không lỗi console.
**Cần Ngọc xác nhận:** Q6 tên ebook Sản xuất · 4 email ABM thuộc ebook nào · meta "Kênh" và chú thích ô "5 kênh content" cùng liệt kê kênh trong một màn (đề xuất bỏ "Kênh" ở meta) · ảnh hero (Ads + LP ebook Xây dựng, theo copy) cũng nằm trong Đầu ra.
**Ảnh còn thiếu:** LP ebook Luật Lao động · ảnh CRM (che dữ liệu cá nhân) · ảnh chatbot cho Điều hướng.

---

## 12d. Case 2 · S-c v4 · sửa theo góp ý v3 (24/12)

> Ngọc chốt: **S1 = A** (đổi màu ô 358, bỏ vàng) · **S3 = C**. Làm lại S2 (bìa ebook khổ A4), S4 (bỏ "Theo từng chặng", bỏ CRM, thêm Bài viết SEO, ô chờ ảnh ghi kích thước), S5 (cả 3 bản v3 bị loại), S6 (điều hướng chung cho mọi case).
> Wireframe: `wireframe/case2-v4-a.html`, `-b.html`, `-c.html`, `case2-v4-rec.html`; bảng so sánh `wireframe/case2-v4/shots/`. S1 ở 3 trang là 3 màu ô 358; S3 giống nhau ở cả 3 trang.

| Section | A | B | C | Khuyến nghị |
|---|---|---|---|---|
| 1 Mở đầu (màu ô 358) | Tím → mint, giống ô "11 landing page" case 1 | Xanh N5 | Mực đậm, số chuyển sắc | **A** — đồng bộ với case 1, ô kết quả của mọi case cùng một kiểu |
| 2 Bài toán & vai trò | Kệ sách: 3 bìa A4 đứng cạnh nhau, cột phải Thách thức + Phụ trách | **Bìa xoè**: 3 bìa chồng xoè trên nền pastel, bên phải chữ (R14 cọc ảnh). Hiệu ứng: bìa xoè ra một lần | Thách thức ở đầu, thẻ trái 3 bìa + bối cảnh, thẻ phải Phụ trách | **B** — bìa A4 lớn nhất mà section vẫn gọn trong một màn |
| 3 Cách làm | C (đã chốt) | | | |
| 4 Sản phẩm đầu ra | **Tab 4 nhóm**: Quảng cáo (5) · Bài viết SEO · Landing page (3) · Email ABM (4) | Tường ảnh (masonry), thấy hết không cần bấm | Hàng theo nhóm, vuốt ngang | **A** — gọn; 5 creative 4:5 nằm vừa một hàng |
| 5 Bài học | Trang ebook mở (2 trang giấy, dải đánh dấu). Hiệu ứng: sách mở một lần | **Thẻ giấy dán băng dính** trên nền chấm (R15 thẻ giấy, cùng ngôn ngữ thẻ ảnh S7). Hiệu ứng: thẻ rơi nhẹ xuống | Câu chốt lớn + bút dạ quang (R16 bộ đếm 01 / 03). Hiệu ứng: dạ quang quét | **B** — thoáng, pastel, ba ô cân; khác hẳn Cách làm (cột) và Đầu ra (lưới ảnh) |
| 6 Điều hướng (chung mọi case) | **Thẻ Dự án tiếp (đã duyệt ở case 1) + dải "Tất cả dự án" 4 ô + "← Về trang chủ" + nút email** | Lưới 4 thẻ dự án, thẻ đang xem làm mờ, thẻ tiếp nổi màu | Thanh 3 phần: ← Dự án trước · Tất cả dự án · Dự án tiếp → | **A** — giữ thẻ đã duyệt, thêm lối về mọi case và về trang chủ |

**Thêm ở đầu trang (đề xuất chung):** link nhỏ "← Tất cả dự án" trên tag ở Mở đầu, trỏ về `/#du-an`. Header đã có link "Dự án" về trang chủ, nhưng nằm trên cùng, dễ bị bỏ qua.

### Checklist ảnh case 2 (Ngọc chụp, xử lý sau)
| Nhóm | Số ảnh | Kích thước xuất | Cách chụp |
|---|---|---|---|
| Bìa ebook | 3 | **1240 × 1754 px** (A4 dọc) | File bìa phẳng, không mockup, không chữ đè thêm |
| Quảng cáo (Facebook Ads, LinkedIn) | 5 (FB 3, LinkedIn 2) | **1080 × 1350 px** (4:5); chỉ có 1:1 thì 1080 × 1080 | File creative gốc, **không chụp màn hình bài đăng** (khung bài đăng dựng bằng code) |
| Bài viết SEO | Ngọc báo số bài | **2880 × 1800 px** | Chụp màn đầu bài viết ở cửa sổ 1440 × 900, xuất ×2; che thông tin nội bộ nếu có |
| Landing page | 3 | **2880 × 1800 px** | Màn đầu desktop 1440 × 900, xuất ×2 |
| Email ABM | 4 | **1200 × 600 px** (2:1) | Banner đầu email; nếu muốn cả email: rộng 1200, cao tuỳ |
| Chatbot (Điều hướng) | 1 | 1080 × 1350 px | Màn chat 1AI, che dữ liệu cá nhân |
Định dạng PNG hoặc JPG chất lượng cao; em chuyển WebP khi dựng. Mỗi ảnh đặt tên theo ebook (vd. `xd-fb-1.png`, `ld-lp.png`).

## 12e. Case 2 · S-c v5 (24/12)

> Ngọc chốt: **S1 A** (tím → mint) · **S2 A** (bỏ khối tối) · **S3 C** · **S4 A**, hoặc phương án mix tốt hơn · **S5 B** (viết lại cho đều) · **S6 A**.
> Wireframe: `wireframe/case2-v5-a.html` (S4 = A), `wireframe/case2-v5-b.html` = `case2-v5-rec.html` (S4 = mix). Các section khác giống nhau ở hai trang. Bảng so sánh: `wireframe/case2-v5/shots/`.

| Section | Thay đổi v5 |
|---|---|
| 2 Bài toán & vai trò | Thẻ Thách thức đổi từ nền mực đậm sang nền tím nhạt viền N2. Trên điện thoại, kệ bìa thành danh sách: bìa nhỏ bên trái, tên + ngành bên phải |
| 4 Sản phẩm đầu ra · mix (khuyến nghị) | Tab dạng thẻ: hình thu nhỏ theo loại ảnh + số ảnh, mỗi nhóm một màu (Quảng cáo N2 · SEO N5 · Landing page N1 · Email N4). Trong từng nhóm xếp bento: Quảng cáo 1 ô to + 4 ô nhỏ, Landing page 1 to + 2 nhỏ, Email lưới 2 × 2, SEO 1 ô. Ô to là ảnh đại diện Ngọc chọn. Hiệu ứng: ô ảnh hiện dần một lần |
| 5 Bài học | Giữ thẻ giấy. Đề xuất viết lại mỗi bài học thành 2 câu, khoảng 30 chữ (chờ duyệt, chưa sửa copy) |

**Chốt 24/12:** S4 = **mix** (tab thẻ + bento). SEO thêm vào case 2: 6 kênh content, Meta Kênh và Phụ trách có SEO (copy đã sửa, xem lịch sử `phase-04`). Bài viết SEO không thuộc ebook nào nên ô ảnh SEO không gắn tên ebook. Còn chờ: duyệt câu bài học mới.

## 12f. Case 2 · S-b đã dựng (24/12)

> Ngọc duyệt câu bài học mới → dựng tổ hợp v5: S1 A · S2 A (thẻ Thách thức sáng) · S3 C · S4 mix · S5 B · S6 A.

| Section | File | Hiệu ứng chính (một lần, có bản tĩnh) |
|---|---|---|
| Mở đầu | `src/sections/case2-mo-dau.*` | Số 358 · 3 · 6 đếm lên |
| Bài toán & vai trò | `case2-bai-toan.*` | 3 bìa hiện lần lượt |
| Cách làm | `case2-cach-lam.*` | 5 cột hiện lần lượt |
| Sản phẩm đầu ra | `case2-dau-ra.*` | Ô ảnh hiện dần; tab WAI-ARIA (bấm + phím mũi tên) |
| Bài học | `case2-bai-hoc.*` | 3 thẻ giấy rơi nhẹ; ≤ 899 thẻ không xoay |
| Điều hướng | `case2-dieu-huong.*` | Thẻ Dự án tiếp hiện lên |

- Trang: `dist/case/ebook-lead-generation/index.html` (`sections.json` khoá `case-ebook-lead-generation`). Ảnh hero: `src/img/case2/` (lp-xd, ad-xd1). Các ô còn lại là ô chờ ảnh có ghi kích thước (checklist mục 12d).
- Cờ biên tập (tên ebook 2 [XÁC NHẬN], email thuộc ebook nào) đã gỡ khỏi giao diện, ghi trong chú thích đầu file html.
- ≤ 480: ô 3 và ô 6 của dải số xếp một cột (chú thích kênh dài).
- **Điều hướng chung K-9/K-10 đã áp cho case 1:** link đầu trang đổi "← Dự án" thành "← Tất cả dự án"; C9 thêm dải "Tất cả dự án" 01–04 + "← Về trang chủ" (`case1-mo-dau.html`, `case1-dieu-huong.*`).
- QA 24/12: `qa.py` 0 lỗi và `breaks.py` 0 ở cả 3 trang (6 bề rộng, VI + EN). `vn-compounds.txt` thêm: kênh content, email, CRM, page 1Office. `tools/browser-check.js`: phép thử C9 case 1 trỏ nút email bằng `a.btn` (do thêm link Về trang chủ).
- Ảnh kiểm tra: `qa/case2-build/`.

---

## 13. S3 Dự án · Bước 2b · card theo field mới (S-a, 25/12/2026)
**Nguồn chữ:** copy v4.1 S3 (Tag · Tên · Bài toán · Vai trò · Kết quả · Điểm nhấn · Nút). Không có nút "Thử demo" (hoãn). Hành vi panel: Bước 3.
**Hình dạng nội dung:** 4 thẻ cùng 7 trường, dày gấp đôi bản 18/12 (thêm Bài toán, Vai trò, Điểm nhấn). Section trước: Hero chữ lớn. Section sau: S4 canvas 5 bước.
**Xem:** `wireframe/du-an-2b.html?opt=a|b|c` · ảnh `qa/buoc2b/` (`-so-ref` = cạnh ref, `-ctx` = Hero + S3 + S4).
**Chung cả 3:** ảnh tạm thật (1CRM desktop + mobile · cover Dream Christmas · collage LinkedIn / LP / email cho Lead gen); card AI giữ ảnh tạm CSS (ảnh chatbot thuộc phần demo, hoãn). Điểm nhấn = ô nền nhạt + sao 4 cánh + gạch gradient chữ ký `--sig`. Tag "AI", "Content" không thuộc 5 nhóm N nên hiện chữ thường, không chấm màu. Hiệu ứng chính giữ như đã duyệt: 3 số ★ đếm lên một lần (tắt khi giảm chuyển động).

| Phương án | Ref · mượn | Bỏ | Điểm màu | Cao @1440 |
|---|---|---|---|---|
| A · 1 + 3 thẻ dày | R3 Clay bento + R5 Jitter card bo lớn: giữ khung đang dựng, 3 thẻ nhỏ thẳng hàng 8 hàng (subgrid) | Bento xen ô số của Clay | Nền cam–trắng thẻ ★ | 1977 px |
| B · ★ lớn + 3 hàng ngang (đổi dạng) | R4 Attio + R13 danh sách kẻ mảnh: ảnh trái, chữ phải chia 2 cột (Bài toán + Vai trò │ Kết quả) | Lưới kẻ dày | Ảnh tràn cao cả thẻ | 2491 px |
| **C · Lưới 2 × 2 đều (khuyến nghị, đổi dạng)** | R3 Clay bento: 4 ô bằng nhau, hai thẻ cùng hàng thẳng hàng từng trường | Ô logo / trích dẫn của Clay | Thẻ ★ nền cam–trắng (dự án đứng đầu) | 2188 px |

**Vì sao C:** thẻ dày cần bề ngang; ở A mỗi thẻ nhỏ chỉ ~320 px chữ nên Bài toán, Vai trò, Kết quả đều 3–4 dòng, thẻ cao ~1000 px. C chữ dài gấp rưỡi, ít dòng hơn, 4 hộp cân nhau (Ngọc thích hộp cân), ★ vẫn nổi nhờ đứng đầu + nền cam–trắng. B thoáng nhưng dài nhất và lặp nhịp "hàng ngang" của S4 phía dưới.
**Ngọc 25/12:** chọn **C**; ảnh 2 thẻ dưới xấu (collage xoay, ảnh tạm CSS); bỏ tag AI / Content, thay bằng tag năng lực; còn lại ok (giữ nhãn Điểm nhấn, ảnh Vincom không che).
**S-c 25/12:** ảnh 2 thẻ dưới cùng kiểu thẻ ★, không xoay: AI = 2 cửa sổ xếp bậc (báo cáo AI Readiness trước, ICP Research sau; `src/img/home/`); Lead gen = khung LP ebook Xây dựng + điện thoại quảng cáo Facebook ebook Luật Lao động (bỏ email khỏi ảnh thẻ, email vẫn ở trang case). Tag: AI → Product Marketing · Research & Strategy; Lead gen → Growth & Analytics · Product Marketing. Ngọc chốt tag Lead gen chỉ còn **Growth & Analytics** (khớp S5).
**S-b ✅ 25/12 · Ngọc duyệt C, đã dựng:** `src/sections/du-an.html|css|js` (bản trước ở scratchpad backup-2b). Ảnh mới `src/img/home/ai-readiness-report.webp`, `icp-research.webp`. Bỏ ảnh tạm CSS và chế độ `?ph=1`. Subgrid ≥ 1024 cho 2 thẻ cùng hàng; < 1024 một cột, ảnh 16:9. Cao S3: 2188 px @1440 · 3757 px @375. QA 0/0 cả 3 trang.

---

## 14. Case 1 · Bước 2c · chuyển sang khung K1–K6 (S-a, 25/12/2026)

**Phạm vi:** copy v4.1 case 1. Khối đổi hình thức chạy vòng S: K1 (gộp 3 số), K2 (một đoạn), K3 "Từ benchmark đến từng trang" (thay C5), ★ mở rộng trong Ba nhóm (thay Deep dive), K5 (thay khung chờ C8). K4 và K6 giữ khối đã dựng, chỉ sửa chữ.
**Thứ tự mới:** K1 Mở đầu (+3 số) · K2 Bài toán & vai trò (nền alt) · K3 Cách tiếp cận = 3 bước + Ba nhóm (nền trắng, đọc liền một section) · K4 Đầu ra (nền alt) · K5 Kết quả & bài học · K6 Điều hướng. Bỏ khỏi trang: `case1-tom-tat` (C2), `case1-cach-lam` (C5 5 bước), `case1-deep-dive`.
**Ảnh:** 3 bước dùng lại 3 ảnh sheet đã che ở C5 (`cach-lam/hero-anatomy`, `master-layout`, `decision-log`). Thẻ ★ dùng ảnh thẻ Ba nhóm. Không thêm ảnh mới.
**File:** `wireframe/case1-2c-{a,b,c,rec}.html` (nguồn `wireframe/src/c1-2c/`, bộ dựng `scratchpad/gen/wf2c.py`). Ảnh `qa/buoc2c/`: `{a,b,c}-{k1,k2,st,bn,kq}-{1440,375}.jpg`, `so-ref-*.jpg`, `ctx-k1-k2.jpg`, `ctx-k3.jpg`, `ctx-k5.jpg`.

| Khối | PA | Ref (mượn gì · bỏ gì) | Điểm màu | Hiệu ứng (một lần) |
|---|---|---|---|---|
| K1 | **A ★ dải 3 thẻ số dưới meta** | Thẻ bento C2 đã duyệt (A2) + dải số case Lead gen · bỏ đoạn chữ C2 | Thẻ 11 nền N2 → N1, chấm Live ở thẻ 8 | Giữ hiệu ứng C1 (ảnh + meta trồi lên) |
| K1 | B số ngay dưới tiêu đề (P-1) | R4 Attio hàng số kẻ mảnh · bỏ thẻ | Số serif chuyển mực → tím | Như trên |
| K2 | **A ★ hai cột** | Bố cục case Lead gen K2 · bỏ 3 ô 01/02/Outcome | Ô "Tôi phụ trách" nền N2 → N1 | Không |
| K2 | B xếp dọc | Giữ hộp vai trò đã dựng · đoạn có vạch tím trái | Vạch N2 | Không |
| K3 3 bước | **A ★ ba thẻ nối ngang** | R9 monday (thẻ trắng viền 1px, nối mũi tên), R16 Yogi Suria (nhãn "01 ——") · bỏ canvas tối | Vạch màu đầu thẻ N5 · N2 · N1; 3 mức claim thành 3 viên màu | Thẻ hiện lần lượt |
| K3 3 bước | B đường ray | Cách làm case Lead gen (đã dựng), R8 ClickUp · bỏ thẻ | Ray chuyển N5 → N2 → N1 | Ray chạy từ trái sang |
| K3 3 bước | C bento ảnh lớn (P-1) | R3 Clay (ô lớn + ô nhỏ) · bỏ minh hoạ 3D | Ô bước 1 nền N5 nhạt | Ô hiện lần lượt |
| Ba nhóm ★ | **A ★ thẻ ★ bấm mở thành hàng** | Giữ A3 đã duyệt; R5 Jitter (thẻ bo lớn đổi dạng) · bỏ chuyển động tự chạy | Viền ảnh + nút ★ tím N2; dải Bài toán → Cách định vị nền N2 nhạt | Giữ hiệu ứng thẻ hiện lần lượt của Ba nhóm |
| Ba nhóm ★ | B thẻ ★ luôn mở (không bấm) | R15 Sweet House (thẻ giấy lớn) | Như A | Như A |
| Ba nhóm ★ | C bảng kẻ mảnh, hàng ★ mở ra (P-1) | R4 Attio (bảng kẻ mảnh), R13 Compositor · bỏ thẻ ảnh lớn | Hàng ★ nền tím nhạt | Như A |
| K5 | **A ★ khung kết quả pastel + 3 bài học** | R10 Feral (nền loang 4 điểm màu), R16 (nhãn 01) · bỏ nền tối O1 | Khung N2 → N5; số 77 → 86 serif lớn; ô Conversion viền đứt "CHỜ" | 77 đếm lên 86 |
| K5 | B danh sách kẻ mảnh + thẻ giấy | R13 Compositor (danh sách), thẻ giấy case Lead gen (đã duyệt) | 3 thẻ N2 · N1 · N5 | Thẻ hiện lần lượt |
| K5 | C thước đo + hai cột (P-1) | R16 Yogi Suria (số chương lớn), R4 Attio | Thanh đo 77 → 86 chuyển N5 → N2; số bài học màu `--sig` | Thanh đo chạy tới 86 |

**Khuyến nghị A · A · A · A · A:**
- K1 A: 3 số là kết quả nổi nhất trang (D-K2), giữ kiểu thẻ Ngọc đã chọn ở C2, cùng vị trí với case Lead gen.
- K3 A: 3 thẻ cùng cỡ, đúng "dòng chảy ngang", ảnh thấy cả 3 bước. Khác pattern Ba nhóm (viên tab + sân khấu pastel) ngay dưới.
- Ba nhóm A: giữ khối đã duyệt, ★ mở ngay trong lưới đúng copy; mặc định mở 1CRM và SME để người đọc thấy có nội dung.
- K5 A: sáng, đủ màu, con số 77 → 86 là điểm nhớ; không dùng khối tối (Ngọc không thích ở case Lead gen); khác K4 (khối ảnh) và K6 (thẻ ảnh).

**Đo (?fx=0, không tràn 1440 / 375):** A: K1 1184 / 1410 · K2 460 / 836 · 3 bước 747 / 1444 · Ba nhóm 1173 / 1140 · K5 817 / 1444. B: 1145 · 579 · 721 · 1510 · 884 (1440). C: 3 bước 926 · Ba nhóm 797 · K5 686 (1440). Trang ★ cao 6 969 px (1440). Không lỗi console.
**Chờ Ngọc:** chọn phương án; tiêu đề hiển thị (xem phần giao 25/12).

### 14b. Ba nhóm ★ · S-c (25/12)
**Ngọc:** "phần 3 nhóm trang tự dưng trông xấu và mất cân đối". Nguyên nhân: ở A/B, thẻ ★ đang mở chiếm cả hàng với ảnh to → 3 thẻ không còn cùng cỡ, hàng dưới chỉ 2 thẻ căn giữa, phần chữ cạnh ảnh trống nhiều.
**Hướng sửa:** lưới 3 thẻ giữ đúng cỡ như bản A3 đã duyệt; thẻ ★ chỉ thêm viền tím khi đang chọn.
- **X1 ★ ngăn mở dưới lưới:** bấm "Bài toán → Cách định vị" ở thẻ ★ → một ngăn rộng cả khung hiện dưới lưới (Bài toán → Cách định vị hai cột, chữ cùng cỡ với thẻ). Mỗi tab mở 1 trang ★ (Product mặc định 1CRM, Solution mặc định SME); bấm trang ★ khác thì ngăn đổi theo.
- X2 lật thẻ tại chỗ: lớp chữ phủ lên thẻ ★, giữ nguyên cỡ thẻ. Nhược: chữ phải nhỏ hơn thẻ bên cạnh để vừa, các thẻ phải cao thêm (~470 px), thẻ không ★ trống phần dưới.
**Khuyến nghị X1:** cân nhất, chữ cùng cỡ, không đẩy thẻ nào khỏi vị trí. Trên điện thoại ngăn nằm dưới dải vuốt.
**Đo (?fx=0):** X1 cao 971 (Product) / 1364 (Solution) @1440, 1163 / 1187 @375 · X2 849 / 1242 @1440, 883 @375. Không tràn, không lỗi console. Bấm thử: mở 1SIGN thì 1CRM tự đóng (X1).
**File:** `wireframe/case1-2c-x1.html`, `case1-2c-x2.html`; ảnh `qa/buoc2c/x{1,2}-bn-t{0,1}-{1440,375}.jpg`, `x{1,2}-bn-1sign-1440.jpg`.
**25/12 · Ngọc chọn X1** cho ★ trong Ba nhóm trang. Trang khuyến nghị `wireframe/case1-2c-rec.html` đã đổi sang A · A · A · **X1** · A. Còn chờ Ngọc chọn K1, K2, 3 bước, K5 (khuyến nghị A) và duyệt dựng.

### 14c. S-b · dựng (25/12) — Ngọc duyệt "dựng A còn lại" (A · A · A · X1 · A)
Trang `dist/case/landing-page-1office/index.html`, 7 section theo khung K1–K6:

| Thứ tự | Section (`src/sections/`) | Khung | Nền | Hiệu ứng chính |
|---|---|---|---|---|
| 1 | `case1-mo-dau` (sửa) | K1 · tag + B2B, meta 4 ô (bỏ Phối hợp), nút Xem 1CRM → 1office.vn/1crm tab mới, **dải 3 thẻ số** 11 · 4 · 8 | trắng loang | trồi lên khi tải (dải số trễ .55s), không đếm số |
| 2 | `case1-bai-toan` (mới) | K2 · H2 + đoạn cỡ lead trái, hộp vai trò phải (Tôi phụ trách 6 nhãn · Phối hợp 2 dòng) | alt | không |
| 3 | `case1-tiep-can` (mới) | K3 · "Cách tiếp cận" + h3 "Từ benchmark đến từng trang", 3 thẻ ảnh sheet nối mũi tên, bấm ảnh phóng to (dialog), 3 viên claim | trắng | 3 thẻ hiện lần lượt |
| 4 | `case1-ba-nhom` (sửa) | K3 tiếp · h3 "Ba nhóm trang", câu hỏi h4, bỏ câu dẫn, 1SIGN rút key message; ★ 1CRM · 1SIGN · SME có nút "Bài toán → Cách định vị" mở ngăn dưới lưới (X1); ≤ 767 ngăn đổi theo thẻ ★ đang xem khi vuốt | trắng | giữ (thẻ hiện lần lượt) |
| 5 | `case1-dau-ra` (sửa) | K4 · H2 "Đầu ra", phong cách line art · line art nền tối · 2D · 3D | alt | giữ |
| 6 | `case1-ket-qua` (mới, thay khung chờ C8) | K5 · khung pastel 3 kết quả theo trang (1CRM 77 → 86/100 số lớn) + ô Conversion "CHỜ" viền đứt; 3 bài học | trắng | thẻ hiện lần lượt + 77 đếm lên 86 |
| 7 | `case1-dieu-huong` | K6 · giữ | — | giữ |

- Bỏ khỏi trang: `case1-tom-tat`, `case1-boi-canh`, `case1-cach-lam`, `case1-deep-dive` → chuyển sang `src/sections-archive/2512-truoc-2c/` (không xoá). Ảnh sheet C5 dùng lại cho K3.
- Không đổi token / global. `src/vn-compounds.txt` thêm: "sau go-live", "lên website", "AI & No-code".
- Kết quả thẻ K5 ≥ 1280: 4 cột; 1024–1279: 2 cột; ≤ 639: 1 cột.
- QA: `qa.py` 0 lỗi cả 3 trang (thêm 13 test mới: K1, K2, K3 + phóng to + Esc, ★ X1 mở/đổi/đóng, ★ vuốt 375, K4, K5 + đếm số, giảm chuyển động K3/K5); `breaks.py` 0 cả 3 trang. Ảnh: `qa/buoc2c/sb/`. Bản xuất: `export/portfolio-standalone-2512.html`.
- Nhãn mới không có trong copy (chờ Ngọc xác nhận): "Tôi phụ trách", "Bài toán → Cách định vị", "Kết quả theo trang", "Bài học", "CHỜ".

## 15. Case Vincom · Bước 2d · khung K1–K6 (S-a, 25/12/2026)
Trang `/case/vincom-retail`, chữ theo `phase-04-copy-vi.md` v4.1 (CASE 2). Wireframe: `wireframe/case-vincom-2d-{a,b,c,rec}.html` (nút chọn A · B · C · ★ góc trái dưới). Ảnh: `qa/buoc2d/` (`{opt}-{khối}-{1440|375}.jpg`, đặt cạnh ref `so-ref-*.jpg`, ảnh ngữ cảnh `ctx-*.jpg`). Màu case: N4 hồng (Brand & CX) + N5 (Marketing Ops), theo tag. Ảnh chuẩn bị ở `src/img/vincom/` (chưa dùng trên trang thật).

| Khối | A | B | C | Khuyến nghị |
|---|---|---|---|---|
| K1 Mở đầu | Như case 1: chữ giữa, **3 kênh owned media** (MyVincom App · Facebook · Website) trên nền N4 → N5, lưới 5 ô thông số có icon, dải 3 thẻ số (91 lớn nhất). Ref R12 tabOS (khung quanh mock). Điểm màu: thẻ 91 nền N4 → N5 | Như case Lead gen: chữ trái + meta, ảnh KV Dream Christmas trong khung + bài đăng chồng góc, dải số trong thẻ trắng. Ref R6 Tennr (bố cục ảnh). Điểm màu: thẻ 91 | — | **A**: ảnh nói đúng "owned media nhiều kênh" ngay màn đầu; giữ nhịp với case 1 |
| K2 Bài toán & vai trò | Như case 1: đoạn trái, hộp vai trò phải (Tôi phụ trách 4 nhãn · Phối hợp 3 nhãn). Điểm màu: ô Tôi phụ trách N4 → N5 | **Đổi dạng (P-1):** đoạn + sơ đồ hai tầng "Kênh chuỗi → fanpage từng trung tâm" (dùng nguyên cụm chữ trong đoạn), vai trò xếp dưới. Ref R9 monday (node trắng viền mảnh). Điểm màu: node Kênh chuỗi | — | **A**: gọn, sơ đồ B lặp lại ý của đoạn văn |
| K3 Cách tiếp cận | 3 thẻ mảng ①②③ (vạch N4 · N5 · N1) + **sân khấu ④ Social automation**: Bài toán · Thử ngay (khung đứt, "Sắp có") · Logic phía sau · Phần tôi làm bên trái, ảnh 3 luồng Make.com theo tab bên phải; dòng "Thêm" kẻ mảnh cuối. Ref R9 monday. Hiệu ứng: 3 thẻ hiện lần lượt | Tab dọc 4 mảng, mở sẵn ④. Ref R8 ClickUp (cột bước trái + canvas). Không hiệu ứng | Danh sách kẻ mảnh 3 dòng (số · tên · chữ), ④ mở rộng bên dưới. Ref R13 Compositor | **A**: thấy đủ 4 mảng không phải bấm; ④ là điểm nhấn của case (thẻ S3 ghi "có bản demo") nên được khung lớn |
| K4 Đầu ra | Tab 4 mảng (vạch màu theo mảng, số ảnh) + khung trưng bày bố trí theo loại ảnh: bài đăng cùng chiều cao · deck 3 cột 16:9 · Dream Christmas 1 lớn + 4 nhỏ · V-Creator 4 tài liệu + dải 5 thumbnail TikTok; bấm ảnh phóng to. Ref R5 Jitter (card bo lớn). Điểm màu: tab đang chọn | Bốn kệ ảnh cuộn ngang, nhãn mảng bên trái, thấy hết 4 nhóm. Ref R14 quynh.moe (dải ảnh) | Bento một khung, nhãn mảng ở ô đầu mỗi nhóm (ảnh bị cắt theo ô). Ref R3 Clay | **A**: gọn nhất (801 px @1440), ảnh không bị cắt, nhóm đúng 4 mảng K3 (K-7) |
| K5 Kết quả & bài học | 3 bài học lớn đánh số rỗng (01 N4 · 02 N5 · 03 N1) + ghi chú "Kết quả chung (không tính là cá nhân)" 🔵 bên lề, nền xám nhạt. Ref R16 Yogi Suria (bộ đếm chương). Hiệu ứng: bài học hiện lần lượt | Dải kết quả chung 🔵 trên, 3 cột bài học vạch màu (giống K5 case 1). Ref R13 | 3 thẻ trích dẫn pastel + kết quả chung ở chân. Ref R15 Sweet House | **A**: P12 — số Vincom/V-Creator để ở vai ghi chú, không thành "thành tích"; bài học là phần riêng của tôi nên được chỗ lớn |
| K6 Điều hướng | Khung chung K-10 (dùng lại khối case 1): Dự án tiếp = Ứng dụng AI cho Sales & Marketing (tag + Bài toán card S3, ảnh AI Readiness) · dải 4 dự án, 02 "Đang xem" · Về trang chủ · Gửi email cho tôi | — | — | — |

Trang ★ = A · A · A · A · A. Đo @1440 (`?fx=0`): K1 1140 · K2 428 · K3 1156 · K4 801 · K5 711 · K6 818. Không tràn ngang ở 1440 / 375, không lỗi console.

**Điểm cần Ngọc xác nhận (2d):**
- Q-2d1 · Ảnh workflow Make.com đặt ở K3 ④ (bản tĩnh của demo, LV-8) và **không** lặp ở K4 (K-5), dù copy K4 có ghi "workflow Make.com".
- Q-2d2 · `dream-christmas-journey.jpg` và `dream-christmas-operating-flow.jpg` là **cùng một slide** (3.1 Hành trình trải nghiệm khách hàng) → chỉ dùng 1. Nếu có slide operating flow riêng thì Ngọc gửi thêm.
- Q-2d3 · `seasonal-zalo-oa-vinclub.jpg` có họ tên + số điện thoại khách → chưa dùng; cần che rồi mới đưa vào nhóm Owned media (Zalo OA hiện chưa có ảnh). Threads cũng chưa có ảnh.
- Q-2d4 · Nhãn mới không có trong copy: tên 3 luồng (lấy từ tên scenario Make.com), "Sắp có · bản dùng thử ở giai đoạn demo", nhãn kênh dưới ảnh K1 A, tên nhóm K4 "V-Creator & video TikTok", "Bài học".
- Q-2d5 · Chấm 🟢 ở K1: em chỉ gắn cho số 91 (15–30 phút là số đo được). 5 kênh là phạm vi, 14 TTTM · 18 ngày là kết quả triển khai — có gắn 🟢 không?
- Q-2d6 · Proposal & deck chỉ có ảnh 900 px (⚠) → khung nhỏ 3 cột, đủ nét; phóng to sẽ mờ.

### 15b. S-c v2 (25/12) — Ngọc: K1 A · K2 A (chữ đang thành cụm dày, mất cân đối) · K3 C · K4 "chưa cái nào đẹp" · K5 A
Wireframe: `wireframe/case-vincom-2d-{v2d,v2e,v2f,v2rec}.html` (K1 A · K3 C · K5 A cố định). Ảnh `qa/buoc2d/v2*-*.jpg`.

| Khối | Phương án | Mô tả | Đo @1440 |
|---|---|---|---|
| K2 | **A1** (khuyến nghị) | Tiêu đề cột trái, đoạn văn cột phải (cỡ lead, ≤ 62 ký tự/dòng); bên dưới đoạn: 2 hộp bằng nhau "Tôi phụ trách" (nền N4 → N5) · "Phối hợp" (nền trắng), cùng kiểu viên, cùng cỡ chữ | 550 |
| K2 | A2 | Một cột giữa (≤ 760 px): tiêu đề căn giữa, đoạn văn, 2 hộp bằng nhau bên dưới | 630 |
| K4 | **D** (khuyến nghị) | 4 ô bằng nhau (2 × 2), mỗi ô một mảng, nền pastel theo màu mảng; trong ô là bố cục ảnh gọn theo loại (3 bài đăng cùng cỡ · chồng 3 slide deck · 1 bìa lớn + 2 trang nhỏ · tài liệu V-Creator + 3 thumbnail TikTok); bấm ô mở cả bộ ảnh (‹ › chuyển ảnh). Ref R3 Clay (ô đều), R12 tabOS (khung ảnh) | 1032 |
| K4 | E | Sân khấu: 1 ảnh lớn trên nền pastel + nút ‹ ›, chú thích; dải ảnh nhỏ bên dưới chia theo 4 mảng. Ref R1 Granola (khung ghim, đổi nội dung) | 934 |
| K4 | F | Tab viên 4 mảng + lưới khung đều cỡ 4:3, ảnh đặt giữa nền pastel, không cắt ảnh. Ref R15 Sweet House (thẻ giấy) | 650 |

Khuyến nghị v2: A · **A1** · C · **D** · A — K2 A1 tách đoạn văn và vai trò thành hai tầng rõ, hai hộp bằng nhau; K4 D thấy cả 4 mảng ngay, ô bằng nhau, ảnh không còn viền trắng thừa. Q-2d1…Q-2d6 vẫn mở.
Ghi chú: K2 case 1 (đã dựng) cùng kiểu A cũ. Nếu Ngọc chọn A1 cho Vincom, có thể áp lại cho case 1 khi Ngọc yêu cầu.

### 15c. S-c v3 (25/12) — Ngọc: "Chưa có phương án nào ok" (K2 A1/A2, K4 D/E/F) → làm mới K2 + K4
Giữ K1 A · K3 C · K5 A. Wireframe `wireframe/case-vincom-2d-{v3g,v3h,v3i,v3rec}.html` (nút G · H · I · ★). Ảnh `qa/buoc2d/v3*-*.jpg`. Chữ K2 tách theo dấu câu, không đổi chữ.

| Khối | Phương án | Mô tả | Ref · mượn / bỏ | Điểm màu | Đo @1440 · 375 |
|---|---|---|---|---|---|
| K2 | **G** (khuyến nghị) | Đoạn bài toán tách thành 3 thẻ bằng nhau, mỗi thẻ 1 icon (chuỗi TTTM · kênh chuỗi / fanpage · campaign nhiều phòng ban); thẻ 3 kèm nhãn Phối hợp. Dưới: dải "Tôi phụ trách" 4 ô có icon | R3 Clay: ô đều, chữ ngắn / bỏ ô số liệu | dải Tôi phụ trách N4 → N5 | 698 · 1145 |
| K2 | H | Một khung hai cột đối xứng: 01 Bài toán (3 ý có icon) ǀ 02 Tôi phụ trách (4 ý có icon, nền N4 → N5), Phối hợp một dòng ở chân | R4 Attio: khung kẻ mảnh / bỏ nền tối | cột Tôi phụ trách | 634 · 963 |
| K2 | I (đổi dạng, P-1) | Câu đầu thành câu dẫn lớn (serif), phần còn lại bên phải; dưới là sơ đồ Phối hợp (3 node) ⇢ Tôi phụ trách (4 ô), nối nét đứt | R9 monday: node trắng viền 1px, đường nối / bỏ canvas lớn | khối Tôi phụ trách | 667 · 925 |
| K4 | **G** (khuyến nghị) | Nút viên 4 mảng + sân khấu pastel theo màu mảng; ảnh đặt trong khung thiết bị thật: bài đăng trong điện thoại (khung feed), website trong trình duyệt, deck trên laptop + slide hai bên, TikTok trong điện thoại dạng lưới hồ sơ. Bấm ảnh phóng to | R12 tabOS: viền/khung quanh mock; case 1 Ba nhóm A3 (đã duyệt) / bỏ chuyển động tự chạy | sân khấu đổi màu theo mảng | 900 · 1026 |
| K4 | H (đổi dạng) | Bảng 4 cột bằng nhau, mỗi cột 1 mảng, thấy hết ảnh không cần bấm | R14 quynh.moe: cọc ảnh / bỏ xoay nghiêng | vạch màu đầu cột | 1043 · 925 (vuốt ngang) |
| K4 | I | 4 chương xen kẽ trái/phải: chữ (số · tên · mô tả) một bên, cảnh thiết bị một bên | R6 Tennr: biên tập, nhiều khoảng thở / bỏ ảnh người | nền cảnh theo màu mảng | 1862 · 2692 (dài) |

Mô tả dưới ảnh K4 lấy nguyên cụm chữ trong dòng [ẢNH] của copy K4 (vd. "bìa proposal và deck (đã che)"), chờ duyệt (Q-2d7). Thẻ K2 G/H giữ dấu ";" cuối ý 2 theo copy (Q-2d8: có đổi thành "." khi tách thẻ không). Hiệu ứng: không thêm (K3 C đứng trước không có hiệu ứng; K5 A có). Không tràn ngang ở 1440 / 375.
Khuyến nghị v3: A · **G** · C · **G** · A.

### 15d. S-c v4 (25/12) — Ngọc: "K2 B ok, K4 vẫn cần research thêm"
K2: hiểu "B" = phương án thứ 2 của v3 (**H** hai cột đối xứng), chờ Ngọc xác nhận (có thể là K2 B vòng 1: sơ đồ hai tầng kênh). Wireframe `wireframe/case-vincom-2d-{v4j,v4k,v4l,v4rec}.html` (A · H · C · J/K/L · A). Ảnh `qa/buoc2d/v4*-*.jpg`.

**Research K4 (25/12):**
- Bài hướng dẫn portfolio marketing (ClickUp blog): mỗi ảnh mẫu cần **ngữ cảnh đi kèm** (làm gì, cho kênh nào, vai trò); nhóm theo chiến dịch để thấy chiều sâu, theo kênh để thấy độ rộng; dùng ảnh chụp thay link bài đăng (link dễ hỏng).
- quynh.moe (trang dự án Hyundai TC Motor, chụp 25/12): cột thông tin đứng yên bên trái, sản phẩm chạy dọc bên phải, mỗi ảnh có nhãn nhỏ.
- Robbie Tilton · Editroom (chụp 25/12): một khung lớn + lưới thẻ, mỗi thẻ = ảnh nhỏ + tên + một dòng mô tả.
- Web của Framer và một portfolio mẫu không đọc được (mạng chặn).

| Phương án | Mô tả | Ref · mượn / bỏ | Điểm màu | Đo @1440 · 375 |
|---|---|---|---|---|
| J | Cột 4 mảng đứng yên bên trái, sáng theo mảng đang xem (hiện mô tả + số ảnh); bên phải toàn bộ 22 ảnh, mỗi ảnh có nhãn **loại · tên** | quynh.moe: cột thông tin ghim / bỏ nền tối, bỏ ảnh tràn màn | mảng đang xem | 2350 · 3467 (dài) |
| **K** (khuyến nghị) | 4 cột = 4 mảng, mỗi mảng 2 thẻ tiêu biểu (ảnh trên nền pastel, không cắt + nhãn loại · tên) + nút "Xem cả bộ · n ảnh" mở thư viện ‹ › | Editroom: lưới thẻ ảnh + chú thích / bỏ nền tối; ClickUp: ảnh kèm ngữ cảnh | nền thẻ theo màu mảng | 1004 · 890 (vuốt ngang) |
| L | Dream Christmas làm chiến dịch nổi bật (laptop lớn + 4 trang tài liệu) + 3 thẻ mảng còn lại có cảnh thiết bị nhỏ + nút xem ảnh | Editroom: khung lớn + thẻ / bỏ thanh số | khung nổi bật xanh N1 | 1114 · 2445 |

Nhãn loại và tên ngắn dưới ảnh (vd. "Tài liệu vận hành · Kịch bản đào tạo nhân viên gian hàng") đặt theo nội dung ảnh, không có trong copy → Q-2d9. L chọn Dream Christmas làm nổi bật → Q-2d10.
Khuyến nghị v4: A · H · C · **K** · A.

### 15e. S-c v5 (25/12) — Ngọc: "K2 H; K4 chưa phần nào ổn, ảnh bị dàn trải nhiều với kích cỡ khác nhau quá nhiều"
**K2 ✅ chốt H** (khung chia đôi Bài toán | Tôi phụ trách). K4 làm lại với nguyên tắc: **trong một dải, mọi ảnh cùng khung, cùng cỡ**; gom gọn, không trải dài. Wireframe `wireframe/case-vincom-2d-{v5m,v5n,v5o,v5rec}.html` (A · H · C · M/N/O · A). Ảnh `qa/buoc2d/v5*-*.jpg`.

| Phương án | Mô tả | Ref | Đo @1440 · 375 |
|---|---|---|---|
| **M** (khuyến nghị, đổi dạng) | 2 dải theo định dạng: dải dọc 3:4 (8 ảnh: bài đăng, website, video TikTok, 6 ảnh/hàng) + dải ngang 16:9 (12 deck · tài liệu, 4 ảnh/hàng), nút ‹ › cuộn dải. Chấm màu dưới ảnh = mảng, chú giải 4 mảng ở đầu | R14 quynh.moe (dải ảnh), Editroom (nhãn dưới thẻ) | 966 · 862 |
| N | Tab 4 mảng (đúng copy: nhóm theo mảng K3) + một hàng 4 khung 4:3 đúng cùng cỡ, ảnh lấp khung từ mép trên; mảng > 4 ảnh có ‹ › | case 1 Ba nhóm A3 (nút viên) | 644 · 685 |
| O | Một khung trình chiếu cố định 16:8, ảnh dọc đặt giữa nền mờ của chính nó; hàng ảnh nhỏ vuông 52 px cùng cỡ chia theo 4 mảng | R1 Granola (khung ghim, đổi nội dung) | 1128 · 639 |

Lưu ý: ảnh trong khung đồng cỡ bị cắt bớt mép dưới (bài đăng) hoặc hai bên (ảnh vuông); bấm vào ảnh xem bản đầy đủ.
**Conflict Q-2d11:** copy K4 ghi "nhóm theo 4 mảng của K3" (và K-7). M nhóm theo **định dạng**, chỉ giữ mảng bằng chấm màu → cần Ngọc quyết; N giữ đúng nhóm theo mảng.
Khuyến nghị v5: A · H · C · **M** · A (hoặc N nếu giữ đúng copy).

### 15f. Chốt khung case Vincom (25/12)
**Ngọc duyệt: K1 A · K2 H · K3 C · K4 M · K5 A · K6 khung chung** (= `wireframe/case-vincom-2d-v5rec.html`). K4 M nhóm theo định dạng (Q-2d11 đóng: Ngọc chọn M, mảng thể hiện bằng chấm màu). Q-2d7, Q-2d10 đóng (không dùng). Chờ "Duyệt dựng" + trả lời các câu còn mở trước khi dựng vào `src` (S-b):
- Q-2d1 ảnh workflow Make.com chỉ ở K3 ④ (mặc định: có).
- Q-2d2 journey = operating flow, dùng 1 slide (mặc định: có).
- Q-2d3 ảnh Zalo OA chưa dùng tới khi che họ tên + SĐT (mặc định: chưa dùng).
- Q-2d4 + Q-2d9 nhãn mới không có trong copy: tên 3 luồng Make.com · "Sắp có" · nhãn kênh dưới ảnh K1 · tên mảng "V-Creator & video TikTok" · "Bài học" · tên 2 dải K4 ("Bài đăng · website · video", "Deck · tài liệu") · nhãn loại dưới ảnh K4 (Bài đăng Facebook, Website, Video TikTok, Deck · proposal, Key visual · bìa, Tài liệu vận hành, Tài liệu V-Creator).
- Q-2d5 chấm 🟢 K1 chỉ cho 91 fanpage (mặc định: có).
- Q-2d8 K2 H ý 2 kết thúc bằng ";" theo copy (đề xuất đổi thành ".").
- Q-2d12 ảnh `src/img/vincom/` (26 ảnh, có tài liệu nội bộ đã ẩn số) đưa lên repo công khai hay giữ trên máy (mặc định: giữ trên máy; trang dựng vẫn chạy ở bản xuất).

## 15g. Bước 2d · S-b dựng case Vincom (25/12)

Trang: `dist/case/vincom-retail/index.html` (sections.json `case-vincom-retail`). 6 section `vincom-mo-dau` · `vincom-bai-toan` · `vincom-tiep-can` · `vincom-dau-ra` · `vincom-ket-qua` · `vincom-dieu-huong`, chuyển từ wireframe v5rec (K1 A · K2 H · K3 C · K4 M · K5 A · K6 khung chung).

Áp 7 câu trả lời Q-2d (25/12):
- Ảnh workflow chỉ ở K3 ④ (tab 3 luồng Make.com, có phím ← → Home End).
- K1 không gắn chấm 🟢 nào.
- K2 H: ý 2 kết thúc bằng ".", ý 3 viết hoa "Campaign".
- Nhãn giữ như wireframe.
- Ảnh Zalo OA đã che: chưa đưa lên trang, chờ Ngọc xem.
- Slide Dream Christmas thay bằng trang 12 PDF BQL (đối chiếu và bàn giao cho ban quản lý), đã che khối tài khoản đăng nhập và tên/SĐT. Ảnh để ngoài repo đến khi Ngọc duyệt; trang dựng tại máy vẫn dùng.
- 26 ảnh Vincom đưa lên repo. 4 ảnh thay bản nét hơn từ PDF Ngọc gửi: bìa V-Creator, Top 3 yếu tố viral, bìa hướng dẫn trang trí, trang 3.2 mỹ phẩm.

Hiệu ứng: K1 vào trang (như case 1); K5 3 bài học hiện lần lượt khi cuộn tới; K6 ảnh dự án tiếp trượt vào. Mỗi hiệu ứng có bản tĩnh khi giảm chuyển động hoặc khi `?fx=0`.

Chữ: bỏ cụm "trung tâm thương mại" (chỉ H1 Vincom dùng), thêm "thương mại Vincom" để H1 không tràn ở 320 px và không rơi chữ "Vincom".

QA: 4 trang qa 0 lỗi, breaks 0. Có 6 kiểm tra riêng cho Vincom trong browser-check.js.

**Ngọc duyệt trang + 2 ảnh đã che (25/12).**
- Ảnh Zalo OA VinClub được thêm vào dải "Bài đăng · website · video" (nhãn "Zalo OA", nhóm Owned media), đặt sau ảnh Website, nên dải có 9 ảnh.
- Slide đối chiếu Dream Christmas giữ ở dải Deck · tài liệu.
- Cả hai ảnh đã đưa lên repo.

## 16. Case 3 · AI cho Sales & Marketing · S-a (25/12)

Wireframe được tạo bằng `gen/wf3.py`, ra 3 trang:
- `wireframe/case-ai-3-a.html`: tất cả khối dùng phương án A.
- `wireframe/case-ai-3-b.html`: tất cả khối dùng phương án B.
- `wireframe/case-ai-3-rec.html`: bản khuyến nghị **A · B · A · A · B**.

Chữ theo copy v4.1 CASE 3. Ảnh lấy từ `src/img/ai/` (AI Readiness và ICP, dữ liệu giả định, Ngọc xác nhận 24/12). Chưa có ảnh chatbot 1AI. Trình duyệt trong môi trường làm việc không tải được widget chat trên 1office.vn.

| Khối | A | B | Khuyến nghị |
|---|---|---|---|
| K1 Mở đầu | Khung K1 đã duyệt ở case 1 và Vincom: H1 giữa, bộ 3 khung (điện thoại chat 1AI · báo cáo AI Readiness · guideline ICP), hàng thông số 5 ô, 3 thẻ tên dự án. Ref R1 + R3. | **Đổi hình thức (P-1):** "bàn demo". Chữ bên trái, bên phải 3 cửa sổ chồng nhau, tên dự án gắn lên từng cửa sổ, bỏ hàng thẻ riêng. Ref R4 Attio (nhiều cửa sổ) + R2 Cleo (điện thoại chat). | **A**: giữ cùng khung với 2 case đã dựng. |
| K2 Bài toán & vai trò | 2 cột như Vincom K2 H: Bài toán (câu mục tiêu + 3 ý) · Tôi phụ trách (3 ý) + Phối hợp. Ref R4 hairline. | **Đổi hình thức:** ma trận 3 hàng "vấn đề → dự án → tôi phụ trách", đoạn copy giữ nguyên bên trái. Ref R4 + hình dạng nội dung "3 cặp" (phase-05a). | **B**: đúng hình dạng nội dung, nối thẳng sang 3 tab K3. |
| K3 Cách tiếp cận | 3 thẻ tab lớn. Mỗi tab: 4 trường bên trái, sân khấu demo bên phải (giống ④ Vincom). Ref R4 + R12 viền mock. | Tab dạng viên ở góc phải tiêu đề, sân khấu demo lớn trước, 4 trường thành 4 cột bên dưới. Ref R2 Cleo + R4. | **A**: đọc bài toán trước rồi mới nhìn demo, khác pattern với ma trận K2 B. |
| K4 Đầu ra | 2 dải ảnh cùng cỡ như Vincom K4 M: "Giao diện web · báo cáo" (5) và "Guideline · quy trình · bảng theo dõi" (7). Ref R13 + R14. | 3 cột dự án: ảnh bìa + 3 ảnh nhỏ. Ref R14 quynh.moe + R3. | **A**: ô 1AI chưa có ảnh thì chỉ là 1 ô trong dải. Ở B, cả cột 1AI sẽ trống. |
| K5 Kết quả & bài học | Bài học bên trái, kết quả bên lề (như Vincom K5 A). Ref R1. | 3 cột theo dự án: kết quả ở trên, bài học ở dưới (thứ tự 3 bài học khớp 3 dự án). Ref R3 + R15. | **B**: kết quả gắn với từng dự án. Không trùng pattern với K4 A (dải ảnh). |
| K6 Điều hướng | Khung chung K-10. Dự án tiếp: Lead gen B2B đa kênh. 03 "Đang xem". | | |

**Hiệu ứng.** Chạy một lần, có bản tĩnh khi bật giảm chuyển động:
- K1: vào trang như case 1.
- K3: tab không có chuyển động.
- K5: thẻ hiện lần lượt.

Không lặp hiệu ứng giữa 2 khối liền nhau.

**Demo:** sân khấu demo trong K3 đang là mock tĩnh (khung xương + nhãn `[…]`), có nhãn "Dựa trên project thật · dữ liệu mẫu" và badge "Sắp có". Demo chạy thật làm ở Bước 3.

**Q-3 (chờ Ngọc):**
1. Tag K1: copy case 3 ghi "Product Marketing · AI · B2B", còn thẻ S3 trang chủ ghi "Product Marketing · Research & Strategy · B2B". "AI" không thuộc nhóm N nào nên wireframe tạm để tag trung tính. Giữ theo copy case 3 hay đổi theo thẻ S3?
2. K2: tách câu thứ hai thành 3 ý (A, viết hoa đầu ý, thêm dấu chấm) hoặc 3 ô "Vấn đề" (B, cắt cụm từ trong câu) có được không? Bản B vẫn giữ nguyên đoạn copy bên trái.
3. K4: copy ghi "bảng tiêu chí ICP Scoring (đã che)", nhưng ảnh hiện có là guideline, quy trình và bảng theo dõi. Ngọc có ảnh bảng tiêu chí không, hay đổi chữ trong copy?
4. Ảnh chatbot 1AI: Ngọc gửi 1–2 ảnh chụp giao diện chat (desktop hoặc điện thoại), nhớ che tên và số điện thoại nếu có.
5. Bài học case 3 vẫn đang [XÁC NHẬN].
6. Ảnh `src/img/ai/` đang để ngoài repo. Có đưa lên repo khi dựng không?

### 16b. Case 3 · S-c v2: chốt khung + Đầu ra tương tác (25/12)

**Ngọc chọn (25/12):** K1 A · K2 B · K3 A · K4 "dựng bản interaction như bản gốc" · K5 A · K6 chung. Wireframe: `wireframe/case-ai-3-chot.html`.

| Khối | Phương án | Thay đổi so với S-a |
|---|---|---|
| K1 | A | Điện thoại trong bộ 3 ảnh dùng **ảnh chụp thật 1AI** (`chatbot-ref.webp`, màn chào trên 1office.vn, lấy từ repo portfolio cũ, không có dữ liệu cá nhân) thay mock. |
| K2 | B | Giữ nguyên. |
| K3 | A | Ô "Thử ngay" bỏ nhãn "Sắp có", thay bằng nút **"Mở demo ↓"**: cuộn xuống K4 và mở đúng module. |
| K4 | **Lab** | Marketing Lab của portfolio cũ (`my-portfolio/public/marketing-lab`), nhúng bằng iframe `srcdoc` (một file, không gọi mạng). Giữ 3 module: 01 AI Readiness Snapshot (4 bước → báo cáo 6 nhóm + radar + kế hoạch hành động) · 02 ICP Scoring (L1 → L2 → phân luồng) · 03 1AI Chatbot (chọn tình huống → bảng "Phía sau" cập nhật). Module Automation (Vincom) ẩn. Dưới demo là dải 12 ảnh thật (bấm để phóng to). |
| K5 | A | Giữ nguyên. |

**Đổi trên bản gốc để khớp design system L4:** màu cam 1Office → mực `#12152B`, nền tối → các sắc ink, teal → `--n1-text`, ô chọn đang bật → `--n1-50`. Font lấy từ trang mẹ (Be Vietnam Pro, Newsreader; JetBrains Mono không nhúng nên rơi về mono hệ thống). Số module đổi thành 01–03. Iframe tự đổi chiều cao theo nội dung. Giảm chuyển động: tắt mọi animation/transition trong iframe.

**Hiệu ứng chính K4:** không thêm; tương tác là do người xem bấm.

**Chưa xong:** chữ trong demo là chữ của bản gốc, không lấy từ `phase-04-copy-vi.md` (xem Q-3b1). Bản tĩnh khi JS lỗi: chưa làm; định dùng dải ảnh thật làm bản tĩnh. Khi dựng S-b: chuyển Lab thành section thật `.s-case3-dau-ra` (không iframe) hoặc giữ iframe; chờ Ngọc chọn (Q-3b3).

**Q-3b (mới):**
1. Chữ trong 3 module (tiêu đề, mô tả, "Phần tôi tham gia", nhãn nút) lấy nguyên từ bản gốc, chưa có trong copy v4.1. Giữ nguyên hay đưa vào copy để chị duyệt?
2. Nút K3 "Mở demo ↓" là chữ mới (copy chỉ có trường "Thử ngay"). Có đồng ý không?
3. Khi dựng: giữ iframe (nhanh, giống bản gốc 100%) hay viết lại thành section thường (đồng bộ hơn với các trang khác, mất khoảng 1 phiên)?
4. K3 bên phải vẫn là mock tĩnh, nay trùng ý với demo thật ở K4. Giữ hay bỏ mock để K3 chỉ còn 4 trường chữ?

### 16c. Case 3 · K4 dựng lại theo giao diện thật (25/12, thay K4 ở 16b)

**Ngọc (25/12):** xem lại giao diện chatbot, survey, report… để dựng cho đúng. Ngọc gửi 3 file: `1office-ai-readiness-assessment_3.html`, `1office-ai-readiness-report-v3.html`, `ICP_Scoring_1Office_v8_fixed_2.html` (chỉ để ở scratchpad, không vào repo) + link 1office.vn.

**Đối chiếu bản thật:**
- Khảo sát: header logo 1Office, cột trái 4 bước, thẻ câu hỏi có vạch cam ở tiêu đề, "Câu N:" màu cam, lựa chọn dạng hàng radio, nút "← Quay lại" / "Tiếp theo →"; 5 màn (bước 2 chia 2 phần); xong thì sang màn cảm ơn + form email/SĐT.
- Báo cáo: điểm /100 to + thang 4 mức bên phải; Bức tranh tổng quan (điểm mạnh / điểm yếu); 6 thanh + radar; 6 thẻ nhóm năng lực; Kế hoạch hành động ưu tiên (3 mục, có "Khuyến nghị"); 3 thẻ sản phẩm 1CRM / 1WORK / 1OFFICE.
- ICP: tab "04 · Demo form + Live scoring": form "Đăng ký nhận tư vấn 1Office" bên trái (bài toán đổi theo ngành), bảng chấm điểm trực tiếp bên phải (Trạng thái Sales, L1/L2 từng tiêu chí, 2 ô điểm, dải phân luồng).
- Chatbot: widget trên 1office.vn tải từ `home.1office.vn`, mạng của phiên chặn host này → dựng theo ảnh màn chào thật (`chatbot-reference.png`, repo cũ): header logo tròn, lời chào, 4 nút chủ đề có icon màu, ô "Viết tin nhắn...".

**Bản dựng (`wireframe/case-ai-3-chot.html`, nguồn `scratchpad/gen/lab4/`):** viết mới, không dùng lại Marketing Lab cũ. Khung ngoài (3 tab, nhãn "Dựa trên project thật · dữ liệu mẫu", ghi chú) theo token portfolio, thứ tự module theo K3: 01 1AI · 02 AI Readiness · 03 ICP. Bên trong cửa sổ app theo giao diện 1Office thật (cam #F0500A, logo 1Office), để khớp với ảnh chụp thật ở dải ảnh bên dưới.
- 1AI: 4 nút chủ đề → câu trả lời (chữ kịch bản của bản cũ) + bảng "Phía sau" (ý định, nguồn kiến thức, quy tắc, bước tiếp) cập nhật; HDSD có nhánh Tra cứu / Tạo Ticket; gõ tự do nhận từ khoá.
- AI Readiness: màn mở đầu (chữ thật) + nút "Xem báo cáo mẫu"; 5 màn khảo sát với **câu hỏi nguyên văn** bản thật (A1–A4, B1–B12, C theo quy mô), **đã chọn sẵn câu trả lời mẫu**; màn cảm ơn (form liên hệ khoá, ghi "Bản demo bỏ qua bước để lại thông tin liên hệ"); báo cáo tính từ câu trả lời theo bố cục bản thật. Điểm: **quy đổi giản lược** (trung bình 6 nhóm), không dùng công thức gốc. Ghép câu hỏi vào 6 nhóm là ghép theo nghĩa (em tự ghép). Thẻ nhóm hiển thị đúng lựa chọn đã chọn; kế hoạch hành động lấy 3 mục khuyến nghị của báo cáo mẫu + 2 mục chung của bản cũ.
- ICP: form + live scoring như bản thật; lead mẫu chọn sẵn. **Trọng số và ngưỡng là số mẫu, khác bản thật** (file thật ghi "1Office · Internal").

**Q-3c (mới):**
1. Bên trong cửa sổ demo dùng màu cam + logo 1Office (giống sản phẩm thật). Giữ, hay đổi sang màu portfolio như 16b?
2. ICP dùng trọng số mẫu. Có được dùng số thật không (file ghi Internal)? Em khuyến nghị giữ số mẫu.
3. Khảo sát giữ đủ 18 câu như bản thật (đã chọn sẵn đáp án). Giữ đủ hay rút gọn?
4. Chatbot: nếu chị muốn khung chat giống hơn khi đang trả lời, gửi em 1–2 ảnh chụp đoạn hội thoại (không có tên/SĐT), hoặc cho phép host `home.1office.vn`.

**Cập nhật 26/12:**
- **Q-3c1 đóng:** Ngọc chọn **giữ màu cam + logo 1Office** bên trong cửa sổ demo (khung ngoài vẫn theo token portfolio).
- Ngọc gửi file test nhúng widget `demo.1office.vn/embed/…/widget.js`. Đã tạo môi trường riêng `tom-tat-tien-do-du-an` (mở thêm `demo.1office.vn`, `home.1office.vn`). Kết quả: `demo.1office.vn` trả **404** cho đường dẫn widget (mã nhúng có thể chưa bật hoặc đã tắt). Widget trên 1office.vn mở được màn chào thật; câu trả lời cần thêm `115-ws.1office.vn` (kết nối chat trực tiếp) → **chưa mở**, vì sẽ gửi tin nhắn thật vào chatbot đang chạy (Q-3c5).
- Chỉnh khung chat theo màn chào thật: nội dung dồn xuống đáy, chữ 15px, mỗi gạch đầu dòng một dòng, nút chủ đề thấp hơn, màu icon theo bản đang chạy (lịch xanh lá, biểu đồ đỏ, $ xanh ngọc, sơ đồ xanh dương), icon phóng to hướng ↖.
- **Q-3c5 (mới):** Có cho em mở `115-ws.1office.vn` và gửi 2–3 tin thử (ví dụ bấm "Bảng giá", "HDSD phần mềm") vào 1AI thật để chụp màn trả lời không? Hoặc chị kiểm tra lại mã nhúng demo (đang 404) / gửi ảnh chụp đoạn hội thoại.

### 16d. Case 3 AI · S-b đã dựng (26/12)
Ngọc: "Dựng luôn bản interactive luôn đi" → dựng trang thật theo khung chốt **K1 A · K2 B · K3 A · K4 Lab · K5 A** (+ K6 khung chung K-10).

| Section | File | Ghi chú |
|---|---|---|
| K1 Mở đầu | `case3-mo-dau.*` | ảnh thật màn chào 1AI + báo cáo + ICP; không có hiệu ứng |
| K2 Bài toán & vai trò | `case3-bai-toan.*` | ma trận Vấn đề → Dự án → Tôi phụ trách |
| K3 Cách tiếp cận | `case3-tiep-can.*` (+js) | tab 3 demo; "Mở demo ↓" và "Xem báo cáo mẫu" mở đúng module ở K4 (sự kiện `case3:demo`) |
| K4 Đầu ra | `case3-dau-ra.*` (+js) | demo tương tác trong iframe srcdoc (giữ màu + logo 1Office, Q-3c1) + dải 12 ảnh dự án thật, bấm phóng to; thiếu JS vẫn còn dải ảnh |
| K5 Kết quả & bài học | `case3-ket-qua.*` | bỏ nhãn nháp [XÁC NHẬN] khỏi trang; câu bài học vẫn chờ Ngọc xác nhận |
| K6 Điều hướng | `case3-dieu-huong.*` (+js) | dự án tiếp: Lead gen B2B đa kênh; hiệu ứng ảnh trượt vào một lần (chép Vincom) |

- **Nguồn demo:** `src/demo/case3-lab/` (lab.html/css/js, data.json, 2 logo). Sửa demo xong chạy `python3 -I tools/build_case3_demo.py` rồi `tools/build.py`. Trọng số ICP là số mẫu.
- **Khảo sát rút còn 4 bước** đúng copy K3 ("Trả lời 4 bước khảo sát rút gọn"): A1, A3 · B1, B3, B5, B6, B7 · 2 câu theo quy mô · B10. Câu hỏi giữ nguyên văn bản thật (Q-3c3 → theo copy).
- **Chấm điểm báo cáo mẫu** gom 6 nhóm (Q-3c4 → giữ, chờ Ngọc xem lại).
- **Đổi so với wireframe:** 768–1023 tab K3 xếp số trên tên + ẩn nhãn Demo (hết tràn 40px); thêm cụm `vn-compounds.txt` (AI Readiness Snapshot, ICP Scoring Simulator, 1AI Chatbot, Google Sheets, CRM, dự án thật, đa kênh, bàn giao, trọn vẹn).
- **Kiểm tra:** cao từng section khớp wireframe ở 1440 và 375 (so điểm ảnh, chỉ khác nhãn [XÁC NHẬN]); QA 6 cỡ × VI/EN 0 lỗi; breaks 0; 4 trang còn lại QA 0 / breaks 0 sau khi đổi cụm từ; bản một file `export/portfolio-standalone-20261226.html` chạy được demo.
- **Còn mở:** Q-3b4 (K3 vẫn là khung minh hoạ có chữ giữ chỗ [câu hỏi mẫu…], trùng vai với demo K4), Q-3c2 trọng số ICP mẫu, Q-3c5 câu trả lời thật của 1AI, bài học [XÁC NHẬN], `src/img/ai/` chưa lên repo (người khác build từ repo sẽ thiếu ảnh case 3).

**16e. Sửa K3 (26/12):** Ngọc: "S cách tiếp cận vẫn để ảnh placeholder" → bỏ khung minh hoạ chữ giữ chỗ ([câu hỏi mẫu…], [tài liệu A]…), thay bằng **ảnh chụp thật từ demo K4** (dữ liệu mẫu): 01 khách hỏi "Bảng giá" + phần xử lý phía sau · 02 báo cáo mẫu (điểm, mức độ, 6 nhóm) · 03 form lead mẫu + điểm L1/L2. Bấm ảnh → cuộn tới K4 và mở đúng module (02 mở thẳng báo cáo). Giữ nút "Xem báo cáo mẫu" (copy). Ảnh: `src/img/ai/k3-{chat,ar,icp}.webp` (chụp từ `tools/build_case3_demo.py --out`, chưa lên repo cùng thư mục `img/ai`). Bỏ 50 luật CSS của khung cũ. QA 0, breaks 0. Q-3b4 đóng.

**16f. Duyệt (26/12):** Ngọc **duyệt trang case 3** `/case/ai-sales-marketing`. Còn mở: bài học K5 [XÁC NHẬN], `src/img/ai/` lên repo hay không, câu trả lời thật của 1AI (Q-3c5).

## 17. Bước 3 · Panel case trên trang chủ · S-a (26/12)
**Nguồn:** copy v4.1 S3 "Hành vi" + Ghi chú cho dev số 2 (panel phủ, full-screen trên mobile, ≥ 80% chiều rộng trên desktop, URL `/case/...` bằng history, Esc / nút đóng / Back quay về đúng vị trí, mở thẳng URL = trang riêng). QC v4 mục H18 (⏸ Bước 3).
**Conflict ghi nhận:** D-F1 (18/12, `phase-05d`) chốt "trang riêng, không pop up". Copy v4.1 (đã duyệt qua QC 24/12) đổi sang panel. Làm theo copy v4.1; vẫn giữ các lý do của D-F1: mỗi case có link riêng, Back hoạt động, mở thẳng URL là trang riêng, đọc trong panel không cuộn lồng (trang case cuộn trong khung riêng, trang chủ khoá cuộn).

**Cơ chế chung (3 phương án giống nhau):** bấm link `/case/{slug}` ở trang chủ → panel mở trang case trong khung (iframe cùng nguồn), URL đổi sang `case/{slug}/`. Trong panel: ẩn header của trang case; "Dự án tiếp" đổi case ngay trong panel (Back lùi về case trước); "← Tất cả dự án" / "Về trang chủ" đóng panel. Esc, ×, bấm nền tối, Back đều đóng; vị trí cuộn trang chủ giữ nguyên; focus về đúng link vừa bấm; phần còn lại của trang `inert`. Lớp chờ khi đang tải: nền màu thẻ + tên dự án ở vị trí tiêu đề K1. Tắt panel (đi trang như cũ) khi mở bằng `file://` hoặc trong bản xuất một file. Giảm chuyển động: mở/đóng tức thì.

| PA | Hình thức | Ref · mượn gì | Bỏ gì | Điểm màu | Hiệu ứng chính |
|---|---|---|---|---|---|
| **A ★** Ngăn kéo phải | panel 88vw (tối đa 1280px) trượt từ phải, bo 24px cạnh trái; còn thấy mép trang chủ bên trái | R14 quynh.moe · panel bo góc nằm trên nền | đồng hồ, chữ mono | thanh đầu panel mang màu nhạt của thẻ vừa bấm | trượt vào 0,42s, một lần |
| B Tấm trượt lên | tấm rộng gần hết màn (cách mép 24px), trượt từ dưới, có tay nắm | R5 Jitter · khối bo lớn, viên thuốc | chữ sans đậm, nút tím | tay nắm + thanh đầu theo màu thẻ | trượt lên 0,45s |
| C Mở rộng từ thẻ (đổi hình thức, P-1) | thẻ vừa bấm nở ra thành toàn màn | R11 Lenis · chuyển cảnh liền mạch | nền đen | màu thẻ lan ra cả màn khi mở | nở từ khung thẻ 0,5s |

**Khuyến nghị A:** đúng "≥ 80% chiều rộng" trong copy, vẫn thấy trang chủ phía sau nên người đọc biết mình đang ở đâu và đóng là về chỗ cũ; trên mobile cả 3 đều thành toàn màn. B hợp điện thoại hơn desktop; C đẹp nhất nhưng trên desktop trông như chuyển trang, mất cảm giác "phủ lên".
**Thử:** `wireframe/panel-{a,b,c}.html` (cần mở qua máy chủ, không mở file trực tiếp). Đã kiểm 3 PA ở 1440: mở → URL đổi → dự án tiếp trong panel → Back về case trước → Esc đóng, URL về trang chủ, vị trí cuộn và focus đúng; 0 lỗi console.
**S-b dự kiến:** thêm section `case-panel` (html/css/js) vào trang chủ, không đổi file global, không đổi trang case.
**Q-P1** chữ giao diện mới ngoài copy: nút "Mở trang riêng ↗" và nhãn "Đóng" (đọc màn hình) · **Q-P2** áp panel cho mọi link case ở trang chủ (thẻ S3 + tiêu đề cột/việc tiêu biểu S5) hay chỉ "Xem chi tiết" ở S3 · **Q-P3** giữ footer trang case trong panel?

**17b. Chốt + S-b (26/12):** Ngọc xem video A/B/C, phân vân B và C → thêm **D "thẻ nở thành tấm" (B + C)**: thẻ vừa bấm nở ra (C) rồi dừng thành tấm cách mép trên 36px, bo góc trên, có tay nắm, vẫn thấy trang chủ phía sau (B). **Ngọc chọn D.**
- **Đã dựng:** section `case-panel` (`src/sections/case-panel.html|css|js`) thêm vào cuối trang chủ trong `sections.json`; không đổi file global, không đổi trang case. JS dời khối panel ra cuối `<body>` để đặt `inert` cho phần còn lại.
- **Ngoại lệ quy tắc dev 3:** JS panel lắng nghe link `/case/` trên cả trang chủ (thẻ S3 + bảng S5), không chỉ trong `[data-section="case-panel"]` (Q-P2 theo khuyến nghị: mọi link case ở trang chủ).
- **Chữ giao diện mới (Q-P1, chờ Ngọc):** "Mở trang riêng ↗" (mở tab mới), nhãn đọc màn hình "Đóng", tiêu đề iframe "Chi tiết dự án". Footer trang case vẫn giữ trong panel (Q-P3).
- **Tắt panel** khi mở bằng `file://` và trong bản xuất một file (trang nằm trong khung) → link đi trang như cũ; bộ chuyển trang của bản xuất không đổi.
- **Kiểm tra (qua máy chủ cục bộ):** 1440 / 375 / giảm chuyển động: mở từ thẻ S3 → URL `case/{slug}/`, header case ẩn, tiêu đề + màu thẻ đúng → "Dự án tiếp" đổi case trong panel → Back về case trước → "← Tất cả dự án" đóng, URL về trang chủ, vị trí cuộn giữ nguyên, focus về link → mở từ bảng S5 → Esc đóng; 0 lỗi console. Mở thẳng `case/ai-sales-marketing/` = trang riêng. QA trang chủ 6 cỡ × VI/EN 0 lỗi (sửa 1 lỗi: chữ lớp chờ để độ mờ 0,9), breaks 0; bản xuất một file vẫn chuyển trang đúng.
- **Lưu ý triển khai:** link case trong các trang đang là đường dẫn tuyệt đối `/case/...` → site cần đặt `dist/` ở gốc tên miền (như hiện tại).

**17c. Duyệt (26/12):** Ngọc **duyệt panel D** như đang dựng (giữ nút "Mở trang riêng ↗", nhãn "Đóng", footer trong panel; Q-P1–Q-P3 đóng theo bản dựng).

## 18. Case 4 · Lead gen B2B đa kênh · S-a (26/12)

Wireframe dựng bằng `gen/wf4.py` (scratchpad), ra `wireframe/case-4-a.html` (tất cả A, **khuyến nghị**) và `wireframe/case-4-b.html` (tất cả B). Chữ theo copy v4.1 CASE 4, không sửa chữ. Ảnh lấy từ `src/img/case2/`; thêm 3 ảnh bìa cắt từ ảnh thật đã có: `cv-xd.webp` (từ landing page Xây dựng), `cv-sx.webp` (từ landing page Sản xuất), `cv-lld.webp` (từ quảng cáo Facebook Luật Lao động).

Đối chiếu bản đang chạy (dựng 24/12, khung cũ) với copy v4.1: K1 đổi chữ + bỏ câu "Lead không chỉ…" (chuyển vào K2); K2 bỏ khối "Phụ trách" (chuyển thành cột "Tôi làm" ở K3) và bìa giữ chỗ; **K3 thay hẳn "Cách làm 5 bước" bằng ma trận 5 kênh + "Chọn chủ đề"**; K4 đổi thứ tự tab; K5 thêm dòng Kết quả, bài học đổi chữ; K6 giữ (Dự án tiếp = Hệ thống landing page 1Office, 04 "Đang xem").

| Khối | A (khuyến nghị) | B | Điểm màu |
|---|---|---|---|
| K1 Mở đầu | Khung K1 chung của case 1, Vincom, case 3: H1 giữa, 3 khung ảnh thật (quảng cáo Facebook Luật Lao động · landing page Xây dựng · email ABM Sản xuất, mỗi khung một chiến dịch), hàng thông số 5 ô, 3 ô số. Nhãn "Chiến dịch đã kết thúc" thành viên thuốc cạnh tag. Ref R1 + R3. | Giữ bố cục đã duyệt 24/12 (chữ trái, landing page + quảng cáo chồng nhau bên phải, dải 3 số), chỉ thay chữ. Ref R1 + R12. | A: 3 ô số tô 3 sắc n3 · n2 · n5 |
| K2 Bài toán & vai trò | Đoạn bài toán bên trái; bên phải 3 thẻ chiến dịch có **bìa ebook thật**, số 01–03 viền chữ, nhãn ngành. Ref R1 biên tập + R14 cọc ảnh. Mượn: cách đặt ảnh thành cọc. Bỏ: ảnh lệch ngẫu nhiên. | **Đổi hình thức (P-1):** 3 bìa xếp quạt thành một hình bên trái; bên phải đoạn bài toán + danh sách 3 chiến dịch kẻ mảnh. Ref R14 + R13. | Bìa thật trên nền tint theo ngành |
| K3 Cách tiếp cận | **Ma trận kẻ mảnh** 5 hàng × 4 cột (Kênh · Vai trò · Thông điệp · Tôi làm), cột Kênh có ảnh mẫu nhỏ, cột Thông điệp có vạch màu theo kênh; nút "Xem mẫu ↓" mở đúng tab K4. "Chọn chủ đề" là ô ghi chú dưới bảng. Điện thoại: mỗi hàng thành một thẻ có nhãn trường. Ref R4 Attio hairline + R13. Mượn: lưới kẻ mảnh. Bỏ: nền tối. | **Đổi hình thức (P-1):** 5 thẻ kênh nối bằng một đường thông điệp (5 chấm trên một vạch màu chữ ký), ảnh mẫu trên đầu thẻ, "Chọn chủ đề" đặt trước. Ref R3 bento + R9 node + R12. | Màu kênh dùng chung với tab K4 (Quảng cáo n2 · Landing page n1 · Email n4 · SEO n5 · CRM n3) |
| K4 Đầu ra | Giữ khung tab đã duyệt 24/12. Đổi thứ tự tab theo copy: Quảng cáo · Landing page · Email ABM · SEO; tiêu đề "Đầu ra"; nhãn đếm "5 creative · 3 trang · 4 banner · 1 bài viết". | (một phương án) | |
| K5 Kết quả & bài học | Khung chung Vincom + case 3: bài học trái (số viền chữ), kết quả bên lề. Ref R1. | Giữ thẻ giấy bài học đã duyệt 24/12, thêm dải Kết quả phía trên. Ref R15. | |
| K6 Điều hướng | Khung chung (đang đúng nội dung). | | |

**Hiệu ứng (một lần, có bản tĩnh khi giảm chuyển động; không lặp giữa 2 khối liền nhau):** K2 A thẻ hiện lần lượt / K2 B bìa xoè quạt · K3 A đường kẻ vẽ từ trái sang + chữ hiện theo hàng / K3 B vạch thông điệp vẽ ra + thẻ hiện lần lượt · K4 giữ hiệu ứng cũ (ô ảnh hiện dần) · K5 không thêm.

**Kiểm tra wireframe:** 1440 và 390, cả A và B: không tràn ngang, 0 lỗi console; 4 nút "Xem mẫu ↓" mở đúng tab K4.

**Q-4 (chờ Ngọc):**
1. K3 copy ghi "mỗi hàng bấm vào hiện mẫu thật ở K4", nhưng hàng CRM không có tab ở K4 (và dữ liệu lead phải che theo D12). Wireframe để hàng CRM không có nút. Đồng ý không?
2. K4 copy ghi "Landing page (3 trang)", nhưng hiện chỉ có ảnh 2 landing page (Xây dựng, Sản xuất); landing page Luật Lao động chưa có ảnh. Ngọc gửi ảnh, hay đổi nhãn đếm?
3. K4 copy ghi "mẫu chuỗi email", hiện chỉ có 4 banner. Ngọc có ảnh chuỗi email (đã che tên, email người nhận) không?
4. Chữ giao diện mới: nút "Xem mẫu ↓"; nhãn ảnh K1 A "Facebook Ads · Luật Lao động", "Landing page · Xây dựng", "Email ABM · Sản xuất"; nhãn đếm tab K4 "5 creative · 3 trang · 4 banner · 1 bài viết" (lấy từ ngoặc trong copy). Đồng ý không?
5. Tag "Content" không thuộc nhóm N nào: để tag trung tính như "AI" ở case 3.
6. Thẻ chiến dịch 3 (Luật Lao động) copy không ghi ngành trong ngoặc → wireframe không gắn nhãn ngành.

**18b. Chọn + S-b (26/12):** Ngọc **chọn tất cả A**. Đã dựng 6 section `case4-{mo-dau,bai-toan,tiep-can,dau-ra,ket-qua,dieu-huong}` (tạo một lần bằng `gen/c4build.py` từ wireframe A; từ nay sửa tay trong `src`), thay 6 section `case2-*` của trang `/case/lead-gen-b2b-da-kenh` trong `sections.json` (tiêu đề + mô tả trang theo H1/Sub v4.1). File `case2-*` cũ chưa xoá, không còn trang nào dùng.
- **JS:** K2, K3 hiệu ứng một lần; nút "Xem mẫu ↓" ở K3 phát sự kiện `case4:sample {k}`, K4 tự mở đúng tab rồi cuộn tới (giữ quy tắc JS chỉ chạy trong section của mình, như case 3).
- **Sửa so với wireframe:** điện thoại · K2 thẻ chiến dịch thành 3 hàng (bìa trái, chữ phải); K3 mỗi thẻ gọn hơn (Vai trò và Tôi làm chia 2 cột, hàng CRM bỏ ô Thông điệp "—"); chữ trong bảng cân dòng (`text-wrap: balance`); thêm cụm "theo nguồn" vào `vn-compounds.txt`.
- **Q-4 tạm theo khuyến nghị:** hàng CRM không có nút; nhãn đếm K4 "3 trang" giữ theo copy, ô landing page Luật Lao động vẫn chờ ảnh; chữ giao diện mới như mục 18.
- **Kiểm tra:** QA case 4 6 cỡ × VI/EN 0 lỗi; breaks 0 trên cả 5 trang; 1440 / 390 / giảm chuyển động: không tràn, 0 lỗi console, hiệu ứng chạy xong không còn phần tử mờ, 4 nút "Xem mẫu ↓" mở đúng tab; bản xuất một file có đủ 5 trang.

**18c. Duyệt (26/12):** Ngọc **duyệt trang case 4** `/case/lead-gen-b2b-da-kenh`. Còn mở: Q-4 2–3 (ảnh landing page Luật Lao động, ảnh chuỗi email); 18 file `case2-*` cũ **đã xoá** (26/12, Ngọc đồng ý; lấy lại được từ lịch sử git).

## 19. Case Vincom · K3 ④ Social automation · demo (28/12, P-3)
- **Nguồn:** module 02 "Marketing Automation" của port cũ (`my-portfolio/public/marketing-lab`), dựng lại theo cách của demo case 3: iframe `srcdoc`, màu theo token (họ N4 của khối ④ + mực), không màu cam 1Office, font của trang chép vào iframe.
- **Bố cục:** giữ nguyên khối ④ đã duyệt (Bài toán · Thử ngay · Logic phía sau · Phần tôi làm + tab 3 ảnh Make.com). Dòng "Sắp có" → nút "Mở demo ↓" (`aria-expanded`); khung demo mở dưới lưới ④, rộng cả khối.
- **Demo 3 bước:** ① order mẫu FILA · Vincom Mega Mall Times City (đối tượng gửi, TTTM, tenant, nhóm nội dung, thời hạn, hình thức, nội dung, top comment, ảnh) → ② nội dung Facebook / TikTok / Zalo OA (tab, top comment, "Khác nhau theo kênh") → ③ 3 cột = 3 luồng Make.com, mỗi cột 2 bước, nút "Xem luồng thật ↑" đổi tab ảnh scenario thật phía trên và cuộn tới.
- **Hiệu ứng chính duy nhất:** ở ③, 6 bước lần lượt chuyển sang ✓ (một lần mỗi lần vào bước). Giảm chuyển động: ✓ hiện ngay, bỏ trạng thái "AI đang viết…".
- **EN:** demo giữ tiếng Việt (nội dung là bài đăng tiếng Việt); bản EN hiện thêm dòng "The demo is in Vietnamese and uses a real tenant order."
- **Trạng thái:** đã dựng, **Ngọc duyệt 28/12** (gồm chữ trong demo, 1 order mẫu FILA, ảnh FILA lên repo).

## 20. M2+ · đã thử, quay về bản cũ (28–29/12)
- 28/12 dựng thử M2+ (`phase-02e`) ở nhánh `m2plus` (commit `e922355`; spec chi tiết nằm ở mục 20 trong nhánh đó; ảnh so sánh `qa/m2plus-truoc-sau.png`, bản xuất `export/portfolio-M2plus-20261228.html`, cả hai không lên repo).
- **29/12 Ngọc chọn "Quay về bản cũ".** Main giữ nguyên như commit `1f63c60` (= nhánh `ban-truoc-m2plus-2812`); không đổi token, font, section nào. Nhánh `m2plus`: Ngọc yêu cầu xoá (29/12); đã xoá ở máy, xoá trên GitHub chờ Ngọc cho phép.

## 21. H2 · "5 bước qua 4 dự án" · S-a v1 wireframe (29/12)
- **Nguồn:** `phase-02f-audit-3-skill.md` hướng H2 ⭐. Ngọc yêu cầu "Làm wireframe H2" (29/12). Chưa đụng `src/`, chưa đổi token: mọi thay đổi nằm trong file wireframe.
- **File:** `wireframe/h2-v1.html` (mở qua http để panel case chạy; bản `dist/wf-h2.html` cùng nội dung), bộ sinh `wireframe/gen_h2.py` + `h2.css` + `h2.js`. Ảnh: `qa/h2-truoc-sau.png`, `qa/h2-san-khau.png`, `qa/h2-scrollshot.png` (11 mốc), `qa/h2-mobile.png`. Cả thư mục `wireframe/` và ảnh `qa/` không lên repo.
- **Thứ tự mới:** Hero (giữ nguyên) → **Sân khấu 5 bước** (gộp S4 + S5) → **4 dự án ảnh lớn** (S3) → Về tôi (S7, bỏ khung) → **Dải kết** (gộp S8 + S9).

| Khối | Ref | Mượn | Bỏ | Vì sao hợp | Điểm màu |
|---|---|---|---|---|---|
| Sân khấu 5 bước | R19 Scrolltide `drawn.md` + engine (ghim, 1 vòng rAF) | đường vẽ theo cuộn, con trỏ đi theo, bước đổi khi qua mốc | Lenis, phim/WebGL | 5 bước là chuỗi có thứ tự → hợp đường đi; mỗi bước có bằng chứng thật từ dự án | số bước serif lớn 01–05 + con trỏ "Minh Ngọc" chạy dọc đường |
| 4 dự án | R17 mailawork (ảnh lớn, ít chữ) + R18 (ảnh chiếm chỗ) | ảnh to trên nền pastel của dự án, 1 số lớn, 1 câu bài toán | Vai trò / Kết quả / Điểm nhấn trên thẻ (vẫn còn trong trang case) | khách xem 60 giây cần thấy sản phẩm và một con số | số lớn serif cạnh caption |
| Dải kết | R19 `type.md` (chữ vừa bề ngang) | tên "Phùng Minh Ngọc" đo vừa container | phong bì + tem (S8 D), footer riêng | khép trang bằng tên, CTA vẫn là "Gửi email cho tôi" | wordmark tên cỡ lớn |

- **Hiệu ứng chính duy nhất:** sân khấu ghim 460svh. Tiến trình p chia đều 5 bước (0,03–0,97); đường mực vẽ tới nút bước đang mở; nhóm năng lực của bước sáng lên ở hàng chip N1–N5. Đổi DOM chỉ khi đổi bước. Các khối khác không có hiệu ứng cuộn (chỉ ảnh dự án nhích lên khi rê chuột).
- **Bản tĩnh:** < 1024 px, màn thấp < 680 px, bật giảm chuyển động hoặc không JS → danh sách 5 bước xếp dọc, đủ chữ và ảnh. Đã thử: 1440 có sân khấu; 1440 + giảm chuyển động và 390 hiện đủ 5 bước; không tràn ngang; không lỗi console; panel case mở được từ thẻ (Vincom); scrollshot "nothing blocking".
- **Chữ:** nguyên văn S3, S4 (bước, nội dung, ví dụ), tên 5 nhóm năng lực + dòng Công cụ của S5, S8, S9. Chữ trên trang (bản tĩnh, 1440): 1.087 → 812 (−25%). Cao trang: bản tĩnh 7,9 màn (trước 8,2); bản sân khấu 10 màn vì khối ghim dài 4,6 màn.
- **Bị bỏ khỏi trang chủ (chờ Ngọc xác nhận):** H2 + sub S5 "Những việc tôi làm tốt", mô tả từng nhóm năng lực, cột "Việc tiêu biểu" và ma trận chấm dự án × năng lực; sub S7; câu sub S3 cũ giữ nguyên.
- **[PROPOSED]:** gắn ví dụ ↔ dự án ↔ ảnh bằng chứng và bước ↔ nhóm năng lực (B1 N3 · B2 N1 · B3 N2 + N4 · B4 N5 · B5 N3 + N5); nền giấy `#F7F5F0` thay `--c-bg` trắng và `--c-alt` (đề xuất token, Q-F3); tiêu đề thẻ dự án "Hệ thống landing page 1Office" / "Truyền thông Vincom Retail" / … lấy từ copy S3.
- **[NEED CONFIRMATION]:** "29 feedback trong một vòng" thuộc dự án nào (wireframe tạm gắn Landing page 1Office, ảnh `tab-duyet`); ảnh B1 dùng LP ebook Xây dựng làm bằng chứng cho "KPI lead đúng ICP" (ảnh không chứa KPI).
- **Chưa làm:** bản EN; Hero chưa đổi theo nền giấy (chỉ giảm aura); thứ tự nav vẫn Dự án → Cách làm dù khối Cách làm nay đứng trước; Q-F2, Q-F4, Q-F5 (copy HU), Q-F6 chưa có câu trả lời, wireframe dùng mặc định.
- **Trạng thái:** S-a v1, chờ Ngọc xem.

### 21b. H2 v2 · giữ bản cũ, chỉ S4 thành khối cuộn (29/12)
- **Lý do:** Ngọc xem v1 thấy "xấu hơn bản cũ". Nguyên nhân: v1 áp house style Scrolltide (nền giấy, ít màu, bỏ khung) và gỡ những thứ đã duyệt (nền trắng + pastel, thẻ S3, canvas S4, khung S7, lá thư S8). Ngọc chọn làm v2.
- **File:** `wireframe/h2-v2.html` (= `dist/wf-h2v2.html`), bộ sinh `wireframe/gen_h2v2.py` + `h2v2.css` + `h2v2.js`. Ảnh: `qa/h2v2-truoc-sau.png` (trước/sau + ngữ cảnh S3 → S4 → S5), `qa/h2v2-5-buoc.png`, `qa/h2v2-scrollshot.png`. Không lên repo.
- **Giữ nguyên 100%:** Hero, S3, S5, S7, S8, footer, token, chữ. S4 giữ canvas A4 (thẻ màu, icon, đường nối, con trỏ "Minh Ngọc", quầng, sticker sách).
- **Thay đổi duy nhất (S4):** ≥ 1024 px và màn cao ≥ 680 px → khối ghim 320svh. Cuộn tới đâu thẻ sáng tới đó (thẻ đã qua giữ màu icon, thẻ chưa tới mờ), đường nối tự vẽ theo cuộn (nét tím), chấm chạy ở đầu nét, con trỏ nhảy sang thẻ đang mở; hết bước 05 thì vẽ vòng lặp về 01. Ô trống thứ 6 của lưới hiện **ảnh minh hoạ của bước đang mở** + chip tên dự án. Màn cao 680–860 px: thu nhỏ cả khối cho vừa (1366 × 768 ≈ 0,88).
- **Ref:** R19 Scrolltide engine (ghim, 1 vòng rAF, beats) + `drawn.md` (nét tự vẽ `pathLength=1`, chấm theo `getPointAtLength`). Mượn cơ chế; bỏ house style (nền giấy, 1 accent). Điểm màu: ô thứ 6 đổi ảnh + nền pastel theo bước.
- **Bản tĩnh:** < 1024, màn thấp < 680, giảm chuyển động, `?fx=0` → S4 chạy y như bản đã duyệt (IO, chạy một lần; giảm chuyển động thì tĩnh), không hiện ô ảnh. Đã thử 390 / 768 / 1024 × 768 / 1280 × 720 / 1366 × 768 / 1440 × 900 / 1920 × 1080 / 1440 giảm chuyển động: không tràn ngang, không lỗi console; scrollshot "nothing blocking".
- **Ảnh từng bước [PROPOSED]** (ảnh dễ nhìn, không dùng ảnh bảng tính): 01 LP ebook Xây dựng (Lead gen) · 02 ICP Research (AI) · 03 bìa ebook Luật Lao động (Lead gen) · 04 demo HTML LP (Landing page 1Office) · 05 báo cáo nội dung V-Creator (Vincom).
- **Ảnh hưởng:** trang dài thêm khoảng 2 màn (khối ghim 3,2 màn thay cho S4 cao khoảng 1 màn). Không thêm chữ mới (chip dùng tên dự án có sẵn).
- **Trạng thái:** S-a v2, chờ Ngọc xem.
- **Kết quả 29/12:** Ngọc chọn **quay về bản cũ** (không dựng H2 v1 / v2). Main không đổi code; file wireframe giữ ở `wireframe/` (không lên repo).

## 22. Case 1 · DE Templates (Hub + Sub page) và No-code · chờ go-live (29/12)
- Ngọc gửi 3 file HTML template đã duyệt: DE Hub (V3), DE Content Page (V2), LP No-code (V2). Lưu ở `assets/de-nocode-cho-golive/goc/` (không lên repo).
- **Ngọc chốt:** gắn vào **thẻ tab AI & No-code** (Ba nhóm trang) + **khối Đầu ra**; vai trò như các trang khác; **trang chưa live → chờ go-live mới đưa lên portfolio**.
- **Đã chuẩn bị (ngoài repo):** ảnh `assets/de-nocode-cho-golive/*.webp` (thẻ 640 × 400, desktop toàn trang rộng 880, điện thoại 400 × 866; ẩn nút Zalo/gọi; bản No-code bỏ 2 khoảng trống do khối cuộn ghim khi chụp); section đã sửa sẵn ở `assets/de-nocode-cho-golive/ban-va/`; bản xem trước `wireframe/case1-de-nocode-golive.html`, ảnh `qa/de-nocode-preview-*.png`.
- **Thay đổi khi go-live:** 2 thẻ AI & No-code có ảnh màn đầu, nhãn "Live" (+ link khi có), chấm nhóm AI & No-code chuyển xanh; Đầu ra thêm nhóm "AI & No-code" (màu N5) với 3 tab "DE · Hub page" · "DE · Sub page" · "No-code" (tên tab [PROPOSED]).
- **Cần sửa thêm khi go-live [NEED CONFIRMATION]:** số "8 trang go-live / 8 trang live" (case 1 + thẻ S3 trang chủ) → 10; link Live cho 3 trang; `qa.py` cập nhật mục đếm tab/ảnh (Đầu ra 6 tab, Ba nhóm 11 ảnh); điện thoại 375: hàng tab Đầu ra cuộn ngang.

- **29/12 (sau):** Ngọc nhắn "Chưa thấy ảnh template DE và no-code" → đã gắn vào trang (Ba nhóm + Đầu ra) với trạng thái theo copy, không ghi Live, số 8 trang live giữ nguyên. Tên tab Đầu ra "DE · Hub page" · "DE · Sub page" · "No-code" là [PROPOSED]. Ảnh làm lại nét hơn (`tools/make_images.py`, nguồn `assets/de-nocode-cho-golive/cap/`). 8 ảnh: **Ngọc cho công khai 29/12**, đã lên repo + GitHub Pages.

## 23. Ref Lula Sites · Gói A · đã thử, giữ bản cũ (29/12)

Gói A (① ảnh tự cuộn thẻ S3 · ② câu dẫn S4 sáng theo cuộn · ④ dải tên S8) dựng thử ở nhánh `thu-goi-a-lulasites`. **Ngọc chọn giữ bản cũ 29/12**: main không đổi, S3 / S4 / S8 giữ như đã duyệt (số đếm và chấm chạy giữ nguyên). Xem `phase-02g-ref-lulasites.md` mục 6.

## 24. H3 · Hướng tổng thể mới vibe poster chrome · S-a (30/12)

Ngọc gửi 7 poster (R20) + 7 trang ref (R21), muốn trang nhiều tương tác và motion, vibe cá tính. Đề xuất 3 hướng ở `phase-02h-huong-moi-vibe.md`:

| Hướng | Ref chính | Khoảnh khắc cuộn | Điểm màu |
|---|---|---|---|
| **A Ice Release ⭐** | R20-3/4/5/6/7 · R21-3 · R21-7 | Tracklist "phát" 4 dự án (ghim 420vh) | Nền băng lavender + 1 xanh điện |
| B Night Orbit | R20-2/3 · R21-5 | Quỹ đạo xoay 4 dự án (ghim 480vh) | Mực đêm + ánh tím bạc |
| C Frame Set (đổi hình thức) | R20-1 · Scrolltide SELENE reel | Tường khung treo đi ngang, đung đưa theo tốc độ | Graphite + bạc + xanh băng |

Concept: `wireframe/h3-vibe/*.html` · video `qa/h3-vibe-3-huong.mp4` · ảnh đặt cạnh ref `qa/h3-vibe-concept-vs-ref.jpg`. Chờ Ngọc chọn.
