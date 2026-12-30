# phase-02i · Xác định lại concept và design system tổng thể

- **Ngày:** 30/12/2026
- **Phiên bản:** 1.0 (nháp để thảo luận)
- **Trạng thái:** Chờ Ngọc góp ý. **Không dựng gì** cho tới khi concept và design system được chốt.
- **Thay thế:** 3 hướng A / B / C ở `phase-02h-huong-moi-vibe.md`. Ngọc thấy cả 3 đều xấu (30/12).
- **Nhận xét của Ngọc (30/12):** "các ref tôi gửi chủ yếu đẹp do typo, elements mà bản đang làm hiện tại lại không làm được điều đó".
- **Ảnh kèm:** `qa/h3-giai-phau-poster.jpg`, 14 chi tiết cắt từ 7 poster, đánh mã T (chữ) và E (element).

## 1. Vì sao 3 hướng vừa rồi xấu (tự soát)

| # | Lỗi | Biểu hiện | Poster làm thế nào |
|---|---|---|---|
| 1 | **Gõ chữ, không vẽ chữ** | Dùng Playfair, Unbounded nguyên bản, chỉ đổi cỡ và màu. | Mỗi tiêu đề là **lettering**: chữ lồng chữ ("oo" của Moon Club), ký hiệu thay nét (dấu ":" và chữ O của EYE:ON thành sao), nét kéo dài, gắn hoạ tiết (bướm, sao, xích). |
| 2 | **Chrome giả** | Chrome = gradient CSS kẻ sọc ngang. Chữ nào cũng sọc giống nhau, trông phẳng. | Chrome thật có cạnh vát bắt sáng, lõi tối, phản chiếu môi trường và ánh cầu vồng ở mép. Ánh sáng đến từ một hướng. |
| 3 | **Tương phản cỡ chữ thấp** | Chữ lớn nhất chỉ gấp khoảng 5 lần chữ nhỏ. Mọi thứ cỡ "trung bình". | Chữ lớn gấp **15–25 lần** chữ nhỏ. Chữ nhỏ 6–9px giãn cách rộng, làm thành lớp "ren" quanh chữ lớn. |
| 4 | **Thiếu lớp chữ nhỏ trang trí** | Không có lớp chữ nhỏ quanh chữ chính. | Chữ nhỏ là thông tin thật (tên nghệ sĩ, ngày tour, giá, credits), xếp thành viền, lưới, hàng có dấu `+`, ngoặc `( )`, mã `No.` / `VOL #`. |
| 5 | **Element ít và chung chung** | Một sao CSS, một elip trơn, một con trỏ SVG, rải ngẫu nhiên. | Có cả một **họ** element: sao 4 cánh nhiều cỡ (cỡ lớn có tia dài và lóe sáng), vòng quỹ đạo mảnh, khung khía, góc chữ thập, ray, pha trăng, bong bóng, tinh thể. Mỗi cái đặt ở **đầu nét chữ hoặc góc khung**, không rải bừa. |
| 6 | **Không có vật thể vật liệu** | Không có. | Mỗi poster có **một vật thể kính hoặc chrome render 3D** (hoa kính, quả cầu lưới, chrome lỏng) đè lên chữ, tạo chiều sâu. Đây là ảnh render, CSS không vẽ được. |
| 7 | **Bố cục web dán mảnh poster** | Lưới web trái chữ, phải ảnh, rồi gắn hiệu ứng lên. | Bố cục theo **trục** (thường đối xứng), có **khung viền** và chữ chạy dọc mép. Các lớp chồng nhau: nền → quỹ đạo sau → chữ → vật thể → quỹ đạo trước và sao → chữ nhỏ. |
| 8 | **Độ dày chi tiết đều nhau** | Chỗ nào cũng thưa như nhau, nên trông nhạt. | Chi tiết lớn thì ít, chi tiết nhỏ thì dày. Mắt có chỗ nghỉ và có chỗ để soi. |

**Kết luận:** vấn đề không nằm ở màu hay hiệu ứng mà ở **chữ và element**. Hai thứ này phải được thiết kế như một bộ công cụ trước, rồi mới ráp trang.

## 2. Giải phẫu 7 poster (xem `qa/h3-giai-phau-poster.jpg`)

### 2.1 Chữ (T)

- **T1 · Lettering có hoạ tiết.** Tiêu đề được sửa ở 4 kiểu:
  - lồng chữ (ligature): "oo" thành hai vòng lồng nhau;
  - thay nét bằng ký hiệu: dấu chấm hay dấu ":" thành sao, chữ O chứa sao;
  - kéo dài đuôi chữ (swash) thành đường quỹ đạo;
  - gắn vật trang trí: bướm, xích, gợn nước.

  Mỗi bài trong tracklist có lettering riêng, nhưng cả bộ vẫn cùng một chất liệu bạc và tím than.
- **T2 · Tương phản cực lớn.** Một chữ khổng lồ cắt mép giấy (FREEROMAN) đứng cạnh chữ 8px.
- **T3 · Chữ nhỏ làm hoa văn.** Chữ hoa giãn cách 0,3–0,5em chạy dọc mép (NXU). Lưới tên ngăn bằng `+`. Ngoặc `( SET.01 )`, `(Free)(and)(Romance)`. Mã `No.C-266`, `VOL #16`, `OB03`. Chấm chen giữa chữ `FR.EE R.OMANCE`. Mã vạch. Hàng nhãn chữ viết tay + dòng kẻ chấm (Price / Info / Note).
- **T4 · Ba giọng chữ:** serif nét tương phản cao (sang), chữ viết tay có đuôi (mềm), chữ hoa rộng hoặc mono nhỏ (kỹ thuật).

### 2.2 Element (E)

- **E1 · Họ sao 4 cánh.** Cánh cong vào, cỡ từ 6px tới 120px. Sao lớn có tia mảnh dài và quầng lóe. Sao đi theo cụm 1 lớn + 2 nhỏ, đặt ở đầu nét chữ, góc khung, trên quỹ đạo.
- **E2 · Hình học nét mảnh.** Nét 0,75–1px: quỹ đạo elip, vòng tròn đồng tâm, khung khía góc 45°, góc chữ thập, ray dọc có viên thuốc + chấm, hàng pha trăng `( ( ( ● ) ) )`, khung hoa văn baroque.
- **E3 · Vật thể vật liệu.** Kính trong, chrome lỏng, pha lê. Mỗi poster chỉ có 1 vật thể chính và vài vệ tinh (bong bóng, tinh thể).
- **E4 · Hạt và sáng.** Nhiễu hạt mịn, quầng sáng lan, dải sao bụi.

### 2.3 Màu và nền

Gần như **đơn sắc bạc** cộng **một sắc ám** (lavender xanh hoặc tím than). Độ bão hoà thấp. Có hai họ nền:

- **Sáng:** Moon Club, NXU, Free Romance, Eclipse tracklist.
- **Tối:** EYE:ON, Cross Contract.

## 3. Concept đề xuất: "Bộ phát hành bạc" (Silver Release Kit)

**Một câu:** mỗi trang của portfolio được thiết kế như một ấn phẩm phát hành. Một lettering bạc làm nhân vật chính, xung quanh là lớp chữ nhỏ dựng từ **dữ liệu thật** trong copy của Ngọc.

**Vì sao concept này hợp với Ngọc** (lý do lấy từ chính dự án, không từ gu chung):

1. **Nghề của Ngọc là phát hành.** LP go-live, chiến dịch Dream Christmas, ebook, chatbot. Poster Ngọc gửi cũng đều là ấn phẩm phát hành (album, tour, bộ watermark).
2. **Điểm yếu "nhiều chữ" thành chất liệu.** Poster đẹp nhờ lớp chữ nhỏ là thông tin thật. Copy của Ngọc có sẵn rất nhiều thông tin nhỏ thật:
   - con số: 8 trang live, 10 demo trong khoảng 5 tuần, 4 master layout, 14 TTTM, 18 ngày, 91 fanpage, 358 lead, 6 kênh;
   - mốc thời gian: 07/2026, 04/2026 – nay;
   - vai trò, công cụ, kênh.

   Những thông tin này xếp thành lưới `+`, hàng credits, ngoặc, mã số, đúng cách poster làm. **Không thêm chữ mới, chỉ đổi cách xếp.**
3. **Tên có dấu thành điểm nhấn riêng.** Dấu nặng dưới chữ "ọ" trong "Ngọc" thay bằng một sao 4 cánh nhỏ, giống EYE:ON thay dấu ":" bằng sao. Chi tiết này chỉ thuộc về tên Ngọc, không trang nào khác có. Bản EN vẫn là "Minh Ngọc" nên dùng được ở cả hai ngôn ngữ.

**Hai chế độ chữ (quan trọng):**

- **Chế độ Poster:** hero, mở đầu mỗi section, bìa mỗi dự án. Dùng lettering, chrome, element dày.
- **Chế độ Đọc:** đoạn văn, bảng, case study dài. Yên tĩnh và dễ đọc, chỉ giữ lại hệ chữ nhỏ và nét mảnh để còn cùng một "giọng".

Lần trước em làm hỏng vì bắt mọi chỗ cùng một mức.

## 4. Design system v2 (nháp)

### 4.1 Chữ

| Giọng | Vai trò | Font gốc (đều có dấu tiếng Việt) | Cỡ |
|---|---|---|---|
| **Lettering** | 1 chữ chính mỗi màn: tên, chữ mở section, tên 4 dự án | Vẽ lại từ Playfair Display hoặc Cormorant Garamond (serif tương phản cao) + đuôi chữ từ Pinyon Script hoặc Corinthia | 96–240px |
| **Serif đọc** | Tiêu đề phụ, câu dẫn | Cormorant Garamond hoặc Playfair (bản thường) | 24–44px |
| **Chữ hoa rộng** | Nhãn, chữ chạy mép, lưới `+` | Lexend Zetta 300 hoặc Unbounded 400 | 9–11px, giãn 0,3–0,45em |
| **Mono số liệu** | Số, ngày, mã, credits | Space Mono hoặc JetBrains Mono | 10–13px |
| **Chữ thường** | Đoạn văn | Be Vietnam Pro (giữ như hiện tại) | 15–17px |

**Luật chữ:**

- **L1:** mỗi màn tối đa 1 lettering. Lettering là SVG vẽ riêng, không phải font gõ.
- **L2:** mỗi lettering có đúng **1–2 biến đổi** (lồng chữ / ký hiệu thay nét / đuôi chữ / gắn hoạ tiết). Biến đổi phải khớp nghĩa. Ví dụ dự án AI có thể thay chấm chữ "i" bằng nút chatbot; Vincom có thể có đuôi chữ mềm kiểu thiệp Giáng sinh. Cụ thể sẽ chốt khi vẽ, ghi `[PROPOSED]`.
- **L3:** tỉ lệ chữ lớn / chữ nhỏ ≥ 15:1 ở chế độ Poster.
- **L4:** chữ nhỏ trang trí **chỉ lấy từ copy hoặc số liệu đã duyệt**, không bịa câu mới. Ký hiệu được dùng: `( )`, `+`, `·`, `No.`, `#`, `✦`, mã vạch.
- **L5:** chỉ chữ lettering được cắt mép. Chữ đọc không bao giờ bị cắt hay bị element đè.
- **L6:** dấu tiếng Việt trong lettering được vẽ cẩn thận như một phần hoạ tiết, nhưng phải luôn đọc đúng.

### 4.2 Element (thư viện dùng chung)

| Mã | Element | Quy cách |
|---|---|---|
| E1 | Sao 4 cánh | 4 cỡ: 8 / 16 / 32 / 96px. Cỡ 96 có tia mảnh dài và quầng. Đặt theo cụm 1 + 2, ở đầu nét chữ, góc khung, trên quỹ đạo. |
| E2 | Quỹ đạo, vòng | Nét 0,75px. Elip nghiêng tối đa 2 vòng mỗi màn. Có thể "xuyên" qua lettering (nửa sau nằm dưới chữ, nửa trước nằm trên). |
| E3 | Khung | **Chọn 1 họ cho cả site:** F1 khung khía góc + ray (Moon Club, gọn, hợp nền sáng) **hoặc** F2 khung hoa văn baroque (Cross Contract, cầu kỳ, hợp nền tối). Em nghiêng về F1. |
| E4 | Hàng dấu | Pha trăng `( ( ● ) )` làm thanh tiến độ 5 bước. Chấm dẫn `·····` cho hàng credits. |
| E5 | Mã và ngoặc | `No.`, `VOL`, `( 01 )`, mã vạch. Chỉ dùng số hoặc mã lấy từ dữ liệu thật. |
| E6 | Vật thể vật liệu | 1 vật thể kính hoặc chrome cho hero, có thể thêm 1 vật thể cho mỗi bìa dự án. Là ảnh render (xem mục 5). |
| E7 | Hạt, quầng | Nhiễu mịn toàn trang, quầng sáng sau lettering. |

### 4.3 Chất liệu chrome

Bỏ gradient sọc. Dùng một trong hai cách, sẽ thử ở bước specimen:

- **(a) SVG có ánh sáng.** Bộ lọc `feSpecularLighting` tạo cạnh vát, cộng bản đồ phản chiếu. **Ánh sáng có thể đi theo con trỏ**: rê chuột thì mọi chữ bạc cùng bắt sáng một hướng.
- **(b) Ảnh render sẵn** cho các lettering lớn: đẹp nhất, nhưng không đổi ánh sáng theo chuột được.

### 4.4 Màu

- Nền đề xuất **sáng bạc lavender**, chuyển dọc từ `#ECEEF5` sang `#C9CEDD`, như nền Moon Club. Có thể thêm **một đoạn tối** (hero hoặc liên hệ) nếu Ngọc muốn, xem Q-C2.
- Chữ: tím than `#23264A`.
- Bạc: các tông `#FFFFFF` → `#3F4566`.
- Màu ám duy nhất: lavender xanh.
- **5 màu N1–N5:** không tô mảng nữa, chỉ còn là ánh cầu vồng nhỏ ở mép chrome hoặc chấm nhãn nhóm. Màu pastel mảng to sẽ phá chất đơn sắc của poster. Cần Ngọc đồng ý, xem Q-C4.

### 4.5 Bố cục

- Mỗi section là **một tờ** (artboard) có lề, khung và trục riêng, không trải lưới web tràn cạnh.
- Các lớp từ dưới lên: nền → quỹ đạo sau → lettering → vật thể → quỹ đạo trước và sao → chữ nhỏ.
- Chữ nhỏ chạy dọc hai mép tờ, như NXU.
- Chế độ Đọc dùng cột hẹp ở giữa, chữ nhỏ và nét mảnh vẫn đi kèm.

### 4.6 Chuyển động: gắn với chất liệu, không gắn thêm

| Mã | Chuyển động | Gắn với |
|---|---|---|
| M1 | Ánh sáng chạy trên mọi bề mặt bạc theo con trỏ và theo cuộn | Chrome (4.3a) |
| M2 | Lettering tự vẽ nét rồi phủ bạc, chạy 1 lần khi vào màn | Lettering |
| M3 | Sao lóe khi rê vào thứ bấm được; sao chạy trên quỹ đạo | E1, E2 |
| M4 | Chữ nhỏ và số chạy giải mã khi vào màn | Chữ nhỏ |
| M5 | Vật thể trôi, xoay chậm, lệch lớp khi cuộn (parallax) | E6 |
| M6 | Chuyển tờ (section) bằng khung quét hoặc lật | E3 |

Mỗi trang vẫn có **1 khoảnh khắc cuộn chính** (theo Scrolltide), chọn sau khi chốt concept. Tất cả tắt khi bật giảm chuyển động.

### 4.7 Nội dung khớp vào concept (gợi ý, chưa thiết kế)

- **Hero:** lettering "Minh Ngọc" với sao ở dấu nặng. Vai trò Product · Brand · Growth · Strategy chạy trên quỹ đạo. Mép tờ có "Open to new opportunities".
- **4 dự án:** 4 "bìa", mỗi bìa một lettering tên dự án và một hàng credits (Problem / Role / Results đúng nhãn copy). Số liệu xếp thành lưới `+`.
- **How I work:** 5 bước thành hàng pha trăng.
- **What I do well:** 5 nhóm × việc tiêu biểu xếp như lưới "All artists" của NXU.
- **About / Liên hệ:** dạng "liner notes" (trang ghi chú trong bìa album), chữ đọc yên tĩnh.

## 5. Cách làm ra chữ và element đạt chất poster

| Hạng mục | Cách làm | Ghi chú |
|---|---|---|
| Lettering | Lấy nét gốc từ font (fontTools), sửa bằng tay thành SVG: lồng chữ, thay nét, đuôi chữ. | Em làm được. Mỗi lettering cần vài vòng sửa. |
| Element E1–E5, E7 | Vẽ SVG theo quy cách 4.2. | Em làm được. |
| Chrome | Bộ lọc SVG (4.3a), thử trên specimen trước. | Phải thử mới biết đạt hay không. |
| **Vật thể E6** | **Cần Ngọc chọn** (Q-C3): ① em tạo bằng công cụ tạo ảnh AI qua Canva hoặc Figma đang kết nối, rồi tách nền; ② Ngọc hoặc designer cung cấp render; ③ không dùng vật thể, chỉ chữ và element vẽ bằng code. | CSS và code không vẽ được kính hoặc chrome lỏng ở chất lượng poster. |

## 6. Cách duyệt để không lặp lại lỗi

1. **Bước 1 (tài liệu này):** Ngọc chốt concept, hai chế độ chữ, hướng màu, họ khung, cách làm vật thể.
2. **Bước 2: tờ specimen tĩnh.** Một trang gồm:
   - 2–3 lettering ("Minh Ngọc" + 1–2 tên dự án);
   - bảng cỡ chữ;
   - bộ element E1–E5;
   - thử chrome;
   - **một** bố cục hero hoàn chỉnh.

   Chưa có chuyển động. Ngọc duyệt chữ và element ở dạng tĩnh trước.
3. **Bước 3:** thêm chuyển động cho đúng tờ specimen đó.
4. **Bước 4:** mới ráp trang, ở nhánh thử, từng section theo vòng S.

## 7. Câu hỏi cho Ngọc

| Mã | Câu hỏi | Em đề xuất |
|---|---|---|
| Q-C1 | Concept "Bộ phát hành bạc", tức lettering + chữ nhỏ dựng từ dữ liệu thật: có đúng ý chưa? | Có |
| Q-C2 | Nền: sáng bạc lavender toàn trang / tối toàn trang / sáng + một đoạn tối? | Sáng + 1 đoạn tối (liên hệ) |
| Q-C3 | Vật thể kính hoặc chrome: tạo bằng AI / Ngọc cung cấp / không dùng? | Tạo bằng AI, Ngọc duyệt từng ảnh |
| Q-C4 | 5 màu N1–N5: thu nhỏ thành ánh hoặc chấm nhãn (không tô mảng nữa)? | Thu nhỏ |
| Q-C5 | Họ khung: F1 khía góc gọn / F2 hoa văn baroque? | F1 |
| Q-C6 | Trong 7 poster, poster nào Ngọc thích **chữ** nhất, poster nào thích **element** nhất? | Ngọc chọn, để em lấy làm chuẩn cho specimen. |

## 8. Quyết định của Ngọc (30/12)

| Mã | Quyết định |
|---|---|
| D-C1 | **Concept "Bộ phát hành bạc": OK** (Q-C1 đóng). |
| D-C2 | Font, vật thể, element, GIF **được lấy từ Pinterest**, miễn hợp concept (Q-C3). Ghi chú của em: Pinterest chỉ là nơi tìm. Mỗi tài sản phải lần về nguồn gốc và có giấy phép dùng được, vì site công khai trên GitHub Pages. Ghi vào sổ tài sản. Không chép nguyên lettering của các poster ref. |
| D-C3 | **Khung kiểu Moon Club** (F1: khung khía góc, ray, pha trăng). Q-C5 đóng. |
| D-C4 | Chữ chuẩn: **T1 Tracklist + T1 NXU** (ưu tiên), sau đó **EYE:ON**. |
| D-C5 | Element chuẩn: **EYE:ON, Moon Club, NXU**. |
| — | Còn mở: **Q-C2** (nền sáng / tối / sáng + 1 đoạn tối) và **Q-C4** (5 màu N1–N5 thu nhỏ). Ngọc dặn: chưa làm bước tiếp theo, chỉ báo kế hoạch. |

## 9. Kế hoạch bước tiếp theo (chưa làm, chờ Ngọc cho bắt đầu)

1. **Thu thập tài sản:** tìm trên Pinterest, lần về nguồn, kiểm tra giấy phép và chữ tiếng Việt.
   - Cần làm: tạo sổ tài sản `phase-02j-asset-register.md` (nguồn, giấy phép, dùng ở đâu).
   - Ra: moodboard v2 một tấm để Ngọc duyệt.
2. **Chốt chữ:**
   - 1 serif nét tương phản cao + 1 script có đuôi (gốc cho lettering kiểu Tracklist/NXU);
   - 1 chữ hoa rộng (kiểu EYE:ON);
   - 1 mono.
3. **Tờ specimen tĩnh**, một tờ 1440px gồm:
   - lettering "Minh Ngọc" có sao ở dấu nặng;
   - lettering 2 tên dự án kiểu Tracklist;
   - bảng cỡ chữ có câu tiếng Việt;
   - bộ element: sao (NXU/EYE:ON), vòng elip xuyên chữ, khung Moon Club, thanh tải, bong bóng;
   - thử 2 cách làm chrome;
   - 1 bố cục hero;
   - 1 ô nền tối để chốt Q-C2.
4. **Sau khi Ngọc duyệt tờ tĩnh:** thêm chuyển động cho chính tờ đó (bước 3), rồi mới ráp trang ở nhánh thử (bước 4).
