# QA report · dist/index.html
**Chạy:** 26/12/2026 07:19 · cỡ 1440,1280,1024,768,375,320 · ngôn ngữ vi,en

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
| Bấm menu "Năng lực" → section không bị header che | ✅ |
| Header có bóng khi đã cuộn | ✅ |
| Menu đánh dấu section đang xem (aria-current) | ✅ |
| 375: bấm nút menu → mở ngăn kéo, aria-expanded=true, focus vào link đầu | ✅ |
| 375: Esc → đóng ngăn kéo, focus về nút menu | ✅ |
| Hiệu ứng vào trang chạy xong ≤ 5s: nội dung hiện đủ, không còn chữ tách ký tự | ✅ |
| Giảm chuyển động → transition ≈ 0, cuộn không mượt | ✅ |
| Giảm chuyển động → không chạy hiệu ứng vào trang, mọi nội dung hiện ngay (opacity 1) | ✅ |
| S3 · giảm chuyển động → số dự án ★ hiện số cuối, không gắn data-anim | ✅ |
| S4 · giảm chuyển động → không gắn data-anim/is-fx, 5 thẻ rõ (không mờ), đường nối + vòng lặp vẽ sẵn, thẻ 05 viền chữ ký | ✅ |
| S5 · giảm chuyển động → không gắn data-anim/is-fx, 10 chấm hiện sẵn (opacity 1) | ✅ |
| S7 · giảm chuyển động → không gắn data-anim/is-fx, thẻ ảnh hiện sẵn (opacity 1, không dịch) | ✅ |
| S8 · giảm chuyển động → không gắn data-anim/is-fx, lá thư nằm sẵn (không dịch dọc) | ✅ |
| S3 · 4 thẻ, mỗi thẻ có link "Xem dự án" tới /case/{slug} và link phủ cả thẻ | ✅ |
| S3 · bấm vào ảnh thẻ ★ → điểm bấm thuộc link case | ✅ |
| S3 · cuộn tới dự án ★ → số đếm lên một lần, dừng đúng số cuối (8 · 10 · 4) | ✅ |
| S4 · 5 bước <ol>, mỗi bước có nhãn Bước + h3 + Ví dụ; trước khi cuộn tới: đang chờ (thẻ mờ) | ✅ |
| S4 · cuộn tới → 5 thẻ sáng lần lượt, chấm chạy hết vòng, kết thúc: không thẻ mờ, chấm ẩn, thẻ 05 viền chữ ký (data-anim="done") | ✅ |
| S5 · bảng 5 hàng × 4 cột dự án; mỗi hàng: tag N + h3 + 3 việc tiêu biểu + 2 chấm; 4 đầu cột link /case/{slug} theo thứ tự LP 1Office · Vincom · AI · Lead gen; trước khi cuộn tới: chấm ẩn | ✅ |
| S5 · cuộn tới → chấm nở lần lượt từng hàng, kết thúc: 10 chấm hiện đủ (data-anim="done") | ✅ |
| S5 · rê vào cột "Vincom Retail" → soi cột: 3 hàng N3/N4/N5 sáng, N1/N2 mờ | ✅ |
| S5 · rê vào hàng N2 → soi hàng; rời bảng → bỏ soi | ✅ |
| S7 · khung hồ sơ: H2 + sub; cột trái ảnh + tên + Học vấn + 3 chứng chỉ; cột phải giới thiệu + 4 nguyên tắc + 3 kinh nghiệm; trước khi cuộn tới: ảnh ẩn | ✅ |
| S7 · cuộn tới → thẻ ảnh trượt lên + xoay về một lần, kết thúc: ảnh hiện, không dịch (data-anim="done") | ✅ |
| S8 · lá thư: H2 + sub + 1 nút mailto, không accordion; tem và phong bì aria-hidden; trước khi cuộn tới: lá thư nằm trong phong bì (dịch 150px) | ✅ |
| S8 · cuộn tới → lá thư trượt lên khỏi phong bì một lần, kết thúc: không dịch, nút bấm được (không bị nắp phong bì che) | ✅ |

**Tổng lỗi: 0**

Ghi chú: H1 = 0 là bình thường khi Hero chưa dựng. Ảnh màn đầu: `qa/shots/`.
