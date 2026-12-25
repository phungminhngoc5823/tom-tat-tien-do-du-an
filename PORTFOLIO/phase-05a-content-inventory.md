# Portfolio Website — PHASE 05a: CONTENT INVENTORY

**Ngày:** 17/12/2026 · **Phiên bản:** v1.1 (thay v1.0) · **Trạng thái:** Đã chốt 8 câu Q-I (mục 5a); E1–E6 **đã áp** vào copy 17/12 (mục 5b); 7 câu nhỏ còn mở · **Bước:** L1 trong `prompts-claude-code.md`
**Nguồn chữ:** `phase-04-copy-vi.md` (17/12). File này **không sửa chữ**. Chỗ copy lệch nhau hoặc lệch với tài liệu khác được ghi ở mục 5 để Ngọc trả lời.
**Đối chiếu:** `phase-03-master-layout.md` v1.2 (tham khảo), `phase-01b-case-pool.md` v2.2, `phase-02-benchmark.md`, `CLAUDE.md`.
**Chưa vẽ gì.** "Hình dạng nội dung" mô tả nội dung, chưa phải layout. Pattern chỉ là gợi ý để chọn ở vòng S-a.

**Cách đếm:**
- "Chữ" là số tiếng tách theo dấu cách, không tính ký hiệu 🟢 🔵 [ẢNH] [CHỜ] [XÁC NHẬN] và mũi tên.
- Đếm bằng script trên file copy. Sai số ±2 chữ mỗi mục.
- Vai trò: **Lướt** = nhà tuyển dụng hiểu trong ~5 giây. **Kỹ** = đọc khi đã quan tâm.

---

## 0. TOÀN CẢNH

| Trang | Tổng chữ | Section/khối | Ghi chú |
|---|---|---|---|
| Trang chủ | ~1.060 | 8 (S0, S1, S3, S4, S5, S7, S8, S9) | S3 chiếm ~1/3 trang |
| Case 1 · Landing page 1Office (hub) | ~1.270 | 10 (8 khối chuẩn + Ba nhóm trang + Deep dive) | Dài gấp đôi các case khác |
| Case 2 · Ebook | ~600 | 8 | |
| Case 3 · AI Sales & Marketing | ~590 | 8 | Bài học chiếm 38% |
| Case 4 · Vincom | ~710 | 8 | C5 chia theo mảng, C8 có bảng |

**Nhịp hình dạng trên trang chủ:**
S1 một khối chữ lớn → S3 4 mục có trường cố định → S4 5 bước tuần tự → S5 5 mục ngang cấp, mỗi mục có danh sách ví dụ → S7 ba khối con → S8 một lời mời.

Ba section liên tiếp S3, S4, S5 đều có 4–5 mục ngang cấp. Đây là chỗ dễ đơn điệu nhất. Cần chọn pattern khác hẳn nhau, nhất là S3 và S5, vì cả hai đều dễ thành lưới card.

---

## 1. TRANG CHỦ

### S0 · Header
| Mục | Nội dung |
|---|---|
| Loại nội dung | Wordmark · 4 anchor · 2 nút (Liên hệ, VI \| EN; bỏ Tải CV 17/12) · title tag, meta description (không hiển thị) |
| Độ dài | Dài nhất: meta description, 21 chữ. Hiển thị: 3 cụm, 7 phần tử |
| Vai trò | Lướt |
| Ảnh/visual | Không (đã bỏ nút Tải CV 17/12, không cần CV PDF cho header) |
| Hình dạng nội dung | 1 thanh ngang, 3 cụm: tên · 5 mục ngang cấp · 2 điều khiển |
| Pattern gợi ý | (a) Header dính 3 cụm, menu thu vào ngăn kéo ở mobile, giữ toggle và nút CV [ML S0] · (b) Header tối giản (tên + CV + toggle), menu anchor hiện thành chỉ báo section đang xem khi cuộn |
| Dày/mỏng | Bình thường |

### S1 · Hero ✅
| Mục | Nội dung |
|---|---|
| Loại nội dung | Badge trạng thái · lời chào · chữ lớn 1 từ · dòng vai trò 4 mục · đoạn văn 2 câu · 1 nút (Xem dự án; bỏ Tải CV 17/12) · ảnh (placeholder) |
| Độ dài | Dài nhất: đoạn giới thiệu, 53 chữ. 6 phần tử |
| Vai trò | Lướt. Chữ lớn "Marketing" + dòng vai trò "Product · Brand · Growth · Strategy" (đổi 17/12 chiều) trả lời "What" ngay; đoạn văn là phần đọc kỹ đầu tiên |
| Ảnh/visual | Avatar: **placeholder** (chờ ảnh). Có thể dùng nhân vật theo phong cách bộ Nhân sự số (gợi ý trong style guide mục A, Hugh), nếu Ngọc muốn |
| Hình dạng nội dung | Lệch cấp rất rõ: 1 cụm chữ cực lớn (2 từ) + 1 dòng chào ngắn + 1 đoạn trung bình + 1 nút + 1 hình. **Không có con số** |
| Pattern gợi ý | (a) Chữ vai trò khổng lồ tràn ngang, avatar nhỏ chèn cạnh chữ [Kiều Trân, Hoài Anh] · (b) Chia đôi: chữ trái, avatar trong khối pastel bo góc phải [Carrillo, Jessie, ML S1] · (c) Xếp dọc căn trái, badge trên cùng, avatar tròn cạnh lời chào; phần dưới màn đầu ló card dự án đầu tiên để có số trong màn đầu [S9 Hoài Sơn] |
| Dày/mỏng | Mỏng về bằng chứng: bỏ Proof strip nên màn đầu không còn số nào. **Đã chốt Q-I4:** bỏ tiêu chí "một con số"; màn đầu mobile chỉ cần vai trò + một nút. Không cần ép card S3 ló vào màn đầu |

### S3 · Dự án
| Mục | Nội dung |
|---|---|
| Loại nội dung | H2 + sub · 4 card (tag, Mục tiêu, Kết quả, nút). **18/12 (D-F3):** bỏ Phạm vi khỏi thẻ, Phạm vi chỉ còn ở trang case |
| Độ dài | Tổng 338 chữ. Sub 22 chữ. Mỗi card ~60–90 chữ; trường dài nhất: Mục tiêu/Phạm vi ~24 chữ. Card 4 dài nhất, Kết quả 3 dòng có nhãn |
| Vai trò | Lướt (tên dự án + Kết quả) → kỹ (Mục tiêu, Phạm vi) |
| Ảnh/visual | Copy không ghi [ẢNH] cho card. Nếu card có ảnh, tài sản hiện có: 1CRM (ảnh chụp live, màn đầu). **Thiếu**: bìa ebook, giao diện chatbot 1AI, key visual Vincom |
| Hình dạng nội dung | 1 mục nổi bật (★) + 3 mục ngang cấp; cả 4 cùng bộ trường Mục tiêu · Phạm vi · Kết quả. Kết quả là chuỗi 3 số (card 1, 2), 3 cụm chữ (card 3), 3 dòng có nhãn (card 4) |
| Pattern gợi ý | (a) Bento: 1 card ngang khổ lớn + 3 card nhỏ [Carrillo, ML S3] · (b) Hàng xen kẽ ảnh – meta, mỗi dự án một hàng, trường cố định [Jessie] · (c) Danh sách đánh số 01–04 dạng hàng rộng, Kết quả nổi bật bên phải, không phụ thuộc ảnh [Anh Nguyen] |
| Dày/mỏng | Dày nhất trang chủ, đúng với vai trò trục chính. Chỉ 1/4 dự án có ảnh sẵn, nên pattern dựa vào ảnh, như (a) và (b), là rủi ro tới khi có ảnh |

### S4 · Cách làm
| Mục | Nội dung |
|---|---|
| Loại nội dung | H2 + sub · bảng 5 bước (tên bước · nội dung · ví dụ) |
| Độ dài | Tổng 165 chữ. Nội dung mỗi bước 11–17 chữ. Ví dụ 1–2 cụm, mỗi cụm 4–9 chữ |
| Vai trò | Lướt (5 tên bước đọc thành một mạch) → kỹ (ví dụ có số) |
| Ảnh/visual | Copy không ghi [ẢNH]. Không cần ảnh |
| Hình dạng nội dung | 5 bước tuần tự ngang cấp, mỗi bước: tên 1–3 từ + 1 câu + 1–2 ví dụ ngắn (6/8 ví dụ có số) |
| Pattern gợi ý | (a) Flow ngang 5 cột luôn hiển thị, nối bằng đường gradient; mobile thành timeline dọc [1O Workflow, ML S4] · (b) Bảng 5 hàng × 3 cột, cột Ví dụ có kiểu chữ riêng như "bằng chứng" [Catherine O'Brien Process] · (c) Stepper + panel [1O stepper 1HRM]: **không khuyến nghị**, vì mỗi bước chỉ có 1 câu, panel sẽ trống và tab giấu đi phần ví dụ |
| Dày/mỏng | Mỏng hơn bản master layout (6 bước, mỗi bước có ảnh và chip đầu ra), nên cần pattern nhẹ |

### S5 · Năng lực
| Mục | Nội dung |
|---|---|
| Loại nội dung | H2 + sub · bảng 5 năng lực (mã, tên, mô tả, 3 ví dụ, dự án liên quan) · dải 12 công cụ |
| Độ dài | Tổng 182 chữ. Mô tả 6–10 chữ. Mỗi năng lực 3 ví dụ, mỗi ví dụ 3–8 chữ. 12 công cụ |
| Vai trò | Lướt (5 tên năng lực tiếng Anh, khớp chức danh nhà tuyển dụng tìm) → kỹ (ví dụ, link dự án) |
| Ảnh/visual | Không cần ảnh. Có thể dùng icon hoặc logo công cụ (Lucide không có logo thương hiệu, cần quyết định) |
| Hình dạng nội dung | 5 mục ngang cấp, mỗi mục: tên + 1 câu ngắn + 3 ví dụ dạng tag + 2 liên kết dự án; thêm 1 dải 12 tag công cụ. Có quan hệ nhiều–nhiều năng lực ↔ dự án |
| Pattern gợi ý | (a) Ma trận năng lực × dự án: 5 hàng, 4 cột dự án, chấm đánh dấu, ví dụ ở hàng [Hive "một năng lực, một bằng chứng"] · (b) Danh sách hàng rộng, tên năng lực lớn bên trái, ví dụ dạng tag bên phải, link dự án cuối hàng [S9 Hoài Sơn "4 trụ"] · (c) Lưới 5 thẻ 3 + 2 hoặc 2 + 3 [1O Core Benefits]: **rủi ro** lặp lưới card với S3 |
| Dày/mỏng | Bình thường. **Đã chốt:** 5 họ pastel, mỗi năng lực một họ (Q-I3). Liên kết dự án hiển thị bằng tên dự án ngắn, không bằng số (Q-I11, bộ tên ở mục 5b) |

### S7 · Về tôi
| Mục | Nội dung |
|---|---|
| Loại nội dung | H2 · đoạn giới thiệu · bảng 4 nguyên tắc (tên + 1 câu) · bảng 4 mốc (thời gian · vị trí) · 1 dòng 3 chứng chỉ |
| Độ dài | Tổng 155 chữ. Dài nhất: đoạn giới thiệu, 44 chữ. Nguyên tắc 4–10 chữ mỗi dòng |
| Vai trò | Kỹ. Mốc kinh nghiệm thì nhà tuyển dụng lướt để đối chiếu CV |
| Ảnh/visual | Không bắt buộc. Có thể dùng lại avatar nếu Hero không dùng ảnh lớn |
| Hình dạng nội dung | 3 khối con khác loại: 1 đoạn + 4 mục ngang cấp (nguyên tắc) + 4 mốc tuần tự theo thời gian + 1 dòng phụ |
| Pattern gợi ý | (a) 2 cột: tiêu đề + giới thiệu trái, timeline phải; nguyên tắc thành dải 4 ô bên dưới [Jessie Background, ML S7] · (b) Timeline dọc "Path" làm trục, nguyên tắc thành câu trích lớn xen giữa [Nate Ng] · (c) Giới thiệu + nguyên tắc hiển thị, kinh nghiệm thu gọn dạng mở rộng |
| Dày/mỏng | **Dày bất thường** cho vị trí gần cuối: 3 khối con, nhiều nhất trang. Khối "Tôi làm việc thế nào" gần trùng tiêu đề với S4 "Tôi làm một dự án như thế nào" (Q-I8) |

### S8 · Liên hệ
| Mục | Nội dung |
|---|---|
| Loại nội dung | H2 + sub · 1 nút (Gửi email cho tôi; bỏ Tải CV 17/12) · accordion 3 dòng "Về số liệu" |
| Độ dài | Tổng 76 chữ. Dài nhất: dòng 2 accordion, 21 chữ |
| Vai trò | Lướt (H2 + nút). Accordion dành cho người đọc kỹ, kiểm chứng số |
| Ảnh/visual | Không (đã bỏ Tải CV, không cần CV PDF) |
| Hình dạng nội dung | 1 lời mời + 1 hành động + 1 ghi chú ẩn 3 dòng |
| Pattern gợi ý | (a) Banner bo góc trên nền trắng, một nút màu nhấn [1O Final CTA 1HRM, ML S8] · (b) Chia đôi: lời mời + nút trái, ghi chú số liệu luôn mở phải [Travis Hill "A note on evidence"] · (c) Dải chữ rất lớn "Tôi đang tìm cơ hội mới" + email hiển thị dạng chữ |
| Dày/mỏng | Mỏng, đúng với section chuyển đổi. Ghi chú số liệu nằm cách xa nơi có số (S3); nên thêm một liên kết nhỏ từ S3 xuống, nếu Ngọc đồng ý thêm nhãn liên kết (xem Q-I12) |

### S9 · Footer
| Mục | Nội dung |
|---|---|
| Loại nội dung | 1 dòng: tên · email · năm · ghi chú tự dựng |
| Độ dài | ~15 chữ |
| Vai trò | Lướt |
| Hình dạng nội dung | 1 dòng, 4 cụm |
| Pattern gợi ý | (a) Một dòng căn giữa · (b) Hai cụm hai bên: tên + email trái, năm + ghi chú phải |
| Dày/mỏng | Bình thường |

---

## 2. TRANG CASE (template + biến thể từng case)

Khung chung: C1 → C2 → C3 → C4 → C5 → C7 → C8 → C9. Case 1 có thêm **Ba nhóm trang** (sau C4) và **Deep dive** (sau C5).

### C1 · Mở đầu
| Mục | Nội dung |
|---|---|
| Loại nội dung | Tag · H1 · sub · meta 4–6 trường · nút link ngoài · 1 ảnh |
| Độ dài | H1: case 1 có 11 chữ, case 2 có 15, case 3 có 7, case 4 có 12. Sub 18–25 chữ. Meta 21–30 chữ (dài nhất: case 4) |
| Vai trò | Lướt |
| Ảnh | Case 1: 1CRM trong khung trình duyệt, **có** ảnh màn đầu live (cần thêm ảnh toàn trang nếu muốn). Case 2: bìa ebook + landing page ebook, **thiếu**. Case 3: chatbot 1AI, **thiếu** (có thể chụp từ 1office.vn nếu chatbot hiện công khai). Case 4: key visual theo mùa, **thiếu** |
| Biến thể | Nút: case 1 có "Xem 1CRM ↗", case 2 có "Xem trang dịch vụ B2B ↗", **case 3, 4 không có nút** (Q-I13). Meta case 4 có thêm trường Kênh + Công cụ |
| Hình dạng nội dung | 1 tiêu đề lớn + 1 câu phụ + 1 hàng 4–6 trường meta ngắn + 1 ảnh lớn |
| Pattern gợi ý | (a) Chữ trái, ảnh khung trình duyệt phải [ML C1] · (b) Chữ trên, ảnh tràn rộng dưới, meta thành hàng trường ngang giữa chữ và ảnh [Jessie meta] · (c) Meta thành cột bên dính khi cuộn qua C2–C4 |

### C2 · Tóm tắt
| Mục | Nội dung |
|---|---|
| Loại nội dung | 3 ô "chỉ số" (giá trị + 1 dòng ngữ cảnh) + 1 đoạn văn |
| Độ dài | Đoạn: 41 chữ (case 2) đến 60 chữ (case 3). Dòng ngữ cảnh 6–14 chữ |
| Vai trò | Lướt. Đây là khối "đọc 10 giây" của trang case |
| Ảnh | Không |
| Biến thể | Case 1, 2: giá trị là **số** (11 · 4 · 8 / 358 · 3 · 4). Case 3: giá trị là **tên** (1AI · AI Readiness · ICP Scoring). Case 4: giá trị là **nhãn mảng**, số nằm trong dòng ngữ cảnh. Component "nhãn số liệu" phải chịu được cả 3 kiểu |
| Hình dạng nội dung | 3 mục ngang cấp, mỗi mục: giá trị ngắn + 1 dòng giải thích; + 1 đoạn tóm tắt |
| Pattern gợi ý | (a) Dải 3 ô trên, đoạn văn dưới [Anh Nguyen 3 chỉ số] · (b) Đoạn văn trái, 3 ô xếp dọc phải · (c) Đoạn văn lớn dạng lead, 3 ô thành hàng chữ nhỏ có đường kẻ |

### C3 · Bối cảnh
| Mục | Nội dung |
|---|---|
| Loại nội dung | Danh sách (case 1, 2, 4) hoặc bảng (case 3) |
| Độ dài | Case 1: 3 mục, dài nhất 29 chữ. Case 2: 2 mục + danh sách con 3 ebook + "Thách thức", dài nhất 27 chữ. Case 3: bảng 3 hàng × 2 cột, ô dài nhất 18 chữ. Case 4: 4 mục, dài nhất 31 chữ |
| Vai trò | Kỹ |
| Ảnh | Không |
| Hình dạng nội dung | 3–4 ý ngang cấp, có 1 ý kết (Outcome kỳ vọng / Thách thức) ở case 1, 2. Case 3: 3 cặp "dự án → vấn đề" |
| Pattern gợi ý | (a) Cột chữ hẹp, ý kết thành callout có viền màu · (b) Hai cột: bối cảnh trái, thách thức/outcome phải · (c) Case 3: 3 hàng cặp "dự án → vấn đề", dùng lại ở C5 để thấy đường đi từ vấn đề đến cách làm |

### C4 · Vai trò
| Mục | Nội dung |
|---|---|
| Loại nội dung | Danh sách "Phụ trách" (1–5 mục) + 1 dòng "Phối hợp" |
| Độ dài | Case 1: 34 chữ (1 dòng mỗi nhóm). Case 2: 4 mục. Case 3: 3 mục. Case 4: 5 mục. Mục dài nhất 17 chữ |
| Vai trò | Lướt. Nhà tuyển dụng cần thấy ranh giới "tôi làm / người khác làm" |
| Ảnh | Không |
| Hình dạng nội dung | 2 nhóm không cân: nhóm chính 1–5 mục, nhóm phụ 1 dòng |
| Pattern gợi ý | (a) 2 cột Phụ trách / Phối hợp (cột phụ hẹp, chữ nhạt hơn) · (b) Đặt C3 và C4 chung một dải hai cột (Bối cảnh trái, Vai trò phải), vì C4 case 1 rất ngắn |
| Dày/mỏng | **Case 1 mỏng** (34 chữ) so với vị trí một khối riêng |

### Ba nhóm trang (chỉ case 1)
| Mục | Nội dung |
|---|---|
| Loại nội dung | 1 dòng dẫn · 3 nhóm, mỗi nhóm 1 câu hỏi + bảng (3 / 6 / 3 hàng). Cột: Trang · (Góc tiếp cận) · Positioning & key message · Trạng thái/link |
| Độ dài | Tổng ~300 chữ, **11 hàng** sau khi chuyển Nhân sự số sang C7 (Q-I6). Key message dài nhất 30 chữ (1SIGN) |
| Vai trò | Lướt (3 câu hỏi + tên trang + trạng thái Live) → kỹ (key message) |
| Ảnh/visual | Không ghi [ẢNH]. Có sẵn ảnh màn đầu live của 9 trang (desktop + mobile) để làm thumbnail nếu muốn |
| Biến thể | Nhóm Solution có thêm cột "Góc tiếp cận". Trạng thái có 3 giá trị: Live ↗ · Sắp ra mắt · Đang hoàn thiện |
| Hình dạng nội dung | 3 nhóm không đều (3 · 6 · 2), mỗi nhóm có câu hỏi làm tiêu đề; mỗi hàng: tên + 1 câu + trạng thái. Nhóm AI & No-code chỉ còn 2 hàng, đều chưa live |
| Pattern gợi ý | (a) Tab 3 nhóm, tên tab là câu hỏi [WAI-ARIA tabs, 1O] · (b) 3 cụm xếp dọc, mỗi trang là một hàng rộng, trạng thái là tag có màu [bảng nhóm hàng] · (c) Ma trận lưới trang: mỗi trang 1 ô nhỏ (tên + trạng thái), key message hiện khi mở rộng |
| Dày/mỏng | **Dày nhất toàn site.** Hiện tất cả (b) thì dài; giấu bớt (a, c) thì mất phần lướt |

### C5 · Cách làm
| Mục | Nội dung |
|---|---|
| Loại nội dung | Bảng (case 1, 2, 3) hoặc 5 mục có tiêu đề (case 4); mỗi hàng 1 [ẢNH] ở hầu hết các bước |
| Độ dài | Case 1: 5 bước × 3 cột, ô dài nhất 38 chữ (Strategy). Case 2: 5 bước × 2 cột (không có cột Đầu ra), dài nhất 35 chữ. Case 3: 3 dự án × 3 cột, dài nhất 29 chữ. Case 4: 5 mảng, mỗi mảng 1 đoạn, dài nhất 31 chữ |
| Vai trò | Kỹ. Đây là phần thể hiện hướng C rõ nhất trên trang case |
| Ảnh (tài liệu nội bộ, che theo D12) | Case 1: bảng Hero Anatomy, pain point map, master layout, messaging doc, decision log, bản demo HTML, tab duyệt, báo cáo QA. Case 2: Ads/landing page/email, lead theo nguồn (che dữ liệu cá nhân). Case 3: knowledge base, trang khảo sát, báo cáo, bảng tiêu chí ICP. Case 4: calendar, proposal (che), customer journey/deck, workflow Make.com. **Tất cả đều thiếu** |
| Biến thể | Case 1, 2 theo **5 bước** (giống S4). Case 3 theo **3 dự án**. Case 4 theo **5 mảng việc**, không tuần tự |
| Hình dạng nội dung | Case 1, 2: 5 bước tuần tự, mỗi bước 1 đoạn + 1 đầu ra + 1 ảnh. Case 3: 3 luồng song song, mỗi luồng là chuỗi "A → B → C". Case 4: 5 mảng ngang cấp đánh số ①–⑤ |
| Pattern gợi ý | (a) Hàng xen kẽ chữ – ảnh tài liệu, mỗi bước một hàng · (b) Danh sách bước dọc dính bên trái, ảnh đổi theo bước đang xem bên phải (cần bản đọc được khi giảm chuyển động) · (c) Bảng gọn ở trên + gallery ảnh tài liệu bên dưới, ảnh gắn nhãn bước |
| Dày/mỏng | Chữ vừa, nhưng **phụ thuộc ảnh nhiều nhất**. Chưa có ảnh thì khối này trống ~50% |

### Deep dive (chỉ case 1)
| Mục | Nội dung |
|---|---|
| Loại nội dung | 3 mục đánh số ①②③, mỗi mục 4 trường có nhãn |
| Độ dài | Tổng 307 chữ, ~100 chữ mỗi mục. Trường dài nhất 37 chữ |
| Vai trò | Kỹ. Thay cho C6 "Quyết định quan trọng" đã bỏ |
| Ảnh | Không ghi [ẢNH]. Có sẵn ảnh màn đầu live 1CRM, Thiết kế – Thi công; 1SIGN live vẫn là bản cũ (kiểm tra 17/12) |
| Biến thể | Trường gần giống nhau: Bài toán · Positioning · Claim control (①②) / **Proof** (③) · Kết quả |
| Hình dạng nội dung | 3 mục ngang cấp, cùng 4 trường, nên đọc ngang để so sánh được |
| Pattern gợi ý | (a) 3 cột thẻ cao bằng nhau, trường thẳng hàng giữa các thẻ · (b) Bảng so sánh 4 hàng (trường) × 3 cột (trang) · (c) Accordion 3 mục, mở sẵn mục ① |

### C7 · Sản phẩm đầu ra (case 4: "Content samples")
| Mục | Nội dung |
|---|---|
| Loại nội dung | Chỉ ảnh (1–3 dòng mô tả) |
| Độ dài | 11–30 chữ |
| Vai trò | Lướt |
| Ảnh | Case 1: 4 master layout (**thiếu**), mỗi nhóm 1–2 trang desktop toàn trang + mobile (**có một phần**: ảnh màn đầu; cần chụp toàn trang), hệ nhân vật Nhân sự số (**có**: bộ DE Web Kit + HR02, ngoài gói 17/12). Case 2, 3, 4: **thiếu hết** |
| Hình dạng nội dung | Bộ sưu tập ảnh có nhóm (case 1: 3 nhóm) hoặc một nhóm (case 2–4) |
| Pattern gợi ý | (a) Lưới ảnh bất đối xứng (1 lớn + nhiều nhỏ) · (b) Cặp desktop + mobile đặt chồng nhau cho mỗi trang · (c) Dải cuộn ngang, có nút điều khiển và vẫn đọc được bằng bàn phím |
| Dày/mỏng | Chữ mỏng là đúng loại khối. Mỏng thật nếu thiếu ảnh |

### C8 · Kết quả & bài học
| Mục | Nội dung |
|---|---|
| Loại nội dung | Kết quả (1 dòng, hoặc bảng 4 hàng ở case 4) + bài học 3–4 mục, mỗi mục có câu đậm đầu |
| Độ dài | Case 1: 164 chữ. Case 2: 157. **Case 3: 223, mục dài nhất 74 chữ.** Case 4: 234 (bảng 4 hàng + 4 bài học). Mỗi bài học 30–74 chữ |
| Vai trò | Kết quả: lướt. Bài học: kỹ, thể hiện tư duy |
| Ảnh | Không |
| Biến thể | Case 1 có dòng Conversion [CHỜ]. Case 3 bài học [XÁC NHẬN] + "Tổng kết" (1 ý kết lớn). Case 4 tách hàng "Kết quả chung (không tính là cá nhân)" có 🔵, cần hiển thị khác hàng 🟢 (P12) |
| Hình dạng nội dung | 1 cụm kết quả (chuỗi 3 số hoặc bảng 4 hàng) + 3–4 đoạn ngang cấp có tiêu đề đậm |
| Pattern gợi ý | (a) Dải kết quả dạng tag số trên, bài học là danh sách đánh số với câu đậm làm tiêu đề · (b) 2 cột: kết quả dính trái, bài học phải · (c) Mỗi bài học một khối, câu đậm cỡ lớn như câu trích; "Tổng kết" case 3 làm khối kết riêng |
| Dày/mỏng | **Case 3, 4 dày** ở cuối trang. Bài học case 3 đang chờ xác nhận |

### C9 · Điều hướng
| Mục | Nội dung |
|---|---|
| Loại nội dung | 1–2 liên kết case + nút "Gửi email cho tôi" |
| Độ dài | 11–16 chữ |
| Vai trò | Lướt |
| Biến thể | Case 1 chỉ có "Dự án tiếp" (không có case trước). Case 4 có "Về trang chủ" thay cho case sau |
| Hình dạng nội dung | 2 hướng (trước/sau) + 1 hành động |
| Pattern gợi ý | (a) Hai thẻ trước/sau hai bên, nút giữa · (b) Dải "Dự án tiếp" chữ rất lớn cả chiều ngang, nút email bên dưới |

---

## 3. CHỖ DÀY / MỎNG BẤT THƯỜNG

| Chỗ | Tình trạng | Hệ quả cho layout |
|---|---|---|
| S1 Hero | Không có con số sau khi bỏ Proof strip | Đã chốt bỏ tiêu chí "một con số" (Q-I4). Hero tập trung vào vai trò và lời giới thiệu |
| S3, S4, S5 | Ba section liên tiếp cùng có 4–5 mục ngang cấp | Phải chọn 3 pattern khác hẳn nhau; tránh lưới card ở S5 nếu S3 dùng card |
| S7 Về tôi | 3 khối con, nhiều nhất trang chủ, đặt gần cuối | Cần phân cấp rõ: giới thiệu chính, nguyên tắc và kinh nghiệm phụ |
| S8 Ghi chú số liệu | Nằm xa nơi có số | Cân nhắc liên kết từ S3 hoặc từ C2 trang case |
| Case 1 | ~1.270 chữ, gấp đôi các case khác (Ba nhóm trang + Deep dive = 633 chữ) | Cần mục lục hoặc chỉ báo tiến độ đọc; Ba nhóm trang nên thu gọn được |
| C4 case 1 | 34 chữ | Gộp chung dải với C3 |
| C5 + C7 cả 4 case | Phụ thuộc ảnh, hiện chưa có ảnh tài liệu nào | Dựng khung giữ chỗ đúng tỉ lệ; ưu tiên chụp/che ảnh trước khi duyệt trang case |
| C8 case 3 | 223 chữ, bài học đang [XÁC NHẬN] | Layout chịu được nếu Ngọc rút gọn; chờ bản chốt |

---

## 4. TÀI SẢN

**Trong gói 17/12:** `PORTFOLIO/assets/` chỉ có `README.md` (checklist), chưa có file nào.

**Có sẵn trong phiên này (từ lần làm trước, ngoài gói):**
| Tài sản | Vị trí | Dùng cho | Ghi chú |
|---|---|---|---|
| Ảnh màn đầu live 10 trang (desktop 1440 + mobile 390) | `/home/user/project/PORTFOLIO/assets/live/` | Case 1 C1, Ba nhóm trang, Deep dive, C7; ảnh card S3 (nếu dùng) | Chỉ màn đầu, chưa có toàn trang. 1SIGN là bản cũ. Trang công khai, không cần che |
| HTML 9 landing page | `/home/user/project/_lp-html/` | Chụp toàn trang hoặc từng section cho C7 | |
| Bộ DE Web Kit + HR02 | `/home/user/project/_de-kit/` | Case 1 C7 (Nhân sự số); avatar nhân vật (tuỳ chọn) | Nhân vật Tài chính chưa có trong kit |

**Thiếu (theo checklist `assets/README.md`):** avatar · 4 ảnh master layout · ảnh tài liệu nội bộ đã che (C5 cả 4 case) · bìa 3 ebook + landing page ebook · giao diện chatbot 1AI, trang khảo sát, bìa báo cáo · ảnh Vincom (key visual, bài đăng, bìa proposal/deck, thumbnail TikTok).

---

## 5. ĐIỂM CONFLICT · TRẠNG THÁI 17/12

### 5a. Đã chốt (Ngọc trả lời 17/12)
| # | Conflict | Quyết định | Đã đồng bộ |
|---|---|---|---|
| D-I1 (Q-I1) | Tên hiển thị | **Phùng Minh Ngọc / Minh Ngọc**, theo copy 17/12 | Không cần sửa |
| D-I2 (Q-I2) | Benchmark 28 hay 44 landing page đối thủ | **44** | Cần sửa copy 3 chỗ → 5b |
| D-I3 (Q-I3) | 4 họ pastel nhưng 5 năng lực | **5 họ pastel**, mỗi năng lực N1–N5 một họ | CLAUDE.md (mục Màu), prompts L4 + mốc R |
| D-I4 (Q-I4) | Hero không có số, tiêu chí D7/L9 cần "một con số" | **Bỏ tiêu chí con số.** Màn đầu mobile: vai trò + một nút | prompts L9 |
| D-I5 (Q-I6) | Ba nhóm trang 12 hàng, copy ghi 11 trang | **Chuyển Nhân sự số sang C7** (Sản phẩm đầu ra); bảng còn đúng 11 hàng | Cần sửa copy → 5b |
| D-I6 (Q-I10) | Tag viết tắt hay viết đủ | **Tắt ở card trang chủ, đủ ở trang case và S5.** Cùng màu nên vẫn nhận ra | Không cần sửa (copy đang đúng như vậy) |
| D-I7 (Q-I11) | S5 liên kết dự án bằng số | **Hiện tên dự án ngắn** | Cần chốt bộ tên ngắn → 5b |
| D-I8 (Q-I14) | "QA nội bộ 77 → 86/100" | **Bỏ hẳn** khỏi Deep dive ① | Cần sửa copy → 5b |

### 5b. Sửa copy — ✅ đã áp vào `phase-04-copy-vi.md` ngày 17/12 (Ngọc duyệt)
| # | Vị trí | Hiện tại | Đề xuất |
|---|---|---|---|
| E1 | S4 · bước 2 · Ví dụ | 28 landing page đối thủ · 6 pain point chung của ≥ 3 ICP | **44** landing page đối thủ · 6 pain point chung của ≥ 3 ICP |
| E2 | S5 · N1 · Ví dụ | … · Benchmark 28 landing page | … · Benchmark **44** landing page |
| E3 | Case 1 · C5 · Research | Benchmark 28 landing page đối thủ theo hero, messaging, proof, CTA; … | Benchmark **44** landing page đối thủ theo hero, messaging, proof, CTA; … |
| E4 | Case 1 · Ba nhóm trang · AI & No-code | Hàng "Nhân sự số · Hệ nhân vật cho các nhân sự số: 4 vai trò × 4 phong cách (phần hình ảnh, không phải PIC trang) · Live ↗" | **Xoá hàng.** C7 đã có dòng "[ẢNH] Hệ nhân vật Nhân sự số: 4 vai trò × 4 phong cách", giữ nguyên |
| E5 | Case 1 · Deep dive ① · Kết quả | trang live và làm chuẩn cho các trang Product sau (1WORK, 1SIGN) 🟢 · QA nội bộ 77 → 86/100 🟢 | trang live và làm chuẩn cho các trang Product sau (1WORK, 1SIGN) 🟢 |
| E6 | S5 · cột Dự án | 1, 3 · 2, 4 · 4, 1 … | Thay số bằng tên ngắn: **1 = Landing page 1Office · 2 = Ebook B2B · 3 = AI Sales & Marketing · 4 = Vincom Retail** |

Ngoài copy, `phase-01b-case-pool.md` mục A còn ghi "28 LP đối thủ benchmark". File này chỉ dùng để đối chiếu; đã sửa thành 44 cùng lúc.

### 5c. Còn mở (nhỏ, không chặn L4)
| # | Conflict | Ở đâu | Đề xuất mặc định nếu Ngọc không đổi |
|---|---|---|---|
| Q-I5 | Số "10" gọi 3 kiểu: "10 trang trong ~5 tuần" (card S3, bài học case 1), "10 bản demo" (C2, C8 case 1); case pool ghi "10 hạn HTML" | S3 card 1, case 1 | Thống nhất "10 bản demo" |
| Q-I7 | "Solution" mang 2 nghĩa: tên nhóm menu và tên một trong 4 master layout | Case 1 C2, Ba nhóm trang, C7 | Giữ; layout đặt 2 khái niệm ở 2 khối khác nhau để giảm nhầm |
| Q-I8 | Hai tiêu đề gần trùng: S4 "Tôi làm một dự án như thế nào", khối trong S7 "Tôi làm việc thế nào" | S4, S7 | Đổi khối S7 thành "Nguyên tắc làm việc" |
| Q-I9 | Case 4 dùng nhãn tiếng Anh "Content samples"; 3 case kia "Sản phẩm đầu ra" | Case 4 C7 | Giữ nếu có chủ ý (đúng tên nghề) |
| Q-I12 | Accordion S8: dòng 2 (số công bố) chưa có 🔵; có thêm liên kết từ S3 tới ghi chú số liệu không | S8 | Thêm 🔵 cho đối xứng; liên kết nhỏ dưới S3 |
| Q-I13 | Case 3, 4 không có nút link ngoài ở C1 | C1 case 3, 4 | Giữ không có nút |
| Q-I15 | Case 1 C5 ghi "Kiểm tra hiển thị trên 7 cỡ màn hình" như cho mọi trang; case pool chỉ ghi cho trang Vận hành | Case 1 C5 | Ngọc xác nhận |

**Thông tin:** kiểm tra 1office.vn/1sign ngày 17/12 vẫn là bản cũ ("1Sign Ký số không chạm, vận hành không giấy"), khớp với trạng thái "Sắp ra mắt" trong copy.

---

## 6. ĐỐI CHIẾU VỚI `phase-03-master-layout.md`

| Section | Master layout (v1.1–1.2) | Copy 17/12 | Kết luận |
|---|---|---|---|
| S0 Header | Tên · 5 anchor · VI \| EN · Tải CV | 4 anchor · VI \| EN · nút Liên hệ (17/12); menu "Về tôi" thay "Giới thiệu" | **Lệch nhẹ** (bỏ CV, Liên hệ thành nút) |
| S1 Hero | Chia đôi; eyebrow, H1 category-based ≤ 12 từ, sub có số, chip "Phù hợp vị trí", nút Xem dự án + Liên hệ | Badge, lời chào, chữ lớn "Marketing" + dòng vai trò (17/12 chiều, gần với chip "Phù hợp vị trí" của master layout), đoạn 2 câu không có số, nút Xem dự án (bỏ Tải CV 17/12); không chip | **Cần layout mới** (khác cấu trúc chữ; layout chia đôi vẫn là một phương án) |
| S2 Proof strip | Card 3 chỉ số + dải tên sản phẩm | Đã bỏ | **Bỏ** |
| S3 Dự án | Chip lọc + 1 case lớn + lưới 2 cột; card: ảnh, H3 kết quả, vai trò, 3 chỉ số có nhãn nguồn | 4 card, không chip; trường Mục tiêu · Phạm vi · Kết quả; không có H3 kết quả riêng; chưa có ảnh | **Đã đổi** → cần layout mới cho bộ trường mới |
| S4 Cách làm | Stepper 6 bước + panel (H3, đầu ra, số, ảnh) | 5 bước, mỗi bước 1 câu + ví dụ; không ảnh | **Đã đổi** → cần layout mới, nhẹ hơn stepper + panel |
| S5 Năng lực | 4 card theo **vị trí** (Product/Brand/Growth/Strategy), nền trung tính, không pastel | 5 năng lực theo **kỹ năng**, có ví dụ + link dự án; 5 họ pastel gắn theo năng lực (D-I3) | **Đã đổi** → cần layout mới; D11 đảo chiều (pastel nay gắn với năng lực) |
| S6 Lời nhận xét | Đã bỏ (D9) | Không có | **Khớp** (bỏ) |
| S7 Về tôi | 2 cột + dòng thời gian 3–5 mốc | Giới thiệu + 4 nguyên tắc + 4 mốc + chứng chỉ | **Khớp một phần** → giữ khung 2 cột, cần chỗ cho khối nguyên tắc |
| S8 Liên hệ | Banner, 3 nút (Email · LinkedIn · CV) + accordion ghi chú số liệu | Banner, 1 nút Gửi email (không LinkedIn, bỏ CV 17/12) + accordion "Về số liệu" | **Khớp** (bớt LinkedIn, CV) |
| S9 Footer | Tên · email · LinkedIn · năm · "Built by" | Tên · email · năm · "Tự viết, tự thiết kế và dựng cùng AI" | **Khớp** (bớt LinkedIn) |
| C1 Mở đầu | Nhãn vấn đề, H1 = kết quả, meta, link, ảnh | Tag năng lực, H1 mô tả dự án, meta, link (case 3, 4 không có), ảnh | **Khớp** (nhãn đổi từ "loại vấn đề" sang năng lực) |
| C2 Tóm tắt | 3 chỉ số + 2 câu | 3 ô + 1 đoạn; case 3, 4 không phải số | **Khớp**, component cần chịu giá trị chữ |
| C3 Bối cảnh | Đầu vào, ràng buộc, điều khó nhất | Danh sách/bảng; đã bỏ "ràng buộc" | **Khớp** |
| C4 Vai trò | Phụ trách / phối hợp / đo bằng | Phụ trách / Phối hợp | **Khớp** |
| Ba nhóm trang | Không có (chỉ ghi "biến thể hub") | Khối mới, dày nhất site | **Cần layout mới** |
| C5 Cách làm | 3–5 bước theo S4, mỗi bước 1 tài liệu | Case 1, 2 theo 5 bước; case 3 theo dự án; case 4 theo mảng | **Đã đổi một phần** → một layout phải chịu 3 biến thể |
| C6 Quyết định | 2–3 quyết định + lý do | Bỏ; ý tương tự nằm ở Deep dive case 1 | **Bỏ** |
| Deep dive | Không có | 3 mục × 4 trường (case 1) | **Cần layout mới** |
| C7 Đầu ra | Ảnh LP desktop + mobile | Giống; case 4 đổi tên "Content samples" | **Khớp** |
| C8 Kết quả & bài học | Số + nguồn | Kết quả + 3–4 bài học dài; case 4 có bảng tách 🟢/🔵 | **Khớp**, phần bài học dài hơn dự kiến |
| C9 Điều hướng | Trước/sau + Liên hệ | Giống; nút "Gửi email cho tôi" | **Khớp** |

**Tóm lại:**
- 7 khối khớp: S0, S8, S9, C1–C4, C7–C9.
- 1 khối khớp một phần: S7.
- 6 khối cần layout mới: S1, S3, S4, S5, Ba nhóm trang, Deep dive. C5 phải chịu được 3 biến thể.
- 3 khối bỏ: S2, S6, C6.

---

## 7. BƯỚC TIẾP THEO
1. Ngọc cho áp E1–E6 vào `phase-04-copy-vi.md` (hoặc sửa ở claude.ai rồi gửi lại file).
2. Chạy **L4**: 3 hướng nhận diện, mỗi hướng có 5 họ pastel cho N1–N5, áp lên Hero + một card dự án.
3. Song song: Ngọc bổ sung avatar và ảnh tài liệu đã che vào `PORTFOLIO/assets/`. Mình có thể chép ảnh live và bộ DE kit đang có trong phiên sang thư mục này khi cần.
