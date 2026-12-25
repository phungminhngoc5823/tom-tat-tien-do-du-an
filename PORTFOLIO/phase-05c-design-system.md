# Portfolio Website — PHASE 05c: DESIGN SYSTEM CÁ NHÂN (3 hướng nhận diện)

**Ngày:** 17/12/2026, cập nhật 18/12 · **Phiên bản:** v1.3 (thay v1.2: Mốc R, mục 9) + v1.4 ở mục 10 (✅ 18/12) · **Trạng thái:** ✅ Đã chốt: lai A + B, màu nhấn AB-2 mực xanh đen (D-L1, D-L2). Token đã vào `src/css/00-tokens.css` · **Bước:** L4 xong → L5
**Dựa trên:** nguyên tắc `1CRM-LP/phase-04-design-system.md` v3.1, **không dùng** font Inter Tight và cam #F0500A của 1Office. Màu theo D-I3: 5 họ pastel cho 5 năng lực N1–N5.
**Xem:**
- `PORTFOLIO/foundation-preview.html`: cả 3 hướng trên một trang; thêm `?dir=a`, `?dir=b` hoặc `?dir=c` để xem riêng một hướng.
- Ảnh chụp ở `PORTFOLIO/wireframe/l4/`: `l4-{a|b|c}-1440.png`, `l4-{a|b|c}-375.png`, `l4-compare-375.png`.
**Nguồn token:** `PORTFOLIO/tools/l4_tokens.json` (một nguồn cho cả preview và script tương phản).
**Script:** `tools/contrast.py` kiểm tra tương phản, kết quả ở `wireframe/l4/contrast-results.md`; `tools/build_l4_preview.py` tạo trang preview.
**Chữ trong preview:** lấy nguyên văn S1 Hero, H2 + sub S3 và card 1 từ `phase-04-copy-vi.md`. Hero dùng một layout đơn giản, giống nhau ở cả 3 hướng, để so nhận diện. Đây **chưa phải** phương án layout S1.

---

## 1. NGUYÊN TẮC GIỮ TỪ DS 1OFFICE v3.1 (áp cho cả 3 hướng)
| # | Nguyên tắc 1Office | Áp dụng cho portfolio |
|---|---|---|
| G1 | Nền section luôn sáng | Chỉ dùng `bg`, `surface`, `alt`; không section nền tối |
| G2 | Màu nằm trong khối, không làm nền section | Pastel chỉ ở tag, chip, khung ảnh card, khối nhỏ |
| G3 | Một màu nhấn duy nhất cho hành động | Màu nhấn riêng từng hướng, chỉ dùng cho nút chính, link, viền focus. Mỗi màn hình tối đa 1 nút đặc |
| G4 | Mỗi họ pastel gắn đúng một "chặng" | Mỗi họ gắn đúng một năng lực N1–N5 trên toàn site (tag card, tag trang case, S5). **18/12 (G-R7):** N1–N5 chỉ dùng để chỉ nhóm năng lực (chấm C-TAG, S5); không dùng làm màu dự án |
| G5 | Đường gradient chữ ký, chỉ vài chỗ nhỏ | Gradient chạy N1 → N5, dày 4–6px. Đề xuất 3 chỗ: gạch chân chữ lớn Hero, đường nối 5 bước S4, thanh tiến độ đọc trang case |
| G6 | Chữ thân bài chỉ 3 tông ink | `ink-900` tiêu đề và số, `ink-800` thân bài, `ink-600` phụ |
| G7 | Khung ảnh UI, bo góc, bóng nhẹ | Ảnh landing page đặt trong khung trình duyệt. **18/12 (D-S3-1, G-R7):** vùng ảnh dự án mang màu thương hiệu của dự án (1Office cam–đào, xanh 1Office, xanh–tím 1AI, Vincom), như một ảnh chụp sản phẩm; không phải token, chữ và nút vẫn màu mực. Đây là ngoại lệ duy nhất cho cam #F0500A |
| G8 | Không nghiêng, không viết hoa toàn heading, `text-wrap: balance` | Giữ. Riêng nhãn trường (Mục tiêu, Phạm vi, Kết quả) được in hoa nhỏ 12px |
| G9 | AA, giảm chuyển động, focus rõ | Mọi cặp chữ/nền ≥ 4.5:1; viền focus ≥ 3:1; tắt chuyển động khi người dùng bật giảm chuyển động |

**Gán năng lực → họ màu** (giống nhau về vai trò ở cả 3 hướng, khác về sắc độ):
N1 Research & Strategy · N2 Product Marketing · N3 Growth & Analytics · N4 Brand & Customer Experience · N5 Marketing Ops & Automation.

---

## 2. BA HƯỚNG

### Hướng A · Biên tập ấm
| Nhóm | Giá trị |
|---|---|
| Tinh thần | Người viết và làm chiến lược: tiêu đề serif, nền trắng ngà, nút màu mực. Màu chỉ đến từ 5 họ pastel và đường gradient |
| Font | Tiêu đề **Newsreader** 500 (serif, có optical size) · Nội dung **Be Vietnam Pro** 400/500/600. Cả hai có bộ ký tự tiếng Việt (Google Fonts, OFL) |
| Màu nhấn | Mực `#22201C` (nút đặc, link gạch chân); hover `#45403A` |
| Nền | `bg` #FBF8F3 · `surface` #FFFFFF · `alt` #F3EEE6 · `line` #E6DFD3 |
| Chữ | `ink-900` #22201C · `ink-800` #3A3631 · `ink-600` #6B655C |
| 5 họ pastel (`-50` / `-line` / `-text` / `-mid`) | N1 sage #EEF4EC / #CFE2CB / #3B6636 / #9CC596 · N2 oải hương #F3EFFB / #DDD3F3 / #6243A8 / #B19CE6 · N3 xanh trời #EAF3FA / #C9E0F1 / #2C6189 / #86B7DE · N4 hồng #FBEEF1 / #F2D0D9 / #9C3556 / #E79AB0 · N5 vàng đất #F8F2E4 / #EADDB9 / #725410 / #D9BA6A |
| Bo góc | sm 6 · md 10 · lg 14 · card 20 · nút 10 |
| Ưu điểm | Khác hẳn các LP SaaS (kể cả 1Office), hợp hướng C "cầu nối, thể hiện qua cách làm việc". Màu nhấn trung tính nên không đụng sắc với 5 họ pastel |
| Rủi ro | Serif có thể làm người xem nghĩ tới Content nhiều hơn Product/Growth. Nút màu mực kém "hành động" hơn nút có màu, nên phải dựa vào vị trí và kích thước |

### Hướng B · Sản phẩm sắc nét
| Nhóm | Giá trị |
|---|---|
| Tinh thần | Người làm sản phẩm SaaS: grotesk đậm có cá tính, nền trắng lạnh, card bo lớn kiểu bento |
| Font | Tiêu đề **Bricolage Grotesque** 700/800 · Nội dung **Be Vietnam Pro** |
| Màu nhấn | Cobalt `#2B45D4`; hover `#2236A8` |
| Nền | `bg` #FFFFFF · `alt` #F4F5FA · `line` #E2E4EE |
| Chữ | `ink-900` #12152B · `ink-800` #2A2E45 · `ink-600` #5B5F76 |
| 5 họ pastel | N1 bạc hà #E7F7F1 / #BFE8D7 / #0E6447 / #6CCFA6 · N2 tím #F1EDFF / #D9CFFF / #5636BE / #A390F5 · N3 vàng chanh #F7F5DC / #E6E2A3 / #585409 / #D2CB55 · N4 hồng #FDEEF6 / #F7CFE3 / #982C65 / #EE97C2 · N5 xanh ngọc #E6F6FA / #BCE6F0 / #0A5E71 / #62C3DA |
| Bo góc | sm 8 · md 12 · lg 16 · card 28 · nút viên thuốc |
| Ưu điểm | Đọc ra ngay "Product / SaaS"; nút cobalt rõ hành động; số liệu đậm nổi bật |
| Rủi ro | Cobalt + tím N2 gần nhau, dễ lẫn nút với tag Product Marketing. Phong cách phổ biến ở các trang SaaS nên ít dấu ấn cá nhân |

### Hướng C · Mềm, thân thiện
| Nhóm | Giá trị |
|---|---|
| Tinh thần | Gần gũi, gần với bộ nhân vật Nhân sự số: chữ tròn, nút và tag bo tròn hẳn |
| Font | Tiêu đề **Lexend** 600 · Nội dung **Nunito** 400/600/700 |
| Màu nhấn | Xanh mòng két `#0B6E62`; hover `#08574D` |
| Nền | `bg` #FFFFFF · `alt` #F3F8F7 · `line` #DDE8E6 |
| Chữ | `ink-900` #1C2A2C · `ink-800` #2F3D3E · `ink-600` #5A6869 |
| 5 họ pastel | N1 xanh #EAF1FF / #CADBFF / #2B57BE / #86A9F2 · N2 tím nhạt #F4EEFC / #E1D2F6 / #6E3FAD / #BB9BE8 · N3 vàng bơ #FFF6DC / #F6E3A8 / #715100 / #F0C65A · N4 hồng phấn #FFEEF0 / #FBD0D6 / #A8364A / #F29AA8 · N5 xanh cốm #F0F9E4 / #D4EDB5 / #466410 / #A8D46A |
| Bo góc | sm 10 · md 14 · lg 20 · card 28 · nút viên thuốc |
| Ưu điểm | Thân thiện, dễ đọc trên mobile; hợp nếu dùng avatar nhân vật thay ảnh thật |
| Rủi ro | Ít "senior" nhất trong 3 hướng. Nunito ở chữ nhỏ nhìn nhẹ, đậm nhạt kém rõ. Xanh cốm N5 hơi gần sắc màu nhấn |

---

## 2b. HƯỚNG LAI A + B (Ngọc chốt 17/12)

| # | Quyết định |
|---|---|
| D-L2 | Màu nhấn **AB-2 · mực xanh đen #12152B** (hover #2A2E45). Nhìn gần như đen, ánh xanh nhẹ, trùng màu chữ tiêu đề. N2 giữ tông tím hồng như preview |
| D-L3 | Font **nhúng vào file HTML** (woff2, bộ latin + vietnamese; Newsreader 500–600, Be Vietnam Pro 400/500/600/700, ~200 KB) |
| D-L4 | Avatar tạm: **khối gradient** như preview, tới khi Ngọc gửi ảnh |
| D-L1 | Lấy **hệ màu của B** (nền trắng lạnh, chữ ink xanh đen, 5 họ pastel, bo góc card 28, nút viên thuốc) + **font của A** (tiêu đề Newsreader 500, nội dung Be Vietnam Pro) |

**Xem:**
- `PORTFOLIO/foundation-preview-ab.html`, thêm `?dir=ab1` hoặc `?dir=ab2` để xem riêng.
- Ảnh chụp: `wireframe/l4/l4-ab1-1440.png`, `l4-ab2-1440.png`, `l4-ab-compare-375.png`.
- Token ở `tools/l4_tokens_ab.json`.

| Nhóm | Giá trị |
|---|---|
| Nền | `bg` #FFFFFF · `alt` #F4F5FA · `line` #E2E4EE |
| Chữ | `ink-900` #12152B · `ink-800` #2A2E45 · `ink-600` #5B5F76 |
| Font | Tiêu đề **Newsreader** 500 (chữ lớn Hero, H1, H2, H3, số Kết quả) · Nội dung **Be Vietnam Pro** 400/500/600 |
| 5 họ pastel | N1 bạc hà #E7F7F1 / #BFE8D7 / #0E6447 / #6CCFA6 · **N2 tím hồng #F6EEFF / #E4D2FA / #7030A8 / #C29BEF** (chỉnh từ tím của B để tách khỏi cobalt) · N3 vàng chanh #F7F5DC / #E6E2A3 / #585409 / #D2CB55 · N4 hồng #FDEEF6 / #F7CFE3 / #982C65 / #EE97C2 · N5 xanh ngọc #E6F6FA / #BCE6F0 / #0A5E71 / #62C3DA |
| Bo góc | sm 8 · md 12 · lg 16 · card 28 · nút viên thuốc |

**Màu nhấn, còn một lựa chọn (Q-L4):**
| Biến thể | Màu nhấn | Ưu điểm | Rủi ro |
|---|---|---|---|
| **AB-1** | Cobalt #2B45D4, hover #2236A8 | Giữ "cá tính" của B; nút và link nổi rõ, đọc ra ngay là hành động | Thêm một sắc thứ 6 cạnh 5 họ pastel; ảnh landing page có cam 1Office đứng cạnh nút xanh hơi nhiễu |
| **AB-2** ✅ chọn | Mực xanh đen #12152B, hover #2A2E45 | Trung tính, sang; màu chỉ đến từ 5 họ pastel và gradient | Nút ít "cá tính" hơn; phải dựa vào kích thước và vị trí |

**Tương phản AB-1, AB-2:** `python3 -I tools/contrast.py tools/l4_tokens_ab.json` → **0 cặp không đạt** (bảng ở `wireframe/l4/contrast-results-ab.md`). Chữ nút / màu nhấn: AB-1 7.23:1, AB-2 17.98:1; tag N2 mới 6.94:1.

---

## 3. THANG CHỮ (dùng chung, weight theo hướng)
| Cấp | Desktop | Mobile | Ghi chú |
|---|---|---|---|
| Chữ lớn Hero ("Marketing", trước 17/12 chiều là "Product Marketing") | clamp 44 → 104 / 1.02 | 44 | A 500 · B 800 · C 600 |
| H1 trang case | 56/64 | 32/40 | |
| H2 section | 40/50 | 26/34 | |
| H3 card | 26/34 | 21/28 | |
| Số trong Kết quả | 20, tabular | 20 | Font tiêu đề |
| Sub / lead | 18/30 | 16/26 | `ink-600` |
| Thân bài | 16/26 (card 15/24) | 15–16/24 | `ink-800` |
| Nhãn trường | 12/16, in hoa, +0.06em | 12/16 | `ink-600` |
| Tag | 12/16, 600 | 12/16 | Màu theo năng lực |
| Nút | 16, 600, cao 52 | cao 48 | |

**Khoảng cách, lưới:** giữ theo DS v3.1: section 120 / 96 / 80 / 56; lưới 1200 / 12 cột → 704 / 8 cột → 335 / 4 cột.

---

## 4. TƯƠNG PHẢN (script, 17/12)
`python3 -I tools/contrast.py tools/l4_tokens.json` → **0 cặp không đạt** trên 3 × 29 cặp. Bảng đầy đủ ở `wireframe/l4/contrast-results.md`.

| Cặp | A | B | C | Ngưỡng |
|---|---|---|---|---|
| `ink-600` / nền | 5.44 | 6.28 | 5.80 | 4.5 |
| `ink-600` / nền phụ | 4.99 | 5.77 | 5.41 | 4.5 |
| Chữ nút / màu nhấn | 16.26 | 7.23 | 6.14 | 4.5 |
| Chữ tag / nền tag, thấp nhất trong 5 họ | 5.88 (N3) | 6.47 (N1) | 5.69 (N4) | 4.5 |
| Viền focus / nền | đạt | đạt | đạt | 3.0 |

Màu `-mid` chỉ dùng cho gradient và chấm trang trí, không dùng cho chữ.

---

## 5. ĐIỀU QUAN SÁT TỪ PREVIEW
- **Tiếng Việt:** dấu xếp chồng (ọ, ệ, ữ, ỹ) hiển thị đúng ở cả 5 font, không bị cắt ở line-height 1.02 của chữ lớn.
- **Lỗi kỹ thuật:** không có tràn ngang ở 1440 và 375, không có lỗi console.
- **Xuống dòng xấu ở mobile:**
  - H2 "Những dự án tôi làm gần / đây" (hướng B, C) để chữ "đây" lẻ một mình.
  - Kết quả card "… · 4 / master layout" tách số khỏi đơn vị.
  - Hai lỗi này sẽ xử lý ở L5 bằng `vn-compounds.txt` (nối cụm "gần đây", "4 master layout") cùng `text-wrap: balance`. Không cần sửa copy.
- **Ảnh card:** ảnh 1CRM có cam và logo 1Office. Với hướng B, cam cạnh nút cobalt gây nhiễu nhất. Với hướng A, khung ảnh trên nền ngà giữ trang vẫn trung tính.

---

## 6. ĐỀ XUẤT (v1.0, trước khi chốt lai A + B)
**Chọn A (Biên tập ấm),** vì 3 lý do:
1. Màu nhấn trung tính là cách duy nhất trong 3 hướng không đụng sắc với 5 họ pastel. Khi đã có 5 họ (D-I3), gần như mọi sắc độ đều đã gắn với một năng lực.
2. Khác rõ với giao diện SaaS và 1Office. Hợp với định vị "cầu nối, thể hiện qua cách làm việc" hơn là "người làm sản phẩm".
3. Chịu được ảnh landing page nhiều màu (cam 1Office, ảnh Vincom) mà trang không bị rối.

Nếu muốn trang "Product" hơn, có thể **lai A + B**: giữ màu và nền của A, đổi tiêu đề sang Bricolage Grotesque 700.

## 7. CÂU HỎI
| # | Câu hỏi | Đề xuất |
|---|---|---|
| Q-L1 | Chọn hướng nào: A, B, C, hay lai (ghi rõ lấy gì từ đâu)? | ✅ Chốt 17/12: lai A + B (D-L1) |
| Q-L4 | Màu nhấn của bản lai: AB-1 cobalt hay AB-2 mực xanh đen? | ✅ Chốt 17/12: AB-2 (D-L2) |
| Q-L2 | Font: nhúng vào file HTML (woff2, chỉ bộ latin + vietnamese) hay tải từ Google Fonts? | ✅ Theo đề xuất: nhúng (D-L3) |
| Q-L3 | Avatar trong lúc chờ ảnh: khối gradient như preview, chữ viết tắt "MN", hay nhân vật theo phong cách bộ Nhân sự số? | ✅ Theo đề xuất: khối gradient (D-L4) |

## 8. BƯỚC TIẾP THEO
L5 đã chạy 17/12: token ở `src/css/00-tokens.css`, theo dõi ở `phase-06-dev-tracking.md`.

## 9. CẬP NHẬT SAU MỐC R (18/12, Ngọc duyệt theo khuyến nghị `phase-05e-moc-r.md`)

| Mã | Thay đổi | File |
|---|---|---|
| G-R1 | Nền xen kẽ: lớp `.section--alt` (nền `--c-alt`). Thứ tự: Hero trắng → S3 trắng → S4 alt → S5 trắng → S7 alt → S8 trắng → footer alt | `01-base.css`, `sections.json` (`"bg": "alt"`) |
| G-R2 | `--section-y` 56 → 96px (trước tối đa 120) | `00-tokens.css` |
| G-R3 | `--fs-h2` 30 → 48px (trước 26 → 40); thêm `--fs-h3-lg` 24 → 32px cho tiêu đề thẻ nổi bật | `00-tokens.css` |
| G-R4 | `--fs-small` 15px (trước 14) | `00-tokens.css` |
| G-R5 | C-TAG tag năng lực: chữ 12/600 + chấm 6px màu `-mid` của nhóm N1–N5 | `02-components.css` |
| G-R6 | C-STAT số liệu: số lớn Newsreader 40–64px + chú thích; < 768 thành dòng | `02-components.css` |
| G-R7 | Quy tắc màu: N1–N5 chỉ chỉ nhóm năng lực; màu thương hiệu dự án chỉ trong vùng ảnh dự án; quầng nền Hero (tông -50) là trang trí | G4, G7 ở trên |

## 10. ~~[PROPOSED] v1.4 · HỌC TỪ CLICKUP & MONDAY~~ (18/12) · ⏸ **Ngọc: bỏ qua** (18/12). Sẽ thống nhất lại DS từ toàn bộ ref; các ý ở đây chỉ còn là tư liệu

**Nguồn:** `phase-02c-ref-clickup-monday.md` (số đo thật + nguyên tắc NT-1 → NT-6).
**Xem:** `wireframe/ds-v14.html`, ảnh `wireframe/ds-v14/ds-v14-1440.png`.
**Phạm vi:** không đổi màu, font hay bo góc đã chốt. Chỉ thêm component cho dạng nội dung "quy trình / hệ thống", vài token phụ, và siết cách dùng màu.

| Mã | Đề xuất | File sẽ đổi | Trạng thái |
|---|---|---|---|
| G-D5 | **C-NODE** thẻ bước 3 tầng: nhãn 11px in hoa + ô icon 22px → tên 15/600 Be Vietnam Pro → mô tả 13px ink-600. Bo `--r-md`, viền 1px `--c-line`, bóng rất nhẹ. Trạng thái: mặc định · đang chạy (viền mực, icon nền mực, quầng 4px) · mờ (opacity .42) · xong (icon `--c-status-ok`) | `02-components.css` | ✅ đã áp |
| G-D6 | **C-WIRE** đường nối: nét 1,5px, góc gập bo 10px; nét đứt cho bước chờ / đầu ra; nét chấm cho vòng lặp; chấm mực chạy dọc đường một lần. Token mới `--c-wire` = ink-600 55% | `00-tokens.css`, `02-components.css` | ✅ đã áp |
| G-D7 | **C-PILL** (avatar + tên, gắn vào node) và **C-OUT** (thẻ đầu ra nhỏ, số đậm) | `02-components.css` | ✅ đã áp |
| G-D8 | **C-CANVAS** khung giả lập: nền trắng + lưới chấm (token `--canvas-dots`, chấm #D3D6E2 cách 20px), bo `--r-xl`, thanh trên 44px có 3 chấm cửa sổ | `00-tokens.css`, `02-components.css` | ✅ đã áp |
| G-D9 | **Siết `--sig`** (G5): bỏ khỏi đường nối S4. Còn 2 chỗ: gạch chân Hero, thanh đọc trang case. Tuỳ chọn: viền `--sig` 1,5px cho **một** node duy nhất trên trang | quy tắc G5 | ✅ đã áp |
| G-D10 | Thêm icon Lucide vào sprite: `target`, `search`, `compass`, `send`, `circle-check`, `refresh-cw`, `check` (thay G-D3 cũ) | `src/icons/sprite.svg` | ✅ đã áp |
| G-D11 | Token nhãn nhỏ: `--fs-eyebrow` 11px, `--track-eyebrow` .08em, in hoa, 600 | `00-tokens.css` | ✅ đã áp |
| G-D12 | Chữ **trong component UI** (node, thẻ nhỏ, pill) dùng Be Vietnam Pro 600, không dùng Newsreader. Newsreader giữ cho H1/H2/H3 của section và số liệu lớn (D-L1 không đổi) | quy ước | ✅ đã áp |
| NT-1 | Quy tắc màu bổ sung: **mỗi khung nhìn tối đa một điểm màu**, chỉ dùng cho trạng thái hoặc nhóm năng lực. Khung, chữ và đường nối dùng mực và xám | quy tắc G | ✅ đã áp |

**Đề xuất cũ ở `phase-05b` mục 7d–7e (vòng S4 trước):**
- G-D1 (quầng pastel làm decor): **rút lại**, trái NT-1.
- G-D2 (section alt bo góc trên, đè lên section trước): **giữ chờ**, không liên quan.
- G-D3: **gộp vào G-D10**.
- G-D4 (đổi thứ tự `--sig`): **rút lại**.

**Câu hỏi:**
| Mã | Câu hỏi | Khuyến nghị |
|---|---|---|
| Q-D1 ✅ E1 | Nhãn nhỏ dùng font nào? E1 Be Vietnam Pro in hoa (có sẵn) hay E2 thêm JetBrains Mono (~25 KB, có dấu tiếng Việt, giống ClickUp hơn)? | E1 |
| Q-D2 ✅ Sáng | Canvas sáng (như monday) hay tối (như ClickUp)? Canvas tối xung đột G1 | Sáng |
| Q-D3 ✅ chỉ "Bước 0x" | Component cần **chữ mới** không có trong copy: nhãn "Bước 01…05", và nếu có thanh công cụ thì thêm "Bước / Người / Đầu ra / Chạy". Ngọc có cho thêm vi chữ (microcopy) kiểu này không? | Chỉ cho "Bước 0x"; thanh công cụ để trống chữ (chỉ 3 chấm cửa sổ) |
| Q-D4 ✅ | Duyệt chỉnh quy trình vòng S, P-1 → P-4 (`phase-02c` mục 6) | Duyệt |

**Đã áp 18/12:**
- `00-tokens.css`: thêm `--c-wire`, `--canvas-dots`, `--fs-eyebrow`, `--track-eyebrow`; ghi chú G5 mới.
- `02-components.css`: thêm `.eyebrow`, `.node` (+ `__eye`, `__ico`, `__title`, `__meta`, các trạng thái), `.wire`, `.pill`, `.out`, `.canvas`. Trạng thái mờ chỉ làm mờ nội dung, giữ nền trắng, để đường nối và lưới chấm phía sau không lộ qua thẻ.
- `sprite.svg`: thêm 7 icon.
- Bản trước lưu ở scratchpad `backup-ds14/`. QA 0 lỗi.

**Bổ sung 18/12 (Ngọc chọn S4 A4):**
- **G-D13 (a):** trong canvas, ô icon được dùng màu N1–N5 làm "màu loại bước". Đây là ngoại lệ của G-R7, chỉ áp cho ô icon và dấu ✓ / số trong Ví dụ.
- **G-D14:** decor (quầng mờ, sticker UI) được phép **ngoài** canvas. Bên trong canvas giữ đơn sắc, trừ ô icon. NT-1 hiểu theo nghĩa này.
