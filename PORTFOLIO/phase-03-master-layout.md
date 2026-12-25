# Portfolio Website — PHASE 03: MASTER LAYOUT

> **17/12 — CHỈ ĐỂ THAM KHẢO.** Copy ở `phase-04-copy-vi.md` đã thay đổi một số section (bỏ S2 Dải số, Cách làm 5 bước, 5 năng lực, xưng "tôi", bỏ C6 trang case). Khi lệch nhau, theo file copy.

**Ngày:** 15/12/2026 · **Phiên bản:** v1.1 · **Trạng thái:** **Đã duyệt cấu trúc 15/12** (wireframe + Q10–Q13) · **Chưa có nội dung case** (slot để trống, fill ở Ngày 4)

> **v1.2 — đã duyệt 16/12 (xem `phase-01b-case-pool.md` v2.2 mục C; hub LP chia 3 cụm Sản phẩm · Giải pháp · AI & No-code; S5 có 5 card, thêm N5 Marketing Ops):** S3 còn **4 case** (★ hub LP 5 category + Content Funnel + AI & dữ liệu + hub Vincom), **bỏ chip lọc**; D11: 4 họ pastel gắn với **4 nhóm năng lực N1–N4**; S5 dùng 4 card năng lực, cùng nhãn với 4 chip vị trí ở Hero; template case thêm biến thể **hub**.
>
> **v1.1 (15/12):** chốt Q10–Q13 (mục 8). Bỏ S6 Lời nhận xét; màu pastel gắn theo nhóm vấn đề; mặc định tiếng Việt; được dùng ảnh tài liệu nội bộ đã che trong trang case.
**Đầu vào:** `phase-00-research-plan.md` (brief B1–B7, định vị hướng C), `phase-01-input-analysis.md` (pattern LP cũ), `phase-02-benchmark.md` v1.2 (đợt 1–3).

## 0. NGUYÊN TẮC CHỌN THAM CHIẾU (theo góp ý 15/12)
| Phần | Học từ | Lý do |
|---|---|---|
| **Cấu trúc & nội dung** | Chỉ các portfolio đầu tư kỹ, đầy đủ: **Christian Carrillo**, **Jessie Beck** (chính); Ryan Kane, Nate Ng, Anh Nguyen (phụ) | Bạn đánh giá hai site chính là đầy đủ; nhóm phụ có từng điểm mạnh riêng (Hero ngách, card có số, dải chỉ số) |
| **Ý tưởng lẻ** | Catherine O'Brien (Process trước Work), Emily Hanover (testimonial dưới "How I work"), Hive (một con số cho mỗi năng lực), Travis Hill ("A note on evidence"), Bailey Cargill (section tải CV) | Mỗi site chỉ mượn một ý, không mượn bố cục |
| **Visual / giao diện** | **Hệ thống thiết kế LP 1Office đã duyệt** (`1CRM-LP/phase-04-design-system.md` v3.1, các component Workflow, Proof, Final CTA của 1CRM/1HRM) | Chưa portfolio nào đủ tốt về visual; hệ thống 1Office đã kiểm chứng qua nhiều LP |
| **Không học** | Trang "cổng vào" (Lisa Hannam, Lauren Stair, Zan), WebGL/3D (Active Theory, Robin), trang dịch vụ/bảng giá (Rhonda, Elizabeth) | Xem `phase-02` mục 11, K1, K9 |

### 0.1 Bố cục thật của hai tham chiếu chính (xem bằng trình duyệt 15/12)
| | Christian Carrillo | Jessie Beck |
|---|---|---|
| Hero | **Chia đôi dạng card bo góc**: ảnh lớn trái, khối chữ phải (H1 tô nghiêng một cụm, sub có số "200 brands", 2 nút viền) | **Chia đôi**: dải màu "WELCOME" dọc + ảnh chân dung + khối chữ (hello! / I'M JESSIE, 1 câu định vị, 1 nút) |
| Proof gần Hero | Logo wall nằm **trong một card** liền dưới Hero | Băng chữ chạy "Who I've Worked With" ở giữa trang |
| Work | Lưới **bento** card ảnh lớn bo góc, mỗi card: logo/tên, 1–2 câu có kết quả, nút View Work | **Hàng xen kẽ**: khối meta (Project, Client, Year, Results, link "See full case study") + ảnh bo dạng viên thuốc |
| Phần khác | Testimonial slider có ảnh người nói, "recognized by", About chia đôi, Contact chia đôi | About 2 cột (tiêu đề lớn trái, chữ phải), Writing/Video samples 3 card, dịch vụ trên dải màu cạnh chéo, Background 2 cột |
| Visual | Nền tối, card bo góc, nhấn bằng chữ nghiêng màu | Nền sáng ấm, một màu xanh nhấn, tiêu đề serif nghiêng |
| Điểm yếu | Card work không đồng nhất trường thông tin; ít số liệu | Hero chỉ nói tên; dịch vụ kiểu freelancer |

**Mang sang:** khung Hero chia đôi (cả hai), card meta có trường cố định + "Results" (Jessie), proof logo ngay dưới Hero (Carrillo), bố cục card bo góc dạng bento (Carrillo, khớp nguyên tắc "màu nằm trong khối" của 1Office), About 2 cột (Jessie), testimonial có ảnh (Carrillo).

---

## 1. QUYẾT ĐỊNH CẤU TRÚC
| # | Quyết định | Căn cứ |
|---|---|---|
| D1 | **Trang chủ dài một trang + trang Case study riêng** cho từng dự án. Không dùng trang chủ kiểu "cổng vào" | B01, B04, K1; Carrillo, Jessie đều làm vậy |
| D2 | Menu anchor: **Dự án · Cách làm · Năng lực · Giới thiệu · Liên hệ**, kèm toggle **VI \| EN** và nút **Tải CV** | Nate Ng, Anh Nguyen (anchor); K10 |
| D3 | Thứ tự trang chủ: **Hero → Proof strip → Dự án → Cách làm → Năng lực → Giới thiệu → Liên hệ** (bỏ Lời nhận xét, xem D9) | Spencer (About ngắn trên đầu, Work, Process, Contact); hướng C: Cách làm ngay sau Dự án để nối "kết quả" với "phương pháp" |
| D4 | **4–6 case**, nhóm theo **loại vấn đề đã giải**, không theo tên sản phẩm | H3', K4; Ryan Kane nhóm theo ngành |
| D5 | Card case có **bộ trường cố định** và **số liệu có nguồn** | K3 (gần như không ai làm → điểm khác biệt); Jessie (meta Results) |
| D6 | Không có dịch vụ, bảng giá, form liên hệ dài | H6, mục tiêu xin việc |
| D7 | Mobile trước: trong **một màn hình điện thoại** phải thấy vai trò, một con số, một nút | H11 |
| D8 | Nội dung luôn hiển thị khi tắt chuyển động; không WebGL/3D | K9; quy tắc reduced-motion của LP 1Office |
| D9 | **Bỏ section Lời nhận xét.** Nếu sau này có quote thật, chỉ đặt tối đa 1 quote dưới stepper S4 | Q11 (15/12): chưa có ≥ 2 lời nhận xét |
| D10 | **Mặc định tiếng Việt**; link `?lang=en` để gửi bản tiếng Anh | Q10 (15/12) |
| D11 | **4 họ pastel gắn theo nhóm vấn đề** (chip lọc, khung ảnh card, nhãn case, khối C1 trang case). Card Năng lực S5 dùng nền trung tính | Q12 (15/12); quy tắc 1O "mỗi họ pastel gắn đúng một chặng" |
| D12 | **Được dùng ảnh tài liệu nội bộ đã che** (bảng quyết định, Messaging House, blueprint) trong S4 và khối C5 trang case | Q13 (15/12). Che: tên khách hàng chưa công khai, số liệu hợp đồng, thông tin đăng nhập, dữ liệu cá nhân |

## 2. SƠ ĐỒ TRANG
```
/                    Trang chủ (VI mặc định, EN qua toggle)
/case/{slug}         Trang Case study (4–6 trang, cùng template mục 4)
/cv-vi.pdf, /cv-en.pdf
```

## 3. MASTER LAYOUT TRANG CHỦ
Mẫu bảng giữ như Master Layout LP 1Office: **Objective · Layout · Required Elements · Content Requirements · CTA · Visual (theo DS 1Office) · Notes**. Nhãn: [REF] tham chiếu portfolio · [1O] component/nguyên tắc LP 1Office · [SLOT] nội dung fill ở Ngày 4.

### S0 · Header (dính trên cùng)
| Mục | Đặc tả |
|---|---|
| Objective | Điều hướng nhanh, chuyển ngôn ngữ, tải CV ở mọi vị trí |
| Layout | Trái: tên (wordmark). Giữa: 5 anchor. Phải: `VI \| EN` + nút **Tải CV** |
| Required | Wordmark, 5 anchor, toggle ngôn ngữ, nút CV (chọn file theo ngôn ngữ đang xem) |
| Visual | Nền trắng, đổ bóng nhẹ khi cuộn [1O header]. Mobile: menu thu gọn, giữ toggle và nút CV |
| Notes | Anchor có trừ chiều cao header [1O blueprint 5.1] |

### S1 · Hero `#gioi-thieu-nhanh`
| Mục | Đặc tả |
|---|---|
| Objective | Trong 3–5 giây cho nhà tuyển dụng biết: bạn làm loại việc gì, khác ở đâu, bằng chứng gì |
| Layout | **Chia đôi** [REF Carrillo, Jessie]: chữ 7 cột trái, ảnh chân dung 5 cột phải đặt trong **khối pastel bo góc** [1O "màu nằm trong khối"]. Mobile: chữ trên, ảnh nhỏ dưới |
| Required | Eyebrow · H1 · Sub · 2 nút · dòng "Phù hợp vị trí" · ảnh chân dung |
| Content | **Eyebrow:** các nhóm vai trò (ví dụ "Product · Brand · Growth Marketing"). **H1 theo công thức category-based** [REF Ryan Kane; quy tắc Hero PMM]: loại việc + đối tượng + điểm khác biệt, một ý, ≤ 12 từ. Trục là hướng C: *biến định vị sản phẩm thành trải nghiệm chuyển đổi*. **Sub** ≤ 2 câu: cách làm + 1 con số có nguồn [REF Carrillo "200 brands", Anh Nguyen]. **Chip "Phù hợp vị trí":** Product · Brand · Growth · Strategy [H9] |
| CTA | Chính: **Xem dự án** (cuộn tới S3). Phụ: **Liên hệ** (cuộn tới S8) [REF Carrillo 2 nút] |
| Visual | Nền section trắng hoặc gradient rất nhạt (ngoại lệ Hero như 1CRM v3.1). Cụm then chốt trong H1 có gạch chân/gradient chữ ký [1O DS 8] |
| Notes | Không viết "toàn diện", "#1", "xuất sắc" [quy tắc PMM]. [SLOT] H1, sub, con số |

### S2 · Proof strip (ngay dưới Hero)
| Mục | Đặc tả |
|---|---|
| Objective | Bằng chứng ngay màn đầu (P15) |
| Layout | Một **card bo góc** ngang [REF Carrillo logo trong card]: trái là **3 chỉ số**, phải là dải tên/logo sản phẩm đã làm LP |
| Content | 3 chỉ số do chính bạn tạo ra (ví dụ số LP đã giao, số section đã dựng, thời gian từ input tới bản HTML). **Không đặt số 1Office công bố (8.000+, 60%) ở đây như thành tích cá nhân** [P12] |
| Visual | Card nền `mist`; chữ số lớn `ink-900` [1O stat item] |
| Notes | [SLOT] 3 chỉ số + nguồn. Dòng nhỏ dưới card dẫn tới "Ghi chú về số liệu" (S8) |

### S3 · Dự án tiêu biểu `#du-an`
| Mục | Đặc tả |
|---|---|
| Objective | Trục chính của portfolio: cho thấy vấn đề đã giải, vai trò, kết quả |
| Layout | Header (eyebrow + H2 + sub) → **hàng chip lọc theo loại vấn đề** [REF Edgar, Nate "Featured"; 1O chip] → **1 case nổi bật khổ lớn** + **lưới 2 cột** cho case còn lại [REF Carrillo bento] |
| Card (trường cố định) | Ảnh LP thật trong **khung ảnh UI** [1O P1] · Nhãn loại vấn đề · Tên sản phẩm + loại LP · H3 = kết quả, 4–8 từ · 1 câu bối cảnh · **Vai trò** · **3 chỉ số** (mỗi chỉ số có nhãn nguồn: *đo được / ước lượng / 1Office công bố*) · Năm · "Xem case →" [REF Jessie meta, Anh Nguyen 3 số] |
| Content | 4–6 case thuộc **ít nhất 3 nhóm vấn đề**. Gợi ý nhóm (chốt ở Ngày 4): Định vị theo loại sản phẩm · Định vị theo ngành · Năng lực nền tảng (AI/No-code) · Hệ thống hoá quy trình dựng LP |
| CTA | Mỗi card: "Xem case". Cuối section: nút phụ "Liên hệ" |
| Visual | Mỗi nhóm vấn đề gắn **một họ pastel** cho chip và nền khung ảnh [1O "mỗi họ pastel gắn đúng một chặng"]. Section nền trắng |
| Notes | [SLOT] danh sách case, ảnh, số liệu. Mobile: chip cuộn ngang, card 1 cột |

### S4 · Cách tôi làm `#cach-lam`
| Mục | Đặc tả |
|---|---|
| Objective | Thể hiện tư duy làm nghề (lõi của hướng C): một quy trình lặp lại được, không phải kỹ năng rời |
| Layout | **Stepper 6 bước + panel** [1O Workflow 1CRM, stepper 1HRM]: Phân tích input → Định vị & messaging → ICP & nỗi đau → Benchmark → Blueprint & design system → Dựng, QA, review |
| Panel mỗi bước | H3 kết quả · 1–2 câu cách làm · **chip "Sản phẩm đầu ra"** (ví dụ bảng quyết định, Messaging House, blueprint) · **một con số** [REF Hive] · ảnh tài liệu thật (đã che thông tin nội bộ) |
| Bên dưới stepper | (Tuỳ chọn, D9) tối đa **1 lời nhận xét** về cách làm việc nếu sau này có [REF Emily "How I work"]. Hiện để trống |
| Visual | Nền `cool` rất nhạt; **đường gradient chữ ký** chạy qua stepper [1O DS 1.2]. Mobile: timeline dọc [1O blueprint] |
| Notes | Dựng web và viết content xuất hiện ở đây như **công cụ thực thi** trong bước 5–6, đúng quyết định B2 |

### S5 · Năng lực theo vị trí `#nang-luc`
| Mục | Đặc tả |
|---|---|
| Objective | Mỗi nhóm nhà tuyển dụng (Product, Brand, Growth, Strategy) thấy ngay phần liên quan tới họ |
| Layout | **4 card** [1O Core Benefits] + dải chip công cụ bên dưới |
| Card | Nhãn vị trí · H3 "tôi giúp được gì" · 3 gạch đầu dòng bắt đầu bằng động từ · link tới case liên quan nhất |
| Dải công cụ | Nhóm chip: Nghiên cứu & định vị · Nội dung · Thiết kế & dựng web · AI [REF Spencer "Tools"] |
| Visual | Card nền trung tính (`mist`), nhãn vị trí dạng chip xám. **Không dùng họ pastel** vì pastel đã gắn cho nhóm vấn đề (D11) |
| Notes | [SLOT] nội dung 4 card |

### ~~S6 · Lời nhận xét~~ — **Đã bỏ (D9, 15/12)**

### S7 · Giới thiệu `#ve-toi`
| Mục | Đặc tả |
|---|---|
| Objective | Bối cảnh con người, hành trình, lý do chuyển hướng lên vai trò chiến lược |
| Layout | **2 cột** [REF Jessie Background]: tiêu đề lớn trái, nội dung phải; bên dưới là **dòng thời gian ngắn** [REF Nate Ng "Path"] |
| Content | 2–3 đoạn ngắn + 3–5 mốc (vai trò, nơi làm, học vấn). Không lặp lại case |
| Visual | Nền `sand` hoặc trắng |
| Notes | [SLOT] |

### S8 · Liên hệ `#lien-he`
| Mục | Đặc tả |
|---|---|
| Objective | Chuyển đổi: nhà tuyển dụng liên hệ hoặc lưu CV |
| Layout | **Banner bo góc** [1O Final CTA 1HRM]: H2 + 1 câu + 3 nút (Email · LinkedIn · Tải CV) [REF Anh Nguyen, Bailey] |
| Thêm | Dòng **"Ghi chú về số liệu"** mở dạng accordion [REF Travis Hill]: số nào đo được, số nào ước lượng, số nào là số liệu 1Office công bố |
| Visual | Khối `peach`/pastel trong nền trắng; **một nút màu nhấn duy nhất** (Email) [1O "cam chỉ dành cho hành động" → đổi sang màu nhấn cá nhân] |
| Notes | Không có form dài |

### S9 · Footer
Tên · email · LinkedIn · năm · "Built by [tên]" (một dòng gợi ý rằng trang được tự dựng, bằng chứng nhỏ cho kỹ năng thực thi).

## 4. TEMPLATE TRANG CASE STUDY `/case/{slug}`
Tránh lỗi đã thấy ở Pixelboard và Julie Tepe (chỉ có ảnh, không bối cảnh, không kết quả).
| # | Khối | Nội dung |
|---|---|---|
| C1 | Hero case | Nhãn loại vấn đề · H1 = kết quả · meta: Sản phẩm, Loại LP, Vai trò, Thời gian, Công cụ · link "Xem LP đang chạy" · ảnh LP trong khung UI |
| C2 | Tóm tắt | **3 chỉ số** có nhãn nguồn + 2 câu tóm tắt cả case (cho người chỉ đọc 10 giây) |
| C3 | Bối cảnh & vấn đề | Đầu vào lúc nhận việc, ràng buộc, điều khó nhất |
| C4 | Vai trò của tôi | "Tôi phụ trách… / phối hợp với… / đo bằng…" [Spencer] |
| C5 | Cách làm | 3–5 bước rút từ quy trình S4, mỗi bước kèm **một tài liệu thật** (bảng quyết định, Messaging House, blueprint) đã che thông tin nội bộ |
| C6 | Quyết định quan trọng | 2–3 quyết định kèm lý do (ví dụ đổi headline sang category-based, bỏ claim không có bằng chứng). Đây là phần thể hiện tư duy rõ nhất |
| C7 | Đầu ra | Ảnh chụp LP theo section, desktop + mobile |
| C8 | Kết quả & bài học | Số liệu + nguồn; nếu chưa có số đo sau triển khai thì ghi rõ |
| C9 | Điều hướng | Case trước/sau + nút Liên hệ |

## 5. SONG NGỮ
| Mục | Đề xuất |
|---|---|
| Cơ chế | Một file HTML, thuộc tính `data-vi` / `data-en` trên phần tử, hàm `setLang` đổi nội dung + `<html lang>`, nhớ lựa chọn bằng `localStorage` [REF S9] |
| Bổ sung so với S9 | Đọc tham số `?lang=en` khi tải trang để **gửi được link bản tiếng Anh** cho nhà tuyển dụng nước ngoài; dùng `textContent` cho chữ thường, chỉ dùng HTML cho chữ có định dạng |
| Quy tắc nội dung | Hai bản **cùng cấu trúc, cùng case, cùng số liệu**; bản EN được phép ngắn hơn nhưng không bỏ section |
| Kỹ thuật | Nút CV và tiêu đề trang đổi theo ngôn ngữ; kiểm tra xuống dòng cho cả hai bản (bổ sung quy ước tương tự `vn-compounds.txt` cho EN) |

## 6. VISUAL DIRECTION (theo hệ thống LP 1Office)
| Nguyên tắc 1Office giữ | Áp dụng cho portfolio |
|---|---|
| Nền section luôn sáng; tối đa một section nền tối | Toàn trang sáng; không section tối (Carrillo nền tối không theo) |
| Màu nằm trong khối (card, chip, khung ảnh), không làm nền section | Hero, Proof strip, card case, banner Liên hệ đều là khối bo góc trên nền trắng (khớp kiểu bento của Carrillo) |
| Một màu nhấn duy nhất cho hành động | **Chọn màu nhấn cá nhân** thay cam 1Office [Phase 04] |
| Mỗi họ pastel gắn đúng một "chặng" | 4 họ pastel ↔ 4 nhóm vấn đề (S3) hoặc 4 nhóm vị trí (S5) — chọn một cách gắn, không dùng cả hai |
| Đường gradient chữ ký ở vài chỗ nhỏ | Stepper S4 + gạch chân cụm then chốt trong H1 |
| Khung ảnh UI, bo góc, bóng | Dùng cho mọi ảnh LP |
| Typography thang H1/H2/H3, lưới 12/8/4 cột, breakpoint 1440/1280/768/375 | Giữ nguyên |
| Kiểm tra tương phản AA, reduced motion, WAI-ARIA tabs | Giữ nguyên |
| Font Inter Tight / SF Pro, màu cam #F0500A | **Không dùng** (nhận diện 1Office). Chốt font + màu cá nhân ở Phase 04 |

## 7. SLOT CẦN FILL Ở NGÀY 4
> **16/12:** đề xuất fill đã có ở `phase-01b-case-pool.md` mục B (6 case, 4 nhóm vấn đề, 3 chỉ số Proof strip, 6 bước Cách làm, ghi chú số liệu). Chờ duyệt.

| Slot | Cần gì | Nguồn |
|---|---|---|
| H1, sub, eyebrow Hero | Câu định vị theo hướng C | Bạn + Claude viết |
| 3 chỉ số Proof strip | Số do bạn tạo ra, có nguồn | Docs P05/P06 các LP (số section, ngày giao…) |
| 4–6 case | Mỗi case: vấn đề, vai trò, 3 số, ảnh LP live, 2–3 quyết định | Docs từng LP trong project |
| 6 bước Cách làm | Một tài liệu thật + một con số mỗi bước | Docs P01–P07 |
| 4 card Năng lực | Nội dung theo vị trí | Bạn chốt |
| ~~Lời nhận xét~~ | Đã bỏ (D9). Nếu có 1 quote sau này, đặt dưới S4 | — |
| Ảnh tài liệu nội bộ (đã che) | 1 ảnh/bước S4 + 3–5 ảnh/case cho C5 | Docs các LP; che theo D12 |
| Giới thiệu, mốc | Bio, timeline | CV |
| Ảnh chân dung, CV VI/EN | File | Bạn |

## 8. CÂU HỎI CẦN BẠN CHỐT
| # | Câu hỏi | Đề xuất |
|---|---|---|
| Q10 | Ngôn ngữ mặc định | **Đã chốt: tiếng Việt** (D10) |
| Q11 | Giữ S6 Lời nhận xét? | **Đã chốt: bỏ, gộp vào Cách làm** (D9) |
| Q12 | Gắn pastel theo nhóm vấn đề hay nhóm vị trí? | **Đã chốt: nhóm vấn đề** (D11) |
| Q13 | Dùng ảnh tài liệu nội bộ đã che? | **Đã chốt: có** (D12) |
| Q8 (cũ) | "Cách làm" là section riêng hay gộp vào case? | **Đã xử lý:** section riêng (S4) + mỗi case có khối C5 ngắn |
