# Khung chung cho trang case

- **Ngày:** 24/12/2026 · **Phiên bản:** v0.2 · **Trạng thái:** khung đã duyệt 24/12; F1–F8 đã duyệt và áp vào copy 24/12 (F7 chọn b)

## Quyết định đã chốt
| Mã | Quyết định | Ngày |
|---|---|---|
| D-K1 | Duyệt khung 6 section + tối đa 2 khối tuỳ chọn (Phạm vi · Quyết định then chốt) cho mọi trang case | 24/12 |
| D-K2 | **Kết quả lên trước:** kết quả chính đặt ở Mở đầu, là dải nổi nhất trang. Section cuối chỉ giữ phần bổ sung (kết quả chi tiết, nguồn, số còn chờ) + bài học, không chép lại số đầu trang | 24/12 |
| D-K3 | Case 1 sửa nhẹ: chỉ sửa copy, giữ nguyên các khối đã dựng | 24/12 |
- **Mục đích:** một khung logic chung cho cả 4 trang case, dùng để soát lại case 1 và làm case 2–4.
- **Thay thế:** mục 4 "Template trang case study" của `phase-03-master-layout.md` (C1–C9). Mục đó vẫn giữ để tham khảo.
- **Nguồn đối chiếu:** `phase-04-copy-vi.md` (case 1–4), `src/sections.json` (case 1 đã dựng), wireframe case 2 v2.

---

## 1. Chẩn đoán: lỗi nằm ở khung, không riêng ở case 2

Khung C1–C9 cũ có 3 cặp khối hỏi cùng một câu. Viết copy theo khung đó thì case nào cũng lặp ở cùng chỗ.

| Cặp khối lặp | Case 1 | Case 2 | Case 3 | Case 4 |
|---|---|---|---|---|
| **C2 Tóm tắt ↔ C8 Kết quả** (cùng bộ số) | 11 LP · 4 master layout · 8 go-live / 10 demo ↔ 8 live · 10 demo · 4 master layout | 358 · 3 · 5 ↔ 358 · 3 · 5 | 1AI hoạt động · Readiness hoàn thành · Scoring từ 07/2026 ↔ y như vậy | 14 TTTM / 18 ngày · 91 fanpage ↔ y như vậy |
| **Câu "Tôi phụ trách…" ở C2 ↔ C4 Vai trò** | có | có | có | có |
| **C4 Phụ trách ↔ C5 Cách làm/Execution** (liệt kê lại sản phẩm) | nhẹ | có | 3 dự án lặp 1-1 | 5 việc lặp 1-1 với 5 mảng |
| **Ảnh ở C5 ↔ ảnh ở C7** | nhẹ | cùng bộ ảnh dùng 3 lần | knowledge base, trang khảo sát, báo cáo lặp | ảnh theo mảng ↔ content samples |
| **C8 Bài học kể lại C5** | bài học 2 ≈ Strategy | bài học 1–3 ≈ Research · Strategy · QA | ít | bài học 1–3 ≈ mảng ④ ③ ② |

Ngoài ra khung cũ có **C6 Quyết định quan trọng**, nhưng copy không có khối nào cho nó. Riêng case 1 tự sinh ra Deep dive để làm đúng việc đó.

## 2. Nguyên tắc gốc: mỗi section trả lời đúng một câu hỏi của người tuyển

Người đọc portfolio đọc theo 3 tầng: 10 giây (đầu trang), 1 phút (bài toán + cách nghĩ), 3 phút (sản phẩm + kết quả). Nếu không câu hỏi nào được trả lời hai lần thì trang sẽ không lặp.

| # | Section | Câu hỏi của người đọc | Gộp từ khung cũ | Bắt buộc |
|---|---|---|---|---|
| 1 | **Mở đầu** | Dự án gì, tôi ở vai nào, **kết quả ra sao**? | C1 + dải số C2 (kết quả chính) | ✔ (dải số nổi nhất trang) |
| 2 | **Bài toán & vai trò** | Vì sao phải làm, khó ở đâu, tôi chịu trách nhiệm phần nào? | C3 + C4 + câu "vì sao" của C2 | ✔ |
| ◇ | *Phạm vi* (tuỳ chọn) | Hệ thống gồm những gì? | khối riêng của case hub (Ba nhóm trang) | chỉ case hub |
| 3 | **Cách làm** | Tôi nghĩ và làm thế nào? | C5 | ✔ |
| ◇ | *Quyết định then chốt* (tuỳ chọn) | Chỗ khó nhất xử lý ra sao? | C6 / Deep dive | khi copy có |
| 4 | **Sản phẩm đầu ra** | Sản phẩm thật trông thế nào? | C7 | ✔ |
| 5 | **Kết quả & bài học** | Chi tiết kết quả và rút ra gì cho lần sau? | C8 | ✔ (chỉ phần bổ sung + bài học; case không có gì bổ sung thì đặt tên "Bài học") |
| 6 | **Điều hướng** | Xem gì tiếp? | C9 | ✔ |

**6 section cố định + tối đa 2 khối tuỳ chọn.** Case thường có 6 section; case hub (case 1) tối đa 8.

## 3. Quy tắc chống lặp (áp cho mọi case)

| Mã | Quy tắc | Kiểm tra nhanh |
|---|---|---|
| K-1 | **Mỗi con số chỉ hiển thị dạng chỉ số 1 lần trên trang case** (D-K2: kết quả chính ở dải số Mở đầu). Section cuối không chép lại; nhắc số trong câu lý giải của bài học thì được. | Cùng một số hiện dạng chỉ số ở hai section → sai |
| K-2 | **Danh sách kênh và công cụ ghi đầy đủ 1 lần, ở meta Mở đầu.** Các chỗ khác gọi bằng số hoặc tên nhóm. | |
| K-3 | **"Tôi phụ trách" chỉ có ở Bài toán & vai trò.** Phụ trách = trách nhiệm (vai). Cách làm = bước và tư duy. Đầu ra = sản phẩm. | Một sản phẩm được liệt kê ở cả Phụ trách lẫn Cách làm → gộp |
| K-4 | **Cách làm chỉ kèm tài liệu tư duy** (benchmark, messaging doc, workflow, bảng tiêu chí). **Ảnh sản phẩm cuối chỉ có ở Đầu ra.** | |
| K-5 | **Mỗi ảnh chỉ dùng 1 lần trên trang.** Hero dùng ảnh khác với ảnh ở Đầu ra (có thể cùng bộ). | |
| K-6 | **Bài học nói "vì sao" hoặc "lần sau làm khác gì", không kể lại bước.** | Xoá bài học đi mà người đọc không mất ý nào → bài học đang kể lại Cách làm |
| K-7 | **Đầu ra nhóm theo cấu trúc riêng của case** (nhóm trang · chặng funnel · dự án · mảng). Đây là chỗ layout mỗi case khác nhau. | |
| K-8 | Kết quả có nhãn 🟢 / 🔵 và trạng thái. Chưa có số thì ghi rõ, không để trống. | |

## 4. Áp vào từng case

### Case 1 · Hệ thống landing page (hub, flagship) · 9 → 8 khối
| Khung mới | Khối hiện có | Việc cần sửa |
|---|---|---|
| Mở đầu | C1 ✅ + C2 Bối cảnh dự án ✅ | Dải số C2 chỉ giữ số phạm vi: **"8 trang go-live" chuyển xuống Kết quả**, thay bằng số phạm vi (vd. "3 nhóm trang", lấy từ chính copy). Có thể giữ hai khối như đang dựng. |
| Bài toán & vai trò | C3 + C4 ✅ (đã gộp sẵn) | Câu "Tôi phụ trách 11 landing page" ở đoạn C2 trùng với Phụ trách → đề xuất bỏ |
| ◇ Phạm vi | Ba nhóm trang ✅ | Giữ |
| Cách làm | C5 ✅ | Giữ (ảnh là tài liệu tư duy, đúng K-4) |
| ◇ Quyết định then chốt | Deep dive ✅ | Giữ, đổi nhãn khi Ngọc muốn |
| Sản phẩm đầu ra | C7 ✅ | Giữ |
| Kết quả & bài học | C8 ⏸ | "4 master layout dùng chung" đã có ở Mở đầu → bỏ khỏi Kết quả. Giữ 8 live · 10 demo / ~5 tuần · Conversion. Bài học 2 nên viết thành "vì sao" (K-6) |
| Điều hướng | C9 ✅ | Giữ |

→ Case 1 **đã gần đúng khung**. Chỉ sửa copy ở C2 và C8, không phải dựng lại.

### Case 2 · Ebook · 8 → 6 khối
| Khung mới | Gộp từ | Ghi chú |
|---|---|---|
| Mở đầu | C1 + C2 | Phạm vi: 3 ebook · 5 kênh · toàn funnel. Kênh ghi đủ 1 lần ở meta |
| Bài toán & vai trò | C3 + C4 + câu 1 đoạn C2 | Thách thức: "lead không chỉ đủ số lượng mà còn phải đúng chất lượng" |
| Cách làm | C5 | **Giữ nguyên dòng Strategy** (đây là phần tư duy). Không đặt ảnh sản phẩm ở đây; QA có ô CRM |
| Sản phẩm đầu ra | C7 | Nhóm theo chặng: Quảng cáo (Facebook + LinkedIn) · Landing page · Email ABM · CRM. Nhãn chỉ là tên chặng, không chép lại câu Strategy |
| Kết quả & bài học | C8 | Chỉ 358. Bài học 2 bỏ câu kể lại Strategy |
| Điều hướng | C9 | |

> **Chỉnh lại đề xuất 23/12:** K3 trước đó (chuyển 3 vế Strategy sang Đầu ra) bị bỏ. Lý do: theo K-4, phần tư duy phải nằm ở Cách làm; nếu chuyển đi thì bước Strategy chỉ còn một vế.

### Case 3 · AI cho Sales & Marketing · 8 → 6 khối
| Khung mới | Gộp từ | Ghi chú |
|---|---|---|
| Mở đầu | C1 + C2 | Phạm vi: tên 3 dự án. Trạng thái để ở Kết quả |
| Bài toán & vai trò | C3 + C4 | Gộp tự nhiên thành **một bảng: Dự án · Vấn đề cần giải · Tôi phụ trách** |
| Cách làm | C5 | Theo dự án; chỉ kèm knowledge base / bảng tiêu chí (tài liệu tư duy) |
| Sản phẩm đầu ra | C7 | Giao diện chatbot · trang khảo sát · bìa báo cáo, chỉ ở đây |
| Kết quả & bài học | C8 | |
| Điều hướng | C9 | |

### Case 4 · Vincom Retail · 8 → 6 khối
| Khung mới | Gộp từ | Ghi chú |
|---|---|---|
| Mở đầu | C1 + C2 | Phạm vi: 5 kênh chuỗi · 14 TTTM · 91 fanpage |
| Bài toán & vai trò | C3 + C4 | Phụ trách đang lặp 1-1 với 5 mảng → rút thành 1 câu vai trò + Phối hợp |
| Cách làm | C5 (5 mảng) | Mỗi mảng 1 dòng + tài liệu tư duy (flow, workflow Make.com) |
| Sản phẩm đầu ra | C7 Content samples | Bài đăng theo mùa · KV Dream Christmas · bìa proposal (đã che) · thumbnail TikTok |
| Kết quả & bài học | C8 (bảng) | 18 ngày · 15–30 phút · 241K+ · 🔵 tách riêng. Bài học nên viết thành "vì sao" |
| Điều hướng | C9 | |

## 5. Câu hỏi mở (Q-K1 → Q-K3 đã đóng 24/12)
- **Q-K1:** Duyệt khung 6 + 2 khối tuỳ chọn?
- **Q-K2:** Đặt số phạm vi ở đầu và số kết quả ở cuối (dựa vào thẻ S3 đã giới thiệu kết quả trước), hay nhắc kết quả ở cả hai chỗ?
- **Q-K3:** Case 1 sửa nhẹ (chỉ copy C2 và C8, giữ nguyên các khối đã dựng) hay sửa sâu (gộp Ba nhóm trang vào Đầu ra)? Khuyến nghị: sửa nhẹ.
- **Q-K4:** Sửa copy theo khung (K-1 → K-6) sẽ làm từng case một, mỗi case có danh sách "Đề xuất sửa copy" riêng để Ngọc duyệt.

## 6. Sửa copy theo khung (✅ duyệt và đã áp 24/12, F7 = b)

### Case 1 (sửa nhẹ)
| Mã | Vị trí | Hiện tại | Đề xuất | Lý do |
|---|---|---|---|---|
| F1 | C2 đoạn dẫn | "…bài toán của mình. Tôi phụ trách 11 landing page. Mỗi category…" | Bỏ câu giữa "Tôi phụ trách 11 landing page." | K-3: vai trò đã có ở Phụ trách; số 11 đã có ở dải số |
| F2 | C8 Kết quả | "8 trang live · 10 bản demo trong ~5 tuần · 4 master layout dùng chung…" | Bỏ dòng này (cả 3 đã có ở dải số C2). C8 = **Kết quả theo từng trang** (các dòng "Kết quả" 🟢 đang để dành ở Deep dive) + Conversion [CHỜ] + Bài học | D-K2, K-1. Dải số C2 giữ nguyên, không phải dựng lại |

### Case 2
| Mã | Vị trí | Hiện tại | Đề xuất | Lý do |
|---|---|---|---|---|
| F3 | Cấu trúc | C1 · C2 · C3 · C4 · C5 · C7 · C8 · C9 | Mở đầu (C1 + dải số C2 + câu 1 đoạn dẫn) · Bài toán & vai trò (C3 + C4) · Cách làm · Sản phẩm đầu ra · Bài học · Điều hướng | D-K1 |
| F4 | C2 đoạn dẫn | câu 2 "Tôi phụ trách phần content cho toàn bộ funnel của 3 ebook và sàng lọc lead trên CRM trước khi chuyển cho sales." | Bỏ | K-3 |
| F5 | C8 | "**Kết quả:** Trung bình 358 lead L1 mỗi ebook · 3 ebook triển khai đủ funnel · 5 kênh content. Chiến dịch đã kết thúc." | Bỏ dòng Kết quả; "Chiến dịch đã kết thúc." chuyển lên cạnh dải số Mở đầu. Tên section: **Bài học** | D-K2, K-1 |
| F6 | C8 bài học 2 | "…Ads gợi vấn đề, landing page chứng minh ebook đáng tải, email chuyển người đọc từ tài liệu sang giải pháp. Gộp nhiều việc…" | Bỏ câu giữa, giữ tiêu đề + "Gộp nhiều việc vào một chặng làm thông điệp loãng." | K-6: câu giữa kể lại dòng Strategy |
| F7 | C5 Execution ↔ C4 Phụ trách | Execution "Content cho Ads, 3 landing page, chuỗi email ABM theo nhóm khách hàng" lặp 2 gạch Phụ trách | **Ngọc chọn:** (a) giữ cả hai (lặp nhẹ) · (b) Execution chỉ giữ "chuỗi email ABM theo nhóm khách hàng" (ý mới duy nhất) · (c) Ngọc viết lại | K-3 |
| F8 | C7 nhãn | "Theo từng ebook: Facebook Ads · LinkedIn · landing page · email ABM." | Nhóm theo chặng: Quảng cáo (Facebook Ads, LinkedIn) · Landing page · Email ABM · CRM; mỗi ảnh gắn tên ebook | K-7; khớp phương án C7 B |

## 7. Điều hướng chung (✅ duyệt 24/12 cùng S6 A, đã áp case 1 + case 2)
Ngọc hỏi: trang case chỉ nối sang case tiếp, muốn về case 1 hay về trang hub thì sao. Đề xuất áp cho mọi trang case:
| Mã | Vị trí | Nội dung |
|---|---|---|
| K-9 | Đầu trang (Mở đầu) | Link nhỏ "← Tất cả dự án" trên tag, về `/#du-an` |
| K-10 | Cuối trang (Điều hướng) | Thẻ Dự án tiếp (đã duyệt ở case 1) + dải 4 dự án (01–04, ô đang xem ghi "Đang xem") + "← Về trang chủ" + nút "Gửi email cho tôi" |
- Case 1: cần sửa khối C1 (thêm link K-9) và dựng lại C9 (thêm dải 4 dự án). Case cuối (Vincom) không có Dự án tiếp → thẻ lớn đổi thành "Quay về dự án đầu" hoặc chỉ giữ dải 4 dự án (chờ Ngọc chọn khi làm case 4).
- Nhãn mới cần duyệt: "Tất cả dự án", "Đang xem". "Về trang chủ" đã có ở copy case 4.
