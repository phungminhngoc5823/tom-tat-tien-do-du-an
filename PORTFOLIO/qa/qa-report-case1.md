# QA report · dist/case/landing-page-1office/index.html
**Chạy:** 22/12/2026 08:39 · cỡ 1440,1280,1024,768,375,320 · ngôn ngữ vi,en

| Ngôn ngữ | Cỡ | Tràn ngang | Anchor hỏng | Ảnh thiếu alt | id trùng | H1 | Nhảy cấp heading | Tương phản thấp | Vùng chạm < 24px |
|---|---|---|---|---|---|---|---|---|---|
| vi | 1440 | ✅ | ✅ | ✅ | ✅ | 1 | ✅ | ✅ | ✅ |
| vi | 1280 | ✅ | ✅ | ✅ | ✅ | 1 | ✅ | ✅ | ✅ |
| vi | 1024 | ✅ | ✅ | ✅ | ✅ | 1 | ✅ | ✅ | ✅ |
| vi | 768 | ✅ | ✅ | ✅ | ✅ | 1 | ✅ | ✅ | ✅ |
| vi | 375 | ✅ | ✅ | ✅ | ✅ | 1 | ✅ | ✅ | ✅ |
| vi | 320 | ✅ | ✅ | ✅ | ✅ | 1 | ✅ | ✅ | ✅ |
| en | 1440 | ✅ | ✅ | ✅ | ✅ | 1 | ✅ | ✅ | ✅ |
| en | 1280 | ✅ | ✅ | ✅ | ✅ | 1 | ✅ | ✅ | ✅ |
| en | 1024 | ✅ | ✅ | ✅ | ✅ | 1 | ✅ | ✅ | ✅ |
| en | 768 | ✅ | ✅ | ✅ | ✅ | 1 | ✅ | ✅ | ✅ |
| en | 375 | ✅ | ✅ | ✅ | ✅ | 1 | ✅ | ✅ | ✅ |
| en | 320 | ✅ | ✅ | ✅ | ✅ | 1 | ✅ | ✅ | ✅ |

## Console
✅ Không có lỗi / cảnh báo

## Tương tác
| Kiểm tra | Kết quả |
|---|---|
| Bấm EN → <html lang="en">, lưu pf_lang=en, URL có ?lang=en | ✅ |
| Thiếu bản EN → giữ chữ VI, gắn lang="vi" cho phần tử | ✅ |
| Tải lại không tham số → nhớ EN từ localStorage | ✅ |
| Bấm VI → <html lang="vi">, URL bỏ ?lang | ✅ |
| Trang case · link menu, tên, nút Liên hệ trỏ về trang chủ (../../index.html#…) | ✅ |
| Trang case · header có bóng khi đã cuộn | ✅ |
| Trang case · bấm "Dự án" ở menu → về trang chủ, tới #du-an | ✅ |
| 375: bấm nút menu → mở ngăn kéo, aria-expanded=true, focus vào link đầu | ✅ |
| 375: Esc → đóng ngăn kéo, focus về nút menu | ✅ |
| Case 1 Ba nhóm trang · 375: tab Solution → 6 thẻ trên 1 dải vuốt ngang (cuộn được), 6 chấm vị trí aria-hidden, trang không tràn ngang | ✅ |
| Case 1 Ba nhóm trang · 375: vuốt tới thẻ 3 → chấm thứ 3 sáng | ✅ |
| Case 1 C5 Cách làm · 375: 5 bước 1 cột, nút Đầu ra nằm dưới nút bước, ảnh 2 cột (bước 03: ảnh đầu chiếm cả hàng), không có vòng lặp, trang không tràn ngang | ✅ |
| Case 1 C9 Điều hướng · 375: thẻ 1 cột (vùng ảnh bìa nằm trên phần chữ, cùng bề ngang), nút email nằm dưới thẻ, trang không tràn ngang | ✅ |
| Case 1 C7 Đầu ra · 375: 3 nút trang cùng hàng (nhãn nhóm ẩn), điện thoại nằm bên phải khung desktop, dải phong cách 2 cột, trang không tràn ngang | ✅ |
| Case 1 Deep dive · 375: bảng 1 cột, thứ tự trang ① → ② → ③ (đầu cột trên 2 ô của trang đó), nhãn trường hiện trong ô, cột nhãn ẩn, trang không tràn ngang | ✅ |
| Hiệu ứng vào trang chạy xong ≤ 5s: nội dung hiện đủ, không còn chữ tách ký tự | ✅ |
| Giảm chuyển động → transition ≈ 0, cuộn không mượt | ✅ |
| Giảm chuyển động → không chạy hiệu ứng vào trang, mọi nội dung hiện ngay (opacity 1) | ✅ |
| Case 1 C1 · giảm chuyển động → không gắn data-anim/is-fx, ảnh desktop + mobile + lưới hiện sẵn (opacity 1, không dịch) | ✅ |
| Case 1 C2 · giảm chuyển động → không gắn data-anim/is-fx, 3 số hiện số cuối (11 · 4 · 8) | ✅ |
| Case 1 C3 + C4 · giảm chuyển động → không gắn data-anim/is-fx, 3 ô Bài toán hiện sẵn (opacity 1, không dịch) | ✅ |
| Case 1 Ba nhóm trang · giảm chuyển động → không gắn data-anim/is-fx, thẻ hiện sẵn (opacity 1, không dịch) | ✅ |
| Case 1 C5 Cách làm · giảm chuyển động → không gắn data-anim/is-fx, trục tô đủ, nút + Đầu ra hiện sẵn (opacity 1, không dịch) | ✅ |
| Case 1 C9 Điều hướng · giảm chuyển động → không gắn data-anim/is-fx, 3 bìa xoè sẵn (bìa trái và phải nghiêng) | ✅ |
| Case 1 C7 Đầu ra · giảm chuyển động → không gắn data-anim/is-fx, khung desktop đứng ở đầu trang (scrollTop 0) | ✅ |
| Case 1 Deep dive · giảm chuyển động → không gắn data-anim/is-fx, ảnh đầu cột hiện sẵn (opacity 1, không dịch), đường kẻ đủ | ✅ |
| Case 1 C1 · 1 H1 đúng copy; 2 tag N2 + N1; sub; 1 nút viền "Xem 1CRM ↗"; link "Dự án" về trang chủ #du-an; 2 ảnh có alt, ảnh nhúng sẵn (data:) | ✅ |
| Case 1 C1 · lưới thông số 5 ô, mỗi ô 1 icon sprite; 1440: nằm trên 1 hàng; "Phối hợp" / "Công cụ" là nhãn nhỏ | ✅ |
| Case 1 C1 · tải trang → ảnh + lưới nhích lên một lần, kết thúc: hiện đủ, không dịch (data-anim="done") | ✅ |
| Case 1 C2 · H2 "Bối cảnh dự án"; 2 đoạn cùng cỡ chữ; 3 thẻ số (thẻ 11 trải cả hàng); chấm Live aria-hidden; trước khi cuộn tới: số = 0 | ✅ |
| Case 1 C2 · cuộn tới → 3 số đếm lên một lần, dừng đúng số cuối (11 · 4 · 8) | ✅ |
| Case 1 C3 + C4 · H2 "Bài toán" + "Vai trò"; 3 ô (ô 3 có nhãn "Outcome kỳ vọng"); 1440: 3 ô 1 hàng, ô 2 hẹp nhất; 6 nhãn Phụ trách; 2 dòng Phối hợp | ✅ |
| Case 1 C3 + C4 · cuộn tới → đường nối + 3 ô hiện một lần, kết thúc: hiện đủ, không dịch (data-anim="done") | ✅ |
| Case 1 Ba nhóm trang · H2 đúng copy; 3 tab (tablist, aria-controls khớp panel); chỉ panel 1 hiện; 11 thẻ, 9 ảnh nhúng sẵn (data:), 2 ô kẻ chéo; 1440: 3 thẻ Product trên 1 hàng; câu hỏi là h3 | ✅ |
| Case 1 Ba nhóm trang · phím → : chọn + focus tab Solution, panel Solution hiện (6 thẻ, 2 hàng), tab cũ tabindex -1 | ✅ |
| Case 1 Ba nhóm trang · phím End → tab AI & No-code; 2 thẻ căn giữa sân khấu (lệch ≤ 2px) | ✅ |
| Case 1 Ba nhóm trang · cuộn tới → thẻ hiện lần lượt một lần, kết thúc: hiện đủ, không dịch (data-anim="done") | ✅ |
| Case 1 C5 Cách làm · H2 "Cách làm"; 5 bước (h3 đúng copy), 5 chấm icon; 10 đầu ra: 9 ảnh nhúng sẵn (data:) có alt, 1 ô chờ ảnh (báo cáo QA); 1440: nút bước và Đầu ra cùng hàng; vòng lặp nằm giữa chấm 04 và 05 | ✅ |
| Case 1 C5 Cách làm · cuộn tới → trục tô màu + bước hiện lần lượt một lần, kết thúc: hiện đủ, không dịch (data-anim="done") | ✅ |
| Case 1 C5 Cách làm · bấm ảnh "pain point map" → khung phóng to mở (modal), ảnh lớn rộng hơn ảnh thu nhỏ, chú thích = alt | ✅ |
| Case 1 C5 Cách làm · Esc → đóng khung, focus về ảnh vừa bấm | ✅ |
| Case 1 C9 Điều hướng · thẻ là <a> tới /case/ebook-lead-generation, tên đọc được (aria-labelledby: "Dự án tiếp" + tên), heading cấp 2 "Ebook lead generation B2B"; 2 tag (Growth & Analytics · Product Marketing), câu mục tiêu đúng copy; nút "Gửi email cho tôi" mailto; 1440: chữ trái, ảnh bìa phải cùng hàng | ✅ |
| Case 1 C9 Điều hướng · cuộn tới → 3 bìa xoè ra một lần (is-fx + data-anim="done", bìa trái và phải nghiêng ngược nhau) | ✅ |
| Case 1 C7 Đầu ra · H2 "Sản phẩm đầu ra"; tablist dọc 3 tab (1WORK · CEO / Chủ DN · Sản xuất, đều Live), 1 panel hiện; 6 ảnh trang nhúng sẵn (data:); không còn câu "Mỗi nhóm"; Nhân sự số: h3, câu chú thích đúng copy, 4 vai trò, 4 nút phong cách (3D đang chọn), 4 ảnh nhóm + 4 ảnh nhỏ nhúng sẵn | ✅ |
| Case 1 C7 Đầu ra · cuộn tới → khung desktop tự cuộn hết trang một lần (data-anim="done", scrollTop chạm đáy); điện thoại đứng yên (không có vùng cuộn) | ✅ |
| Case 1 C7 Đầu ra · mũi tên xuống → tab CEO / Chủ DN được chọn + focus, panel CEO hiện, panel 1WORK ẩn | ✅ |
| Case 1 C7 Đầu ra · bấm "Line art nền tối" → nút được chọn, ảnh nhóm tương ứng hiện (opacity 1), các ảnh khác ẩn, nền khối chuyển màu mực | ✅ |
| Case 1 Deep dive · H2 "Deep dive"; <table> 3 cột trang (th scope=col, tiêu đề đúng copy) × 2 hàng (th scope=row Bài toán · Positioning), 6 ô; 3 ảnh nhúng sẵn (data:); 1440: 3 đầu cột cùng hàng, ô cùng hàng thẳng nhau; "all-in-one" không tách dòng | ✅ |
| Case 1 Deep dive · cuộn tới → ảnh nhô lên + đường kẻ chạy một lần, kết thúc: ảnh hiện đủ, kẻ đủ (data-anim="done") | ✅ |

**Tổng lỗi: 0**

Ghi chú: H1 = 0 là bình thường khi Hero chưa dựng. Ảnh màn đầu: `qa/shots/`.
