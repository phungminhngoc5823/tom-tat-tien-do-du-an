# Bộ prompt Claude Code — Portfolio v2 (copy có trước, layout định hình sau)

**Cập nhật 17/12/2026.** Thay bộ v1 (15/12). Phần research, case pool và copy bản Việt đã làm xong ở claude.ai, các prompt P1–P4 cũ không cần chạy nữa.
**Nguyên tắc chung:**
- `PORTFOLIO/phase-04-copy-vi.md` là **nguồn nội dung duy nhất**. Claude Code không viết lại, không rút gọn, không thêm claim. Nếu layout cần câu ngắn hơn hoặc thêm nhãn, ghi vào mục "Đề xuất sửa copy" để tôi duyệt.
- `phase-03-master-layout.md` (v1.2) chỉ để **tham khảo**: một số section đã đổi theo copy (bỏ S2 Dải số, Cách làm 5 bước, 5 năng lực, bỏ C6 ở trang case). Khi copy và master layout lệch nhau, copy thắng.
- **Layout theo nội dung, không theo khuôn (17/12):** không làm wireframe cả trang trước. Mỗi section chọn layout theo hình dạng nội dung của chính nó (số mục, độ dài, có số liệu hay ảnh). Chỉ dùng lại **thành phần nhỏ** (nút, tag, nhãn số liệu, khung ảnh, kiểu chữ); **không dùng lại layout cả section**. Hai section liền nhau không dùng cùng một pattern (ví dụ hai lưới card liên tiếp). Section đã duyệt vẫn có thể đổi layout nếu section sau cho thấy cần.
- **Cách làm từng section (chốt 17/12):** chạy L0 → L1 → L4 (chọn hướng nhận diện trên Hero) → L5 (khung code), rồi lặp **vòng S** cho từng section theo thứ tự: S1 Hero → S3 Dự án → S4 Cách làm → S5 Năng lực → S7 Về tôi → S8 Liên hệ → trang case. Sau S3 chạy **mốc R** một lần để rà soát tổng thể. L2, L3, L6 chỉ dùng nếu muốn làm cả trang một lượt.
- Mỗi bước dừng lại cho tôi duyệt rồi mới làm bước sau. `{…}` là chỗ tôi điền.

**File cần có trước khi bắt đầu:** `CLAUDE.md` (thư mục gốc) · `PORTFOLIO/`: phase-04-copy-vi.md · phase-04a-style-guide-vi.md · phase-03-master-layout.md · phase-02-benchmark.md · phase-01b-case-pool.md · `1CRM-LP/phase-04-design-system.md` · `PORTFOLIO/assets/` (ảnh LP đã che, 4 ảnh master layout LP, 2 file zip bộ visual DE, CV PDF).

---

## L0 · Khởi động phiên (mỗi lần mở phiên mới)
```
Đọc CLAUDE.md, PORTFOLIO/phase-04-copy-vi.md và PORTFOLIO/prompts-claude-code.md.
Tóm tắt trong 5 dòng: nội dung đã chốt gì, layout đang ở bước nào, bước tiếp theo là gì.
Chưa làm gì thêm.
```

## L1 · Kiểm kê nội dung (content inventory)
```
Đọc PORTFOLIO/phase-04-copy-vi.md. Copy là nguồn duy nhất, không sửa chữ.
Lập PORTFOLIO/phase-05a-content-inventory.md, với mỗi section của trang chủ và mỗi khối của trang case:
- Loại nội dung: đoạn văn / danh sách / bảng / số liệu / card / ảnh / nút.
- Độ dài: số chữ của phần dài nhất, số mục.
- Vai trò với nhà tuyển dụng: hiểu nhanh (đọc lướt 5 giây) hay đọc kỹ.
- Chỗ cần ảnh hoặc visual ([ẢNH]) và tài sản đã có trong PORTFOLIO/assets/.
- Section nào nội dung dày hoặc mỏng bất thường so với vị trí trên trang.
Thêm cột "Hình dạng nội dung" cho mỗi section, mô tả bằng chữ, chưa phải layout (ví dụ: "1 mục lớn + 3 mục nhỏ ngang cấp", "5 bước tuần tự, mỗi bước 1 dòng + 1 ví dụ", "bảng 4 dòng × 2 cột"). Gợi ý 2–3 pattern phù hợp với từng hình dạng.
Cuối file: bảng đối chiếu với phase-03-master-layout.md — section nào khớp, section nào đã đổi, section nào cần layout mới.
Chưa vẽ gì.
```

## VÒNG S · Làm trọn một section (lặp cho từng section)

**S-a · Phương án layout**
```
Section: {S1 Hero / S3 Dự án / …}.
Đọc phần copy của section này trong phase-04-copy-vi.md và dòng tương ứng trong phase-05a-content-inventory.md.
Đọc phase-02b-design-refs.md và xem ảnh trong refs/ (bắt đầu từ ref-board.png). Đối chiếu "Hình dạng nội dung" với bảng ref, chọn 2–3 ref hợp nhất
(nhiều số liệu ngắn → bento R3; quy trình từng bước → khung ghim khi cuộn R1; bảng nhiều dòng → lưới kẻ mảnh R4).
Làm 2–3 phương án wireframe xám cho riêng section này trong PORTFOLIO/wireframe/{id}.html, đổ copy thật, xem ở 1440 và 375.
Các phương án phải khác nhau thật về pattern (không chỉ đổi màu, đổi khoảng cách), xuất phát từ "Hình dạng nội dung" trong inventory. Không lặp pattern của section liền trước.
Mỗi phương án ghi: mã ref (phase-02b) và/hoặc site trong phase-02-benchmark.md; mượn gì (bố cục / kiểu chữ / hiệu ứng), bỏ gì; vì sao hợp với nội dung này; rủi ro.
Mỗi section tối đa 1 hiệu ứng chính, chạy một lần, có bản tĩnh khi bật giảm chuyển động. Không lặp hiệu ứng hoặc pattern của section liền trước.
Đánh dấu 1 phương án "khuyến nghị", giải thích ngắn. Giữ đúng design system L4 (màu, font, bo góc): ref chỉ quyết định bố cục và hiệu ứng, không đổi token.
Ghi lựa chọn ref vào phase-05b-layout-spec.md (mục "Lựa chọn ref theo section").
Đặt section này ngay dưới section liền trước (đã dựng) để thấy nhịp trang.
Chỉ làm section này. Giao ảnh chụp + bảng so sánh.
```

**S-b · Dựng bản hoàn chỉnh**
```
Tôi chọn phương án {A/B/C} cho {id}. Góp ý: {…}.
Dựng section bằng design system đã chọn: src/sections/{id}.html, .css (tiền tố .s-{id}), .js nếu cần (chỉ chạy trong [data-section]).
Chữ lấy nguyên văn từ phase-04-copy-vi.md. [ẢNH]: khung giữ chỗ đúng tỉ lệ. Không sửa global; cần thì đề xuất trước.
Chỉ thành phần nhỏ (nút, tag, nhãn số liệu, khung ảnh) mới đưa vào 02-components.css và ghi vào phase-05b-layout-spec.md (mục Component). Layout của section để trong file section.
Chạy build + qa + breaks ở 6 cỡ. Giao theo 4 phần. Cập nhật dev-tracking.
```

**S-c · Sửa theo góp ý (lặp đến khi duyệt)**
```
Sửa {id}: {danh sách góp ý}. Chỉ đụng file của section này. Chạy lại qa ở 6 cỡ. Giao theo 4 phần.
Khi tôi ghi "Duyệt {id}": đánh dấu Done trong dev-tracking, ghi layout đã chốt vào phase-05b-layout-spec.md.
```

## MỐC R · Rà soát tổng thể (chạy sau khi duyệt S3, và trước trang case)
```
Xem trang chủ ở 1440 và 375 với các section đã dựng.
Kiểm tra: nhịp khoảng cách giữa các section, cấp heading, màu pastel N1–N5 dùng nhất quán, thành phần nhỏ có đồng bộ không, chỗ nào hai section liền nhau trùng pattern hoặc trang bị đơn điệu.
Liệt kê điều chỉnh đề xuất, chia "sửa global" và "sửa section". Chưa sửa gì.
```

---

## L2 · Wireframe xám, 2 phương án (khi làm cả trang một lượt)
```
Từ phase-05a-content-inventory.md, làm wireframe xám (grayscale, không màu, không font riêng) bằng một file HTML: PORTFOLIO/wireframe/home.html và PORTFOLIO/wireframe/case.html (dùng case 1, vì là case dài nhất).
- Đổ copy thật từ phase-04-copy-vi.md, không dùng lorem ipsum.
- Với các section cần quyết định layout (S1 Hero, S3 Dự án, S4 Cách làm, S5 Năng lực; trang case: Tóm tắt, Ba nhóm trang, Cách làm, Deep dive), làm 2 phương án A/B đặt liền nhau, mỗi phương án ghi 1 dòng: ưu điểm, rủi ro.
- Tham khảo cách trình bày ở phase-02-benchmark.md; ghi rõ phương án nào mượn từ site nào.
- Xem ở 1440 và 375. Chụp ảnh 2 cỡ cho mỗi phương án.
Giao: link file, ảnh chụp, bảng tóm tắt các lựa chọn để tôi chọn.
```

## L3 · Chốt layout
```
Tôi chọn: {S1: A/B · S3: A/B · S4: A/B · S5: A/B · Case-Tóm tắt: A/B · …}. Góp ý thêm: {…}.
Cập nhật wireframe theo lựa chọn, thành một bản duy nhất.
Ghi PORTFOLIO/phase-05b-layout-spec.md: thứ tự section, cấu trúc lưới từng section ở desktop/tablet/mobile, thành phần (component) dùng lại, vị trí ảnh, hành vi tương tác (accordion, tab, hover).
Cuối file: "Đề xuất sửa copy" nếu layout cần câu ngắn hơn. Không tự sửa copy.
```

## L4 · Design system cá nhân
```
Lập PORTFOLIO/phase-05c-design-system.md, dựa trên nguyên tắc ở 1CRM-LP/phase-04-design-system.md v3.1 nhưng KHÔNG dùng font và màu cam của 1Office.
Đề xuất 3 hướng nhận diện, mỗi hướng gồm: màu nhấn, 5 họ pastel cho N1–N5 (chốt 17/12), màu chữ, font tiêu đề và font nội dung hỗ trợ tiếng Việt, bo góc.
Kiểm tra tương phản AA bằng script, ghi kết quả.
Áp cả 3 hướng lên Hero (dùng copy thật, layout đơn giản) và một card dự án trong foundation-preview.html để tôi chọn. Chưa dựng section.
```

## L5 · Khung code + lớp global
```
Sau khi tôi chọn hướng {A/B/C}: dựng khung theo mục "Quy tắc dev" trong CLAUDE.md:
src/css/00-tokens.css, 01-base.css, 02-components.css; src/js/00-core.js (setLang VI/EN với data-vi/data-en, localStorage key pf_lang, đọc ?lang=en, cập nhật <html lang>); src/sections.json; tools/build.py; tools/qa.py; tools/breaks.py; vn-compounds.txt.
Bản EN chưa có: để data-en trống và hiện bản VI khi thiếu EN, không tự dịch.
Dựng header + footer. Giao theo 4 phần: Preview · Nội dung đã triển khai · Điểm cần xác nhận · Điểm chưa hoàn thiện. Lập PORTFOLIO/phase-06-dev-tracking.md.
```

## L6 · Dựng từng section (khi làm cả trang một lượt)
```
Dựng section {S1 Hero / S3 Dự án / S4 Cách làm / S5 Năng lực / S7 Về tôi / S8 Liên hệ}.
Layout theo phase-05b-layout-spec.md, chữ lấy nguyên văn từ phase-04-copy-vi.md (Phần 1).
CSS tiền tố .s-{id}, JS chỉ chạy trong [data-section]. Không sửa global; cần thì đề xuất trước.
Avatar: placeholder. [ẢNH]: khung giữ chỗ đúng tỉ lệ, ghi chú ảnh cần đặt.
Chạy build + qa + breaks ở 6 cỡ. Giao theo 4 phần. Cập nhật dev-tracking. Chỉ làm section này.
```

## L7 · Template trang case
```
Dựng template /case/{slug} theo phase-05b-layout-spec.md và Phần 2 của phase-04-copy-vi.md, dùng lại component trang chủ.
Dựng case 1 trước (hub, dài nhất), sau đó case 2–4.
Ảnh tài liệu phải che theo D12 (tên khách hàng chưa công khai, số hợp đồng, thông tin đăng nhập, dữ liệu cá nhân). Thêm điều hướng case trước/sau. Giao theo 4 phần.
```

## L8 · Gắn bản EN (sau khi tôi gửi copy EN)
```
Đổ bản EN từ PORTFOLIO/phase-04-copy-en.md vào data-en của từng section. Không dịch thêm.
Kiểm tra xuống dòng và tràn chữ ở 6 cỡ với ?lang=en. Liệt kê chỗ bản EN dài hơn layout chịu được.
```

## L9 · QA tổng
```
Lập PORTFOLIO/phase-07-qa-report.md:
- Chạy qa.py, breaks.py ở 1440/1280/1024/768/375/320, cả VI và EN; liệt kê lỗi tràn ngang, console, xuống dòng xấu.
- Kiểm tra: anchor, link (link LP live, file CV), toggle ngôn ngữ + ?lang=en, reduced motion, tương phản AA, alt ảnh, thứ tự heading.
- Đối chiếu chữ hiển thị với phase-04-copy-vi.md từng câu; mọi con số có nhãn nguồn.
- Kiểm tra ảnh tài liệu đã che đủ theo D12.
- Mobile: trong một màn hình điện thoại thấy được vai trò và một nút (bỏ tiêu chí "một con số", chốt 17/12, Q-I4).
Phân loại lỗi: phải sửa / nên sửa / tuỳ chọn.
```

## L10 · Review & phát hành
```
Đọc lại toàn bộ trang như một nhà tuyển dụng vị trí {Product / Brand / Growth / Strategy} có 60 giây.
Ghi 3 điều họ hiểu ngay, 3 điều họ có thể bỏ lỡ, 3 sửa đổi ưu tiên.
Sau khi tôi duyệt: build bản cuối, ghi PORTFOLIO/phase-08-release-notes.md (phiên bản, thay đổi, việc còn lại, cách thêm case mới).
```

---

### Prompt phụ
- **Sửa nhỏ:** `Sửa {mô tả} ở section {id}. Chỉ đụng file của section này. Giao theo 4 phần.`
- **Copy vừa sửa ở claude.ai:** `phase-04-copy-vi.md vừa cập nhật. So với bản đang dựng, liệt kê chỗ chữ khác nhau rồi cập nhật đúng các chỗ đó. Không đổi layout.`
- **Kiểm tra claim:** `Rà toàn bộ chữ hiển thị, liệt kê mọi con số và claim, đối chiếu với phase-04-copy-vi.md và phase-01b-case-pool.md. Cái nào không khớp thì đánh dấu đỏ.`
- **Thêm case mới:** `Thêm case "{tên}": copy đã có trong phase-04-copy-vi.md. Dựng trang theo L7, thêm card vào S3. Không đổi layout.`
- **Đồng bộ về Project:** `Liệt kê các file trong PORTFOLIO/ đã tạo hoặc sửa từ {ngày} để tôi tải lên claude.ai Project.`
