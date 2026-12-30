# phase-02h · Hướng trình bày tổng thể mới (vibe poster chrome)

- **Ngày:** 30/12/2026
- **Phiên bản:** 1.0
- **Trạng thái:** ❌ Ngọc thấy cả 3 hướng đều xấu (30/12). Thay bằng `phase-02i-concept-ds-v2.md`. Chưa dựng vào `src/`; main và GitHub Pages không đổi.
- **Yêu cầu của Ngọc (30/12):** dùng skill Open Design, Scrolltide, Antialgorithm và 7 trang ref để đề xuất ý tưởng trình bày mới cho cả trang. Chốt hướng xong mới đi sâu từng phần. Gu: website tương tác, chuyển động, nhiều motion. Vibe cá tính như 7 poster gửi kèm.
- **Skill đã dùng:**
  - **Antialgorithm:** gọi tên lựa chọn mặc định rồi tránh nó; mỗi lựa chọn có lý do lấy từ chính dự án.
  - **Scrolltide AI Studio:** mỗi trang có một khoảnh khắc cuộn chính; đối chiếu với 12 build trong thư viện; house style.
  - **Open Design · Motion Lab:** chọn hiệu ứng (metallic text, scramble, magnetic, tilt, starfield, marquee).
- **Tệp xem thử** (wireframe có chuyển động; chữ lấy nguyên văn bản EN đang chạy):
  - Bản dựng: `wireframe/h3-vibe/A-ice-release.html`, `B-night-orbit.html`, `C-frame-set.html` (gitignored).
  - Bản mở trực tiếp: `export/h3-vibe-*-20261230.html` (đã nhúng ảnh; font tải từ Google Fonts).
  - Video lướt 3 hướng: `qa/h3-vibe-3-huong.mp4`.
  - Ảnh concept đặt cạnh ref: `qa/h3-vibe-concept-vs-ref.jpg`.

## 1. Đọc ref

### 1.1 Bảy poster (R20)

| Mã | Poster | Lấy được gì |
|---|---|---|
| R20-1 | Cross Contract (bộ khung watermark) | Khung hoa văn bạc treo trên ghim; nhãn `SET.0x` kèm tỉ lệ 1:1 · 3:4 · 4:3; hàng nhãn chữ viết tay "Price / Info / Note"; đường chéo trắng mảnh. |
| R20-2 | Cyber Trance (moodboard) | Chrome, xanh điện, Y2K bóng; "mọi thứ đều phát sáng". |
| R20-3 | EYE:ON (màn tải) | Chữ chrome rộng có vòng elip xuyên qua; chữ hoa giãn cách lớn; thanh loading chrome; sao 4 cánh. |
| R20-4 | Free Romance (bìa) | Nền bạc xanh nhạt, vòng chrome, con trỏ chuột, chữ rỗng lớn, mã vạch. |
| R20-5 | Moon Club (poster tour) | Khung có khía góc; chữ serif chrome; khối thông tin chia lưới ở cuối. |
| R20-6 | NXU Eclipse (bìa) | Nền lavender thiên thể, serif chrome nét tương phản cao, sao 4 cánh, chữ giãn cách quanh viền. |
| R20-7 | Eclipse tracklist | **Mỗi tên bài một kiểu chữ riêng**, dưới mỗi tên là dòng credits chữ nhỏ. |

### 1.2 Bảy trang ref (R21)

| Mã | Trang | Lấy được gì cho port |
|---|---|---|
| R21-1 | curated.design | Thư viện section thật, lọc theo ngành. Nhóm Portfolio toàn trang tối, chữ lớn, ảnh thật. |
| R21-2 | supahero.io | Thư viện hero. Mẫu hợp vibe: "S·H·A·G·A" chữ giãn cách trên nền tối, bàn tay chrome xám, "motion designer" chữ phồng. |
| R21-3 | Kawai (100 text animations) | Bộ chuyển động chữ: Focus/Blur In, Shuffle (giải mã), Glitch, Slit Reveal, Binary Decode. Mỗi hướng dùng 1–2 kiểu, không dùng cả bộ. |
| R21-4 | 21st.dev | Thư viện component React: thẻ nghiêng, scroll animation, canvas. Nguồn tham khảo cách dựng, không mượn giao diện. |
| R21-5 | originkit.dev | Nền tối, **vòng cung hạt** vắt ngang màn, viên tinh thể phát sáng, bảng 3D nổi. |
| R21-6 | Use & Modify | Bộ font mã nguồn mở kiểu "punk / weird". Hầu hết **không có dấu tiếng Việt**, nên chỉ lấy tinh thần chọn font, không lấy font. |
| R21-7 | motionsites.ai | Hero có từ đổi chỗ kèm ảnh nhỏ cạnh mỗi từ ("Design a better portfolio / store / hotel…"), thẻ nghiêng 3D hai bên, ô tìm kiếm tự gõ. |

### 1.3 Ràng buộc kỹ thuật đã kiểm tra: font có dấu tiếng Việt

Đã kiểm tra trên Google Fonts (subset `vietnamese`):

- ✓ Có dấu: **Playfair Display, Cormorant Garamond, Unbounded, Lexend Zetta, Pinyon Script, Great Vibes, Corinthia, Space Mono, JetBrains Mono, Big Shoulders Display, Bricolage Grotesque, Tilt Warp, Bungee Shade, Nabla, Be Vietnam Pro, Newsreader**.
- ✗ Không có dấu: Bodoni Moda, Cinzel, Italiana, Syne, Orbitron, Michroma, Monoton, Audiowide, Instrument Serif, Sora, Bebas Neue, Zen Dots.

Mọi font tiêu đề dưới đây đều thuộc nhóm ✓, vì bản VI có "Phùng Minh Ngọc", "Đang tìm cơ hội mới"…

## 2. Lựa chọn mặc định cần tránh (Antialgorithm)

> **Mặc định ở đây là:** nền đen, khối blob chrome 3D ở giữa, bầu sao, thẻ kính mờ, gradient tím–xanh, lưới bento có thẻ nghiêng.

Đó là thứ mọi trang "Y2K chrome" làm đầu tiên. Ba hướng dưới đây khác nhau về loại, không phải ba biến thể của cùng một ý. Hướng B gần với mặc định nhất, em ghi rõ ở mục của nó.

## 3. Ba hướng

### Hướng A · "Ice Release" ⭐ khuyến nghị

**Ý chính:** trang như một bộ phát hành (release). Công việc của Ngọc là ra mắt sản phẩm (LP, chiến dịch, ebook), và 4/7 poster là ấn phẩm phát hành nền băng lavender. Dự án hiện thành **tracklist**: mỗi dự án một kiểu chữ, giống R20-7.

| Mục | Nội dung |
|---|---|
| Nền / màu | Nền băng lavender `#E3E5EF` có hạt nhiễu; chữ mực tím than `#1A1D38`; **1 màu nhấn xanh điện `#2C47FF`** (R20-2) chỉ cho số, chấm trạng thái, thanh tiến độ. 5 màu N1–N5 giữ lại dưới dạng ánh hologram trên sticker. |
| Font (đều có dấu) | Playfair Display (chữ chrome lớn) · Lexend Zetta (nhãn giãn cách) · Space Mono (credits, số) · Be Vietnam Pro (chữ thường) · mỗi dự án một font: Unbounded / Pinyon Script / Space Mono / Playfair nghiêng. |
| Hero | Chữ "Marketing" chrome lấp đúng chiều ngang (đo bằng JS, không đoán `vw`), hiện bằng Focus In (R21-3) rồi có vệt sáng chạy qua. Vật thể là **con trỏ chuột chrome** (R20-4), nghiêng theo chuột và nhấp nhô. Con trỏ được chọn vì Ngọc làm LP, tức nghề "dẫn tới cú nhấp". Thanh capsule trên nav = tiến độ cuộn cả trang (R20-3). |
| **Khoảnh khắc cuộn chính** | Recent projects ghim 420vh: cuộn sẽ "phát" lần lượt track 01→04. Ảnh bìa trong khung khía góc chrome (R20-5) lật sang dự án mới, có vệt sáng quét qua; dòng Problem / Role / Results giải mã kiểu Shuffle (R21-3). |
| How I work | Quỹ đạo elip tự vẽ theo cuộn; 5 bước sáng dần thành sao 4 cánh (Scrolltide drawn path). |
| What I do well | 5 sticker hologram màu N1–N5, nghiêng và đổi vệt foil theo chuột. |
| Liên hệ | Câu "I'm looking for new opportunities" chrome cỡ lớn, nút "Email me" từ tính, dải chữ chạy. |
| Tương tác nền | Vệt lấp lánh thưa theo con trỏ. |
| Build Scrolltide gần nhất | Glacier (bố cục poster, serif) + SELENE (reel, đường tự vẽ). |
| Ref mượn | R20-3, R20-4, R20-5, R20-6, R20-7 · R21-3 · R21-7 (danh sách kèm ảnh). |
| Ref bỏ | Mặt người, mã vạch, chữ Hán, chữ rỗng khổng lồ: không có nội dung tương ứng. |
| **Điểm màu** | Nền băng lavender + đúng một xanh điện. |
| Vì sao hợp | Nối tiếp gu pastel và thoáng mà Ngọc đã duyệt, nhưng cá tính hơn nhờ chrome và tracklist. Nhịp "phát hành" khớp nghề Product Marketing. |
| Rủi ro | Chrome trên nền sáng phải có viền mảnh, nếu không sẽ bạc màu. Bản thử đã thêm viền 0,6px. |

### Hướng B · "Night Orbit" (gần poster nhất, cũng gần mặc định nhất)

**Ý chính:** "Marketing" ở tâm, 4 vai trò (Product · Brand · Growth · Strategy) chạy trên quỹ đạo quanh nó, đúng định vị "cầu nối". Cuộn làm xoay quỹ đạo để mỗi dự án lần lượt ra phía trước.

| Mục | Nội dung |
|---|---|
| Nền / màu | Mực đêm `#05060C`; chrome bạc; **1 ánh tím bạc `#B7A6FF`**. |
| Font | Unbounded 700 chữ hoa (chrome rộng như R20-3) · Lexend Zetta · Cormorant Garamond nghiêng (câu chào) · Space Mono · Be Vietnam Pro. |
| Hero | Chữ chrome có vòng elip xuyên qua (R20-3); 4 vai trò chạy theo đường elip (CSS `offset-path`); nền canvas có vòng cung hạt (R21-5) và sao 4 cánh nhấp nháy. |
| **Khoảnh khắc cuộn chính** | Recent projects ghim 480vh: 4 dự án nằm trên một vòng elip lớn, cuộn làm vòng xoay. Thẻ phía trước rõ và to, thẻ phía sau mờ và nhỏ. |
| Liên hệ | Câu chrome lớn + thanh "loading" chạy đầy khi rê vào "Email me". |
| Build Scrolltide gần nhất | Étale (một cú máy liền mạch) + SELENE (layer). |
| **Điểm màu** | Nền mực đêm + ánh tím bạc. |
| Vì sao hợp | Giống poster EYE:ON nhất; quỹ đạo chính là sơ đồ định vị của Ngọc. |
| Rủi ro | Dễ thành "trang vũ trụ tối" phổ biến; nhiều chữ trắng nhỏ trên nền tối khó đọc hơn. Khác xa bản pastel hiện tại. |

### Hướng C · "Frame Set" (đổi hình thức trình bày, P-1)

**Ý chính:** trang chủ là **một bức tường khung treo**: cuộn dọc thành đi ngang (R20-1). Mỗi dự án là một khung `SET.0x` có hoa văn bạc, treo trên ghim, tỉ lệ khác nhau theo loại ấn phẩm (LP 4:3, social Vincom 3:4, báo cáo AI 1:1). Khung **đung đưa theo tốc độ cuộn**, và khung ở giữa màn sáng hơn.

| Mục | Nội dung |
|---|---|
| Nền / màu | Graphite `#0D0E12` với 2 đường chéo trắng mảnh (R20-1); **1 màu nhấn xanh băng `#A9C1FF`**. |
| Font | Cormorant Garamond (tiêu đề) · Pinyon Script (nhãn "Role", "Results" kiểu R20-1) · Space Mono · Lexend Zetta · Be Vietnam Pro. |
| **Khoảnh khắc cuộn chính** | Toàn bộ tường ghim 760vh: trượt ngang + con lắc; ảnh trong khung tự trôi chậm. |
| Build Scrolltide gần nhất | SELENE mission log (reel ngang có vạch lấy nét). |
| **Điểm màu** | Graphite + bạc, một chấm xanh băng. |
| Vì sao hợp | Sản phẩm của Ngọc vốn là "khung": LP, master layout, ấn phẩm nhiều tỉ lệ. |
| Rủi ro | Cuộn ngang lạ tay, nhất là trên điện thoại (cần bản dọc riêng). How I work, What I do well và About khó nhét vào tường, phải thành các khung chữ. Đổi cấu trúc trang nhiều nhất. |

### 3.4 So sánh nhanh

| | A Ice Release ⭐ | B Night Orbit | C Frame Set |
|---|---|---|---|
| Nền | Sáng (băng lavender) | Tối (mực đêm) | Tối (graphite) |
| Mức đổi so với bản hiện tại | Lớn về nhìn, giữ thứ tự section | Lớn về nhìn, giữ thứ tự section | Rất lớn: đổi cả cách đi trang |
| Khoảnh khắc cuộn | Tracklist "phát" 4 dự án | Quỹ đạo xoay 4 dự án | Tường khung đi ngang |
| Độ dễ đọc | Cao | Trung bình | Trung bình |
| Điện thoại | Dễ chuyển (tracklist dọc) | Vừa (quỹ đạo thu nhỏ) | Khó (cần bản dọc riêng) |
| Gần poster nào | Moon Club, NXU, Eclipse tracklist, Free Romance | EYE:ON, Cyber Trance | Cross Contract |

## 4. Khuyến nghị

**Chọn A.** Lý do:

- Giữ được gu pastel thoáng mà Ngọc đã duyệt nhiều lần.
- Thêm cá tính bằng chrome, tracklist và con trỏ. Đây là 3 thứ không trang Product Marketing nào dùng sẵn.
- Khoảnh khắc cuộn đặt đúng chỗ quan trọng nhất (4 dự án).
- Chữ dễ đọc nhất.

Có thể mượn 1 chi tiết của B (vòng cung hạt hoặc vòng elip xuyên chữ) cho khối Liên hệ, nếu Ngọc muốn trang có một đoạn tối.

## 5. Điểm cần Ngọc quyết (xung đột với quy tắc đã chốt)

| Mã | Xung đột | Đề xuất |
|---|---|---|
| Q-H3-1 | Chọn hướng A / B / C, hoặc trộn. | A ⭐ |
| Q-H3-2 | **Design system L4 sẽ phải đổi:** font Newsreader → Playfair/Lexend Zetta/Space Mono; nền và màu nhấn mới; pastel N1–N5 chuyển thành ánh hologram. Quy tắc "ref không đổi token" (17/12) cần Ngọc cho phép bỏ qua lần này. | Làm L4 v2 (`phase-05c`) sau khi chốt hướng. |
| Q-H3-3 | **Quy tắc "mỗi section tối đa 1 hiệu ứng chính, chạy một lần"** ngược với gu nhiều motion. | Đổi thành: mỗi trang 1 khoảnh khắc cuộn chính + mỗi section 1 hiệu ứng vào + tương tác nhỏ được lặp (lấp lánh, nút từ tính, nghiêng). Tất cả tắt khi bật giảm chuyển động. |
| Q-H3-4 | Một số chữ trang trí kiểu poster không có trong copy: `SET.0x`, tỉ lệ khung (C), `No.MN-2026` (C), số `000` tiến độ (A). | Chỉ dùng số và ký hiệu, không thêm câu chữ mới. `No.MN-2026` là `[PROPOSED]`, bỏ nếu Ngọc không thích. Copy giữ nguyên 100%. |
| Q-H3-5 | Hai lần đổi lớn trước (M2+, H2) Ngọc đều quay về bản cũ. | Dựng ở nhánh thử riêng (`thu-h3-…`), main giữ nguyên tới khi Ngọc duyệt. |
| Q-H3-6 | Trang case (4 trang) cũng phải theo hướng mới, nếu không sẽ lệch phong cách khi bấm vào. | Làm trang chủ trước, sau đó áp khung chung cho case (từng khối như cũ). |
| Q-H3-7 | Hiệu năng: file đơn hiện ~24 MB (ảnh base64). Chrome dùng gradient CSS và SVG nên nhẹ, không cần three.js. Hướng B thêm canvas hạt. | Không thêm thư viện 3D. |

## 6. Điểm chưa hoàn thiện của bản thử

- Concept chỉ có bản máy tính 1280–1440px; chưa làm bản điện thoại.
- Chưa có About (S7); EN/VI chỉ là nhãn, chưa đổi ngôn ngữ được.
- Ảnh dự án trong concept là ảnh đang dùng trên site; bìa AI (nền trắng, cam) hơi lệch tông với nền băng của A. Khi dựng thật, chọn ảnh hoặc đặt khung cho hợp.
- Trang case chưa có concept.

## 7. Bước tiếp theo sau khi Ngọc chọn

1. L4 v2: bảng token mới (màu, font, bo góc, chuyển động), chờ duyệt.
2. Khung trang chủ ở nhánh thử: nav, thanh tiến độ, hero, khoảnh khắc cuộn.
3. Vòng S từng section theo hướng đã chọn (S-a → S-c → S-b), giữ quy trình cũ.
4. Áp sang 4 trang case.
