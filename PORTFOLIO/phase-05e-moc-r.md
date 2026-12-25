# Portfolio Website — PHASE 05e: MỐC R · RÀ SOÁT TỔNG THỂ TRANG CHỦ

**Ngày:** 18/12/2026 · **Phiên bản:** v0.1 · **Trạng thái:** ✅ Ngọc duyệt theo khuyến nghị (18/12). Đã áp, xem mục 6.
**Phạm vi:** trang chủ với các phần đã dựng: header, S1 Hero, S3 Dự án, footer; S4–S8 còn khung giữ chỗ. Xem ở 1440 và 375.
**Ảnh:** `wireframe/moc-r/home-1440.png`, `home-375.png` (toàn trang, header không ghim).

## 1. Đo được

| Hạng mục | 1440 | 375 | Nhận xét |
|---|---|---|---|
| Hero → H2 S3 | Hero cao 1 màn; đệm dưới 54 + đệm trên S3 110 → khoảng trắng ~230px | 62 + 62 → ~125px | Desktop hơi xa, màn đầu không gợi ý cuộn tiếp |
| S3 → S4 (và giữa các section sau) | 110 + 110 = 220px | 62 + 62 = 123px | Mọi section đều nền trắng, chỉ footer nền `--c-alt` → nhịp đều nhưng phẳng |
| Cấp heading | H1: lời chào 16–18px + "Marketing" 240px · H2 S3: 40px · h3 thẻ ★: **40px (bằng H2)** · h3 thẻ nhỏ: 26px | H2 26 · h3 ★ **26 (bằng H2)** · h3 nhỏ 21 | Tiêu đề thẻ ★ ngang H2, cấp bậc mờ. Từ 240px xuống 40px là bước nhảy lớn |
| Cỡ chữ thân | Hero intro 18 · sub S3 18 · chữ trong thẻ S3 **14** | 16 · 16 · 14 | Mục tiêu / Kết quả đọc hơi nhỏ so với phần còn lại |
| Màu | Hero: quầng n2-50, n5-50 + gạch `--sig` 5 màu. S3: màu thương hiệu dự án (cam 1Office, xanh 1Office, xanh–tím 1AI) + **n4 cho Vincom** | như 1440 | Chưa section nào dùng N1–N5 theo nghĩa nhóm năng lực. Thẻ Vincom mượn n4 → lẫn hai hệ màu (thương hiệu dự án và nhóm năng lực) |
| Thành phần nhỏ | C-BTN đặc: 1 (Hero) ✓ · C-LINK "Xem dự án" ×4 (S3) · nút "Liên hệ" viền (header) ✓ · C-FIELD ✓ · badge trạng thái Hero (riêng section) · tag S3 dạng chữ 12/600 (riêng section) · C-FRAME đã thêm nhưng chưa dùng (ảnh còn tạm) | như 1440 | Bo góc đúng thang 28 / 16 / 12 / viên thuốc; các bo lẻ (4, 8, 10, 14, 22px) chỉ nằm trong ảnh tạm CSS, sẽ mất khi có ảnh thật |
| Pattern | Hero (chữ lớn căn trái) → S3 (lưới thẻ có ảnh) | Hero → S3 thẻ xếp dọc | Hai section đã dựng khác nhau ✓ |
| Độ dài | S3 cao 1.692px (~2 màn) | S3 cao **3.005px (~4,5 màn)**, chiếm ~50% trang hiện tại | Mobile dài nhất là S3 |
| Chữ lặp | Hero: "Với cả B2B và B2C…" · Sub S3 ngay dưới: "Từ B2B đến B2C…" | — | Cùng ý trong hai đoạn liền nhau |
| Nhãn lặp | Nút Hero "Xem dự án" (cuộn tới S3) và 4 link "Xem dự án" (mở trang case) | — | Cùng nhãn, hai đích khác nhau |

## 2. Sửa global (đổi token / base / component, cần duyệt)

| Mã | Đề xuất | Lý do | Ảnh hưởng |
|---|---|---|---|
| G-R1 | **Nền xen kẽ:** Hero trắng → S3 trắng → **S4 `--c-alt`** → S5 trắng → **S7 `--c-alt`** → S8 trắng → footer `--c-alt`. Thêm lớp `.section--alt` vào `01-base.css` | Trang toàn trắng, nhịp phẳng; xen nền giúp phân đoạn mà không thêm đường kẻ. Đúng G1 (chỉ nền sáng) | S4, S7 khi dựng |
| G-R2 | **`--section-y`** tối đa 120 → **96px** (1440: 110 → ~88) | 220px trắng giữa hai section trắng là dư; khi có nền xen kẽ thì 88 + 88 vẫn thoáng | Mọi section |
| G-R3 | **Thang heading:** H2 40 → **48px** (mobile 26 → 30); thêm **`--fs-h3-lg` 32px** (mobile 24) cho tiêu đề thẻ nổi bật | Tách rõ H2 > h3 ★ > h3 thẻ thường; rút ngắn bước nhảy từ "Marketing" 240px xuống H2 | S3 (thẻ ★), S4–S8, trang case |
| G-R4 | **`--fs-small` 14 → 15px** | Chữ thân trong thẻ (Mục tiêu, Kết quả) và các section sau dễ đọc hơn; 15px vẫn nhỏ hơn chữ thường 16px | Header nav, link, chữ trong thẻ |
| G-R5 | **C-TAG tag năng lực:** chữ 12/600 mực + chấm tròn 6px màu `-mid` của nhóm (N1 Research & Strategy · N2 Product Marketing · N3 Growth & Analytics · N4 Brand & CX · N5 Marketing Ops). Dùng cho tag S3 và tiêu đề nhóm S5 | Nối S3 ↔ S5 bằng màu: người xem thấy chấm hồng ở thẻ Vincom thì gặp lại hồng ở nhóm Brand & CX. N1–N5 dùng đúng một nghĩa | S3 (tag), S5 |
| G-R6 | **C-STAT số liệu:** chuyển kiểu "số lớn Newsreader + chú thích" từ S3 sang `02-components.css` | S4, S5 và dải tóm tắt trang case (11 · 4 · 8, 358 · 3 · 4…) dùng lại | S3, case |
| G-R7 | **Quy tắc màu ghi vào `phase-05c`:** N1–N5 chỉ để chỉ nhóm năng lực; màu thương hiệu (1Office, 1AI, Vincom) chỉ nằm trong vùng ảnh dự án; quầng nền Hero (tông -50) là trang trí, được phép | Tránh lẫn hai hệ màu khi dựng S5 | Thẻ Vincom đổi sang màu Vincom khi có mã màu |

## 3. Sửa section

| Mã | Section | Đề xuất | Lý do |
|---|---|---|---|
| S-R1 | Hero | Đệm dưới khi Hero cao một màn: 54 → 24px | Khoảng Hero → S3 từ ~230 về ~130px (cùng G-R2) |
| S-R2 | S3 | Tiêu đề thẻ ★ dùng `--fs-h3-lg` (theo G-R3) | Không còn bằng H2 |
| S-R3 | S3 | Mobile: ảnh 3 thẻ nhỏ thành dải thấp 16:7 (đang 16:10) | S3 mobile giảm ~250px, vẫn giữ ảnh; không giấu nội dung |
| S-R4 | S3 | (Phương án khác cho S-R3) Mobile: 3 thẻ nhỏ thành hàng vuốt ngang, thẻ rộng 85%, ló thẻ sau | Giảm ~1.400px, nhưng phải vuốt mới thấy 2 thẻ sau. Không khuyến nghị cho portfolio xin việc |
| S-R5 | Hero + S3 | **Đề xuất sửa copy (Ngọc quyết):** sub S3 bỏ "Từ B2B đến B2C," → "Mỗi dự án đều bắt đầu từ insight khách hàng, rồi mới đến thông điệp và kênh triển khai." | Hero vừa nói B2B và B2C ngay phía trên |
| S-R6 | S3 | **Đề xuất sửa copy (Ngọc quyết):** link trên thẻ "Xem dự án" → "Xem chi tiết"; nút Hero giữ "Xem dự án" | Một nhãn một đích. Ngược với quy tắc "CTA thống nhất một nhãn" nếu coi hai chỗ là cùng CTA, nên để Ngọc chọn |

## 4. Định hướng cho section chưa dựng (để trang không đơn điệu)

| Thứ tự | Section | Hình dạng nội dung | Hướng bố cục | Nền | Hiệu ứng chính (1, chạy một lần) |
|---|---|---|---|---|---|
| 1 | Hero | Một khối chữ lớn | Chữ lớn căn trái | Trắng + quầng | Chuỗi vào trang |
| 2 | S3 | 1 nổi bật + 3 ngang cấp | Lưới thẻ có ảnh | Trắng | Đếm số |
| 3 | S4 Cách làm | 5 bước tuần tự | Đường nối ngang 5 bước, gạch `--sig` (1 trong 3 chỗ được dùng); **không dùng thẻ** | `--c-alt` | Đường nối vẽ dần |
| 4 | S5 Năng lực | 5 nhóm ngang cấp, mỗi nhóm có danh sách | Hàng hoặc tab theo màu N1–N5 (C-TAG); **không dùng lưới thẻ** để khác S3 | Trắng | Đổi tab / mở hàng (theo thao tác) |
| 5 | S7 Về tôi | 3 khối con | Trình bày kiểu bài viết hai cột, ảnh chân dung lớn | `--c-alt` | Ảnh hiện dần |
| 6 | S8 Liên hệ | Một lời mời | Chữ lớn Newsreader **căn giữa** (section căn giữa duy nhất), gợi lại Hero | Trắng | Không có hoặc rất nhẹ |

Hai section liền nhau không cùng pattern, không cùng nền (trừ Hero → S3 đều trắng, đã tách bằng quầng nền Hero).

## 5. Câu hỏi mở

| Mã | Câu hỏi | Khuyến nghị |
|---|---|---|
| Q-R1 | Nền xen kẽ S4 + S7 (G-R1)? | Đồng ý |
| Q-R2 | H2 48px + thêm `--fs-h3-lg` 32px (G-R3)? | Đồng ý |
| Q-R3 | `--fs-small` 14 → 15px (G-R4)? | Đồng ý |
| Q-R4 | S3 mobile: ảnh dải thấp (S-R3) hay vuốt ngang (S-R4)? | S-R3 |
| Q-R5 | Sửa copy S-R5 (bỏ "Từ B2B đến B2C") và S-R6 ("Xem chi tiết")? | Đồng ý cả hai |
| Q-R6 | Nhãn nguồn 🟢 / 🔵 trên trang chủ: hiện số ở S3 không có nhãn; nhãn chỉ ở trang case. Giữ vậy? | Giữ (trang chủ gọn; số trên trang chủ đều là 🟢 của chính Ngọc theo case pool) |
| Q-F4 | (từ `phase-05d`) Số lặp giữa S3 / S4 / S5 (91 fanpage, 14 TTTM, 44 LP, 4 master layout) | Xem lại khi dựng S4, S5: mỗi số xuất hiện tối đa 2 lần trên trang chủ |

## 6. ĐÃ ÁP (18/12)

| Mục | Kết quả |
|---|---|
| G-R1 → G-R7 | Đã áp (chi tiết `phase-05c` mục 9). Khung giữ chỗ S4, S7 đã có nền `--c-alt` |
| S-R1 | Hero → H2 S3 ở 1440 còn ~140px (trước ~230) |
| S-R2 | Tiêu đề thẻ ★ 32px, H2 48px (mobile 24 / 30) |
| S-R3 | Mobile ảnh 3 thẻ nhỏ dải 16:7. S3 mobile chỉ ngắn ~50px vì chữ nhỏ lên 15px làm thêm dòng (3.005 → 2.954px) |
| S-R4 | Không áp (không khuyến nghị) |
| S-R5, S-R6 | Đã sửa copy (`phase-04-copy-vi.md`, có dòng lịch sử) |
| Q-R6 | Giữ: trang chủ không gắn nhãn 🟢/🔵 |
| Thêm | Tag: tag cuối + năm đi liền nhau (mobile không còn "2026" rơi dòng riêng). Sub S3 mobile dùng `text-wrap: pretty` (3 dòng `balance` để trống bên phải) |
| Kiểm tra | QA 6 cỡ × VI/EN: tổng lỗi 0; breaks 0; Hero vẫn vừa màn đầu ở mọi cỡ đã đo (trừ 320×568). Ảnh sau: `wireframe/moc-r/home-1440-sau.png`, `home-375-sau.png`, `moc-r-sau-sheet.jpg` |
