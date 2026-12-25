# QA report · dist/case/landing-page-1office/index.html
**Chạy:** 25/12/2026 03:33 · cỡ 1440,1280,1024,768,375,320 · ngôn ngữ vi,en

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
| Case 1 Ba nhóm ★ · 375: ngăn 1CRM đang mở, vuốt tới thẻ 1SIGN → ngăn đổi sang 1SIGN; ngăn nằm dưới dải vuốt; trang không tràn ngang | ✅ |
| Case 1 C9 Điều hướng · 375: thẻ 1 cột (vùng ảnh bìa nằm trên phần chữ, cùng bề ngang), nút email nằm dưới thẻ, trang không tràn ngang | ✅ |
| Case 1 C7 Đầu ra · 375: 3 nút trang cùng hàng (nhãn nhóm ẩn), điện thoại nằm bên phải khung desktop, dải phong cách 2 cột, trang không tràn ngang | ✅ |
| Hiệu ứng vào trang chạy xong ≤ 5s: nội dung hiện đủ, không còn chữ tách ký tự | ✅ |
| Giảm chuyển động → transition ≈ 0, cuộn không mượt | ✅ |
| Giảm chuyển động → không chạy hiệu ứng vào trang, mọi nội dung hiện ngay (opacity 1) | ✅ |
| Case 1 C1 · giảm chuyển động → không gắn data-anim/is-fx, ảnh desktop + mobile + lưới hiện sẵn (opacity 1, không dịch) | ✅ |
| Case 1 Ba nhóm trang · giảm chuyển động → không gắn data-anim/is-fx, thẻ hiện sẵn (opacity 1, không dịch) | ✅ |
| Case 1 K3 · giảm chuyển động → không gắn data-anim/is-fx, 3 thẻ hiện sẵn (opacity 1, không dịch) | ✅ |
| Case 1 K5 · giảm chuyển động → không gắn data-anim/is-fx, số 1CRM = 86 sẵn, thẻ hiện sẵn | ✅ |
| Case 1 C9 Điều hướng · giảm chuyển động → không gắn data-anim/is-fx, ảnh dự án tiếp hiện sẵn (opacity 1) | ✅ |
| Case 1 C7 Đầu ra · giảm chuyển động → không gắn data-anim/is-fx, khung desktop đứng ở đầu trang (scrollTop 0) | ✅ |
| Case 1 C1 · 1 H1 đúng copy; 2 tag N2 + N1; sub; 1 nút viền "Xem 1CRM ↗"; link "Dự án" về trang chủ #du-an; 2 ảnh có alt, ảnh nhúng sẵn (data:) | ✅ |
| Case 1 K1 · lưới thông số 4 ô (bỏ Phối hợp, 25/12), mỗi ô 1 icon sprite; 1440: nằm trên 1 hàng; "Công cụ" là nhãn nhỏ | ✅ |
| Case 1 K1 · tag thêm B2B; nút Xem 1CRM link https://1office.vn/1crm tab mới; dải 3 thẻ số 11 · 4 · 8 (nhãn đúng copy v4.1) dưới lưới thông số, 1440: 1 hàng; chấm Live aria-hidden | ✅ |
| Case 1 C1 · tải trang → ảnh + lưới nhích lên một lần, kết thúc: hiện đủ, không dịch (data-anim="done") | ✅ |
| Case 1 Ba nhóm trang · tiêu đề h3 (phần tiếp của K3), không câu dẫn; 3 tab (tablist, aria-controls khớp panel); chỉ panel 1 hiện; 11 thẻ, 9 ảnh nhúng sẵn (data:), 2 ô kẻ chéo; 1440: 3 thẻ Product trên 1 hàng; câu hỏi là h3 | ✅ |
| Case 1 Ba nhóm trang · phím → : chọn + focus tab Solution, panel Solution hiện (6 thẻ, 2 hàng), tab cũ tabindex -1 | ✅ |
| Case 1 Ba nhóm trang · phím End → tab AI & No-code; 2 thẻ căn giữa sân khấu (lệch ≤ 2px) | ✅ |
| Case 1 Ba nhóm ★ (X1) · Product: 1CRM + 1SIGN có ★ và nút "Bài toán → Cách định vị"; mặc định mở 1CRM (aria-expanded, ngăn dưới lưới hiện, chữ đúng copy); 1SIGN key message rút gọn; 1440: 3 thẻ cùng rộng, 1 hàng | ✅ |
| Case 1 Ba nhóm ★ (X1) · bấm nút 1SIGN → ngăn 1SIGN mở (EQuest, Tasco), ngăn 1CRM đóng, chỉ 1 thẻ viền chọn; thẻ không đổi cỡ | ✅ |
| Case 1 Ba nhóm ★ (X1) · bấm lại → đóng, không ngăn nào mở trong tab Product; tab Solution mặc định mở SME | ✅ |
| Case 1 Ba nhóm trang · cuộn tới → thẻ hiện lần lượt một lần, kết thúc: hiện đủ, không dịch (data-anim="done") | ✅ |
| Case 1 K2 · H2 "Bài toán & vai trò"; 1 đoạn đúng copy v4.1 (không còn "Outcome kỳ vọng"); 6 nhãn Tôi phụ trách; 2 dòng Phối hợp; nền alt; 1440: 2 cột | ✅ |
| Case 1 K3 · H2 "Cách tiếp cận" + h3 "Từ benchmark đến từng trang"; 3 bước, chữ đậm đúng copy; 3 ảnh nhúng sẵn có alt; 3 viên claim (có nguồn · cần xác nhận · lược bỏ); 1440: 3 thẻ 1 hàng, cùng rộng | ✅ |
| Case 1 K3 · cuộn tới → 3 thẻ hiện lần lượt một lần, kết thúc: hiện đủ, không dịch (data-anim="done") | ✅ |
| Case 1 K3 · bấm ảnh decision log → khung phóng to (modal), ảnh lớn rộng hơn ảnh nhỏ, chú thích = alt | ✅ |
| Case 1 K3 · Esc → đóng khung, focus về ảnh vừa bấm | ✅ |
| Case 1 K5 · H2 "Kết quả & bài học"; 3 kết quả theo trang (1CRM · 1SIGN · SME, mỗi trang 1 chấm Đo được có aria-label) + ô Conversion sau go-live "CHỜ"; 3 bài học (h3 đúng copy); không lặp 3 số K1 | ✅ |
| Case 1 K5 · cuộn tới → thẻ hiện lần lượt, số 1CRM đếm 77 → 86 một lần; kết thúc: 86, aria-label "77 → 86/100" | ✅ |
| Case 1 C9 Điều hướng · thẻ là <a> tới /case/vincom-retail, tên đọc được (aria-labelledby: "Dự án tiếp" + tên), heading cấp 2 "Truyền thông Vincom Retail"; 2 tag (Brand & CX · Marketing Ops), câu bài toán đúng copy v4.1; nút "Gửi email cho tôi" mailto; 1440: chữ trái, ảnh bìa phải cùng hàng | ✅ |
| Case 1 C9 Điều hướng · cuộn tới → ảnh dự án tiếp trượt vào một lần (is-fx + data-anim="done", ảnh hiện đủ) | ✅ |
| Case 1 K4 Đầu ra · tiêu đề "Đầu ra"; thứ tự phong cách: line art · line art nền tối · 2D · 3D; nền alt | ✅ |
| Case 1 K4 Đầu ra · H2 "Đầu ra"; tablist dọc 3 tab (1WORK · CEO / Chủ DN · Sản xuất, đều Live), 1 panel hiện; 6 ảnh trang nhúng sẵn (data:); không còn câu "Mỗi nhóm"; Nhân sự số: h3, câu chú thích đúng copy, 4 vai trò, 4 nút phong cách (3D đang chọn), 4 ảnh nhóm + 4 ảnh nhỏ nhúng sẵn | ✅ |
| Case 1 C7 Đầu ra · cuộn tới → khung desktop tự cuộn hết trang một lần (data-anim="done", scrollTop chạm đáy); điện thoại đứng yên (không có vùng cuộn) | ✅ |
| Case 1 C7 Đầu ra · mũi tên xuống → tab CEO / Chủ DN được chọn + focus, panel CEO hiện, panel 1WORK ẩn | ✅ |
| Case 1 C7 Đầu ra · bấm "Line art nền tối" → nút được chọn, ảnh nhóm tương ứng hiện (opacity 1), các ảnh khác ẩn, nền khối chuyển màu mực | ✅ |

**Tổng lỗi: 0**

Ghi chú: H1 = 0 là bình thường khi Hero chưa dựng. Ảnh màn đầu: `qa/shots/`.
