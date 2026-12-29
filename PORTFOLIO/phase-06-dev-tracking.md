# Portfolio Website — PHASE 06: DEV TRACKING

**Ngày:** 17/12/2026 · **Phiên bản:** v0.2 · **Trạng thái:** L5 xong; header + footer sửa theo góp ý 17/12, chờ duyệt

## Cách chạy (từ thư mục `PORTFOLIO/`)
```bash
python3 -I tools/build.py          # ghép src/ → dist/index.html (một file, font + icon nhúng)
python3 -I tools/qa.py             # 6 cỡ × VI/EN → qa/qa-report.md, ảnh ở qa/shots/
python3 -I tools/breaks.py         # xuống dòng xấu → qa/breaks-report.md
```
Thêm icon: ghi tên vào `src/icons/icons.txt`, chạy `python3 -I tools/make_sprite.py <lucide-static/icons> src/icons/icons.txt src/icons/sprite.svg`.
Thêm section: tạo `src/sections/{id}.html|css|js`, đổi `status` trong `src/sections.json` từ `placeholder` sang `built`.

## Cấu trúc
```
PORTFOLIO/
  src/
    css/      00-tokens · 01-base · 02-components · 90-dev-placeholder (chỉ khi còn placeholder)
    js/       00-core.js (song ngữ)
    sections/ header.html|css|js · footer.html|css · {id}.html|css|js
    fonts/    woff2 latin + vietnamese, faces.json
    icons/    icons.txt, sprite.svg (Lucide 1.93.0, ISC)
    page.html · sections.json · vn-compounds.txt · en-compounds.txt
  tools/      build.py · qa.py · breaks.py · browser-check.js · make_sprite.py · (L4) contrast.py, build_l4_preview.py
  dist/       index.html (bản build)
  qa/         qa-report.md · breaks-report.md · shots/
```

## Tiến độ
| Bước | Hạng mục | Trạng thái | Ghi chú |
|---|---|---|---|
| L5 | Token, base, component, core.js, build/qa/breaks, vn-compounds | ✅ Xong · chờ duyệt | QA 0 lỗi, breaks 0 |
| S0 | Header | ✅ Dựng · chờ duyệt (lần 2) | Sticky, ngăn kéo < 1024, đánh dấu section đang xem; nút Liên hệ thay Tải CV |
| S9 | Footer | ✅ Dựng · chờ duyệt (lần 2) | Bỏ dòng ghi chú "Tự viết…" |
| S1 | Hero | ✅ Done (Ngọc duyệt 17/12) | `src/sections/hero.html\|css\|js` · A1p · hiệu ứng vào trang chạy một lần · nền vệt sáng N2/N5 -50 |
| S3 | Dự án | ✅ Duyệt 18/12 | Mốc R ✅ đã áp (`phase-05e-moc-r.md`) |
| S4 | Cách làm | ✅ Duyệt 19/12 | `qa/s4/` |
| S5 | Năng lực | ✅ Duyệt 19/12 (D2 pastel) | `src/sections/nang-luc.*` · `qa/s5/` |
| S7 | Về tôi | ✅ Duyệt 19/12 | `src/sections/ve-toi.*` |
| S8 | Liên hệ | ✅ Duyệt 21/12 (D) | `src/sections/lien-he.*` |
| Case | 4 trang case | 🟡 Case 1 làm từng khối · **C1 ✅ duyệt 21/12 (G2), đã dựng** · **C2 Bối cảnh dự án ✅ duyệt 21/12 (A2), đã dựng** · **C3 Bài toán + C4 Vai trò ✅ duyệt 21/12 (B), đã dựng** · **Ba nhóm trang ✅ duyệt 21/12 (A3), đã dựng** · **C5 Cách làm ✅ duyệt 22/12 (v3), đã dựng** · **Deep dive ✅ duyệt 22/12 (v6), đã dựng** | `dist/case/landing-page-1office/index.html` · `src/sections/case1-mo-dau.*` · `src/sections/case1-tom-tat.*` · `src/sections/case1-boi-canh.*` · `src/sections/case1-ba-nhom.*` · `src/img/case1/ba-nhom/` · `src/sections/case1-cach-lam.*` · `src/img/case1/cach-lam/` |

## Nhật ký
**17/12 · L5**
- **Song ngữ:** `data-vi` / `data-en`; khi chưa có EN thì giữ VI và gắn `lang="vi"` cho phần tử; `?lang=en` ghi đè; lưu ở `pf_lang`; đổi ngôn ngữ thì URL cập nhật theo.
- **Font:** nhúng base64. Bản build 389 KB, trong đó font khoảng 270 KB.
- **Chống tách cụm:** `vn-compounds.txt` và 2 quy tắc tự động: số + chữ liền sau, "·" không đứng đầu dòng.
- **QA ở 6 cỡ × 2 ngôn ngữ:** không tràn ngang, không lỗi console, anchor đủ, tương phản đạt, vùng chạm ≥ 24px. 10/10 kiểm tra tương tác đạt (đổi ngôn ngữ, nhớ lựa chọn, anchor không bị header che, ngăn kéo + Esc, giảm chuyển động).
- **Sửa trong vòng:** link tên ở header và link email ở footer có vùng chạm < 24px trên mobile; đã tăng lên ≥ 24px.

**17/12 · Góp ý header/footer (Ngọc)**
- **Header:** bỏ nút "Tải CV" (mỗi vị trí ứng tuyển gửi một bản CV riêng). Thay bằng nút "Liên hệ" dẫn tới S8; menu còn 4 mục (Dự án · Cách làm · Năng lực · Về tôi). Nút Liên hệ có nền xám nhạt khi đang xem S8, thay cho mục menu đã bỏ. Icon `download` đã gỡ khỏi sprite.
- **Footer:** bỏ "Tự viết, tự thiết kế và dựng cùng AI.", còn "© 2026". Trên mobile, email xuống dòng riêng và ẩn dấu "·" để dấu không treo cuối dòng.
- **Copy:** đã sửa `phase-04-copy-vi.md` (menu, nút header, footer, dòng lịch sử).
- **Hero và S8 (Ngọc duyệt):** bỏ luôn Tải CV. Hero còn "Xem dự án", S8 còn "Gửi email cho tôi". Không cần file CV PDF.
- **QA:** 0 lỗi, breaks 0.

**17/12 · S1 Hero S-a**
- Thêm `tools/build_wireframe.py {id}`: ghép `wireframe/src/{id}.html` với header/footer thật, section liền sau là khung giữ chỗ → `wireframe/{id}.html`.
- 3 phương án A/B/C, đo ở 6 cỡ: không tràn ngang, không lỗi console. C để nút rơi khỏi màn đầu ở 320.
- Ghi chú kỹ thuật: cụm "Product Marketing" nằm trong `vn-compounds.txt` nên không tự xuống dòng; phương án nào cần ngắt 2 dòng phải tách bằng thẻ.

**17/12 chiều · S1 Hero S-a v2**
- Copy (Ngọc yêu cầu): chữ lớn "Product Marketing" → "Marketing"; thêm dòng vai trò "Product · Brand · Growth · Strategy"; title tag "Phùng Minh Ngọc · Marketing" (đã đồng bộ `src/sections.json`).
- Wireframe 4 biến thể: A1, A2 (2 cách thể hiện dòng vai trò), B (chữ thường), C (tag). Cỡ chữ lớn theo bề rộng khung (22cqi), A có thêm trần 26svh.
- Đo ở 6 cỡ: không tràn ngang, không lỗi console; nút trong màn đầu ở 1440×900 và 375×812 với cả 4 biến thể.
- Góp ý A1 (ô trống bên trái đoạn giới thiệu): thêm A1p (ảnh vào ô trống) và A1r (dòng vai trò vào ô trống). A1x, A1y có sẵn trong `wireframe/src/hero.html` (file được sửa ngoài phiên), giữ nguyên.

**17/12 chiều · S1 Hero S-b (Ngọc chốt A1p)**
- Dựng `src/sections/hero.html` + `hero.css`, không đụng file global. `sections.json`: hero = built.
- H1 gồm lời chào + "Marketing" → tên trang đọc được "Xin chào, tôi là Minh Ngọc Marketing". Section gắn `aria-labelledby` vào H1 (không thêm chữ mới).
- "Marketing" và dòng vai trò là chữ tiếng Anh dùng chung, gắn `lang="en"`, không có data-vi/data-en. Các chữ còn lại chờ bản EN.
- Cỡ chữ lớn: `min(22cqi, 16.5rem)`, màn thấp hơn 860px thì thêm trần 26svh. 1440: 264px, 1280×800: 208px, 375: 73px.
- Ảnh: 2 khối placeholder gradient (vuông 220px ở desktop, tròn 56/44px cạnh lời chào ở < 1024), đều `aria-hidden`. Khi có ảnh: một `<img alt>` cho khối lớn, khối nhỏ `alt=""`.
- QA 0 lỗi (H1 = 1), breaks 0.

**17/12 chiều · S1 Hero S-c (góp ý: "nhạt, thiếu hiệu ứng")**
- Màu: 4 vai trò mang màu chữ của họ năng lực (Product N2 · Brand N4 · Growth N3 · Strategy N1). Quầng pastel N2/N5/N4 mờ sau chữ lớn, trôi chậm, mờ dần ở mép trên/dưới.
- Chuyển động vào trang (~1,9s, một lần): badge → lời chào → "Marketing" nổi lên từng chữ cái (mờ → rõ) → gạch gradient vẽ từ trái sang → 4 vai trò lần lượt hiện → ảnh, đoạn giới thiệu, nút. Xong thì trả "Marketing" về chữ liền.
- Chi tiết sống: chấm trạng thái nhấp nháy; gạch gradient chảy màu chậm (10s); quầng màu dịch theo chuột (desktop).
- An toàn: không JS hoặc bật giảm chuyển động → không ẩn gì, không chạy hiệu ứng. `?fx=0` tắt toàn bộ.
- Công cụ: `tools/browser-check.js` chờ `data-anim="run"` xong mới đo/chụp; thêm 2 kiểm tra (hiệu ứng chạy xong hiện đủ nội dung; giảm chuyển động hiện ngay). QA 0 lỗi, breaks 0.
- Video/ảnh: `wireframe/s1/fx/` (hero-fx-1440.mp4, hero-fx-mobile.mp4, timeline, trước/sau).

**17/12 chiều · Quy tắc ref cho vòng S (Ngọc chốt)**
- Nhận gói `portfolio-refs.zip`: 15 ảnh → `refs/` (ref-board.png + R1–R7). Gói **không có** `phase-02b-design-refs.md`; đã tạo bản chép tạm từ chữ trên board (v0.1), chờ bản gốc.
- Ghi quy tắc vào `prompts-claude-code.md` (S-a), `CLAUDE.md` (mục đọc trước 5b), `phase-02b-design-refs.md`; thêm mục 5 "Lựa chọn ref theo section" trong `phase-05b-layout-spec.md`.
- S1 Hero đối chiếu ngược: lệch quy tắc 4 (4 chuyển động lặp ngoài hiệu ứng chính). Chờ Ngọc quyết có áp cho Hero không.
- Ngọc: "ref chỉ là ref, đọc và lựa chọn phù hợp" → Claude Code tự chọn. Áp quy tắc 4 cho Hero: giữ chuỗi vào trang làm hiệu ứng chính duy nhất; chấm trạng thái, gạch gradient, quầng pastel thành tĩnh; bỏ quầng theo chuột.
- Góp ý "màu mè quá": (10:07, sửa ngoài phiên) vai trò về màu mực, màu họ năng lực để dành cho S5; 3 quầng → 1 quầng tím. Claude Code thay tiếp 1 quầng (còn lộ viền tròn) bằng vệt sáng gradient tím → xanh rất nhạt từ góc phải trên (tông -50 của N2, N5). So sánh: `wireframe/s1/bg/`.

**17/12 · Duyệt S1 Hero.** Layout chốt ghi ở `phase-05b-layout-spec.md` mục 4b.

**17/12 · S3 Dự án S-a.** Đọc lại `phase-02b`, xem R3/R4/R5. 3 phương án xám: A Bento (R3+R5, khuyến nghị), B Danh sách kẻ mảnh (R4), C Thẻ xếp chồng (R2+R1). `wireframe/src/du-an.html` → `wireframe/du-an.html?opt=a|b|c`; ảnh `wireframe/s3/`. Tràn ngang 0 ở 1440/1280/1024/768/375/320, 0 lỗi console. Ghi ref: `phase-05b` mục 5 + mục 6. Chờ Ngọc chọn.

**17/12 · S3 S-a v2 (gọn chữ).** Ngọc: "nhiều chữ quá", tham khảo monday / ClickUp / CleverTap / LP đã làm. Mở mạng cho 3 site (Ngọc duyệt); chụp ClickUp, CleverTap, 4 LP 1Office (1CRM, Nhân sự, CEO, Nhân sự số); monday không hiện bố cục (ảnh/CSS ở CDN khác bị chặn). 3 phương án mới D Tab · E Thẻ ngang · F Danh sách mở rộng (khuyến nghị). Chữ hiện lúc đầu: v1 361–372 từ → D 125 · E 289 · F 224; không bớt chữ copy. Tràn ngang 0 ở 6 khổ, 0 lỗi console; tab D (bấm, phím mũi tên) và accordion F chạy đúng. v1 lưu `wireframe/du-an-v1.html`. Ghi `phase-05b` mục 5 + 6a.

**18/12 · S3 S-a v3 (phương án lai).** Ngọc: mix A–F ra 2–3 PA tối ưu. G = A + F + E (khuyến nghị) · H = F + D · I = A + E + F. Chữ hiện lúc đầu 204–212 từ (v1: 361–372). Tràn ngang 0 ở 6 khổ, 0 lỗi console; mở/gập G, chọn dự án H (desktop chọn một, mobile mở từng mục) chạy đúng. v2 lưu `wireframe/du-an-v2.html`. Ghi `phase-05b` mục 5 + 6b.

**18/12 · S3 S-b · dựng phương án G (Ngọc chọn).** `src/sections/du-an.html|css|js`; `sections.json` du-an → built. Thêm component C-FIELD (`field-label`) và C-FRAME (`frame`) vào `02-components.css` (bản trước: scratchpad `02-components.before-s3.css`), ghi `phase-05b` mục 2. `vn-compounds.txt` thêm cụm S3. `tools/build.py`: khoảng số "15–30" không xuống dòng ở dấu gạch (chèn U+2060). `tools/browser-check.js`: 5 kiểm tra S3 (gập sẵn, bấm mở/gập, Enter, số đếm dừng đúng 8 · 10 · 4, giảm chuyển động hiện số cuối). QA 6 cỡ × VI/EN: tổng lỗi 0, breaks 0, console sạch, mọi tương tác ✅. Ảnh `wireframe/s3/build/`. Link "Xem dự án" trỏ `/case/{slug}` theo copy (trang case chưa dựng). Ảnh ★ là khung giữ chỗ.

**18/12 · S3 thử ghim cuộn.** Ngọc thấy G chưa đẹp, muốn kiểu ghim cuộn. 3 bản token thật: P1 mục lục ghim trái (khuyến nghị), P2 thẻ xếp chồng, P3 Kết quả ghim phải. `wireframe/du-an.html?opt=p1|p2|p3`; bản S-a cũ lưu `du-an-v3.html` (v1, v2 như trước). Tràn ngang 0 ở 6 khổ, 0 lỗi console. Ảnh + video `wireframe/s3/ghim/`. Lưu ý: chọn ghim cho S3 thì S4 không dùng ghim. Chưa đụng `src/sections/du-an.*`.

**18/12 · S3 thử tách 4 section.** A cùng khung xen kẽ, B mỗi dự án một bố cục theo copy (khuyến nghị). Ảnh tạm CSS tô nhạt theo họ năng lực, có nhãn ảnh cần thay. `wireframe/du-an.html?opt=a|b`; bản ghim lưu `du-an-ghim.html`. Tràn ngang 0 ở 6 khổ, 0 lỗi console. Ảnh + video `wireframe/s3/tach/`. Chưa đụng `src/sections/du-an.*`.

**18/12 · Rà soát section flow.** Ngọc thấy cấn về flow và chỗ đặt chi tiết dự án. Lập `phase-05d-section-flow.md` v0.1: flow hiện tại, đánh giá, so sánh trang riêng / pop up / mở rộng tại chỗ (khuyến nghị trang riêng), đề xuất S3 một section thẻ có ảnh + đề xuất sửa copy bỏ Phạm vi khỏi thẻ. Chờ Q-F1 → Q-F4.

**18/12 · Chốt flow + dựng lại S3.** Ngọc: "Đồng ý cả 3 đề xuất" → D-F1 chi tiết ở trang riêng `/case/{slug}`; D-F2 S3 một section, 1 thẻ lớn + 3 thẻ có ảnh; D-F3 bỏ Phạm vi khỏi thẻ (đã sửa `phase-04-copy-vi.md`, có ghi lịch sử). Viết lại `src/sections/du-an.html|css|js` (bản G lưu ở scratchpad `g-backup/`). Ảnh tạm vẽ bằng CSS, tô nhạt theo họ năng lực, `?ph=1` hiện nhãn ảnh cần thay. Cả thẻ bấm được (link phủ thẻ), viền focus bao cả thẻ. Hiệu ứng chính: số Kết quả 8 · 10 · 4 · 358 đếm lên một lần. `tools/build.py`: cụm có "&" (Research & Strategy…) giờ được nối đúng (trong HTML là `&amp;`). `vn-compounds.txt` thêm: báo cáo · trên website · từ 07/2026. `browser-check.js`: bỏ 3 kiểm tra mở/gập cũ; thêm kiểm tra link case phủ thẻ và bấm vào ảnh mở case; kiểm tra số đếm thêm 358. QA 6 cỡ × VI/EN: tổng lỗi 0, breaks 0, console sạch, tương tác ✅. Ảnh `wireframe/s3/final/`. Ghi `phase-05b` mục 6f, `phase-05d` v0.2.

**18/12 · Sửa theo góp ý (Hero + S3).**
- Hero vừa một màn đầu trên desktop: `hero.css` (bản trước ở scratchpad `hero.before-fit.css`). Chi tiết `phase-05b` cuối mục 4b.
- S3: sub trải ngang + chia đều dòng; màu vùng ảnh theo thương hiệu dự án (D-S3-1); Kết quả 3 thẻ nhỏ thành 3 dòng "khoá + chú thích", subgrid cho thẻ thẳng hàng; chữ theo đề xuất E-S3-1 → 4 (`phase-05d` mục 7, **chưa ghi vào copy**, chờ duyệt). Bản trước lưu scratchpad `s3-v1final/`.
- `vn-compounds.txt` thêm: toàn bộ funnel · các kênh của chuỗi. `browser-check.js`: kiểm tra số đếm thêm 3 · 4 · 14 · 91.
- QA 6 cỡ × VI/EN: tổng lỗi 0, breaks 0, console sạch, tương tác ✅. Ảnh `wireframe/s3/final/`, `wireframe/s1/fit/`.

**18/12 · S3 sửa vòng 2.** Ngọc duyệt E-S3, chỉnh: tên Vincom "Truyền thông Vincom Retail"; Kết quả viết 3 dòng câu liền, không tách khoá + chú thích. Đã ghi `phase-04-copy-vi.md` (bản trước: scratchpad `phase-04-copy-vi.before-es3.md`). `du-an.html|css`: danh sách `.s-du-an__list`; đếm số chỉ ở thẻ ★. Số + đơn vị nối bằng khoảng trắng không ngắt ngay trong nguồn (số nằm trong `<b>` nên build không tự nối). `vn-compounds.txt` thêm "dịch vụ B2B". QA tổng lỗi 0, breaks 0.

**18/12 · Duyệt S3.** Ngọc: bỏ "của chuỗi" ở dòng Owned media, còn lại duyệt. Đã sửa `du-an.html` + `phase-04-copy-vi.md`; build, QA 0 lỗi, breaks 0.

**18/12 · Mốc R.** Rà trang chủ ở 1440 / 375 (`wireframe/moc-r/`). Lập `phase-05e-moc-r.md`: 7 đề xuất sửa global (G-R1 → G-R7), 6 đề xuất sửa section (S-R1 → S-R6, trong đó 2 đề xuất sửa copy), định hướng S4–S8, câu hỏi Q-R1 → Q-R6. Chưa sửa gì.

**18/12 · Áp Mốc R (Ngọc: "áp theo khuyến nghị").** Token: `--section-y` ≤ 96, `--fs-h2` 30 → 48, thêm `--fs-h3-lg`, `--fs-small` 15. `01-base.css`: `.section--alt`; `sections.json` S4, S7 `"bg": "alt"`; `build.py` gắn lớp cho khung giữ chỗ. `02-components.css`: C-TAG, C-STAT. S3: tag C-TAG, số C-STAT, thẻ ★ 32px, link "Xem chi tiết", sub mới, ảnh mobile 16:7. Hero: đệm dưới 24px. Copy: S-R5, S-R6 vào `phase-04-copy-vi.md`. Bản trước: scratchpad `backup-mocr/`. QA 0 lỗi, breaks 0, Hero vừa màn đầu. Tiếp: S4 Cách làm.

**18/12 · S4 Cách làm S-a.** Đọc `phase-02b`, ref-board, copy S4, inventory S4. 3 phương án: A Đường nối ngang (LP 1Office Workflow + gạch `--sig`, khuyến nghị), B Bảng kẻ mảnh (R4 + Catherine O'Brien), C Ghim khi cuộn (R1). `wireframe/src/cach-lam.html` → `wireframe/cach-lam.html?opt=a|b|c`; ảnh + video `wireframe/s4/`. Tràn ngang 0 ở 6 khổ, 0 lỗi console. `vn-compounds.txt` thêm "≥ 3 ICP". Ghi `phase-05b` mục 5 + 7.

**18/12 · S4 Cách làm S-b (Ngọc chọn A).** Dựng `src/sections/cach-lam.html|css|js` từ wireframe A; `sections.json` → `built`. Thêm subgrid ≥ 1024 cho đường kẻ "Ví dụ" 5 cột thẳng hàng (wireframe bị lệch ở bước 4 do mô tả 4 dòng). `vn-compounds.txt` thêm: dự án · đối thủ · khách hàng · competitive benchmark · theo category. `browser-check.js` thêm 3 kiểm tra S4 (giảm chuyển động hiện sẵn; 5 bước có h3 + Ví dụ, đang chờ trước khi cuộn; cuộn tới → vẽ xong, `data-anim="done"`). QA 6 cỡ × VI/EN: tổng lỗi 0, console sạch, tương tác ✅. breaks còn 2 báo nhầm ("Auto-post cho 91 fanpage" ở 1024: thực tế 2 dòng "Auto-post cho / **91** fanpage", công cụ bỏ qua chữ trong `<b>`). Ảnh + video `qa/s4/`.


**18/12 · S4 góp ý "nhạt, dày chữ".** Chẩn đoán: 5 cột hẹp (~214px ở 1440) → mỗi cột ~10 dòng chữ xám cùng màu, điểm nhấn chỉ có gạch 3px + nút viền mảnh. Vẽ 4 hướng sửa (không đổi chữ) trên bản dựng: `wireframe/cach-lam-fix.html?opt=1|2|3|4` (1 nút đậm + chip Ví dụ · 2 dải tên + bảng chi tiết trắng · 3 số lớn 01–05 · 4 so le trên/dưới đường nối, khuyến nghị). Ảnh `wireframe/s4-fix/` (`s4-fix-sheet-1440.jpg`, `o{1-4}-{1440,1024,375}.png`). Tràn ngang 0, 0 lỗi. Chưa đụng `src/sections/cach-lam.*`.

**18/12 · S4 vòng sửa 2.** Ngọc: 4 hướng sửa đều xấu, cần sáng tạo hơn. Đọc lại `phase-02b` + ref-board, vẽ 3 concept mới: V Vòng lặp (khuyến nghị), D Tài liệu có bình luận, K Bảng dự án. `wireframe/cach-lam-v2-{v|d|k}.html`, ảnh `wireframe/s4-v2/`. Tràn ngang 0 ở 6 khổ, 0 lỗi console. Ghi `phase-05b` mục 7c. Chưa đụng `src/sections/cach-lam.*`.

**18/12 · S4 vòng sửa 3 (mix + decor).** Ngọc: mix các phương án, decor còn nhạt, tham khảo Cleo/monday. monday.com không tải được CSS/ảnh (host bị chặn) → dùng ref R2 + hiểu biết. 2 bản: M1 Vòng lặp + icon, M2 Timeline dự án (khuyến nghị). `wireframe/cach-lam-v3-{m1|m2}.html`, ảnh + video `wireframe/s4-v3/`. Tràn ngang 0 ở 6 khổ, 0 lỗi console. 3 đề xuất global G-D1 → G-D3 chờ duyệt (`phase-05b` mục 7d).

**18/12 · S4 vòng sửa 4.** Ngọc: A và Vòng lặp ok, màu chưa đẹp, nút đen không ổn, trái/phải lệch. Làm 2 bảng màu (P1 đủ 5 họ theo vòng màu, P2 tông lạnh; trộn `oklch`), nút trắng viền màu, vòng nằm trong khối trắng cao bằng danh sách. `wireframe/cach-lam-v4-{ring|a}-{p1|p2}.html`, ảnh `wireframe/s4-v4/`. Tràn ngang 0, 0 lỗi. `phase-05b` mục 7e.

**18/12 · S4 vòng 4 không đạt.** Ngọc: cả hai (Vòng lặp, A) đều xấu. Hỏi lại, Ngọc chỉ ra 3 lỗi chính: (1) màu cầu vồng pastel, (2) bố cục, (3) chữ và nhịp. Ngọc sẽ gửi link/ảnh mẫu phần "quy trình" Ngọc thấy đẹp; tiếp tục làm S4 trước khi sang S5. Ghi chú: (1) liên quan dải `--sig` dùng chung (gạch chân Hero) → nếu đổi sẽ rà lại Hero. Chờ mẫu.


**18/12 · Học ClickUp & monday (theo yêu cầu Ngọc, trước khi làm tiếp S4).**
- Cào 4 trang bằng Playwright ở khung 1440: chụp cuộn và đọc computed style.
  - clickup.com/brain/workflows và clickup.com: tải được.
  - monday.com/features/automations: thiếu ảnh.
  - monday.com: bị chặn CDN, không dùng được.
- Ảnh lưu ở `refs/crawl-1812/`.
- Viết `phase-02c-ref-clickup-monday.md` (v0.1). Thêm R8 và R9 vào `phase-02b`.
- Đề xuất DS v1.4 (`phase-05c` mục 10): G-D5 → G-D12, NT-1, Q-D1 → Q-D4. Rút lại G-D1 và G-D4; gộp G-D3 vào G-D10.
- Bảng trực quan `wireframe/ds-v14.html` + ảnh `wireframe/ds-v14/ds-v14-1440.png`.
- Chưa đụng `src/`.
- Review: S1, S3 và Mốc R giữ nguyên. S4 làm lại S-a theo canvas sáng. Đề xuất chỉnh quy trình P-1 → P-4.


**18/12 · Thêm 7 ref (Feral, Lenis, tabOS, Compositor, quynh.moe, Sweet House, Yogi Suria).**
- Mạng: 7 trang bị chặn → Ngọc duyệt thêm vào danh sách được phép của môi trường. Cào ở khung 1440; ảnh ở `refs/crawl-1812/R10…R16`.
- Feral: lấy bảng màu preset từ mã JS của trang.
- Lenis:
  - đọc gói npm 1.3.31 (MIT, 22 KB);
  - đo các khối `sticky` trên lenis.dev.
- Bảng `wireframe/ds-v14-mau-chuyen-dong.html` (chạy Lenis thật). Ảnh + video ở `wireframe/ds-v14/`. Không lỗi console.
- ~~Đề xuất F-1 → F-4, M-1, M-2; câu hỏi Q-D5 → Q-D7~~ (đã gỡ 18/12) (`phase-05c` mục 10b). Cập nhật `phase-02c` (v0.2, mục 9) và `phase-02b` (thêm R10–R16).
- Chưa đụng `src/`.


**18/12 · S4 vòng 5 (màu Feral + cuộn Lenis + đủ chữ).** *(Đã gỡ 18/12, xem mục "Gỡ đề xuất" bên dưới.)*
- Ngọc góp ý:
  - màu chưa bằng Feral;
  - hiệu ứng chưa bằng Lenis;
  - cắt quá nhiều chữ.
- Đo chuyển động lenis.dev bằng cách cuộn từng bước và ghi vị trí phần tử. Kết quả: trượt ngang liên tục ~0,7 theo cuộn; khối "Why" chỉ ghim tiêu đề.
- Viết shader WebGL vẽ gradient kiểu FLOW của Feral, dùng 8 bảng màu gốc.
- Dựng `wireframe/s4-v5.html` gồm P (ghim + trượt ngang) và W (tiêu đề ghim). Đủ chữ S4. Chạy Lenis.
- Ảnh và video ở `wireframe/s4-v5/`. Tràn ngang 0 ở 5 khổ, 0 lỗi JS.
- Ghi `phase-05b` mục 7g. Chưa đụng `src/`.

**18/12 · Cào lại 7 ref để bổ sung ảnh (Ngọc: "thêm vào design ref, chưa đề xuất mới").** Mạng đã mở sẵn cho 7 trang.
- Ảnh mới thêm vào `refs/crawl-1812/`:
  - `R10-feral-palettes.png`: so độ sáng của 12 preset với N1–N5.
  - `R11-lenis-scroll.webm` + `R11-lenis-sheet.jpg` + `R11-lenis-scroll-frames.jpg`.
  - `R14-quynh-00.jpg`, `R15-sweethouse-00|02.jpg`.
  - `R16-ysuria-sheet.jpg`: đã vượt màn chặn âm thanh.
- Ghi quan sát ở `phase-02c` mục 9d. Không thêm đề xuất mới, không đụng `src/`.

**18/12 · Gỡ đề xuất (Ngọc: "Gỡ phần đề xuất đó").** Chỉ giữ ref R10–R16.
- Gỡ khỏi tài liệu:
  - `phase-05c` mục 10b: F-1 → F-4, M-1, M-2, Q-D5 → Q-D7.
  - `phase-02c` mục 9a–9c: họ "Opal Ngọc", ghép hiệu ứng, cập nhật định hướng.
  - `phase-05b` mục 7g: S4 vòng 5.
- `phase-02c` lên v0.3, mục ghi chú quan sát đổi thành 9a.
- Chuyển các wireframe liên quan vào `wireframe/_da-go-1812/`:
  - `ds-v14-mau-chuyen-dong.html`;
  - `s4-v5.html` và thư mục `s4-v5/`;
  - `ds-v14-mau-1440.png`, `ds-v14-ghim-1440.png`, `ds-v14-lenis-ghim-1440.mp4`.
- Bản tài liệu trước khi gỡ: scratchpad `backup-go-de-xuat/`.
- Giữ nguyên: đề xuất DS v1.4 mục 10 (G-D5 → G-D12, Q-D1 → Q-D4, vẫn chờ duyệt) và `src/`.

**18/12 · Thống nhất vibe, DS, chuyển động (Ngọc: bỏ qua DS v1.4 mục 10, đọc lại toàn bộ ref).**
- Đọc lại 16 ref, chia 3 nhóm. Ảnh `wireframe/vibe/vibe-3-huong.jpg`.
- Hỏi Ngọc 4 câu:
  - vibe: "kiểu nào dễ sáng tạo hơn";
  - màu: "Feral đậm quá, muốn pastel nhạt hơn";
  - chuyển động: "mix theo section";
  - chữ: giữ Newsreader.
- Dựng 5 bảng pastel từ Feral (nâng độ sáng, giảm độ đậm theo OKLCH): `wireframe/vibe/bang-mau-pastel.html` + ảnh 1440.
- Viết `phase-05f-ds-thong-nhat.md` v0.1:
  - khuyến nghị V2 làm nền + chuyển động mix theo section;
  - V-1 → V-6;
  - thư viện FX-1 → FX-8 gán theo section;
  - câu hỏi Q-V1 → Q-V4.
- `phase-05c` mục 10 ghi "bỏ qua". Chưa đụng `src/`.
- 18/12 · Ngọc hỏi về công tắc sáng / tối.
  - Ảnh thử P1, P2 ở 2 chế độ: `wireframe/vibe/sang-toi.html` + ảnh 1440.
  - Thêm `phase-05f` mục 7 (cách làm, chi phí) và câu hỏi Q-V5.

**18/12 · Vibe nhánh 2 (Ngọc: "bỏ qua DS v1.4 mục 10, đọc lại toàn bộ ref, thống nhất DS + hiệu ứng + vibe"; sau đó chọn "theo bản 3 hướng mới").**
- Đọc lại R1–R16 và vẽ 3 hướng A, B, C ở dạng poster Hero 1440: `wireframe/vibe-nhanh-2/` (`vibe-board.html` + ảnh).
- Viết `phase-05g-vibe-3-huong.md` v0.1.
- Phát hiện một nhánh khác ghi cùng thư mục (`phase-05f`, `wireframe/vibe/`). Không sửa các file đó; theo lựa chọn của Ngọc, dùng nhánh này.
- Chưa đụng `src/`.

**18/12 · Vibe nhánh 2: DS hướng A.**
- Ngọc chọn:
  - A làm nền, mượn B và C;
  - 1 khung tối;
  - chuyển động mạnh vừa;
  - bảng màu do tôi đề xuất.
- Góp ý thêm:
  - kiểu chữ C đẹp hơn → Newsreader đứng;
  - không lấy tím làm chủ đạo, màu nhạt kiểu pastel, phối kỹ hơn.
- Dựng `wireframe/vibe-nhanh-2/ds-a.html`: chạy Lenis 1.3.31 lấy từ npm. Nội dung:
  - 3 bảng pastel: Bạc hà · Đào; Bơ · Trời; Xô thơm · Hồng phấn;
  - hành trình màu theo section;
  - chữ, component;
  - bảng chuyển động;
  - thử ghim S4 trong khung tối.
- Ảnh + video `ds-a-*`. 0 lỗi JS.
- `phase-05g` lên v0.2: thêm D-G1 → D-G6, mục 5 [PROPOSED], câu hỏi Q-G5 → Q-G7.
- Chưa đụng `src/`.


**18/12 · Duyệt DS v1.4 + S4 S-a vòng 5.**
- **DS v1.4.** Ngọc: "Duyệt theo khuyến nghị" (E1, canvas sáng, chỉ thêm "Bước 0x", P-1 → P-4). Đã áp vào `00-tokens.css`, `02-components.css` và `sprite.svg` (chi tiết ở `phase-05c` mục 10). QA 6 cỡ × VI/EN: 0 lỗi.
- **S4 S-a vòng 5.** 3 phương án canvas:
  - A · Canvas nối bước (khuyến nghị)
  - B · Cột bước + canvas ghim
  - C · Vòng lặp + danh sách

  Wireframe: `wireframe/cach-lam-v5-{a|b|c}.html`. Ảnh, video, ảnh đặt cạnh ref và ảnh ngữ cảnh ở `wireframe/s4-v5/`.
- **Kiểm tra.** Tràn ngang 0, 0 lỗi console.
- **Sửa trong lúc làm:**
  - Node mờ chỉ làm mờ nội dung, không làm trong suốt nền.
  - Nhãn "Bước 0x" không xuống dòng.
  - B bỏ qua phần vẽ khi canvas bị ẩn (< 1024).
- Ghi `phase-05b` mục 7g. Bản A cũ vẫn nằm trong `src/sections/cach-lam.*`.


**18/12 · S4 A thêm màu + decor.** Ngọc: A ổn nhưng hơi nhạt. Giữ bố cục A, làm 4 bản `wireframe/cach-lam-v6-a{1..4}.html`:
- A1 ô icon màu
- A2 quầng + viền `--sig`
- A3 con trỏ + sticker
- A4 mix (khuyến nghị)

Ảnh và video ở `wireframe/s4-v6/`. Tràn ngang 0, 0 lỗi console. Xung đột G-R7 / NT-1 ghi thành G-D13, G-D14 (`phase-05b` mục 7h). Chưa đụng `src/sections/cach-lam.*`.


**18/12 · S4 S-b dựng A4 (Ngọc: "Chọn A4 mix").**
- Viết lại `src/sections/cach-lam.html|css|js` từ wireframe v6-a4. Lớp đổi sang tiền tố `.s-cach-lam__*`; JS gói trong một IIFE, không có biến toàn cục. Bản trước lưu ở scratchpad `backup-s4-a/`.
- Rút hiệu ứng còn khoảng 5s.
- Sửa trong lúc dựng:
  - Thêm lại `padding-block` của section (wireframe được hưởng từ CSS cũ).
  - Section `overflow: clip` để quầng không tràn sang S5.
  - Thêm `text-wrap` cho Ví dụ: breaks giảm từ 22 về 0.
- `browser-check.js`: viết lại 3 kiểm tra S4: giảm chuyển động; 5 bước + đang chờ; chạy xong ở `done`. Thời gian chờ 12s.
- QA 6 cỡ × VI/EN: 0 lỗi, tương tác ✅; breaks 0. Ảnh và video ở `qa/s4/`.
- G-D13 (a) và G-D14 ghi vào `phase-05c` mục 10.

**18/12 · S4 thay sticker.** Ngọc thấy 3 sticker (landing page, biểu đồ, ebook) xấu. Làm 3 bản `wireframe/cach-lam-v7-{1|2|3}.html`: bỏ hẳn / lớp xếp chồng / ô icon bay (khuyến nghị). Ảnh ở `wireframe/s4-v7/`. Chưa đổi `src`.

**18/12 · S4 icon hệ khác.** Ngọc: đổi hệ icon, căn giữa tiêu đề và sub, icon đặt ở chỗ trống phía dưới. Tải `@phosphor-icons/core` 2.1.1 (MIT) qua npm vào scratchpad. 2 bản: `wireframe/cach-lam-v8-{fill|duo}.html`, ảnh ở `wireframe/s4-v8/`. Chưa đổi `src`.


**19/12 · S4 sửa decor.** Bỏ sticker landing page + biểu đồ; sách sang mép phải, màu N5. `cach-lam.html|css`. QA 0 lỗi. Ảnh `qa/s4/` đã chụp lại.

**19/12 · S4 căn giữa tiêu đề.** `cach-lam.css`: căn giữa ≥ 1024; ≤ 359px sub 15px. `vn-compounds.txt` thêm "nội dung". QA 0 lỗi, breaks 0. Ảnh `qa/s4/s4-head-center.jpg`, chụp lại `qa/s4/`.

**19/12 · Duyệt S4.** Ngọc: "Duyệt cach-lam". Tiếp: S5 Năng lực (S-a).

**19/12 · ✅ Duyệt S4 Cách làm.** Tiếp: S5 Năng lực S-a.

**19/12 · S5 Năng lực S-a v1.** 3 phương án: A ma trận năng lực × dự án (khuyến nghị), B tab theo nhóm, C dải màu mở rộng. Ref ghi ở `phase-05b` mục 5 + mục 8. Wireframe `wireframe/nang-luc-v1-{a,b,c}.html`, ảnh/video `wireframe/s5-v1/`. Tràn ngang 0, 0 lỗi console ở 6 khổ. Gắn cờ Q-F4: "91 fanpage" xuất hiện 3 lần trên trang chủ (S3, S4, S5), "14 TTTM" 3 lần (S3, S5 N4, S5 N5). Chưa sửa chữ. Chờ Ngọc chọn.

**19/12 · S5 S-a v2.** Ngọc: "A cx ok nhưng còn gì thú vị hơn k?". 3 phương án mới: D ma trận sống (soi hàng/cột, khuyến nghị), E sơ đồ nối năng lực → dự án, F danh mục chữ lớn + thẻ Ví dụ nổi theo con trỏ. `phase-05b` mục 8b. Wireframe `wireframe/nang-luc-v2-{d,e,f}.html`, ảnh/video `wireframe/s5-v2/`. Tràn ngang 0, 0 lỗi console ở 6 khổ. Chờ Ngọc chọn.

**19/12 · S5 S-a v3.** Ngọc chọn D, yêu cầu tối ưu chấm + màu, thử thu gọn cột chấm, đổi chữ "Ví dụ", bỏ "91 fanpage"/"14 TTTM" ở S5. Đã sửa copy (`phase-04-copy-vi.md`, lịch sử 19/12; Q-F4 đóng). Dựng D2 (cột đầy đủ) + D3 (cột thu gọn, nhãn xiên), mỗi bản 3 cách phối màu. `phase-05b` mục 8c. Tràn ngang 0, 0 lỗi console ở 6 khổ. Khuyến nghị D3 + màu mực. Chờ Ngọc chốt.

**19/12 · S5 S-b.** Ngọc chốt "D2 pastel". Dựng `src/sections/nang-luc.html|css|js`, `sections.json` S5 = built. Nhãn N dùng `.tag[data-n]`. Bảng `aria-labelledby` H2. Thêm 4 test S5 vào `browser-check.js` (bản cũ ở scratchpad `browser-check.before-s5.js`). Build 480 KB. `qa.py` 0 lỗi, `breaks.py` 0. Ảnh/video `qa/s5/`. Chờ Ngọc duyệt.

**19/12 · S5 S-c.** Nhãn "Đã làm" → "Việc tiêu biểu" (copy + html + test). Tiêu đề căn giữa ≥ 1024 (`nang-luc.css`). `qa.py` 0 lỗi, `breaks.py` 0. Chụp lại `qa/s5/`. Chờ Ngọc duyệt.

**19/12 · ✅ Duyệt S5 Năng lực.** Tiếp: S7 Về tôi S-a.

**19/12 · S7 Về tôi S-a v1.** 3 phương án: A bài viết 2 cột + thẻ ảnh, B biểu đồ thời gian (khuyến nghị), C thẻ hồ sơ. Ref ở `phase-05b` mục 5 + 9. Wireframe `wireframe/ve-toi-v1-{a,b,c}.html`, ảnh/video `wireframe/s7-v1/`. Tràn ngang 0, 0 lỗi console ở 6 khổ. Hỏi: Q-I8 (tiêu đề khối nguyên tắc), ảnh thứ 2. Chờ Ngọc chọn.

**19/12 · S7 Về tôi S-a v2 (Ngọc: "mix A C").** AC1 khung hồ sơ của C + thẻ ảnh giấy của A nhô khỏi khung (khuyến nghị); AC2 bố cục 2 cột của A + danh sách gọn của C. `phase-05b` mục 9b. Wireframe `wireframe/ve-toi-v2-{ac1,ac2}.html`, ảnh/video `wireframe/s7-v2/`. Tràn ngang 0, 0 lỗi console ở 6 khổ. Chờ Ngọc chọn.

**19/12 · S7 chọn AC1 → v3.** Ngọc đổi nguyên tắc 04 (copy đã cập nhật), cột trái dịch xuống (ảnh nhô −40px, ảnh 276px), thêm sub: 3 đề xuất a/b/c, khuyến nghị b, chờ chốt. `phase-05b` mục 9c. 6 khổ: tràn 0, lỗi 0.

**19/12 · S7 AC1 v4.** Copy: sub "Nền tảng, nguyên tắc và quá trình làm việc" + 4 nguyên tắc mới (Ngọc gửi). Cụm trái nằm hẳn trong khung. `phase-05b` mục 9d. 6 khổ: tràn 0, lỗi 0.

**19/12 · S7 AC1 v5.** Copy: sub có dấu chấm, "Nguyên tắc làm việc" (Q-I8 đóng), intro mới. Ảnh S7 khác Hero (Q-S7-2 đóng, chờ ảnh). Chứng chỉ gọn + pastel (đề xuất ngoại lệ G-R7). Sửa "HSK 5" → "HSK5". v5a giữ bố cục / v5b Học vấn sang cột trái (khuyến nghị; tách nhãn chờ duyệt). `phase-05b` mục 9e. 6 khổ: tràn 0, lỗi 0.

**19/12 · S7 S-b (Ngọc: "Duyệt v5b dựng S7").** `src/sections/ve-toi.{html,css,js}`, `sections.json` built (5/6). Copy tách nhãn Kinh nghiệm / Học vấn. `browser-check.js` +3 kiểm tra S7 (bản trước: scratchpad `browser-check.before-s7.js`). qa.py 0 lỗi, breaks.py 0. Ảnh `qa/s7/`. `phase-05b` mục 9f. Chờ duyệt S-c.

**19/12 · ✅ Duyệt S7 Về tôi.** Tiếp: S8 Liên hệ S-a.

**19/12 · S8 Liên hệ S-a v1.** 3 phương án: A lời mời căn giữa + quầng, B chia đôi + ghi chú mở sẵn, C áp phích chữ lớn (khuyến nghị). Ref ở `phase-05b` mục 5 + 10. Wireframe `wireframe/lien-he-v1-{a,b,c}.html`, ảnh/video `wireframe/s8-v1/`. Tràn ngang 0, 0 lỗi console ở 6 khổ. Hỏi Q-I12. Chờ Ngọc chọn.

**19/12 · S8 S-a v2 (Ngọc: "nhạt nhẽo quá").** D lá thư, E bento pastel + con trỏ bấm nút (khuyến nghị), F băng dính chữ. `phase-05b` mục 10b. Wireframe `wireframe/lien-he-v2-{d,e,f}.html`, ảnh/video `wireframe/s8-v2/`. Tràn 0, lỗi 0 ở 6 khổ. Chờ Ngọc chọn.

**19/12 · S8 S-b (Ngọc: "D nha, bỏ phần về số liệu đi").** Copy S8 bỏ accordion "Về số liệu" (Q-I12 đóng; bản trước: scratchpad `backup-copy-1912-s8.md`). `src/sections/lien-he.{html,css,js}`, `sections.json` built (6/6). `vn-compounds.txt` thêm "thời gian". `browser-check.js` +3 kiểm tra S8 (bản trước: scratchpad `browser-check.before-s8.js`). qa.py 0 lỗi, breaks.py 0. Ảnh `qa/s8/`. `phase-05b` mục 10c. Chờ duyệt S-c.

**19/12 · S8 v3 (Ngọc: D "giả trân", hiệu ứng cũng vậy).** G thẻ màu mesh (khuyến nghị), H chữ lớn + bút dạ, I bento bỏ con trỏ. `phase-05b` mục 10d. Wireframe `wireframe/lien-he-v3-{g,h,i}.html`, ảnh/video `wireframe/s8-v3/`. Tràn 0, lỗi 0 ở 6 khổ. Chờ Ngọc chọn.

**21/12 · ✅ Duyệt S8 Liên hệ (Ngọc: "Duyệt D như đang dựng").** v3 G/H/I không dùng. Trang chủ đủ 6/6 section đã duyệt. Tiếp: trang case (L7).

**21/12 · Case 1 S-a v1 (Ngọc: "Làm case 1").** 3 phương án cả trang: A chương biên tập (khuyến nghị), B bento tươi, C hồ sơ dự án. `phase-05b` mục 5 + 11. Wireframe `wireframe/case1-v1-{a,b,c}.html`, ảnh/video `wireframe/case1-v1/`. Tràn 0, lỗi 0 ở 6 khổ. Chờ Ngọc chọn.

**21/12 · Case 1 C1 Mở đầu S-a v1 (Ngọc: "Làm từng section 1 đi").** Trang case làm từng khối. C1: A chữ trái / ảnh phải, B căn giữa + hàng trường (cần 3 nhãn mới), C cọc ảnh các trang (khuyến nghị). `phase-05b` mục 11b. Wireframe `wireframe/case1-c1-v1-{a,b,c}.html`, ảnh/video `wireframe/case1-c1-v1/`. Tràn 0, lỗi 0 ở 6 khổ. Chờ Ngọc chọn.

**21/12 · Case 1 C1 S-a v2.** Ngọc: A, B ổn nhưng nhạt; A tiêu đề nhiều dòng; B thoáng nhưng ảnh phải cuộn. v2: H1 2 dòng (≥ 768), thêm màu N2/N1. D khung màu (khuyến nghị, trọn màn đầu 1440 × 900), E dải màu tràn, F ảnh nghiêng. `phase-05b` mục 11c. Tràn 0, lỗi 0 ở 6 khổ. Chờ Ngọc chọn.

**21/12 · Case 1 C1 v3.** Ngọc: màu + tiêu đề như E (nhạt hơn), ảnh như A (bỏ khung), 2 câu sub trông sai. v3: dải màu nhạt hơn, ảnh desktop + mobile không khung nền, meta tách khỏi cột chữ. G hàng thông số dưới ảnh, H chú thích hai bên ảnh (khuyến nghị, trọn màn đầu). Thêm "triển khai" vào `src/vn-compounds.txt` (breaks trang chủ 0). `phase-05b` mục 11d. Tràn 0, lỗi 0 ở 6 khổ. Chờ Ngọc chọn.

**21/12 · Case 1 C1 v4.** Ngọc chọn G, muốn đẹp hơn. v4 làm đẹp hàng meta: icon Lucide + nhãn nhỏ "Phối hợp"/"Công cụ". G1 thẻ kính mờ đè mép ảnh (khuyến nghị, trọn màn đầu), G2 lưới 5 cột có icon. Thêm "sản phẩm" vào `src/vn-compounds.txt` (trang chủ breaks 0, qa 0). Cần duyệt thêm 5 icon vào sprite khi dựng. `phase-05b` mục 11e. Tràn 0, lỗi 0 ở 6 khổ.

**21/12 · Case 1 C1: chọn G2, sửa.** Ngọc: lưới icon gọn như 1440, đừng tràn 3 + 2 ở 1024. Đã sửa: 1 hàng 5 cột từ 768 trở lên (đo 1 hàng ở 1440/1280/1024/768), điện thoại xếp dọc. `phase-05b` mục 11f. Tràn 0, lỗi 0. Chờ "Duyệt" để dựng vào src.

**21/12 · Case 1 C1 ✅ duyệt (G2) → S-b.** Trang case mới `case-landing-page-1office` → `dist/case/landing-page-1office/index.html` (C1 dựng, 8 khối giữ chỗ). build.py: nhúng ảnh `@img/`, link header/footer về trang chủ ở trang con. Sprite thêm 5 icon (building-2, briefcase, calendar, users, wrench). browser-check: test menu tách theo trang + 4 test C1. QA trang case: qa 0, breaks 0; trang chủ chạy lại: qa 0, breaks 0. `phase-05b` mục 11g.

**21/12 · Case 1 C2 Tóm tắt S-a v1.** A bento số + đoạn (đếm số), B đoạn lead + số bên lề (bút dạ), C bản đồ 11 trang (ô trang + chấm Live, khuyến nghị). Wireframe `wireframe/case1-c2-v1-{a,b,c}.html`, ảnh/video `wireframe/case1-c2-v1/`. `phase-05b` mục 11h. Tràn 0, lỗi 0 ở 6 khổ. Chờ Ngọc chọn.

**21/12 · Case 1 C2 v2.** Ngọc: "cái nào cũng hơi thô". Sửa: ảnh chụp thật 8 trang Live thay khung xương, một hệ chữ số liệu (số / nhãn / chú thích xếp dọc, kẻ mảnh), bớt khung và bóng. D bản đồ ảnh thật (khuyến nghị), E đoạn + dải số pastel, F lead + hàng số kẻ mảnh. Wireframe `wireframe/case1-c2-v2-{d,e,f}.html`, ảnh/video `wireframe/case1-c2-v2/`. `phase-05b` mục 11i. Tràn 0, lỗi 0 ở 6 khổ. Chờ Ngọc chọn.

**21/12 · Case 1 C2 v2.** Ngọc: A, B ổn nhưng thô, dài chữ, hỏi tách đoạn. Tách đoạn theo 3 câu (chữ giữ nguyên), bỏ C. A2 bento tinh (khuyến nghị), B2 lead + số bên lề tinh. Wireframe `wireframe/case1-c2-v2-{a2,b2}.html`, ảnh/video `wireframe/case1-c2-v2/`. `phase-05b` mục 11i-b (nhánh song song với D/E/F). Tràn 0, lỗi 0 ở 6 khổ. Chờ Ngọc chọn.

**21/12 · Case 1 C2: chọn A2, sửa.** Nhãn "Tóm tắt" → "Bối cảnh dự án"; câu 2 rút còn "Tôi phụ trách 11 landing page." (copy cập nhật ở `phase-04-copy-vi.md`); cả đoạn cùng cỡ `--fs-lead`. Wireframe `wireframe/case1-c2-v3-a2.html`. `phase-05b` mục 11j. Tràn 0, lỗi 0 ở 6 khổ. Chờ "Duyệt" để dựng vào src.

**21/12 · Case 1 C2 ✅ duyệt (A2) → S-b.** `src/sections/case1-tom-tat.*` (nhãn "Bối cảnh dự án", bento 3 số, đếm lên khi cuộn tới). `vn-compounds.txt` +"chuẩn hoá". browser-check +3 test C2. QA trang case: qa 0, breaks 0; trang chủ chạy lại: qa 0, breaks 0. `phase-05b` mục 11k.

**21/12 · Case 1 C3 + C4 S-a v1.** Gộp một dải. A hai cột biên tập (ô Outcome quét màu), B từ vấn đề đến kỳ vọng (3 ô nối, P-1), C ranh giới vai trò (vùng Phụ trách lồng trong vùng Phối hợp, khuyến nghị). Wireframe `wireframe/case1-c34-v1-{a,b,c}.html`, ảnh/video `wireframe/case1-c34-v1/`. `phase-05b` mục 11l. Tràn 0, lỗi 0 ở 6 khổ. Chờ Ngọc chọn; đề xuất đổi nhãn C3 "Bối cảnh" → "Bài toán".

**21/12 · Case 1 C3 + C4: chọn B.** Nhãn C3 "Bối cảnh" → "Bài toán" (copy case 1 cập nhật). Wireframe `wireframe/case1-c34-v2-b.html`. `phase-05b` mục 11m. Tràn 0, lỗi 0. Chờ "Duyệt" để dựng vào src.

**21/12 · Case 1 C3 + C4 B: ô 2 hẹp lại.** Cột 1 : 0,75 : 1,25 để 3 ô đều chữ (1440: 4 / 3 / 3 + nhãn). `phase-05b` mục 11m. Tràn 0, lỗi 0. Chờ "Duyệt" để dựng.

**21/12 · Case 1 C3 + C4 B: đề xuất rút gọn ô 01.** Bỏ "(CRM, HRM, công việc, ký số, AI)" → 3 ô đều 3 dòng ở 1440, 4 dòng ở 1024. Wireframe `wireframe/case1-c34-v3-b.html`. Chưa sửa copy, chờ duyệt.

**21/12 · Case 1 C3 + C4 ✅ duyệt (B) → S-b.** Copy: câu 01 rút gọn đã ghi. `src/sections/case1-boi-canh.*` (nhãn "Bài toán" + "Vai trò", 3 ô nối, thanh 2 ngăn). browser-check +3 test. QA trang case: qa 0, breaks 0; trang chủ: qa 0, breaks 0. `phase-05b` mục 11n.

**21/12 · Case 1 Ba nhóm trang S-a v1.** A tab 3 nhóm (khuyến nghị), B bảng 3 cụm + ảnh khi rê chuột, C bức tường ảnh (P-1). Ảnh màn đầu 8 trang Live → webp 640 × 400. Cờ [XÁC NHẬN]/[CHỜ] ẩn trên web. Wireframe `wireframe/case1-ba-nhom-v1-{a,b,c}.html`, ảnh/video `wireframe/case1-ba-nhom-v1/`. `phase-05b` mục 11o. Tràn 0, lỗi 0 ở 6 khổ. Chờ Ngọc chọn.

**21/12 · Case 1 Ba nhóm trang v2 (phát triển từ A).** A1 tab + xem trước lớn (khuyến nghị, P-1), A2 tab dọc + lưới thẻ ảnh, A3 nút viên + sân khấu pastel. Khung theo nội dung từng tab (bỏ giữ chiều cao lớn nhất). Wireframe `wireframe/case1-ba-nhom-v2-{a1,a2,a3}.html`, ảnh/video `wireframe/case1-ba-nhom-v2/`. `phase-05b` mục 11p. Tràn 0, lỗi 0 ở 6 khổ. Chờ Ngọc chọn.

**21/12 · Case 1 Ba nhóm trang: Ngọc chọn A3 → sửa.** Nhóm ít thẻ căn giữa; ≤ 767 thẻ thành dải vuốt ngang + chấm vị trí (cao 375: 2726 → 906). Wireframe `wireframe/case1-ba-nhom-v3-a3.html`, ảnh/video `wireframe/case1-ba-nhom-v3/`. `phase-05b` mục 11q. Tràn 0, lỗi 0 ở 6 khổ. Chờ duyệt dựng src.

**21/12 · Case 1 Ba nhóm trang ✅ duyệt (A3) → S-b.** `src/sections/case1-ba-nhom.*` (tab WAI-ARIA ← → Home End; sân khấu pastel; thẻ ảnh; ≤ 767 dải vuốt ngang + chấm vị trí do JS thêm); 8 ảnh `src/img/case1/ba-nhom/*.webp` (144 KB, nhúng `@img/`). `sections.json`: built, bg alt. "Live" chưa có link → hiện chữ, có link thì đổi thành `<a>` (CSS tự thêm ↗). browser-check +6 test (giảm chuyển động; cấu trúc + ảnh nhúng; phím →; phím End + căn giữa; cuộn tới; 375 dải vuốt + chấm). QA trang case: qa 0, breaks 0 (section đã dựng 4/9); trang chủ: qa 0, breaks 0. Ảnh `qa/case1/bn-*`, `bn-dist-sheet.jpg`, `bn-fx-1440.mp4`. `phase-05b` mục 11r.

**21/12 · Case 1 C5 Cách làm S-a v1.** A chương ghim + khung tài liệu (khuyến nghị), B bảng kẻ mảnh + tài liệu thu nhỏ, C năm tờ hồ sơ (P-1). Chưa có ảnh tài liệu → tài liệu thu nhỏ vẽ bằng CSS (tên đầu ra + vạch pastel, aria-hidden). Wireframe `wireframe/case1-c5-v1-{a,b,c}.html`, ảnh/video `wireframe/case1-c5-v1/`. `phase-05b` mục 11s. Tràn 0, lỗi 0 ở 6 khổ. Chờ Ngọc chọn.

**21/12 · Case 1 C5 Cách làm v2 workflow.** Ngọc thấy v1 xấu, muốn workflow thật → W1 canvas ngang (5 nút nối mũi tên, nhánh Đầu ra, vòng lặp ↻ QA → Execution; khuyến nghị), W2 luồng dọc. Wireframe `wireframe/case1-c5-v2-{w1,w2}.html`, ảnh/video `wireframe/case1-c5-v2/`. `phase-05b` mục 11t. Tràn 0, lỗi 0 ở 6 khổ. Chờ Ngọc chọn.

**21/12 · Case 1 C5 Cách làm v3.** Ngọc chọn W2, muốn ảnh như B lấy từ Google Sheet → 9 ảnh Đầu ra dựng lại từ các tab Competitor LP Research, Master LP Layout, Guidelines, 03_Use Case & Ưu tiên, 12. Solution – Thiết kế/Thi công (che D12: bỏ cột tên khách, giá trị HĐ) + ảnh LP Thiết kế – Thi công; báo cáo QA chưa có nguồn → giữ chỗ. Bấm ảnh phóng to. Wireframe `wireframe/case1-c5-v3-w2.html`, ảnh/video `wireframe/case1-c5-v3/`. `phase-05b` mục 11u. Tràn 0, lỗi 0 ở 6 khổ. Chờ duyệt.

**22/12 · Case 1 C5 Cách làm dựng vào src.** Ngọc duyệt v3. `src/sections/case1-cach-lam.*`, ảnh `src/img/case1/cach-lam/` (9 WebP, 503 KB), sections.json → built, vn-compounds +10 cụm (tên đầu ra), browser-check +6 test (cấu trúc, hiệu ứng, phóng to mở/đóng + focus, giảm chuyển động, 375). Trang case: qa 0, breaks 0, 5/9 section; trang chủ: qa 0, breaks 0. `phase-05b` mục 11v. Còn: ảnh báo cáo QA.

**22/12 · Case 1 Deep dive S-a v1.** D1 ba thẻ hồ sơ, trường thẳng hàng (khuyến nghị) · D2 bảng so sánh kẻ mảnh · D3 chọn trang + khung trình duyệt, thẻ nổi (P-1). Ảnh màn đầu 3 trang live. Wireframe `wireframe/case1-dd-v1-{d1,d2,d3}.html`, ảnh/video `wireframe/case1-dd-v1/`. `phase-05b` mục 11w. Tràn 0, lỗi 0 ở 6 khổ. Chờ Ngọc chọn.

**22/12 · Case 1 Deep dive: Ngọc chọn D2 → v2.** Sửa copy ③, không nói chấm điểm nội bộ: tiêu đề "Từ 7/10 lên bản duyệt" → đề xuất "Đưa trang về đúng lời hứa ở Hero"; Bài toán bỏ câu "manager chấm content 7/10." Áp tạm trên `wireframe/case1-dd-v2-d2.html`, chưa ghi vào copy. `phase-05b` mục 11x.

**22/12 · Case 1 Deep dive v3.** Ngọc: ③ không cùng cấp ①② → đề xuất thay bằng case SME (bài toán · positioning · claim control · kết quả, dữ kiện từ case pool + brief tab SME). Phương án khác: Sản xuất. Wireframe `wireframe/case1-dd-v3-d2.html`. `phase-05b` mục 11y. Chưa ghi vào copy.

**22/12 · Case 1 Deep dive v4.** Ngọc giải thích bài toán SME (vướng một bài toán, chưa sẵn ngân sách all-in-one, vừa làm vừa dò → linh hoạt, bắt đầu từ nhu cầu ưu tiên) và gửi trang SME + HTML 1SIGN bản mới. Viết lại ③ (đề xuất, chưa ghi copy); chụp ảnh 1SIGN mới `assets/live/1sign-v2-*-fold.png`. Wireframe `wireframe/case1-dd-v4-d2.html`. `phase-05b` mục 11z.

**22/12 · Case 1 Deep dive v5.** ③ SME rút gọn (79 chữ, ngang ① 81 / ② 88); Positioning nói định vị tổng, nhắc headline nhẹ. Wireframe `wireframe/case1-dd-v5-d2.html`. `phase-05b` mục 11z-b.

**22/12 · Case 1 Deep dive v6.** Bỏ hàng Claim control + Kết quả (Ngọc dự định review flow cả trang, có thể thêm section Outcome riêng); ② Bài toán rút còn 3 dòng; bỏ chú thích 🟢. Cao 1440: 824. Wireframe `wireframe/case1-dd-v6-d2.html`. `phase-05b` mục 11z-c.

**22/12 · Ba nhóm trang cập nhật + Deep dive ③.** Copy: key message SME → "Quản lý vận hành trên một nền tảng, bắt đầu từ nhu cầu ưu tiên" (Ngọc yêu cầu). `src/sections/case1-ba-nhom.html`: thẻ 1SIGN có ảnh `1sign.webp` (bản mới), SME key message mới; test 9 ảnh / 2 ô kẻ chéo. QA case qa 0, breaks 0. Deep dive v6: Positioning ③ thêm chủ ngữ "1Office là…" (wireframe, chờ duyệt).

**22/12 · Case 1 Deep dive ✅ duyệt (v6) → S-b.** Copy ghi (Bài toán · Positioning; ③ SME; Claim control + Kết quả dời sang "Outcome dự kiến"). `src/sections/case1-deep-dive.*` (bảng `<table>` xếp grid, ≤ 899 xếp dọc theo trang); 3 ảnh `src/img/case1/deep-dive/`; `sections.json` built + alt; browser-check +4 test. QA case 0/0 (1611 KB, 6/9), trang chủ 0/0. `phase-05b` mục 11z-e.

**22/12 · Deep dive: số đầu cột ①②③ → 01 02 03** (Ngọc chọn B trong 3 cách A/B/C, `phase-05b` mục 11z-f). Sửa `gen_src_dd.py` → `case1-deep-dive.{html,css}`. QA case 0/0.

**22/12 · C7 Sản phẩm đầu ra · S-a v1:** E1 trình chiếu toàn trang (khuyến nghị) · E2 tờ in toàn trang · E3 dải phim ngang (`phase-05b` mục 11z-g). Chụp lại toàn trang 1CRM / Thiết kế – Thi công / SME từ 1office.vn và 1SIGN V2; dựng sơ đồ 4 master layout từ sheet. Chờ Ngọc chọn.

**22/12 · C7 · S-c v2:** điện thoại hiện bản mobile, trang 1WORK / CEO / Sản xuất, bỏ master layout (copy đã sửa theo Ngọc), DE tách khối: Da đổi phong cách (khuyến nghị) · Db bảng 4 × 4 · Dc một nhân vật bốn lớp (`phase-05b` mục 11z-h). Nhận bộ DE Web Kit + HR02.

**22/12 · C7 · S-c v3:** điện thoại màn tĩnh; DE bố cục mới: Dd thẻ nhân viên (khuyến nghị) · De chồng bốn lớp · Df ảnh nhóm + dải phong cách (`phase-05b` mục 11z-i).

**22/12 · C7 v4:** Ngọc chọn Df; ghép bản chốt `case1-c7-v4-df.html` (`phase-05b` mục 11z-j). Chờ duyệt dựng src.

**22/12 · C7 ✅ dựng src:** `src/sections/case1-dau-ra.*` + `src/img/case1/dau-ra/` (14 ảnh, 1,3 MB); copy bỏ dòng "Mỗi nhóm…", ghi nhãn đã duyệt; `tools/browser-check.js` +6 test C7. QA case 0, breaks 0, QA trang chủ 0 (`phase-05b` mục 11z-k).

**22/12 · C8 · S-a v1:** K1 thẻ bài học ba màu (khuyến nghị) · K2 ghi chép hai cột · K3 câu kết lớn (`phase-05b` mục 11z-l). Chờ Ngọc chọn + giải đáp 5 điểm lệch copy.

**22/12 · C8 · S-c v2:** Ngọc thấy v1 chán → O1 sân khấu tối (khuyến nghị) · O2 khung màu loang · O3 bento kết quả; thêm khối "Theo từng trang" từ mục Dời sang Outcome (ĐỀ XUẤT) (`phase-05b` mục 11z-m).

**22/12 · C8 ⏸ tạm dừng:** chờ Ngọc lấy số liệu (Conversion, xác nhận SME). Src giữ khung giữ chỗ. Danh sách việc khi quay lại: `phase-05b` cuối mục 11z-m.

**22/12 · C9 · S-a v1:** N1 thẻ dự án tiếp (khuyến nghị) · N2 hai nửa · N3 tiêu đề lớn (`phase-05b` mục 11z-n).

**22/12 · C9:** Ngọc chọn N1; chờ duyệt dựng src.

**22/12 · C9 ✅ dựng src:** `src/sections/case1-dieu-huong.*`; copy thêm tag + mục tiêu dự án tiếp; `tools/browser-check.js` +4 test C9. QA case 0, breaks 0, QA trang chủ 0 (`phase-05b` mục 11z-o). Trang case 1: 8/9 section đã dựng, còn C8 (tạm dừng chờ số liệu).

**22/12 · C9:** Ngọc chọn N1; ghép thử dưới C8 O1 (`c9-n1-flow.jpg`). Chờ duyệt dựng src.

**22/12 · C9 · S-c v2:** Ngọc thấy N1 hơi nhạt → N1a thẻ xanh bìa tràn · N1b thêm số kết quả · N1c xanh + số (khuyến nghị) (`phase-05b` mục 11z-o).

### 22/12 · Case 2 Ebook · S-a v1
- Wireframe 8 section × 3 phương án: `wireframe/case2-v1-{a,b,c,rec}.html`, bảng so sánh `wireframe/case2-v1/shots/`. Spec + ref ở `phase-05b` mục 12.
- Ảnh thật: chụp 1office.vn/dich-vu-b2b (`wireframe/case2-v1/img/b2b-{d,fold,m}.webp`). Bìa ebook, Ads, email, CRM là ảnh tạm.
- QA wireframe 5 bề rộng: không tràn, không lỗi console. Chưa có trang case 2 trong `src/sections.json` (thêm khi dựng S-b).

### 23/12 · Case 2 · sửa copy + thẻ S3 trang chủ
- Ngọc duyệt E1–E13 (`phase-05f` mục 6), chọn "5 kênh content". Đã sửa `phase-04-copy-vi.md` (bản trước: scratchpad `backup-copy-2312-case2.md`) và thẻ Ebook ở `src/sections/du-an.html`: "Trung bình 358 lead L1 mỗi ebook", "5 kênh content: Facebook Ads, LinkedIn, Zalo, landing page, email"; bỏ trang dịch vụ B2B.
- Build trang chủ: QA 0 lỗi, breaks 0.

### 23/12 · Case 2 · S-a v2
- Wireframe 8 section × 3 phương án theo trọng tâm mới: `wireframe/case2-v2-{a,b,c,rec}.html`, bảng so sánh `wireframe/case2-v2/shots/`, spec `phase-05b` mục 12b. Dùng 13 ảnh thật đã lọc. QA 5 bề rộng: không tràn, không lỗi console.

### 24/12 · Khung chung trang case
- `phase-05g-khung-case.md`: chẩn đoán lặp ở khung C1–C9 cũ; Ngọc duyệt khung 6 section + 2 khối tuỳ chọn (D-K1), kết quả lên trước (D-K2), case 1 sửa nhẹ (D-K3). Danh sách sửa copy F1–F8 chờ duyệt.
- 24/12: F1–F8 áp vào `phase-04-copy-vi.md` (backup scratchpad `backup-copy-2412.md`); `src/sections/case1-tom-tat.html` bỏ câu "Tôi phụ trách 11 landing page." → build, QA 0, breaks 0.
- 24/12: Case 2 S-a v3 (6 section × 3 phương án): `wireframe/case2-v3-{a,b,c,rec}.html`, bảng `wireframe/case2-v3/shots/`, spec `phase-05b` mục 12c. 5 bề rộng: không tràn, không lỗi console.
- 24/12: Ngọc góp ý v3 → copy C7 case 2 (bỏ "Theo từng chặng", bỏ CRM, thêm Bài viết SEO; backup `backup-copy-2412b.md`). S-c v4: `wireframe/case2-v4-{a,b,c,rec}.html`, bảng `wireframe/case2-v4/shots/`, spec + checklist ảnh `phase-05b` mục 12d, điều hướng chung `phase-05g` mục 7. 5 bề rộng: không tràn, không lỗi console.
- 24/12: S-c v5 case 2: 2A thẻ Thách thức sáng; S4 mix (tab thẻ + bento); S5 đề xuất câu bài học đều độ dài (chưa sửa copy). `wireframe/case2-v5-{a,b,rec}.html`, `phase-05b` mục 12e. 5 bề rộng: không tràn, không lỗi console.
- 24/12: Ngọc chọn S4 mix; thêm SEO (không thuộc ebook): copy 6 kênh, Meta, Phụ trách; thẻ S3 trang chủ `src/sections/du-an.html` 5 → 6 kênh (backup scratchpad `backup-du-an-2412c.html`), build lại: qa 0 lỗi, breaks 0. Wireframe v5 cập nhật.
- 24/12: Ngọc duyệt câu bài học → copy case 2 Bài học sửa (backup `backup-copy-2412d.md`). **Case 2 S-b xong:** 6 section `src/sections/case2-*`, trang `dist/case/ebook-lead-generation/`, `sections.json` thêm trang. K-9/K-10: case 1 C1 "← Tất cả dự án", C9 thêm dải 4 dự án + Về trang chủ; copy C9 case 1/2 cập nhật (backup `backup-copy-2412e.md`). QA: qa 0 · breaks 0 (index, case 1, case 2).
- 24/12: **Ngọc duyệt case 2.** Chưa làm case 3. Thêm `tools/export_standalone.py` → `export/portfolio-standalone-2412.html` (~6 MB, 1 file: trang chủ + case 1 + case 2, chuyển trang trong file, Back/Forward dùng được, case chưa dựng hiện thông báo "Trang dự án này đang hoàn thiện.", bỏ khung giữ chỗ C8 case 1). Kiểm tra: chuyển trang, link #mục, đổi EN, mở thẳng #/case/…, 375 không tràn, không lỗi console.
- 24/12: nhận copy v4 (claude.ai). **Bước 1 QC** → `phase-07a-qc-v4.md` (trang chủ 30 dòng, case 1 28 dòng + 6 lặp, Vincom 8 lặp, case 4 16 dòng ⏸). Chưa sửa `src/`, chưa thay `phase-04-copy-vi.md`; chờ Ngọc duyệt.
- 24/12: Ngọc duyệt QC v4 → copy `phase-04-copy-vi.md` v4.1 (bản cũ: `phase-04-copy-vi-v3-truoc-2412.md`). **Bước 2a xong**: thứ tự case S3 / S5 / điều hướng (LP → Vincom → AI → Lead gen B2B đa kênh), thẻ Dự án tiếp ghi Bài toán; case 1 → Vincom (ảnh Dream Christmas), case Ebook (= 04) → LP 1Office (ảnh 1CRM). QA 0/0 cả 3 trang. Bộ ảnh `Ảnh_Port.zip` → `assets/anh-port-2412/`, phân loại ở `phase-07b`. S7: ảnh so sánh A/B ở `qa/buoc2a/`.
- 24/12: Ngọc trả lời tiếp → S7 giữ B; copy v4.1 cập nhật. Sửa phần đã dựng: Ba nhóm trang nhãn Live = link 1office.vn (8 trang, tab mới); **đổi slug case 4** → `/case/lead-gen-b2b-da-kenh` (sections.json key `case-lead-gen-b2b-da-kenh`, `build.py` ghi trang chuyển hướng ở URL cũ); avatar Hero (`src/img/avatar.webp`); ảnh tạm khối Đầu ra case Lead gen (`src/img/case2/*`, 2 ảnh FB đã cắt tên reaction). QA 0/0 cả 3 trang.
- 25/12: Bước 2b S-a: 3 phương án card S3 (A 1+3 · B hàng ngang · C 2×2, khuyến nghị C) → `wireframe/du-an-2b.html`, `phase-05b` mục 13, ảnh `qa/buoc2b/`. Chưa sửa `src`.
- 25/12: Ngọc chọn C; S-c: ảnh 2 thẻ dưới (khung + điện thoại / 2 cửa sổ), tag AI/Content → tag năng lực (copy cập nhật). Chờ duyệt để dựng.
- 25/12: **2b ✅ dựng** S3 phương án C (lưới 2×2, Bài toán · Vai trò · Kết quả · Điểm nhấn, ảnh tạm thật). Tag Lead gen chỉ Growth & Analytics (copy cập nhật). compounds + "social automation". QA 0/0 cả 3 trang.
- 25/12: **2c ✅ dựng** case 1 khung K1–K6 (A · A · A · X1 · A, `phase-05b` mục 14c): sửa `case1-mo-dau` (B2B, meta 4 ô, link 1CRM, dải 3 số), `case1-ba-nhom` (h3/h4, ★ ngăn X1 + vuốt mobile), `case1-dau-ra` (tên, thứ tự, alt); mới `case1-bai-toan`, `case1-tiep-can`, `case1-ket-qua`; 4 section cũ chuyển `src/sections-archive/2512-truoc-2c/`; backup trước khi sửa ở scratchpad `backup-2c/`. `browser-check.js` sửa 3 test cũ + 13 test mới. QA 0 lỗi, breaks 0 cả 3 trang. Export `portfolio-standalone-2512.html`.
- 25/12: Bước 2d S-a case Vincom: `wireframe/case-vincom-2d-{a,b,c,rec}.html` (★ = A·A·A·A·A), spec `phase-05b` mục 15, ảnh `qa/buoc2d/`. Ảnh Vincom chuẩn bị ở `src/img/vincom/` (chưa commit, chờ duyệt dùng). Chưa sửa section nào.
- 25/12: 2d case Vincom chốt khung A · H · C · M · A (phase-05b mục 15f). Chờ Duyệt dựng + Q-2d1/2/3/4/5/8/9/12.
- 25/12 · Bước 2d S-b: dựng case Vincom 6 section, QA 0 lỗi (mục 15g). Chờ duyệt ảnh Zalo OA + slide đối chiếu DC đã che.
- 25/12 · Ngọc duyệt trang Vincom + ảnh Zalo OA + slide đối chiếu DC (đã che): thêm Zalo vào K4, đưa 2 ảnh lên repo.
- 25/12 · Case 3 AI · S-a: 2 phương án mỗi khối K1–K5 + K6 chung (mục 16). Ảnh AI/ICP ở src/img/ai (chưa lên repo).
- 25/12 · Case 3 · S-c v2: chốt A·B·A·Lab·A; K4 = Marketing Lab cũ (3 module) nhúng srcdoc, đổi màu theo token; K1 dùng ảnh thật 1AI (mục 16b).
- 25/12 · Case 3 · K4 dựng lại theo giao diện thật (khảo sát + báo cáo AI Readiness, form ICP live scoring, widget 1AI), mục 16c; chờ Q-3c.
- 26/12 · Case 3 · giữ màu 1Office trong demo (Q-3c1 đóng); khung chat 1AI chỉnh theo widget thật; môi trường riêng tom-tat-tien-do-du-an (+demo/home.1office.vn); demo embed 404.
- 26/12 · Case 3 · **S-b đã dựng** `/case/ai-sales-marketing` 6 section (`src/sections/case3-*`), demo K4 tương tác (nguồn `src/demo/case3-lab/`, `tools/build_case3_demo.py`); QA 0, breaks 0 cả 5 trang; export 20261226.
- 26/12 · Case 3 · K3 thay khung giữ chỗ bằng ảnh chụp thật từ demo (3 tab), bấm ảnh mở demo; QA 0, breaks 0.
- 26/12 · Case 3 · **Ngọc duyệt trang case 3**.
- 26/12 · Bước 3 panel · S-a 3 phương án A ngăn kéo phải ★ / B tấm trượt lên / C mở rộng từ thẻ (`wireframe/panel-*.html`, `phase-05b` mục 17), chờ Ngọc chọn.
- 26/12 · Bước 3 panel · Ngọc chọn D (thẻ nở thành tấm); **đã dựng** section `case-panel` trên trang chủ; QA 0, breaks 0; export OK.
- 26/12 · Bước 3 panel · **Ngọc duyệt panel D**.
- 26/12 · Case 4 · S-a: wireframe A/B (`wireframe/case-4-{a,b}.html`), khuyến nghị tất cả A; Q-4 1–6 (mục 18).
- 26/12 · Case 4 · Ngọc chọn tất cả A; **đã dựng** 6 section `case4-*`; QA 0, breaks 0 (5 trang); export OK. Chờ duyệt + Q-4.
- 26/12 · Case 4 · **Ngọc duyệt trang case 4**.
- 26/12 · Xoá 18 file `case2-*` cũ (Ngọc đồng ý); build lại 5 trang OK.
- 26/12 · Bản EN · Ngọc chọn để Claude Code soạn nháp: `phase-04-copy-en.md` v0.1 (chờ duyệt, chưa gắn vào trang); Q-EN 1–6. Kỹ thuật: case3-* và 4 section case4 (mo-dau, bai-toan, tiep-can, ket-qua) chưa có data-vi/data-en, cần gắn khi đổ EN.
- 26/12 · Bản EN · **Ngọc duyệt nháp EN** → `phase-04-copy-en.md` v1.0. **L8 đã gắn EN vào cả 5 trang:** từ điển `src/en-dict.tsv` (VI ⇥ EN, ~420 dòng gồm cả alt / aria-label / title) + công cụ mới `tools/i18n_en.py` (`--write` ghi `data-en`, tự gắn `data-vi`/`data-en`/`data-i18n-html` cho section dựng sau chưa có markup: case3-*, case4-*; thuộc tính qua `data-i18n-attr`). Không còn chữ Việt nào thiếu bản EN (trừ chữ trong ảnh và 3 demo case 3, giữ tiếng Việt theo Q-EN4). `sections.json`: title_en / desc_en cho 5 trang. `src/en-compounds.txt` điền cụm EN.
- 26/12 · Bản EN · Q-EN5 áp: S4 2 chỗ "ebook" → "chiến dịch"; S5 N3 bỏ "Phân tích hiệu quả video", thêm "Content 6 kênh cho lead gen" (đúng copy v4.1, QC v4 H19/H20/H23). Sửa alt ảnh demo 1AI (case3-tiep-can) có dấu `"` làm vỡ thuộc tính → ngoặc cong “ ”.
- 26/12 · Bản EN · `build.py`: cụm EN = en-compounds + cụm không dấu của vn-compounds; bản EN không nối năm (2025/2026) với chữ sau; thêm `no_widow` cho `data-en` (nối 2 chữ cuối bằng U+00A0, cụm dính ≤ 20 ký tự, không nuốt gần hết câu). `browser-check.js` (breaks): từ gập ở dấu gạch nối tính theo dòng chứa phần cuối (trước đó báo nhầm "chữ lẻ").
- 26/12 · Bản EN · Ngọc đổi tên EN case Vincom → "Communications for Vincom Retail" (en-dict + copy EN, 5 section). QA 0 lỗi; breaks EN 24 → 6 (còn ở cột hẹp quanh "AREA Green Leadership 2025", "Posts · website · video", 1 thẻ ebook case 4), VI 0.
- 26/12 · Bản EN · **Ngọc duyệt bản EN trên trang**. Còn mở: Q-EN2 (tên bằng), đề xuất `text-wrap: pretty` cho EN trong `01-base.css` (6 chỗ ngắt dòng ở cột hẹp).
- 26/12 · Bản EN · Thử `text-wrap: pretty` cho EN: không đổi được dòng nào (p đã có sẵn pretty; nguyên nhân là cụm dài trong cột hẹp). **Ngọc chốt giữ nguyên 6 chỗ ngắt dòng EN**, không sửa `01-base.css`. Tiếp theo: L9 QA tổng.
- 26/12 · **L9 QA tổng** → `phase-07-qa-report.md` v1.0: máy 0 lỗi (5 trang × 6 cỡ × VI/EN, tương tác 177/177 ✅, link 1office.vn 8/8 = 200), chữ + số khớp copy v4.1, D12 ổn. **Phải sửa P-1–P-4** (ô chờ ảnh case 4, thẻ CHỜ case 1, demo Vincom "Sắp có" lệch copy/thẻ S3, ảnh `src/img/ai/` chưa lên repo); nên sửa N-1–N-4 (nhãn "Ảnh từ dự án thật" vs dữ liệu giả định case 3…). Chờ Ngọc quyết.
- 26/12 · L9 · Ngọc chọn **chờ ảnh LP Luật Lao động (P-1) và số Conversion case 1 (P-2)**, không ẩn tạm. Còn chờ quyết P-3, P-4, N-1–N-4.
- 28/12 · **L9 chạy lại** → `phase-07-qa-report.md` v1.1: máy vẫn 0 lỗi (5 trang × 6 cỡ × VI/EN, tương tác 177/177), link nội bộ 199/0 hỏng, 8 link 1office.vn = 200. Thêm N-5 (nút Hero hụt màn đầu ở 360×640, 320×568) và N-6 (link `/case/…` cần đặt web ở gốc tên miền); tiêu chí "một con số" đã bỏ theo Q-I4.
- 28/12 · **N-5 Hero màn thấp ✅** (Ngọc duyệt): `src/sections/hero.css` thêm `@media (max-width: 767px) and (max-height: 740px)`: đệm trên 16px, badge 28px, các khoảng cách 8–16px, ảnh tròn 36px, giãn dòng đoạn giới thiệu 1,5. Nút "Xem dự án" vào màn đầu ở 320×568, 360×640, 375×553 (VI/EN); màn > 740px không đổi. QA trang chủ 0 lỗi, breaks 0.
- 28/12 · **Ngọc duyệt Hero mới trên điện thoại màn thấp (N-5).**
- 28/12 · **P-3 demo Social automation (case Vincom K3 ④)** ✅ dựng: `src/demo/vincom-auto/` (auto.html/css/js, data.json = order mẫu FILA + 3 bản nội dung từ port cũ, fila.webp 12 KB) + `tools/build_vincom_demo.py` (ghép vào iframe srcdoc `.s-vincom-tiep-can__demo__f`); `vincom-tiep-can.html/css/js`: nút "Mở demo ↓"/"Đóng demo ↑", chép font, chiều cao theo nội dung, "Xem luồng thật ↑" đổi tab ảnh Make.com. Thứ tự build: `build_vincom_demo.py` → `build.py`. QA Vincom 0 lỗi, breaks 5 (giữ như cũ). Chờ Ngọc duyệt.
- 28/12 · **Ngọc duyệt demo Social automation case Vincom (P-3)**, gồm chữ trong demo.
- 28/12 · **P-4 ✅ Ngọc duyệt đưa ảnh case 3 lên repo:** bỏ `PORTFOLIO/src/img/ai/` khỏi `.gitignore`, đưa 15 ảnh đang dùng; soát lại D12 (dữ liệu giả định, công ty mẫu Hồng Hà; `k3-icp.webp` là trọng số mẫu khớp `lab.js`). `icp-tracking-2.webp` không dùng → `assets/case3-khong-dung/` (ngoài repo).
- 28/12 · N-1: Ngọc chọn **giữ như hiện tại** (không thêm "· dữ liệu giả định" vào chú thích ảnh case 3).
- 28/12 · N-2 ✅ Ngọc xác nhận 3 câu bài học case 3; bỏ cờ [XÁC NHẬN] ở `phase-04-copy-vi.md` dòng 328 và `phase-04-copy-en.md` dòng 315. Trang không đổi.
- 28/12 · N-4 ✅ Ngọc xác nhận "Bachelor of Brand Management · VNU Hanoi" đúng tên trên bằng → Q-EN2 đóng (`phase-04-copy-en.md`). Trang không đổi.
- 28/12 · **L10 phần 1 · review 60 giây** → `phase-08a-review-60s.md`: 3 điều hiểu ngay / 3 điều bỏ lỡ / 3 sửa đổi ưu tiên (#1 lấp 3 chỗ trống, #2 nút "Thử demo →" thẻ AI theo copy, #3 thống nhất "10 trang" vs "10 bản demo" case 1). Sửa N-3 ở phase-07: khung ảnh S7 đang trống, không phải trùng Hero.
- 28/12 · **L10 #2 + #3 (Ngọc duyệt):** thẻ AI thêm nút phụ "Thử demo →" (`du-an`, link `#dau-ra`), `case-panel.js` hỗ trợ link có mục (cuộn sau khi panel hiện; "Xem chi tiết" cùng case về đầu trang); thẻ case 1 "10 bản demo trong ~5 tuần" (copy VI/EN + dict). QA index 0/0, case 3 0/0; export làm lại.
- 28/12 · Ngọc duyệt nút "Thử demo"; chốt **chờ đủ ảnh và số** (S7, Conversion case 1, LP Luật Lao động case 4) rồi mới làm L10 phần 2, không ẩn tạm.
- 28/12 · **Ref R17 mailawork.com:** Ngọc thấy port hiện tại nhàm, nhiều chữ. Mở host mailawork.com (Ngọc duyệt), chụp 5 trang + tương tác → `phase-02d-ref-mailawork.md` (phân tích, đối chiếu: trang chủ 1.116 chữ / 8,2 màn so với ref 40–140 chữ / 1 màn; đề xuất M1 gọn chữ + giọng chữ · M2 ⭐ thêm vật thể riêng ở Hero / Dự án / Liên hệ · M3 đổi cấu trúc). Artifact ref thứ hai: "not found", chờ Ngọc chia sẻ lại.
- 28/12 · **Ref R18 (port Huỳnh Mai Trân, file zip):** giải nén vào scratchpad, chụp 1440/390, đo chữ: trang chủ Ngọc 135 chữ/màn, ảnh 7%; R18 39 chữ/màn, ảnh 31%. → `phase-02e-ref-mai-tran.md`, đóng Q-R17-2, thêm mức M2+ (nền theo màu dự án + tương tác nghề trên thẻ S3). Chờ Ngọc chọn M1/M2/M2+/M3.

### 29/12 · M2+ → quay về bản cũ
- Ngọc xem M2+ (nhánh `m2plus`, commit `e922355`) và chọn quay về bản cũ. Main không đổi code; build lại từ main: trang chủ qa 0 / breaks 0. Bản xuất 1 file từ main: `export/portfolio-standalone-20261229.html` (`portfolio-standalone-20261228.html` đã chép lại từ bản sao lưu trước M2+).

### 29/12 · Audit 3 skill
- `phase-02f-audit-3-skill.md`: scrollshot 11 mốc (không lỗi chặn, 8,2 màn hình), audit giao diện, soát copy; đề xuất H1 / H2 ⭐ / H3, chờ Ngọc chọn. Chưa đổi code.

### 29/12 · Wireframe H2
- `wireframe/h2-v1.html` (gitignored) + spec `phase-05b` mục 21: sân khấu ghim 5 bước (gộp S4 + S5) → 4 dự án ảnh lớn → Về tôi bỏ khung → dải kết tên lớn. Không đổi `src/`. Kiểm: scrollshot 11 mốc không lỗi chặn; 1440 / 1440 giảm chuyển động / 390 không tràn ngang, không lỗi console, panel mở được. Chữ trang chủ 1.087 → 812. Chờ Ngọc xem.
- 29/12 · Ngọc thấy H2 v1 xấu hơn bản cũ → **H2 v2** (`wireframe/h2-v2.html`, `phase-05b` mục 21b): giữ nguyên trang, chỉ S4 canvas thành khối ghim (thẻ sáng + nét tự vẽ theo cuộn, ô thứ 6 hiện ảnh bước). Kiểm 8 cỡ màn + giảm chuyển động: không tràn, không lỗi; scrollshot không lỗi chặn.
- 29/12 · Ngọc chọn **quay về bản cũ**, không dựng H2. Main không đổi code.
- 29/12 · **Chuốt bản EN (Humanizer):** soát ≈ 470 mục EN, đề xuất 22 câu → `phase-04c-en-humanizer.md`, chờ Ngọc duyệt; chưa áp vào trang.
- 29/12 · **DE Templates + No-code:** Ngọc gửi 3 template đã duyệt; chốt gắn vào thẻ AI & No-code + Đầu ra case 1, **chờ go-live** mới đưa lên. Ảnh, section sửa sẵn và bản xem trước nằm ngoài repo (`assets/de-nocode-cho-golive/`, `wireframe/case1-de-nocode-golive.html`); spec `phase-05b` mục 22.
- 29/12 · **Ngọc duyệt cả 22 câu EN** → đã áp (`phase-04-copy-en.md` v1.1, `en-dict.tsv`, 15 section qua `i18n_en.py --write`; chỉ đổi `data-en`). QA 5 trang 0 lỗi; breaks EN chỉ còn 6 chỗ cột hẹp đã chốt giữ 26/12.

### 29/12 · GitHub Pages (N-6)
- Ngọc yêu cầu "update github và tạo link". `tools/publish_pages.py`: dist/ → site/ (gitignored), đổi 39 link "/case/x" sang đường dẫn tương đối (giữ chuỗi "/case/" cho case-panel), thêm `.nojekyll`. Thử ở thư mục con giả lập: panel, link giữa các case, link về trang chủ đều chạy, không lỗi 404.
- Đã đẩy nhánh `gh-pages` (chỉ chứa 6 file HTML đã build, commit `1a4b82f`). Bật Pages qua API bị proxy chặn → Ngọc bật ở Settings → Pages (Deploy from a branch · `gh-pages` · `/ (root)`). Link: https://phungminhngoc5823.github.io/tom-tat-tien-do-du-an/
- Cập nhật lần sau: build.py → publish_pages.py → chép site/ vào worktree nhánh gh-pages → commit → push.

### 29/12 · Sửa theo góp ý 29/12 (4 ý + 3 ý rà soát)
- **Bỏ "QA nội bộ 77 → 86/100"** ở thẻ 1CRM (case 1 Kết quả): bỏ số lớn + count-up; thẻ còn dòng "trang làm chuẩn cho các trang Product sau" (copy VI/EN + en-dict đã sửa).
- **Mặc định tiếng Anh** (`00-core.js`, Ngọc duyệt qua yêu cầu "Hiển thị tiếng Anh trước"): không lưu gì → EN; `?lang=vi` ghi đè; URL bỏ `?lang` khi về EN. `browser-check.js` sửa theo mặc định mới (kiểm tra riêng từng case chạy với `?lang=vi`).
- **Ảnh làm lại** bằng `tools/make_images.py` (nguồn: chụp live 1office.vn mới + file gốc; WebP q86; tự sửa width/height trong section). Sửa thêm: luồng Make.com case Vincom tràn phải; thẻ quảng cáo lớn case 4 hết dải xám.
- **DE Templates + No-code:** đã gắn vào Ba nhóm (2 thẻ có ảnh) + Đầu ra (nhóm "AI & No-code" màu N5, 3 tab), trạng thái theo copy ("Đang hoàn thiện" / "Sắp ra mắt"), **không** ghi Live; số 8 trang live giữ nguyên. 8 ảnh DE/No-code: **Ngọc cho công khai 29/12**, đã lên repo.
- **EN không còn lẫn tiếng Việt:** 2 demo srcdoc có lớp dịch `src/demo/_i18n.js` + từ điển `src/demo/{vincom-auto,case3-lab}/en.tsv` (≈ 500 câu, bản dịch đề xuất); build_*_demo.py tự chèn. Demo đọc ngôn ngữ trang cha, đổi theo sự kiện `pf:lang`. Có dòng ghi chú "bản dịch từ tiếng Việt". Chatbot hiểu thêm từ khoá tiếng Anh.
- **Hàng meta trang case** (Lead gen) đè lên mép dải màu: sửa `margin: 0` bị đặt đè (dùng `:where`), hàng meta về lưới 3 cột như các case khác; tag "Content" bỏ ô trắng (case 3/4/Vincom).
- **Xuống dòng gượng:** bỏ `text-wrap: pretty` (thành `wrap`) ở đoạn văn và một số tiêu đề nhỏ; `fix_text` chỉ khớp trọn từ; bỏ cụm "Product Marketing Executive"; câu ngắn chỉ nối 2 từ cuối; chống chữ lẻ bằng NBSP cho cả VI (thay `pretty`) và chữ dùng chung 2 ngôn ngữ. Breaks còn: trang chủ 2 VI + 3 EN, case LP 0 + 5, Vincom 4 + 9, AI 0 + 1, Lead gen 0 + 4 (phần lớn ở 320/375).
- **GitHub Pages:** `publish_pages.py` tách ảnh base64 ra `site/img/<băm>.webp` → mỗi trang ~0,5–0,7 MB (trước 1,6–6,9 MB).
- QA: `qa.py` 5 trang 0 lỗi.

### 29/12 · Hero bỏ avatar · nút "Xem chi tiết" · bộ lọc Dự án (Ngọc yêu cầu)
- **Hero:** bỏ cả 2 ảnh avatar (lớn ở desktop, tròn nhỏ ở điện thoại). Dòng vai trò "Product · Brand · Growth · Strategy" chuyển vào cột trái của hàng dưới, ngang đoạn giới thiệu (≥ 1024); < 1024 xếp chồng như cũ. `src/img/avatar.webp` vẫn giữ trong repo.
- **S3 "Xem chi tiết":** từ link chữ gạch chân → nút viên **pastel theo nhóm năng lực đầu tiên của thẻ** (N-50 nền, N-line viền, N-text chữ; Ngọc chọn B sau khi thấy bản nút đen "lạc quẻ"); rê thẻ → viền đậm màu chữ + mũi tên trượt. Thẻ ★ LP 1Office riêng: nút cam đào cùng tông thẻ (#FFF8F3 / #F2BC9E / #9A4317, tương phản ≈ 8,9:1) để không trùng tím với thẻ AI (Ngọc 29/12). **Ngọc duyệt Hero bỏ avatar, bộ lọc và nút pastel + cam đào (29/12).** "Thử demo" (thẻ AI) giữ link chữ làm nút phụ. Lớp phủ cả thẻ giữ nguyên.
- **S3 bộ lọc:** hàng nút viên trên lưới: Tất cả (4) · Product Marketing (2) · Research & Strategy (2) · Growth & Analytics (1) · Brand & CX (1) · Marketing Ops (1) — đúng 5 nhóm năng lực và tag trên thẻ. Nút đang chọn tô màu nhóm (N1–N5 50/mid/text), "Tất cả" màu mực. Lọc theo tag `data-n` của thẻ; thẻ hiện lại có fade 260 ms (tắt khi giảm chuyển động). `aria-pressed`, nhãn nhóm `aria-label` 2 ngôn ngữ, `aria-live` báo số thẻ. Không JS → hàng lọc ẩn, 4 thẻ hiện đủ. < 768: cuộn ngang 1 hàng.
- **Chữ mới [PROPOSED]:** "Tất cả / All"; aria "Lọc dự án theo nhóm năng lực / Filter projects by capability"; thông báo "Đang hiện {n} dự án / Showing {n} projects".
- QA trang chủ 0 lỗi; breaks 5 (không đổi).

