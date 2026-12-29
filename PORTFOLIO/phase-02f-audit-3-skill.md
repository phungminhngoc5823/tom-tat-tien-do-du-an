# Portfolio Website — PHASE 02f: AUDIT BẰNG 3 SKILL + ĐỀ XUẤT CẢI THIỆN

**Ngày:** 29/12/2026 · **Phiên bản:** v1.0 · **Trạng thái:** `[PROPOSED]`. 29/12 Ngọc yêu cầu wireframe H2 → v1 + v2 (`phase-05b` mục 21, 21b); **Ngọc chọn quay về bản cũ (29/12)**. Q-F2…Q-F6 chưa trả lời. Chưa sửa `src/`, chưa sửa copy.
**Yêu cầu (29/12):** "Sử dụng skill open design lite, scrolltide ai studio và humanizer để phân tích và đề xuất cải thiện cho bản portfolio hiện tại. Cho phép phá vỡ cấu trúc nếu cần thiết."
**Bối cảnh:** M2+ (`phase-02e`, bớt chữ + 4 tương tác trên thẻ S3) đã dựng thử 28/12 và Ngọc chọn quay về bản cũ 29/12. Đề xuất ở đây đi theo hướng khác M2+: **một khoảnh khắc cuộn duy nhất** thay vì nhiều tương tác nhỏ.

**3 skill và vai trò:**
| Skill | Dùng để soát | Ghi chú |
|---|---|---|
| Scrolltide AI Studio (`house-style.md`, `patterns/`, `checks.md`, script `scrollshot.mjs`) | Nhịp cuộn, "khoảnh khắc cuộn", nền, màu nhấn, chuyển động | Ref mới **R19** `[REF]` (đề xuất thêm vào `phase-02b`) |
| Open Design Lite · `redesign-existing-projects` | Kiểu chữ, màu, layout, trạng thái, nội dung, thiếu sót | Bộ audit giao diện chung |
| Humanizer | Dấu hiệu "văn AI" trong copy | Chỉ đề xuất, theo quy tắc copy (không tự sửa) |

**Cách đo:** `scrollshot.mjs` chụp trang chủ ở 11 mốc cuộn (0–100%), 1440 và 390; script báo **không có lỗi chặn** (không lỗi console, không tràn ngang, font h1 tải đúng). Trang chủ cao **8,2 màn hình**.

---

## 1. Chẩn đoán chung (3 skill cùng chỉ ra)

> **Trang chủ đang cuộn như một tài liệu: 6 khối xếp chồng, khối nào cũng có tiêu đề giữa + câu sub + một khung trắng, khối nào cũng có một hiệu ứng nhỏ riêng. Không có khoảnh khắc nào khiến người xem nhớ.**

Định vị đã chốt (hướng C, "cầu nối Product–Brand–Growth, thể hiện qua **cách làm việc**") hiện nằm ở S4 Cách làm, giữa trang, cùng trọng lượng thị giác với S5 và S7. Đây là chỗ đáng "biểu diễn" nhất nhưng đang trông như một sơ đồ tĩnh.

---

## 2. Scrolltide · soát theo house style

| # | Quy tắc Scrolltide | Bản hiện tại | Mức |
|---|---|---|---|
| ST-1 | **Một khoảnh khắc cuộn**, gói trong một câu ("cuộn thì …") | Không có. 6 section, mỗi section 1 hiệu ứng vào cảnh (IntersectionObserver), 21 chỗ `data-fx/is-fx` → mọi thứ cùng "nháy" nhẹ, không có gì nổi | **Nặng nhất** |
| ST-2 | Phần còn lại **đứng yên** để khoảnh khắc đó đọc được | Hiệu ứng rải đều; S3, S5, S8 đều có chuyển động riêng | Trung bình |
| ST-3 | **Nền là giấy, không phải trắng** (47/57 bản sáng dùng giấy ấm) | `--c-bg: #FFFFFF`, các khối xen kẽ `#F4F5FA` (lạnh) | Nhẹ (đổi token, cần duyệt) |
| ST-4 | **Một màu nhấn** cho chi tiết nhỏ; thẻ và panel trung tính | Mực `#12152B` là nhấn chính ✅, nhưng 5 họ pastel xuất hiện ở thẻ S3 (nền cam/tím), S4 (decor), S5 (chấm), S8 (phong bì) → nhiều màu cùng lúc | Xung đột với quyết định đã chốt "5 họ pastel" → **Q-F3** |
| ST-5 | Chữ hiển thị đủ lớn, tracking âm | H2 30→48px, tracking 0 ở nhiều chỗ; "Marketing" lớn ✅ | Nhẹ |
| ST-6 | Không ô xám thay ảnh | Khung ảnh S7 đang trống (đã ghi ở L10 #1, chờ ảnh) | Đã biết |
| ST-7 | Có mở đầu và kết thúc rõ | Kết trang là phong bì + footer 1 dòng; không có "dải kết" | Nhẹ |
| ST-8 | Giảm chuyển động, không JS vẫn đọc được | ✅ đạt (đã QA L9) | — |

**Ứng viên khoảnh khắc cuộn có sẵn trong nội dung:** S4 đã có 5 bước nối bằng đường kẻ và một con trỏ "Minh Ngọc". Pattern **`drawn.md`** (SELENE, "đường đi tự vẽ, có người đi kèm và bộ đếm") khớp gần như nguyên vẹn: *"Cuộn thì đường đi vẽ dần qua 5 bước của một dự án, con trỏ Minh Ngọc đi theo, mỗi bước sáng lên kèm ví dụ thật từ 4 dự án."* Khoảnh khắc này cũng chính là định vị hướng C.

**Không hợp với portfolio này (bỏ):** phim cuộn khung hình (NAÏADE, cần footage), WebGL (Étale, Heliotrope, saanjh), video nền (Fluxora, Aurora, Monsoon, Glacier): không có media phù hợp, nặng file một-trang. **Không thêm Lenis**: giữ cuộn gốc, chỉ dùng một vòng rAF thuần (đúng quy tắc HTML/CSS/JS thuần).

---

## 3. Open Design Lite · audit giao diện

| # | Hạng mục | Phát hiện | Đề xuất |
|---|---|---|---|
| OD-1 | Nhịp layout | 5/6 section cùng khuôn: H2 giữa + sub + khung trắng bo góc có bóng (S4, S5, S7 đều là "cửa sổ" có 3 chấm) → lặp | Phá đối xứng: tiêu đề trái ở một số khối, bỏ khung ở S5 (để bảng nằm thẳng trên nền), giữ khung cho đúng 1 chỗ |
| OD-2 | Nhãn chữ hoa nhỏ | "BÀI TOÁN · VAI TRÒ · KẾT QUẢ · ĐIỂM NHẤN · VIỆC TIÊU BIỂU · NGUYÊN TẮC LÀM VIỆC · KINH NGHIỆM…" ở khắp nơi | Giảm còn 1–2 loại nhãn; phần còn lại dùng thứ bậc chữ (cỡ, đậm) thay nhãn |
| OD-3 | Mật độ chữ trên thẻ S3 | Mỗi thẻ 4 khối nhãn + 6–8 dòng chữ 13–14px; 4 thẻ ≈ 1,5 màn hình chữ nhỏ | Thẻ chỉ giữ: ảnh lớn · tên · 1 số lớn · nút (phần còn lại đã có trong case) → cần duyệt bỏ chữ (**Q-F4**) |
| OD-4 | Trạng thái trống | Khung ảnh S7 trống; case 1 ô "CHỜ"; case 4 ô chờ ảnh | Đã chờ ảnh (L10 #1); nếu chưa có ảnh trước khi gửi CV thì đổi khối S7 sang bố cục không cần ảnh |
| OD-5 | Thiếu sót kỹ thuật | **Không có favicon**, **không có thẻ og:** (chia sẻ link lên Zalo/Facebook/LinkedIn sẽ không có ảnh xem trước), chưa có trang 404 | Thêm favicon (chữ "N" mực trên nền giấy), `og:title/description/image` + ảnh chia sẻ 1200×630; 404 tính ở N-6 hosting |
| OD-6 | Màu bề mặt | Bóng đổ mực tím nhạt ✅; nền xen kẽ trắng / xám lạnh tạo "sọc" giữa các khối | Một nền giấy liền cả trang, chia khối bằng khoảng trắng + đường kẻ |
| OD-7 | Biểu tượng | Lucide (bộ "mặc định AI") | Giữ, ít ảnh hưởng; không ưu tiên |
| OD-8 | Kết trang | S8 phong bì đẹp nhưng footer 1 dòng nhỏ → trang "hụt" ở cuối | Dải kết: tên "Minh Ngọc" chữ lớn đo vừa bề ngang + email + 2 link (pattern `type.md` fit-to-width) |

---

## 4. Humanizer · soát copy (chỉ đề xuất, chờ duyệt)

**Điểm mạnh giữ nguyên:** số cụ thể có đơn vị (44 landing page, 14 TTTM trong 18 ngày, 91 fanpage từ nửa ngày còn 15–30 phút, 358 lead L1), câu Bài toán ngắn, xưng "tôi" nhất quán, nhãn nguồn 🟢/🔵 rõ ràng.

| # | Chỗ (`phase-04-copy-vi.md`) | Dấu hiệu | Câu hiện tại | Đề xuất sửa copy |
|---|---|---|---|---|
| HU-1 | S7 Nguyên tắc 03, 04 | Từ mơ hồ bị cấm ở CLAUDE.md mục 3 ("hiệu quả") + tự khen chung chung (§12, §13) | "…để xác định cách làm việc hiệu quả." · "…tối ưu thời gian và hiệu suất." | Thay bằng hành vi có bằng chứng sẵn trong copy, ví dụ 04: "Việc lặp lại thì làm thành mẫu hoặc tự động hoá, như workflow đăng bài cho 91 fanpage." |
| HU-2 | S7 tên 4 nguyên tắc | Nhãn đức tính chung (Chuyên nghiệp · Giao tiếp rõ ràng · Hợp tác win-win) ai cũng ghi được | "Chuyên nghiệp" | Đổi tên thành việc làm cụ thể: "Chốt scope trước khi làm" · "Trao đổi xong là có output" · "Hỏi rõ mục tiêu từng bên" · "Lặp lại thì chuẩn hoá" (giữ nguyên phần giải nghĩa) |
| HU-3 | S7 sub, S5 sub | Câu nói về chính trang thay vì nội dung (§25), bộ ba ép (§6) | "Nền tảng, nguyên tắc và quá trình làm việc." · "5 nhóm năng lực, mỗi nhóm gắn với dự án cụ thể." | Bỏ sub S7 (H2 "Về tôi" đủ nghĩa); S5 giữ hoặc bỏ tuỳ hướng chọn |
| HU-4 | Bài học cả 4 case | Cùng một khuôn lặp 12 lần: câu châm ngôn in đậm + 2 câu giải thích (§2, §6); 3 câu cùng mẫu "X **cũng là / là một phần của** Y" | "Claim control là một phần của positioning." · "Proposal và deck cũng là brand communication." · "Sàng lọc lead cũng là phần việc của marketing." | Mỗi case giữ 2 bài học mạnh nhất; đổi một nửa sang dạng "lần sau tôi sẽ…" hoặc kể một quyết định cụ thể. Không đổi kết luận (cần Ngọc chọn bài nào giữ: **Q-F5**) |
| HU-5 | Case 4 K2 | "Không chỉ X mà còn Y" (§1) | "Lead không chỉ cần đủ số lượng mà còn phải đúng ICP" | "Lead phải đúng ICP, đủ số lượng thôi chưa đủ." hoặc giữ nếu Ngọc thích nhịp này |
| HU-6 | Case 2 bài học 1 | Câu nghe sâu (§3) | "Ở quy mô chuỗi, quy trình chuẩn là điều kiện để nội dung đi xa." | "Với 91 fanpage, không có quy trình chuẩn thì không đồng bộ được." |
| HU-7 | Hero đoạn giới thiệu (đã chốt) | Câu 2 dài 35 chữ, mục tiêu chung chung | "Với cả B2B và B2C, mục tiêu của tôi đều là truyền tải thông điệp để khách hàng thấy rõ sản phẩm giải quyết được vấn đề gì của họ." | Tuỳ chọn, chỉ khi chọn H2/H3: rút còn "Ở cả B2B và B2C, tôi viết để khách hàng thấy sản phẩm giải quyết vấn đề gì của họ." |
| HU-8 | Thuật ngữ tiếng Anh dày | owned media, seasonal content, claim control, lead magnet, nurture… | — | Giữ (người đọc là nhà tuyển dụng marketing); chỉ Việt hoá ở tiêu đề H2 nếu có |

---

## 5. Ba hướng đề xuất

Sơ đồ so sánh: `qa/audit-3-huong.png` (không lên repo).

### H1 · Giữ cấu trúc, thêm một khoảnh khắc cuộn (nhẹ)
- **Ref:** R19 Scrolltide `drawn.md` (SELENE trajectory) · R18 (bỏ).
- **Mượn:** S4 thành sân khấu ghim ~340svh: đường kẻ tự vẽ qua 5 bước, con trỏ "Minh Ngọc" đi theo, bộ đếm "Bước 01/05", ví dụ từng bước hiện khi tới.
- **Bỏ:** hiệu ứng vào cảnh ở S3, S5, S8 (để trang đứng yên quanh khoảnh khắc chính).
- **Cùng lúc:** nền giấy liền trang (ST-3), favicon + og (OD-5), copy HU-1…HU-3.
- **Điểm màu:** đường kẻ đổi màu theo nhóm năng lực của từng bước.
- **Bản tĩnh:** giảm chuyển động → hiện 5 bước đầy đủ như bây giờ.
- **Ước lượng:** cao trang gần như không đổi; ít rủi ro; không đổi copy ngoài HU.

### H2 · "Cách tôi làm, qua 4 dự án" (phá cấu trúc vừa) ⭐ khuyến nghị
- **Ý:** gộp **S4 Cách làm + S5 Năng lực + phần chữ của S3** thành một sân khấu cuộn duy nhất ngay sau Hero. Cột "Ví dụ" của S4 và cột "Dự án" của S5 đã nối bước ↔ dự án ↔ năng lực; hiện đang bị chia ra 3 section.
- **Thứ tự mới:** Hero → **Sân khấu "5 bước" (ghim)**: cuộn qua 01 Mục tiêu → 05 QA, mỗi bước hiện ví dụ thật + chip dự án + nhóm năng lực (N1–N5) → **4 dự án dạng ảnh lớn** (ảnh + tên + 1 số + "Xem chi tiết", không còn khối chữ) → Về tôi rút gọn → **Dải kết** (Liên hệ + tên lớn + email).
- **Ref:** R19 `drawn.md` (đường đi) + `reveals.md` (khối dưới) + `type.md` (tên đo vừa bề ngang ở dải kết) · R17 mailawork (ảnh dự án lớn, ít chữ).
- **Bỏ:** section S5 riêng (năng lực thành chú thích trên sân khấu + một dòng công cụ), các nhãn chữ hoa trên thẻ, sub S5/S7.
- **Vì sao khuyến nghị:** định vị hướng C ("thể hiện qua cách làm việc") trở thành thứ đầu tiên người xem trải nghiệm sau Hero; mỗi dự án xuất hiện như bằng chứng của một bước thay vì một thẻ chữ dày. Khác M2+ ở chỗ: **không** thêm 4 tương tác nhỏ, chỉ một chuyển động cuộn; thẻ dự án đơn giản hơn chứ không phức tạp hơn.
- **Điểm màu:** mỗi bước mang màu nhóm năng lực chính của bước đó; phần còn lại mực + giấy.
- **Ước lượng:** trang chủ ~8,2 → ~6 màn hình; chữ giảm ~35% (chữ bỏ đi đều còn trong trang case).
- **Phải duyệt:** đổi cấu trúc đã chốt (6 section → 5) và bỏ chữ trên thẻ (**Q-F1, Q-F4**).

### H3 · Trang chủ là 4 chương dự án (phá cấu trúc mạnh)
- **Ý:** sau Hero là 4 "chương" toàn màn hình, mỗi chương một dự án: ảnh thật lớn (LP live, KV Dream Christmas, chatbot 1AI, bìa ebook), 1 số, 1 câu, nút. Cách làm và Năng lực chuyển vào cuối trang thành một dải ngắn, hoặc vào trang case.
- **Ref:** R19 NAÏADE (cảnh rộng → từng sản phẩm, thẻ hạ xuống ở mỗi nhịp, nhưng dùng ảnh tĩnh thay phim) · R17 mailawork.
- **Bỏ:** S4, S5 ở trang chủ (hoặc thu thành 1 dải).
- **Điểm màu:** nền mỗi chương là họ pastel của dự án.
- **Rủi ro:** ít chữ nhất, nhìn "portfolio sáng tạo" nhất, nhưng **định vị hướng C mất chỗ đứng** trên trang chủ; gần với hướng M2+ "mỗi dự án một thế giới màu" mà Ngọc vừa bỏ.

### So sánh nhanh
| | H1 | H2 ⭐ | H3 |
|---|---|---|---|
| Khoảnh khắc cuộn | S4 vẽ đường | Sân khấu 5 bước + dự án | 4 chương dự án |
| Đổi cấu trúc đã chốt | Không | Có (gộp S4 + S5) | Có (bỏ S4, S5) |
| Định vị hướng C | Giữ | **Mạnh hơn** | Yếu đi |
| Chữ trang chủ | −5% | ≈ −35% | ≈ −50% |
| Rủi ro / công | Thấp / 1 phiên | Trung bình / 2–3 phiên | Cao / 3+ phiên |

---

## 6. Việc làm được ngay, không phụ thuộc hướng nào
1. Favicon + thẻ og (OD-5): không đổi giao diện, chỉ thêm `<head>`.
2. Nếu ảnh S7 chưa có khi gửi CV: phương án bố cục S7 không cần ảnh (OD-4).
3. HU-1 (bỏ "hiệu quả", "hiệu suất") vì vi phạm quy tắc viết đã có.

## 7. Câu hỏi mở
- **Q-F1:** Chọn H1 / H2 ⭐ / H3?
- **Q-F2:** M2+ bị bỏ vì điều gì (quá nhiều chuyển động · thẻ tab khó dùng · màu nền đổi · mất chữ · khác)? Câu trả lời quyết định giới hạn của H2.
- **Q-F3:** Quy tắc Scrolltide "một màu nhấn" xung đột với "5 họ pastel" đã chốt. Giữ 5 họ nhưng chỉ dùng ở chip/chấm/đường kẻ (không tô nền thẻ), được không?
- **Q-F4:** Cho phép bỏ khỏi trang chủ các trường Vai trò / Kết quả (3 ý) / Điểm nhấn của thẻ dự án (vẫn còn trong case)?
- **Q-F5:** Duyệt HU-1…HU-6? Với HU-4, mỗi case giữ 2 bài học nào?
- **Q-F6:** Thêm R19 Scrolltide vào `phase-02b-design-refs.md`?
