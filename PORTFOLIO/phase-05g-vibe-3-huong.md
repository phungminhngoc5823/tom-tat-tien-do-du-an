# Portfolio Website — PHASE 05g: VIBE · 3 HƯỚNG THỐNG NHẤT (nhánh 2)

**Ngày:** 18/12/2026 · **Phiên bản:** v0.2 (thay v0.1: thêm quyết định + DS hướng A) · **Trạng thái:** Q-G1 → Q-G4 đã trả lời (D-G1 → D-G6). DS hướng A ở mục 4 [PROPOSED], chờ Ngọc chọn bảng màu (Q-G5) và duyệt
**Thay thế:** `phase-05c` mục 10 (Ngọc: "bỏ qua"). `phase-05f-ds-thong-nhat.md` là của một nhánh khác; Ngọc chọn đi tiếp theo file này (18/12), file kia **không dùng**.
**Nguồn:** đọc lại 16 ref:
- R1–R7: `refs/`
- R8–R16: `refs/crawl-1812/`
- 5 ảnh ClickUp / monday Ngọc gửi trong chat

**Xem:**
- Trang: `wireframe/vibe-nhanh-2/vibe-board.html`
- Ảnh: `vibe-A|B|C-1440.png`

Cả 3 hướng dùng nguyên văn chữ Hero.

## 1. Gu chung đọc ra từ 16 ref + góp ý trước đây
| Thích (ref) | Không thích (góp ý) |
|---|---|
| Gradient mềm, có chiều sâu từ nhạt tới đậm, sắc liền kề (Feral R10) | 5 màu pastel cầu vồng ngang nhau |
| Cuộn có cảm giác: ghim, trượt ngang, đếm chương (Lenis R11, Yogi Suria R16, Cleo R2) | Nhạt nhẽo, thiếu hiệu ứng |
| Kể bằng "sản phẩm": mock, canvas, cửa sổ app (ClickUp R8, Attio R4, tabOS R12, Compositor R13) | Chữ dày, cột chữ |
| Chi tiết cá tính: cọc ảnh, nhãn mono, sticker (quynh.moe R14, Sweet House R15, Clay R3) | Ô đen, khung cứng, "hệ thống quá" |
| Chữ tiêu đề lớn, ít chữ (Granola R1, Jitter R5) | Màu mè quá ở Hero (góp ý S1) |

**Nguyên tắc Ngọc đặt ra (18/12):** màu sắc và hiệu ứng thể hiện sự sáng tạo, content và brand. Logic thể hiện ở **cách triển khai nội dung**, không ở việc tô màu theo hệ thống. Hệ quả: quy tắc G-R7 ("N1–N5 chỉ chỉ nhóm năng lực") nên nới. Màu trở thành **bảng màu thương hiệu cá nhân**; nhóm năng lực phân biệt bằng nhãn và cấu trúc.

## 2. Ba hướng
| | A · Xà cừ biên tập | B · Sân khấu chuyển động | C · Bàn làm việc sáng tạo |
|---|---|---|---|
| Cảm giác | Tạp chí, tinh tế, mơ màng | Năng lượng, "product launch" | Cá nhân, vui, thủ công |
| Nền | Sáng lạnh + quầng xà cừ trôi chậm, hạt nhiễu | Sáng ngà, xen 1–2 khung tối bo góc | Giấy ấm có lưới chấm |
| Màu | 1 bảng Feral lạnh (Opal / Iridescent): trắng trăng → xanh ngọc → tím → hồng, neo mực #12152B | 1 bảng Feral nóng (Solar flare): kem → vàng → san hô → mận | 1 bảng Feral ấm (Peach glow): kem đào → đào → hồng → mận |
| Chữ | Newsreader rất lớn (có nghiêng) + Be Vietnam Pro + nhãn mono | Be Vietnam Pro 800 nén chặt + Newsreader nghiêng + mono | Newsreader + Be Vietnam Pro + mono; nét vẽ tay bằng SVG |
| Hiệu ứng ký hiệu | Quầng màu trôi; cọc ảnh xáo khi rê chuột; bộ đếm và mục lục chương; cuộn mượt | Ghim khi cuộn; dải dự án trượt ngang; viền gradient chạy quanh node | Ảnh "thả" xuống bàn; con trỏ "Minh Ngọc" di chuyển; nét vẽ tay tự vẽ |
| Ref | R1 R2 R10 R11 R14 R16 | R5 R8 R11 R12 R13 R16 | R1 R2 R3 R14 R15 |
| Rủi ro | Dễ "đẹp mà hiền" nếu hiệu ứng ít | Cần bỏ G1 (không section tối); nặng JS | Dễ kém "senior" với vị trí Strategy / Product |
| Đổi gì so với bản đang dựng | Ít nhất: giữ font, đổi bảng màu, thêm quầng và mono | Đổi font tiêu đề Hero, thêm khung tối | Đổi nền, thêm lớp trang trí |

**Khuyến nghị:** **A làm nền, mượn 1–2 chi tiết của B và C theo section:**
- S4 dùng "sân khấu" ghim khi cuộn của B, nhưng nền sáng.
- S7 Về tôi dùng ảnh polaroid và con trỏ của C.

Lý do: A giữ được Newsreader và bố cục đã duyệt ở S1 và S3, đủ sáng tạo nhờ màu và chuyển động, mà không lệch khỏi hình ảnh Product / Strategy.

## 3. Câu hỏi
| Mã | Câu hỏi |
|---|---|
| Q-G1 | Chọn hướng: A, B, C, hay A làm nền + mượn B/C |
| Q-G2 | Bảng màu: lạnh (Opal), nóng (Solar flare), ấm (Peach glow), hay để tôi đề xuất theo hướng đã chọn |
| Q-G3 | Có cho phép 1–2 khung tối bo góc (bỏ G1) không |
| Q-G4 | Mức chuyển động: cuộn mượt toàn trang + ghim/trượt ngang ở 1–2 section, hay nhẹ hơn |

## 4. Đã chốt (18/12)
| # | Quyết định |
|---|---|
| D-G1 | Hướng **A Xà cừ biên tập làm nền**. S4 mượn "sân khấu" ghim khi cuộn của B. S7 mượn polaroid + con trỏ của C |
| D-G2 | Bảng màu: tôi đề xuất theo hướng A, kèm biến thể để so |
| D-G3 | Cho phép **1 khung tối** bo góc (nới G1). Đề xuất đặt ở S4 |
| D-G4 | Chuyển động **mạnh vừa**: cuộn mượt toàn trang + ghim/trượt ngang ở 1–2 section; mỗi section 1 hiệu ứng riêng, chạy 1 lần |
| D-G5 | **Kiểu chữ theo C:** Newsreader đứng (không nghiêng), chữ lớn khít −0.045em. Không thêm Newsreader nghiêng |
| D-G6 | **Không lấy tím làm chủ đạo** ("trông bị sến"). Màu nhạt, pastel như bản cũ, nhưng phối kỹ và sáng tạo hơn |

## 5. [PROPOSED] DS hướng A
**Xem:**
- Trang `wireframe/vibe-nhanh-2/ds-a.html`, đang chạy Lenis; cuộn để cảm nhận.
- Ảnh `ds-a-1…4.png`, `ds-a-5-ghim.png`.
- Video `ds-a-cuon-1440.mp4`.

**5a. Màu.** Một họ pastel cho cả trang, theo cách phối của Feral:
- 1 màu chủ đạo + 1 màu đối + 1 điểm nhỏ;
- trải từ nền rất nhạt tới một màu neo đậm;
- có hạt nhiễu.

Màu không còn mang nghĩa nhóm năng lực (bỏ G-R7). Nhóm năng lực phân biệt bằng nhãn mono và cấu trúc.

| Bảng | Nền · nhạt · chủ đạo · đối · điểm · neo | Tính cách |
|---|---|---|
| **P1 · Bạc hà · Đào** ⭐ | #F7FAF8 · #DDF4EA · #A8E6CF · #FFD6BF · #F9BFCB · #0E6447 | Tươi, sạch; gần N1 cũ |
| P2 · Bơ · Trời | #FBFAF3 · #FFF4CC · #F5E59A · #C4E8F3 · #FFC9B0 · #0A5E71 | Vui, nắng, cá tính |
| P3 · Xô thơm · Hồng phấn | #F8F7F2 · #E6EFE2 · #C8DEC0 · #F8D9DC · #F2E4B8 · #3F5B45 | Trầm, "biên tập", trưởng thành |

**Hành trình màu khi cuộn** (để không trang nào giống trang nào):

| Hero | S3 | S4 | S5 | S7 | S8 | Trang case |
|---|---|---|---|---|---|---|
| Quầng chủ đạo + đối | Nền trắng, màu nằm trong ảnh thẻ | Khung tối, quầng chủ đạo | Nền nhạt chủ đạo | Nền trắng, polaroid | Quầng đối + điểm | Thanh đọc chủ đạo → đối |

**5b. Chữ.**
- Newsreader 500 đứng: Hero và H2 lớn hơn.
- Be Vietnam Pro: thân bài.
- **Thêm JetBrains Mono 500** (latin + tiếng Việt, ~25 KB) cho nhãn, bộ đếm, năm, tag.

**5c. Component dùng lại:**
- menu kính;
- cọc ảnh dự án (R14);
- bộ đếm + mục lục chương (R16);
- node viền gradient, chỉ trong khung tối (B);
- polaroid + con trỏ (C);
- khung quầng màu cho S8.

**5d. Chuyển động** (bảng đầy đủ trong `ds-a.html` mục 04):

| Phần | Hiệu ứng |
|---|---|
| Toàn trang | Lenis + bộ đếm chương |
| S1 | Giữ hiệu ứng chữ + quầng trôi |
| S3 | Cọc ảnh xoè |
| S4 | Ghim trong khung tối, 5 bước sáng lần lượt |
| S5 | Ô xoè khi chọn |
| S7 | Polaroid thả + con trỏ |
| S8 | Quầng sáng dần |
| Trang case | Bộ đếm C1 → C9 + dải ảnh trượt ngang |

**5e. Ảnh hưởng tới phần đã duyệt:**
- S1: đổi quầng nền, dòng vai trò sang mono, có thể đổi header thành menu kính.
- S3: tag sang mono; màu ảnh thẻ theo bảng mới, trừ ảnh có màu thương hiệu dự án.

Token sẽ đổi: `00-tokens.css` (bảng màu, font mono), `01-base.css`, `02-components.css`, `00-core.js` (Lenis, bộ đếm). Tất cả chờ duyệt.

## 6. Câu hỏi
| Mã | Câu hỏi | Khuyến nghị |
|---|---|---|
| Q-G5 | Chọn bảng màu P1, P2 hay P3 | P1 Bạc hà · Đào |
| Q-G6 | Đổi header hiện tại thành menu kính? | Có |
| Q-G7 | Thêm JetBrains Mono (~25 KB)? | Có |
