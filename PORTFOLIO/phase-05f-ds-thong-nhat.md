# Portfolio Website — PHASE 05f: THỐNG NHẤT VIBE · DESIGN SYSTEM · CHUYỂN ĐỘNG

**Ngày:** 18/12/2026 · **Phiên bản:** v0.1 (bản nháp, thay hướng ở `phase-05c` mục 10 đã bỏ qua) · **Trạng thái:** [PROPOSED] chờ Ngọc chọn Q-V1 → Q-V4
**Nguồn:** đọc lại 16 ref (R1–R7 ở `refs/`, R8–R16 ở `refs/crawl-1812/`), 5 ảnh ClickUp / monday Ngọc gửi trong chat, cùng câu trả lời của Ngọc ngày 18/12:
- **Vibe:** "kiểu nào dễ sáng tạo hơn, port MKT nên không muốn cứng nhắc, nhàm chán".
- **Màu:** "Feral hơi đậm, muốn nhạt, pastel hơn".
- **Chuyển động:** "mix tùy nội dung section cho đa dạng".
- **Chữ:** giữ Newsreader.

**Xem:**
- `wireframe/vibe/vibe-3-huong.jpg`: 16 ref chia thành 3 hướng.
- `wireframe/vibe/bang-mau-pastel.html`, ảnh `bang-mau-pastel-1440.png`: 5 bảng màu pastel.

---

## 1. Đọc lại 16 ref: ba nhóm

| Nhóm | Ref | Điểm mạnh | Điểm yếu cho portfolio này |
|---|---|---|---|
| V1 · Sáng, biên tập + sản phẩm | R1 Granola, R4 Attio, R13 Compositor, R14 quynh.moe, R9 monday | Sạch, dễ đọc, đáng tin; chữ serif và mock UI cho thấy "làm sản phẩm" | Dễ thành khô và đều. Đây chính là cảm giác "nhạt nhẽo" của các bản S4 trước |
| V2 · Sáng + gradient mềm | R10 Feral, R2 Cleo, R12 tabOS, R5 Jitter, R3 Clay | Màu có chiều sâu, mỗi section có "không khí" riêng mà vẫn sáng và dễ đọc | Dễ thành "màu mè" nếu màu tràn khắp nơi (góp ý của Ngọc ở S1) |
| V3 · Tối, điện ảnh | R11 Lenis, R16 Yogi Suria, R8 ClickUp, R7 Mistral | Ấn tượng mạnh, chuyển động là nhân vật chính | Nặng, khó đọc lướt (nhà tuyển dụng đọc nhanh); màu pastel mất sắc trên nền đen; trái G1 |
| Gia vị cá tính | R15 Sweet House, R14 quynh.moe, R16, R8 | Băng dính và thẻ giấy, cọc ảnh xếp chồng, đồng hồ, nhãn chú thích có avatar, bộ đếm chương | Chỉ nên dùng điểm xuyết, không thành phong cách chính |

## 2. Trả lời "kiểu nào dễ sáng tạo hơn"

**Khuyến nghị: V2 làm nền, mượn chuyển động của V3 và gia vị cá tính.** Vibe một câu: **"Sáng, mềm, có chuyển động: một Product Marketer kể chuyện bằng sản phẩm."**

Vì sao V2 cho nhiều đất sáng tạo nhất:
1. **Mỗi section có không khí riêng** nhờ vùng gradient đổi vị trí và hướng. Không cần đổi màu nền hay thêm họ màu, trang vẫn thống nhất mà không đều đều.
2. **Sự sáng tạo đến từ chuyển động.** Mỗi section dùng một kiểu khác nhau (mục 5), nên trang không cứng nhắc dù nền sáng.
3. **Hợp nghề.** Mock UI, canvas quy trình và nhãn chú thích có avatar cho thấy Ngọc làm việc với sản phẩm thật. Gradient mềm và gia vị cá tính cho thấy chất marketing và brand.
4. **Giữ được phần đã duyệt.** S1 và S3 chỉ cần đổi màu vùng trang trí, không phải làm lại bố cục.

V1 an toàn nhưng là gốc của cảm giác "nhàm chán". V3 ấn tượng nhưng đổi toàn bộ, khó đọc và mất màu pastel.

## 3. Design system thống nhất (bản nháp)

### 3a. Giữ nguyên
- **Font:** Newsreader cho tiêu đề và số lớn; Be Vietnam Pro cho nội dung và giao diện (D-L1, D-L3).
- **Mực** #12152B cho chữ và nút (D-L2).
- **Nền** trắng / `--c-alt`; bo góc 28 / 16 / 12 / 8 / viên thuốc; khoảng cách và cỡ chữ của Mốc R (G-R1 → G-R6).
- **5 họ N1–N5** chỉ dùng cho **tag năng lực** và thông tin thuộc nhóm năng lực (S5).
- **G1 không có section nền tối.** Chuyển động ấn tượng không cần nền đen.

### 3b. Mới
| Mã | Nội dung |
|---|---|
| V-1 | **Bảng màu trang trí pastel** (chọn 1 ở Q-V1): 1 nền gần trắng + 3 sắc gần nhau trên vòng màu, độ sáng cao (L 0.84–0.93), độ đậm thấp. Chỉ dùng cho **vùng trang trí**: nền mesh, viền khung, quầng, đường gradient. Không mang nghĩa năng lực |
| V-2 | **Nền mesh có hạt nhiễu** (cách của Feral, làm bằng CSS, không dùng WebGL): 3 quầng radial + lớp nhiễu 10%. **Mỗi khung nhìn tối đa 1 vùng mesh** để không "màu mè" |
| V-3 | `--sig` (gạch chân Hero, thanh đọc trang case) đổi từ 5 sắc sang **3 sắc của bảng đã chọn** |
| V-4 | **Bên trong khung thì đơn sắc:** thẻ UI, canvas và node dùng trắng, mực và xám. Màu chỉ ở khung bao và nền (cách của tabOS, monday) |
| V-5 | **Gia vị cá tính**, chọn ở Q-V3, mỗi trang tối đa 2 loại: nhãn chú thích có avatar "Minh Ngọc" (R8, R16) · cọc ảnh xếp chồng (R14) · thẻ giấy và băng dính cho ảnh chân dung (R15) · bộ đếm chương (R16) |
| V-6 | **Quy tắc màu mới thay G-R7:** N1–N5 = năng lực; bảng pastel = trang trí; màu thương hiệu dự án chỉ nằm trong vùng ảnh dự án. Ba loại không trộn trong cùng một khối |

### 3c. Bảng màu pastel (Q-V1)
Lấy cách phối của Feral, nâng độ sáng và giảm độ đậm. Chữ vẫn là mực.

| Mã | Tên | 4 điểm màu | Cảm giác |
|---|---|---|---|
| P1 | Opal sữa (từ Opal) | #F7FAFF · #B9F4FB · #DCD0FF · #F2B6D5 | Xanh ngọc, tím, hồng. Gần N5 / N2 / N4 nên hợp tag nhất |
| P2 | Mây ngũ sắc (từ Iridescent cloud) | #F3FBFF · #D1E9FF · #FFC6C9 · #E6B9E7 | Xanh trời, đào, mận nhạt. Trong và sáng nhất |
| P3 | Nước biếc (từ Lagoon) | #F2FDFA · #B9F5F6 · #A2E5FE · #A9CDFF | Lạnh, sạch, chất công nghệ |
| P4 | Đào hồng (từ Peach glow) | #FFF8F3 · #FFDFC2 · #FFC6C5 · #F3B6D3 | Ấm, mềm, gần gũi |
| P5 | Lan tím (từ Orchid) | #FFF7FF · #FFD9F4 · #DFCFFF · #C7C3FD | Hồng tím, mơ màng |

## 4. Hệ chuyển động: "mix theo nội dung"

**Lớp nền (toàn trang):**
- **Cuộn mượt Lenis** (R11; MIT, ~6 KB nén, nhúng vào file).
- **Easing chung:** expo out `cubic-bezier(.19, 1, .22, 1)`. Xuất hiện dài 0,6–1,2 giây; hover dài 0,2 giây.
- Khi bật giảm chuyển động hoặc thêm `?fx=0`: tắt cuộn mượt, tắt ghim, mọi thứ hiện sẵn.

**Thư viện hiệu ứng.** Mỗi section dùng 1 hiệu ứng chính, chạy một lần, và không lặp section liền trước (giữ quy tắc 4 của `phase-02b`).

| Mã | Hiệu ứng | Học từ | Hợp với nội dung |
|---|---|---|---|
| FX-1 | Chữ lớn hiện từ mờ → nét / ghép từng mảnh | R2 Cleo, R7 Mistral | Một câu tuyên bố lớn |
| FX-2 | Nền mesh trôi rất chậm, quầng màu đi theo con trỏ | R10 Feral | Khối cảm xúc, ít chữ |
| FX-3 | Thẻ trượt lên lệch nhịp; ảnh trong thẻ tự đổi desktop ↔ mobile khi rê chuột | R5 Jitter, R12 tabOS | Lưới thẻ có ảnh |
| FX-4 | **Ghim khi cuộn:** cột bước bên trái, canvas bên phải, node sáng dần, bộ đếm "03 / 05" | R8 ClickUp, R11 Lenis, R16 | Quy trình từng bước |
| FX-5 | Lưới bento, ô nổi lên và nhuộm màu nhóm khi rê hoặc chọn | R3 Clay, R12 tabOS | Nhiều nhóm ngang hàng |
| FX-6 | Cọc ảnh xếp chồng tự đổi; thẻ giấy lệch khi cuộn | R14 quynh, R15 | Ảnh cá nhân |
| FX-7 | Cuộn dọc → trượt ngang | R11 Lenis | Dãy ảnh hoặc sản phẩm dài |
| FX-8 | Bộ đếm và mục lục chương sáng theo vị trí, thanh tiến độ đọc | R16, R11 | Bài dài (trang case) |

**Gán theo section (đề xuất):**

| Section | Vùng màu (V-2) | Hiệu ứng chính | Ghi chú |
|---|---|---|---|
| S1 Hero | Mesh lớn phía sau chữ "Marketing" | FX-1 + nền FX-2 trôi chậm | Thay quầng hiện tại; bố cục A1p giữ nguyên |
| S3 Dự án | Nền ảnh thẻ (màu thương hiệu dự án) | FX-3 | Giữ bố cục đã duyệt |
| S4 Cách làm | Viền pastel của canvas | FX-4 ghim | Nội dung đủ 5 bước, không cắt chữ |
| S5 Năng lực | Không mesh; màu N1–N5 xuất hiện | FX-5 | Nơi màu năng lực có nghĩa nhất |
| S7 Về tôi | Quầng nhỏ sau ảnh | FX-6 | Ảnh chân dung có cá tính |
| S8 Liên hệ | Khung mesh lớn | FX-2 quầng theo con trỏ | Kết trang bằng một khối cảm xúc |
| Trang case | Thanh đọc `--sig` | FX-8; ảnh sản phẩm dùng FX-7; C5 dùng lại canvas S4 | Nối trang chủ với trang case |

Nhịp trang: tĩnh lớn (S1) → lưới thẻ (S3) → ghim (S4) → lưới màu (S5) → ảnh cá nhân (S7) → khối cảm xúc (S8). Không có hai section liền nhau cùng kiểu.

## 5. Ảnh hưởng tới phần đã duyệt
- **S1 Hero:** đổi quầng nền sang mesh của bảng đã chọn, đổi gạch `--sig` sang 3 sắc, thêm FX-1. Bố cục và chữ giữ nguyên.
- **S3 Dự án:** giữ nguyên. Chỉ thêm FX-3 nếu Ngọc muốn (hiện là số đếm lên).
- **S4:** bản A trong `src` sẽ được thay theo FX-4.
- **Token:** thêm bảng pastel và token mesh; đổi `--sig`. Thêm Lenis vào `00-core.js`. Chỉ làm sau khi Ngọc duyệt.

## 6. Câu hỏi

| Mã | Câu hỏi | Khuyến nghị |
|---|---|---|
| Q-V1 | Chọn bảng pastel P1 → P5 (xem `bang-mau-pastel-1440.png`) | **P1 Opal sữa**: hợp tag N1–N5 nhất, dịu, đủ "cá tính" |
| Q-V2 | Đồng ý hướng **V2 làm nền + chuyển động mix theo section** (mục 2, 4)? | Đồng ý |
| Q-V3 | Chọn tối đa 2 gia vị cá tính: nhãn chú thích avatar · cọc ảnh xếp chồng · thẻ giấy/băng dính · bộ đếm chương | Nhãn chú thích avatar (S4) + cọc ảnh xếp chồng (S7) |
| Q-V4 | Cho phép đổi màu trang trí của S1 Hero đã duyệt (mesh + `--sig` 3 sắc + FX-1)? | Có, để cả trang thống nhất |

## 7. Tuỳ chọn: công tắc sáng / tối (Ngọc hỏi 18/12)
**Xem:** `wireframe/vibe/sang-toi.html`, ảnh `wireframe/vibe/sang-toi-1440.png` (P1 và P2, sáng và tối).

**Làm được.** Toàn bộ màu đã nằm trong token. Chế độ tối là một bộ giá trị khác cho cùng token, gắn bằng `[data-theme="dark"]`:
- Mặc định theo cài đặt máy (`prefers-color-scheme`), lưu lựa chọn vào `localStorage` key `pf_theme`.
- Script nhỏ trong `<head>` để không nháy trắng khi tải trang.
- Nút mặt trời / mặt trăng đặt cạnh VI | EN trên header.

**Giới hạn: công tắc chỉ đổi màu, không đổi cả "chất V3".** V3 (Lenis, Yogi Suria) mạnh nhờ chữ khối cực lớn, cảnh 3D và chương phim, chứ không chỉ nhờ nền đen. Nếu bản tối cũng đổi bố cục và chữ thì thành 2 website, chi phí gấp đôi. Vì vậy bản tối nên là **"V2 về đêm"**:
- Cùng bố cục, font và chuyển động.
- Nền mực rất đậm #0E0F1A, chữ kem #F4F1EC.
- Bảng pastel thành quầng sáng ở góc.

**Chi phí và rủi ro:**
| Hạng mục | Tác động |
|---|---|
| QA | Gấp đôi: 6 khổ × VI/EN × sáng/tối = 24 lượt. Thêm kiểm tra tương phản cho bộ tối |
| Tag N1–N5 | Cần bộ màu riêng cho nền tối (chữ `-text` hiện tại quá đậm trên nền đen) |
| Ảnh, mock | Ảnh thẻ S3 và mock UI (nền trắng) sẽ là khối sáng trên nền tối, cần viền hoặc bản tối của khung |
| Header đã duyệt | Thêm nút công tắc, thêm 2 icon vào sprite |
| Quy tắc G1 | Sửa thành "không có section tối **trong chế độ sáng**" |
| Thời gian | Hạn ban đầu 3–5 ngày từ 15/12; công tắc tăng khoảng 30–40% thời gian dựng và QA |
| Trong ảnh thử | Quầng xanh ngọc ở góc trên làm dòng chữ nhỏ "Xin chào…" khó đọc. Khi làm thật phải tránh đặt quầng sau chữ nhỏ |

**Khuyến nghị (Q-V5):**
1. Dựng bản sáng trước.
2. Ngay từ bây giờ đặt token theo **vai trò** (`--c-bg`, `--c-text`, `--c-card`…), không đặt theo màu, để thêm bản tối sau mà không phải sửa section.
3. Bật công tắc tối **sau khi** đã duyệt xong S8, như một bước riêng, nếu còn thời gian.

Lợi cho portfolio: thể hiện tư duy hệ thống (design token) và có "chất" V3 mà không đổi website.

| Mã | Câu hỏi | Khuyến nghị |
|---|---|---|
| Q-V5 | Công tắc sáng / tối: (a) làm ngay song song · (b) chuẩn bị token ngay, bật bản tối sau S8 · (c) không làm | (b) |

## 7. Nếu làm nền tối (Ngọc hỏi 18/12)
**Xem:** `wireframe/vibe/nen-toi.html`, ảnh `nen-toi-1440.png`. Cùng bảng P1 và cùng chữ, so sáng / tối / lai.

| Cách | Làm thế nào | Được | Mất / chi phí |
|---|---|---|---|
| T1 · Tối toàn trang | Nền mực #0E1022, chữ #F1F2F8; màu pastel thành quầng sáng mờ; thẻ là kính mờ trắng 6% | Ấn tượng, "điện ảnh" như Lenis, Yogi Suria; chuyển động nổi hơn | Pastel mất độ trong, phải đẩy quầng sáng lên mới thấy màu. Trang case dài đọc mỏi hơn. Ảnh landing page 1Office (nền trắng) thành mảng sáng chói. Phải đổi toàn bộ token, làm lại màu S1, S3 và kiểm tra lại tương phản. Bỏ G1 |
| T2 · Lai: sáng + 1 "phòng chiếu" tối ⭐ nếu muốn tối | Trang sáng; riêng **đoạn ghim S4** (và có thể đoạn trượt ngang ở trang case) nền mực. Node đang chạy phát quầng pastel | Có một khoảnh khắc điện ảnh đúng chỗ "kể chuyện"; đổi nhịp mạnh ở giữa trang; S1, S3 giữ nguyên | Bỏ G1 cho 1–2 đoạn. Cần chuyển sáng → tối mượt khi cuộn (nền đổi dần khi vào đoạn ghim) |
| T3 · Hai chế độ sáng / tối (nút chuyển) | Thêm bộ token tối, nút chuyển trên header | Người xem tự chọn | Gấp đôi việc QA (6 khổ × 2 ngôn ngữ × 2 chế độ); thêm nút vào header đã duyệt. Không đáng với hạn 3–5 ngày |

**Khuyến nghị:** nếu Ngọc muốn chất tối thì chọn **T2**. Tối toàn trang (T1) đẹp trên ảnh nhưng đi ngược 3 điều đã chốt: màu pastel, ảnh dự án nền trắng, và trang case dài cần dễ đọc.
**Câu hỏi Q-V5:** giữ sáng toàn trang (mục 2), T2 lai, hay T1 tối toàn trang?
