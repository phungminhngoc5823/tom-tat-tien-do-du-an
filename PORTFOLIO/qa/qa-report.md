# QA report · dist/case/vincom-retail/index.html
**Chạy:** 28/12/2026 02:10 · cỡ 1440,1280,1024,768,375,320 · ngôn ngữ vi,en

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
| Hiệu ứng vào trang chạy xong ≤ 5s: nội dung hiện đủ, không còn chữ tách ký tự | ✅ |
| Giảm chuyển động → transition ≈ 0, cuộn không mượt | ✅ |
| Giảm chuyển động → không chạy hiệu ứng vào trang, mọi nội dung hiện ngay (opacity 1) | ✅ |
| Case Vincom K5 · giảm chuyển động → không gắn is-fx, 3 bài học hiện sẵn (opacity 1, không dịch) | ✅ |
| Case Vincom K1 · H1 đúng copy; 5 ô thông số; 3 thẻ số (91 · 5 · 14), không chấm 🟢; 3 ảnh kênh có alt | ✅ |
| Case Vincom K2 · 2 cột cùng hàng @1440; 3 ý Bài toán (ý 2 kết thúc ".", ý 3 bắt đầu "Campaign"); 4 ý Tôi phụ trách; dòng Phối hợp | ✅ |
| Case Vincom K3 · 3 mảng + ④ mở rộng; tab 3 luồng Make.com: bấm luồng 2 → hiện ảnh 2; phím → sang luồng 3 | ✅ |
| Case Vincom K4 · 2 dải: dọc 9 ảnh (có Zalo OA đã che), ngang 13 ảnh, trong mỗi dải mọi khung cùng cỡ; 4 mảng chú giải; nút › cuộn dải; bấm ảnh mở hộp thoại có alt; Esc đóng, focus về ảnh | ✅ |
| Case Vincom K6 · dự án tiếp = Ứng dụng AI cho Sales & Marketing; dải 4 dự án, 02 "Đang xem" (aria-current) | ✅ |

**Tổng lỗi: 0**

Ghi chú: H1 = 0 là bình thường khi Hero chưa dựng. Ảnh màn đầu: `qa/shots/`.
