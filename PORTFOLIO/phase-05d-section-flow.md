# Portfolio Website — PHASE 05d: RÀ SOÁT SECTION FLOW

**Ngày:** 18/12/2026 · **Phiên bản:** v0.4 (thay v0.3) · **Trạng thái:** Q-F1 → Q-F3 đã chốt; Q-F4 để đến Mốc R; E-S3 đã duyệt có chỉnh (mục 7), đã ghi vào `phase-04-copy-vi.md`
**Lý do:** Ngọc (18/12): "khái quát lại toàn bộ section flow và đánh giá mức hợp lý; phần chi tiết sẽ dẫn ra trang riêng, pop up hay hiển thị luôn ở trang này?"
**Nguồn:** `phase-04-copy-vi.md` (số từ đếm trên bản copy), cấu trúc đã chốt ở `CLAUDE.md`. Không sửa copy; điểm cần sửa ghi "Đề xuất sửa copy".

## 1. Flow hiện tại

| # | Section | Trả lời câu hỏi của người tuyển dụng | Nội dung chính | Số từ |
|---|---|---|---|---|
| S1 | Hero | Bạn là ai, làm mảng gì? | Marketing · Product · Brand · Growth · Strategy, 1 đoạn giới thiệu, nút Xem dự án | ~110 |
| S3 | Dự án | Bạn đã làm được gì? | 4 dự án: tag, tên, Mục tiêu, Kết quả, nút Xem dự án (Phạm vi đã bỏ khỏi trang chủ, D-F3) | ~410 → ~330 |
| S4 | Cách làm | Bạn làm việc theo cách nào? | 5 bước, mỗi bước 1 câu + 1 ví dụ | ~210 |
| S5 | Năng lực | Bạn hợp với vị trí nào? | 5 nhóm năng lực N1–N5, ví dụ, dự án liên quan; công cụ | ~280 |
| S7 | Về tôi | Bạn là người thế nào? | Giới thiệu, 4 nguyên tắc làm việc, kinh nghiệm & học vấn, chứng chỉ | ~210 |
| S8 | Liên hệ | Liên hệ thế nào? | Đang tìm cơ hội, nút email, ghi chú về số liệu | ~90 |
| Case ×4 | `/case/{slug}` | Kể kỹ một dự án | C1 Mở đầu → C2 Tóm tắt → C3 Bối cảnh → C4 Vai trò → C5 Cách làm → Deep dive / Sản phẩm → C8 Kết quả & bài học → C9 Điều hướng | 740–1.510 mỗi trang |

Trang chủ ~1.370 từ; 4 trang case ~3.870 từ.

## 2. Đánh giá

**Hợp lý**
- **Thứ tự bằng chứng trước, con người sau:** ai → làm được gì → làm thế nào → hợp vị trí nào → là người thế nào → liên hệ. Người tuyển dụng thấy dự án ngay sau màn đầu.
- **Hướng C (cầu nối Product–Brand–Growth qua cách làm việc)** có xương sống: S4 nêu 5 bước, mỗi trang case dùng lại đúng 5 bước ở C5. Đây là sợi chỉ xuyên trang chủ → case.
- **S5 nối năng lực với dự án:** người tuyển dụng cho vị trí Brand hay Growth tìm được dự án liên quan.
- **Trang case đủ dày** (bối cảnh, vai trò, deep dive, bài học) để trang chủ chỉ cần tóm tắt.

**Chỗ cấn**
1. **S3 đang làm hai việc.** Thẻ trang chủ có Mục tiêu + Phạm vi + Kết quả, trong khi trang case đã nói lại đầy đủ (C1 sub, C3 Bối cảnh, C4 Vai trò). Vì vậy S3 nặng chữ, và mọi phương án layout đều phải "giấu bớt". Đây là gốc của cảm giác "nhiều chữ" và "chưa đẹp", không phải do bố cục.
2. **Số liệu lặp lại 2–3 lần trên trang chủ:** 91 fanpage (S3, S4, S5) · 44 landing page (S4, S5) · 14 TTTM (S3, S5) · 4 master layout (S3, S4). Mỗi lần ở một góc khác nhau nên chấp nhận được, nhưng đọc liền dễ thấy lặp.
3. **Ba section "trừu tượng" liền nhau** (S4 quy trình → S5 năng lực → S7 nguyên tắc làm việc) sau một S3 dày: nửa dưới trang dễ đều, ít hình. Cần đổi nhịp thị giác (S4 dạng sơ đồ, S5 dạng lưới màu N1–N5, S7 có ảnh chân dung).
4. **Tách S3 thành 4 section** sẽ làm trang chủ dài thêm ~2.300px và lặp vai trò của trang case.

## 3. Chi tiết dự án hiển thị ở đâu

| Cách | Hợp với | Với portfolio này |
|---|---|---|
| **Trang riêng `/case/{slug}`** ⭐ | Nội dung dài, có bảng, ảnh, deep dive | Hợp: mỗi case 740–1.510 từ. Có link riêng gửi thẳng cho nhà tuyển dụng (ví dụ ứng tuyển Growth → gửi link case Ebook), nút quay lại của trình duyệt hoạt động, in được, thanh tiến độ đọc `--sig` đã dự kiến cho trang case. C9 Điều hướng dẫn sang dự án kế tiếp |
| Pop up (modal) | Nội dung ngắn (< 150 từ), xem nhanh rồi đóng | Không hợp: đọc 1.500 từ trong khung nổi, cuộn lồng nhau; trên điện thoại pop up thực chất là một trang nhưng không có link riêng; khó làm đúng a11y (giữ focus, Esc, nút quay lại) |
| Mở rộng ngay trên trang chủ | Vài dòng bổ sung | Không hợp: trang chủ thành ~5.000 từ, mất khả năng lướt; ngược với góp ý "nhiều chữ" |

**Khuyến nghị: giữ trang riêng** (đúng cấu trúc đã chốt). Trang chủ chỉ cần làm người đọc muốn bấm.

## 4. Đề xuất cho S3 khi chi tiết nằm ở trang case

- **S3 là một section** (không tách 4), nhiệm vụ duy nhất: giúp người đọc chọn dự án để bấm.
- Mỗi dự án: **ảnh** (dùng bộ ảnh tạm của phương án tách 4 section, thay bằng ảnh thật sau) · tag · tên · **Kết quả** · nút Xem dự án. Dự án ★ lớn hơn (1 lớn + 3 nhỏ).
- **Đề xuất sửa copy (chờ Ngọc):** bỏ dòng **Phạm vi** khỏi thẻ trang chủ (nội dung này đã có ở trang case, C4 Vai trò). Giữ hay bỏ **Mục tiêu** do Ngọc quyết; nếu giữ, Mục tiêu là câu dẫn duy nhất của thẻ. S3 giảm từ ~410 còn ~200–250 từ, không cần gập/mở.

## 5. Quyết định đã chốt (18/12)

| Mã | Quyết định |
|---|---|
| D-F1 | Chi tiết dự án ở **trang riêng** `/case/{slug}` (4 trang). Không pop up, không mở rộng tại chỗ trên trang chủ |
| D-F2 | S3 là **một section**: 1 thẻ lớn (dự án ★, chữ trái, ảnh phải) + 3 thẻ có ảnh. Cả thẻ bấm được, dẫn tới trang case. Không tách 4 section |
| D-F3 | Sửa copy: bỏ dòng **Phạm vi** khỏi 4 thẻ S3 trên trang chủ, giữ Mục tiêu và Kết quả. Phạm vi vẫn có ở trang case (C4 Vai trò). Đã áp vào `phase-04-copy-vi.md` |

## 6. Câu hỏi mở (Q-F1 → Q-F3 đã chốt thành D-F1 → D-F3)

| Mã | Câu hỏi | Khuyến nghị |
|---|---|---|
| Q-F1 | Chi tiết dự án: trang riêng, pop up hay mở rộng trên trang chủ? | Trang riêng `/case/{slug}` |
| Q-F2 | S3: một section thẻ có ảnh, hay tách 4 section? | Một section, thẻ có ảnh (1 lớn + 3 nhỏ) |
| Q-F3 | Đề xuất sửa copy: bỏ Phạm vi (và có thể Mục tiêu) khỏi thẻ S3 trang chủ? | Bỏ Phạm vi, giữ Mục tiêu |
| Q-F4 | Số liệu lặp giữa S3/S4/S5: giữ hay rút bớt ở S4/S5? | Giữ tạm, xem lại ở Mốc R khi đã dựng đủ trang |

## 7. Đề xuất sửa copy S3 · ĐÃ DUYỆT CÓ CHỈNH (18/12, Ngọc cho phép: "nội dung nên đồng bộ về độ dài và cách trình bày; eyebrow với title Vincom trùng nhẹ")

**Khuôn chung cho 4 thẻ:** Tag (2 nhóm năng lực · năm) · Tên ≤ 6 từ · Mục tiêu 1 câu ≤ ~18 từ · Kết quả = đúng 3 dòng "khoá + chú thích". Khoá là số + đơn vị hoặc tên sản phẩm; chú thích ≤ 8 từ. Chú thích lấy từ dải tóm tắt C2 của trang case tương ứng (chữ đã duyệt), không thêm số hay claim mới. Bản dựng hiện tại **đã dùng chữ đề xuất** để Ngọc xem; chưa ghi vào `phase-04-copy-vi.md`. Nếu không duyệt, tôi trả về chữ cũ (bản lưu ở scratchpad `s3-v1final/`).

| Mã | Chỗ | Hiện tại | Đề xuất | Lý do |
|---|---|---|---|---|
| E-S3-1 | Tên thẻ Vincom | Vincom Retail · Brand Communication & Social Media | **Truyền thông chuỗi Vincom Retail** | "Brand" lặp với tag Brand & CX; tên dài gấp đôi 3 thẻ còn lại |
| E-S3-2 | Mục tiêu Vincom | Truyền thông các mùa lễ hội và chiến dịch của chuỗi trung tâm thương mại Vincom trên social và owned media. (22 từ) | Truyền thông mùa lễ hội và chiến dịch cho chuỗi TTTM Vincom trên social và owned media. (17 từ) | Về cùng độ dài với Ebook (17), AI (20); "TTTM" đã dùng ở Kết quả |
| E-S3-3 | Mục tiêu ★ | … và ngành trong đợt tái cấu trúc website của 1Office. (24 từ) | … và ngành khi 1Office tái cấu trúc website. (20 từ) | Gọn, cùng nghĩa |
| E-S3-4a | Kết quả Ebook | 358 lead L1 từ một ebook · 3 ebook · 4 landing page | **358 lead L1** từ một ebook · **3 ebook** phụ trách content cho toàn bộ funnel · **4 landing page** 3 trang ebook + trang dịch vụ B2B | Cùng khuôn 3 dòng; chú thích lấy từ case 2 C2 |
| E-S3-4b | Kết quả AI | Chatbot 1AI tư vấn trên website · Khảo sát AI Readiness từ bảng hỏi đến báo cáo · ICP Scoring áp dụng từ 07/2026 | **1AI** chatbot tư vấn sản phẩm trên website · **AI Readiness** khảo sát từ bảng hỏi đến báo cáo · **ICP Scoring** sales áp dụng từ 07/2026 | Tên sản phẩm làm khoá, như case 3 C2 |
| E-S3-4c | Kết quả Vincom | Brand & social: … · Campaign: … · Automation: … (3 dòng có nhãn, dài) | **Owned media** trực tiếp quản lý các kênh của chuỗi · **14 TTTM** triển khai Dream Christmas trong 18 ngày · **91 fanpage** đăng bài từ nửa ngày còn 15–30 phút | Bỏ nhãn tiếng Anh, đưa số lên làm khoá; đủ ý cũ |

Không đổi: H2, sub, tag, tên 3 thẻ đầu, Mục tiêu Ebook và AI, Kết quả ★ (8 · 10 · 4), nút "Xem dự án".
Lựa chọn thêm cho E-S3-4c: khoá "5 kênh" (Facebook, Threads, Zalo OA, Website, MyVincom App, đếm từ case 4) thay cho "Owned media". Chưa dùng vì là con số mới trên trang chủ.

**Ngọc duyệt (18/12):** E-S3-2, E-S3-3 giữ như đề xuất. Chỉnh hai chỗ:
- E-S3-1: tên thẻ là **"Truyền thông Vincom Retail"** (bỏ chữ "chuỗi").
- E-S3-4: Kết quả vẫn 3 dòng nhưng **không tách khoá + chú thích** ("trông rời rạc"). Viết thành câu liền, mỗi dòng in đậm một số chính:
  - Ebook: **358** lead L1 từ một ebook · Content cho toàn bộ funnel của **3** ebook · **4** landing page: 3 trang ebook và trang dịch vụ B2B
  - AI: giữ nguyên 3 cụm cũ, mỗi cụm một dòng
  - Vincom: giữ câu cũ, bỏ nhãn Brand & social / Campaign / Automation; in đậm **14**, **91**

