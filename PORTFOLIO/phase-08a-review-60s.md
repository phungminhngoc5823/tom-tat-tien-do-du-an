# Portfolio Website — PHASE 08a: REVIEW 60 GIÂY (L10, phần 1)

**Ngày:** 28/12/2026 · **Phiên bản:** v1.0 · **Trạng thái:** v1.1 — **Ngọc duyệt 3 sửa đổi (28/12)**; #2 ✅ #3 ✅ đã dựng, nút "Thử demo" Ngọc duyệt 28/12; #1 **chờ ảnh và số** (Ngọc chốt 28/12: không ẩn tạm, phát hành khi đủ). Sau khi duyệt và có đủ ảnh/số → build bản cuối + `phase-08-release-notes.md` (L10, phần 2).
**Cách đọc:** đóng vai nhà tuyển dụng vị trí Product / Brand / Growth / Strategy, có 60 giây: màn đầu trang chủ → cuộn nhanh 4 thẻ dự án → lướt Cách làm, Năng lực, Về tôi → mở 1–2 trang case, xem đầu trang và Kết quả. Bản dựng 28/12 (commit `4a0abf4`), máy tính 1440 và điện thoại 390.

## 1. Ba điều họ hiểu ngay
| # | Điều họ hiểu | Nhờ đâu trên trang |
|---|---|---|
| 1 | **Ai, đang làm gì, đang tìm việc.** Minh Ngọc, Product Marketing tại 1Office (B2B SaaS), trước đó brand communication cho Vincom Retail (B2C), đang tìm cơ hội mới | Hero: badge "Đang tìm cơ hội mới", chữ lớn "Marketing", dòng vai trò Product · Brand · Growth · Strategy, đoạn giới thiệu 2 câu; S8 lặp lại lời mời + nút email |
| 2 | **4 dự án thật, mỗi dự án có số.** Đọc được bài toán, vai trò và kết quả ngay trên thẻ, không cần mở | Thẻ S3: 8 trang live · 4 master layout / 91 fanpage · 14 TTTM / 1AI · AI Readiness · ICP Scoring / 358 lead L1 mỗi chiến dịch · 6 kênh |
| 3 | **Làm được cả chiến lược lẫn thực thi.** Quy trình 5 bước và năng lực đều gắn với dự án cụ thể | S4 (Mục tiêu → Research → Strategy → Execution → QA, mỗi bước có ví dụ có số) và ma trận S5 (5 nhóm × 4 dự án) |

## 2. Ba điều họ có thể bỏ lỡ
| # | Điều dễ bỏ lỡ | Vì sao |
|---|---|---|
| 1 | **Các demo bấm thử được** (3 demo case 3, demo Social automation case Vincom), điểm khác biệt rõ nhất của portfolio | Trên trang chủ demo chỉ là một dòng "Điểm nhấn". Muốn thử phải mở case, cuộn tới khối Đầu ra (case 3, khoảng 2.300px) hoặc bấm "Mở demo" (Vincom). Copy có nút phụ **"Thử demo →"** cho thẻ AI (mở case ngay tại demo), nhưng nút này **chưa dựng** (`du-an.html`: "hoãn") |
| 2 | **Ba chỗ còn trống** làm trang trông chưa xong | S7 Về tôi: **khung ảnh trống** màu pastel ở trang chủ (không phải ảnh trùng Hero như `phase-07` ghi trước đó). Case 1: thẻ "Conversion sau go-live · CHỜ". Case 4: ô chờ ảnh LP Luật Lao động có chữ kỹ thuật "2880 × 1800 px…" |
| 3 | **Số case 1 đọc lệch nhau** giữa trang chủ và trang case | Thẻ trang chủ: "8 trang live · **10 trang** trong ~5 tuần". Đầu trang case: "8 trang go-live · **10 bản demo** trong ~5 tuần". Người đọc nhanh dễ hiểu là 10 trang đã live. Cả hai câu đều có trong copy (dòng 11/64 và 182) → **conflict trong copy**, cần Ngọc chọn một cách viết |

Ghi nhận thêm, không ưu tiên: không có nút tải CV (đã chốt trong copy); số năm kinh nghiệm chỉ thấy ở mục Kinh nghiệm cuối S7. Ảnh thẻ AI ở trang chủ là báo cáo AI Readiness + ICP guideline, trong khi copy ghi "khung chatbot 1AI đang chạy hội thoại mẫu".

## 3. Ba sửa đổi ưu tiên
| # | Sửa gì | Phạm vi | Cần Ngọc |
|---|---|---|---|
| 1 | **Lấp 3 chỗ trống trước khi gửi link:** ảnh S7, số Conversion case 1, ảnh LP Luật Lao động case 4 | `ve-toi`, `case1-ket-qua`, `case4-dau-ra` | Gửi ảnh và số (đang chờ). Nếu chưa có trước ngày gửi: cho em ẩn tạm từng chỗ (ẩn thẻ CHỜ, ẩn ô chờ ảnh; khung ảnh S7 dùng tạm ảnh Hero) |
| 2 | **Dựng nút "Thử demo →" theo copy** cho thẻ AI ở trang chủ: mở trang case 3 ngay tại khối demo | `du-an` (+ đích `case3-dau-ra` đã có anchor `#dau-ra`); nhãn đã có trong copy, không thêm chữ | Duyệt dựng. Tuỳ chọn: thêm nút tương tự cho thẻ Vincom (mở demo Social automation); cần thêm vào copy |
| 3 | **Thống nhất số case 1** | Copy thẻ S3 (dòng 11, 64) hoặc copy K1 case 1 (dòng 182) | Chọn: **(a)** thẻ trang chủ đổi thành "10 bản demo trong ~5 tuần" (khớp trang case, em khuyến nghị) · (b) giữ như hiện tại |

## 4. Bước tiếp theo
Ngọc duyệt 3 sửa đổi → em làm #2, #3 (và #1 khi có ảnh/số hoặc khi Ngọc cho ẩn tạm) → chạy lại qa/breaks → build bản cuối → `phase-08-release-notes.md` (phiên bản, thay đổi, việc còn lại, cách thêm case mới) + chốt nơi đặt web (N-6).

## 5. Đã làm sau khi duyệt (28/12)
| # | Kết quả |
|---|---|
| 1 | ⏳ Chờ ảnh S7, số Conversion case 1, ảnh LP Luật Lao động case 4. Trước ngày gửi link chưa có thì ẩn tạm (thẻ CHỜ, ô chờ ảnh) + khung S7 dùng tạm ảnh Hero |
| 2 | ✅ Thẻ AI có nút phụ **"Thử demo →"** / "Try the demo →" cạnh "Xem chi tiết" (`du-an.html|css`), link `/case/ai-sales-marketing#dau-ra`. `case-panel.js`: link có `#mục` → panel mở case và cuộn tới mục; mở lại cùng case bằng "Xem chi tiết" → về đầu trang; URL `case/ai-sales-marketing/#dau-ra`, Back/Forward giữ mục. Đã thử: máy tính 1440 + điện thoại 390, EN, mở thẳng URL, bản xuất một file; console 0 |
| 3 | ✅ Thẻ S3 case 1: "10 trang trong ~5 tuần" → **"10 bản demo trong ~5 tuần"** (copy VI dòng 64 + nhật ký, EN dòng 59, `du-an.html`, `en-dict.tsv`) |

QA sau sửa: trang chủ qa 0 / breaks 0; case 3 qa 0 / breaks 0. Bản xuất `export/portfolio-standalone-20261228.html` đã làm lại.
