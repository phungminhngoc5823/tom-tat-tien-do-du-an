# Portfolio Website — PHASE 02d: REF MAILAWORK & ĐỐI CHIẾU BẢN HIỆN TẠI

**Ngày:** 28/12/2026 · **Phiên bản:** v1.0 · **Trạng thái:** đóng 29/12: đã thử M2+ (xem `phase-02e`), Ngọc chọn quay về bản cũ
**Nguồn:** Ngọc gửi 28/12 hai portfolio tham khảo: `mailawork.com` (đã phân tích) và một artifact claude.ai (**chưa mở được**: công cụ báo "not found", có thể artifact chưa chia sẻ với tài khoản này).
**Ảnh:** `refs/mailawork/` (chụp 1440 × 900 và điện thoại 390; thư mục không lên repo). Ảnh đặt cạnh nhau: `refs/mailawork/so-sanh.png`.
**Mã ref:** R17 (thêm vào bảng `phase-02b`).

## 1. Phân tích mailawork.com (nxmai.works · Mai La, Content Creator / VJ)

### 1.1 Ý tưởng chính: mỗi trang là một vật thể để chạm vào
| Trang | Vật thể | Tương tác | Số chữ hiển thị |
|---|---|---|---|
| Trang chủ | Thẻ nhân viên treo dây đeo, chữ tên rất lớn phía sau | Kéo thẻ, thẻ đung đưa như thật; dòng gợi ý nghiêng "Nhấp vào thẻ rồi kéo thử xem nha." | ~70 |
| Giới thiệu | Cuốn sách 3D, bìa riêng | Bấm "Mở sách" → sách mở, lật trang; nội dung giới thiệu in trong trang sách | ~40 |
| Portfolio | Tủ sách cửa kính mờ, mỗi thương hiệu là một cuốn sách | Bấm "Mở tủ" → cửa kính trượt ra, sách 3D; mũi tên chọn sách, "Mở quyển này" | ~110 |
| Bản xem nhanh | Trang cuộn bình thường | Tab theo thương hiệu; mỗi case: thẻ màu đậm có 4 số lớn + dải ảnh thật + 4 dòng mô tả ngắn có chữ đậm đầu câu | ít, chủ yếu số + ảnh |
| Liên hệ | 6 thẻ treo trên dây phơi (Facebook, Instagram, TikTok ×2, Zalo, Gmail) | Rê chuột thì thẻ tự lật, mặt sau là mã QR | ~140 |
| Tài liệu | Danh sách bài hướng dẫn | Thẻ bài viết | ~250 |

Toàn site: **mỗi trang vừa một màn hình** (cao 900px), chuyển trang có hiệu ứng (`chuyen-trang.js`), dựng bằng Preact + JS tự viết, không dùng GSAP.

### 1.2 Bốn điều làm nên cảm giác "sáng tạo"
1. **Vật thể thay cho khối chữ.** Không có thẻ "Bài toán / Vai trò / Kết quả". Thông tin nằm trên vật thể (bìa sách, gáy sách, thẻ tên), người xem tự bấm để khám phá.
2. **Hai chế độ đọc:** *"Bản tủ sách — để tương tác"* và *"Bản xem nhanh — lướt là xem hết"*. Người thích chơi thì chơi, nhà tuyển dụng vội thì lướt. Đây là điểm đáng học nhất.
3. **Giọng chữ:** tiêu đề trộn **sans rất đậm** với *serif nghiêng*, ngay trong một câu: "Mỗi thương hiệu *là một quyển sách*", "Cùng nhau làm *điều hay*", "Truyền *thông*". Font: Plus Jakarta Sans + Cormorant Garamond nghiêng + Inter.
4. **Màu bão hoà, ít màu:** nền trắng, xanh coban, cam đỏ, vàng, xanh đen. Mỗi trang chỉ có 1 màu chủ đạo cho tiêu đề lớn (Portfolio màu cam). Thêm nhân vật trợ lý "Lima" có lời thoại và âm thanh, dẫn từng bước ("Anh chị bấm vào sách để mở ra nhé").

### 1.3 Điểm yếu (không nên chép)
- **Chữ nằm trong ảnh:** phần giới thiệu in trên trang sách 3D, trên điện thoại không đọc được, trình đọc màn hình và Google cũng không đọc được.
- **Phải đoán cách dùng:** cần nhân vật và dòng gợi ý chỉ chỗ bấm. Kéo thả không dùng được bằng bàn phím.
- **Điện thoại:** menu ngang bị cắt ("Liên h…"); tủ sách và sách 3D nặng.
- **Bằng chứng mỏng:** hợp với vị trí content creator / VJ (cần thấy cá tính). Với vị trí Product / Strategy, nhà tuyển dụng vẫn cần thấy bài toán và cách nghĩ. Phần này ref đẩy hết sang "Bản xem nhanh".
- 6 thẻ liên hệ dùng 6 ảnh chân dung gần giống nhau, hơi lặp.

## 2. Đối chiếu với bản hiện tại

| Tiêu chí | mailawork | Bản hiện tại (28/12) | Nhận xét |
|---|---|---|---|
| Số chữ | 40–140 chữ mỗi trang | Trang chủ **1.116 chữ, 8,2 màn**; mỗi case 616–764 chữ, 6–7,6 màn | Chị thấy "nhiều chữ" là đúng: trang chủ gấp khoảng 10 lần một trang của ref |
| Màn đầu | Vật thể kéo được + tên rất lớn + nhân vật | Chữ "Marketing" lớn, ảnh nhỏ, đoạn giới thiệu 2 câu, 1 nút. **Không có gì để chạm** | Rõ ràng, nhưng tĩnh |
| Dự án | Tủ sách: 1 cuốn = 1 thương hiệu | 4 thẻ, mỗi thẻ ~60 chữ (Bài toán · Vai trò · Kết quả · Điểm nhấn) | Đọc như CV; ảnh chỉ chiếm 1/3 thẻ |
| Nhịp các section | Mỗi trang một vật thể khác | 6 section, khác bố cục nhưng **cùng một nhịp**: tiêu đề serif giữa → câu phụ → khối nội dung | Đây là lý do thấy "nhàm" dù mỗi khối đã khác nhau |
| Hiệu ứng | Vật lý (kéo, đung đưa), mở cửa, lật, chuyển trang | Có (canvas S4, ma trận S5, lá thư S8, panel case, demo) nhưng **nhẹ và chủ yếu chạy khi cuộn tới** | Mình có nhiều thứ để bấm hơn (demo thật), nhưng nằm sâu |
| Giọng chữ | Sans đậm + serif nghiêng trộn trong câu | Serif đứng (Newsreader) cho tiêu đề, sans cho nội dung | Thiếu một "nét tay" riêng |
| Màu | 3–4 màu bão hoà | 5 họ pastel nhạt + mực xanh đen | Dịu, chuyên nghiệp, nhưng ít điểm nhấn |
| Bằng chứng | Mỏng, phải vào bản xem nhanh | **Dày**: số có nguồn, ảnh thật, 4 demo bấm thử | **Lợi thế lớn nhất của mình, cần giữ** |

**Kết luận:** bản hiện tại thắng về bằng chứng, thua về **cảm giác có người thật đứng sau** và **lượng chữ ở trang chủ**. Không cần làm lại từ đầu: giữ nội dung, đổi cách trình bày ở trang chủ.

## 3. Ba mức thay đổi đề xuất

| Mức | Làm gì | Đụng tới | Công sức |
|---|---|---|---|
| **M1 · Gọn chữ + giọng chữ** | (a) Thẻ dự án chỉ còn ảnh lớn + tên + 1 số lớn + 1 dòng; Bài toán / Vai trò chuyển vào panel case. (b) Nút **"Xem nhanh / Xem kỹ"** cho S3 (học ý hai chế độ đọc). (c) Tiêu đề section trộn *chữ nghiêng* theo kiểu "Những dự án *tôi làm gần đây*". (d) Rút câu phụ dưới tiêu đề | Copy S3 (cần Ngọc duyệt từng câu cắt), thêm font Newsreader nghiêng (file font + token, cần duyệt) | ~1 ngày |
| **M2 · M1 + vật thể riêng của Ngọc** ⭐ khuyến nghị | M1, và thêm 3 chỗ để chạm, **ý tưởng riêng, không chép thẻ dây đeo / sách / tủ sách**: (1) **Hero:** một vật thể gắn với Product Marketing, vd. "tờ brief" hoặc "bảng positioning" kéo được, bấm vào thì lật ra 3 vai trò Product · Brand · Growth. (2) **S3 Dự án:** 4 dự án thành **4 bìa hồ sơ** có tab màu N1–N5; rê chuột thì hồ sơ nhô lên, bấm thì kéo ra thành panel (panel D đã có). (3) **S8:** lá thư đã có, thêm một tương tác (mở thư). Thêm 1 màu nhấn đậm cho mỗi họ màu để tiêu đề lớn có điểm nhấn | Như M1 + 3 section (S-a → S-c theo quy trình), đề xuất token màu nhấn | ~2–3 ngày |
| **M3 · Đổi cấu trúc như ref** | Nhiều trang, mỗi trang 1 màn, mỗi trang 1 vật thể | Đổi quyết định đã chốt "trang chủ một trang dài", làm lại điều hướng và panel | Lớn, không khuyến nghị lúc này |

**Vì sao khuyến nghị M2:** chị đang ứng tuyển Product / Brand / Growth / Strategy. Nhà tuyển dụng cần thấy cách nghĩ (mình đang có) và một chút cá tính (mình đang thiếu). M2 thêm cá tính ở 3 chỗ người ta nhìn đầu tiên (Hero, Dự án, Liên hệ), giữ nguyên phần bằng chứng và các trang case. Không dùng nhân vật trợ lý: hợp với content creator, nhưng với vị trí B2B dễ thành trẻ con; chỉ mượn **dòng gợi ý nghiêng** ("Bấm thử xem").

**Giữ nguyên theo quy tắc:** mỗi section tối đa 1 hiệu ứng chính, có bản tĩnh khi bật giảm chuyển động, dùng được bằng bàn phím, chữ không nằm trong ảnh.

## 4. Câu hỏi mở
- **Q-R17-1:** Chọn mức M1 / M2 / M3?
- **Q-R17-2:** ✅ đóng 28/12: ref thứ hai là file zip port Huỳnh Mai Trân, phân tích ở `phase-02e-ref-mai-tran.md` (R18, thêm mức M2+). ~~Artifact thứ hai: chị mở artifact, chọn chia sẻ rồi gửi lại link, hoặc gửi ảnh chụp / file HTML để em phân tích tiếp.~~
- **Q-R17-3:** (nếu M1/M2) Đồng ý cắt Bài toán / Vai trò khỏi thẻ trang chủ (vẫn còn trong trang case)?
