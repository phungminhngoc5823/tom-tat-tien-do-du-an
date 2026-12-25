# 1CRM Landing Page — PHASE 04: DESIGN SYSTEM & VISUAL DIRECTION

**Ngày:** 09/11/2026 · **Phiên bản:** v3.1 · **Trạng thái:** Đã duyệt 09/11 · Phase 05 đang triển khai (Hero đã duyệt)

**Dựa trên:**
- Master Layout, `phase-03-lp-blueprint.md`.
- CSS đang chạy trên 1office.vn (trang chủ, /ai-agents, /no-code, /tai-san).
- CSS của monday.com/crm và bamboohr.com (đọc ngày 09/11).
- PDF 1CRM.

**Checklist ảnh:** `1CRM-LP/phase-04b-image-checklist.md`

### Lịch sử duyệt
| Phiên bản | Nội dung | Trạng thái |
|---|---|---|
| v1 | V1–V6, icon Lucide, placeholder, ảnh PDF dùng tạm | Đã duyệt |
| v2 | Bảng màu rút từ 1office.vn, font Inter Tight | Góp ý: hạn chế màu tối và màu chói (vàng, xanh rêu, navy); giữ pastel; học cách phối màu của đối thủ như monday |
| v3 | Bảng màu sáng, pastel là chủ đạo, màu tối chỉ còn ở FAQ | Đã duyệt 09/11 (xem mục 7) |
| **v3.1** | Ngoại lệ riêng cho Hero, phát sinh khi dựng Hero v1.1–v1.3 | **Đã duyệt 09/11** cùng Hero (xem mục 8) |

### Nhãn nguồn
| Nhãn | Nghĩa |
|---|---|
| [ML] | Master Layout |
| [SITE] | CSS 1office.vn |
| [COMP] | Cách phối màu học từ monday CRM / BambooHR (chỉ học cách dùng, không lấy màu nhận diện của họ) |
| [PDF] | PDF 1CRM |
| [BP] | Blueprint |
| [PROPOSED] | Team đề xuất |

---

## 0. THAY ĐỔI SO VỚI BLUEPRINT (đã duyệt)
| # | Nội dung | Ghi chú v3 |
|---|---|---|
| V1 | Selector dạng tile [ML] | Icon tile mang màu pastel theo chặng hành trình |
| V2 | H1 56/70, H2 40/52 | H2 weight 600 theo site |
| V3 | Final CTA banner nền sáng, visual trái | Banner `orange-50`; khối visual pastel đào, không dùng cam đậm |
| V4 | Core Benefits | Nền xám rất nhạt `mist`; vùng ảnh card pastel theo bộ phận |
| V5 | Capabilities: card xếp chồng [ML] | Section trắng, panel nền be nhạt `sand` |
| V6 | Case card theo mẫu case 1Office [ML] | Meta Lĩnh vực / Quy mô / Giải pháp trên chip pastel hổ phách |

---

## 1. DESIGN TOKENS

### 1.0 Đối thủ phối màu thế nào
| Điểm | monday CRM [COMP] | BambooHR [COMP] | Áp dụng cho 1CRM |
|---|---|---|---|
| Nền trang | Gần như toàn trắng; xen kẽ xám rất nhạt (#F3F4F5) và tím-xanh rất nhạt (#F0F3FF) | Trắng; khối nền pastel rất nhạt (xanh chanh #ECFFC7, xanh #E8F5FA, hồng tím #FEF2FF) | Nền section chỉ dùng trắng và các tông rất nhạt. **Không dùng nền section đậm**, trừ FAQ |
| Nơi đặt màu | Màu nằm trong **card, ảnh minh họa, viên tag**: đào #FFC8BB, tím nhạt #DED4FC, xanh #97AEFF. Section vẫn sáng | Màu nằm trong khối minh họa và callout | Pastel hành trình đặt trong vùng ảnh card, tag, chip, panel. Không làm nền section |
| Màu nhấn | 1 màu thương hiệu cho link, điểm nhấn. CTA dạng viên thuốc đen | 1 màu xanh lá thương hiệu | Cam 1Office là màu nhấn duy nhất, dành cho CTA |
| Màu rực | Chỉ xuất hiện ở chi tiết rất nhỏ: chữ gradient nhiều màu, đường kẻ gradient | — | Học cách này: **đường gradient 4 màu hành trình** làm chữ ký thị giác, chỉ ở 3 chỗ nhỏ |
| Chữ | Xám xanh đậm #323338, phụ #676879, không đen tuyệt đối | Nâu đen ấm #2A2520 | Giữ chữ của site: #1D232E / #2B2D33 / #676D78 |

### 1.1 Bảng màu v3

**Màu thương hiệu và hành động** — giữ như v2, đều lấy từ [SITE]:

| Token | Giá trị | Vai trò |
|---|---|---|
| `orange-500` | #F0500A | Nền nút chính, icon nhấn |
| `orange-700` | #C54208 | Hover nút, link chữ, chữ cam nhỏ |
| `orange-50` | #FFF6F1 | Nền eyebrow, banner Final CTA |
| `orange-100` | #FEF1EC | Tile đang chọn, chip |

**Nền sáng (chủ đạo)**

| Token | Giá trị | Nguồn | Vai trò |
|---|---|---|---|
| `white` | #FFFFFF | — | Nền mặc định |
| `mist` | #F6F6F6 | [SITE] (gần #F3F4F5 của monday [COMP]) | Nền section xen kẽ: Core Benefits, Customer Proof |
| `sand` | #F2F0E9 | [SITE] trang chủ | Nền panel Capabilities |
| `cool` | #F0F4FF | [PDF] (gần #F0F3FF của monday [COMP]) | Nền section Workflow |
| `lilac` | #F5F2FF → #EEF4FF | [SITE] pastel /no-code; [COMP] cách monday đặt khối màu | Khối bo tròn chứa USP 1AI. Không phải nền section |
| `peach` | #FFE4D6 → #FFC8BB | [COMP] tông đào của monday, chỉnh ấm theo cam 1Office | Khối visual Final CTA |

**Chữ và đường kẻ** — giữ như v2 [SITE]:
- Chữ: `ink-900` #1D232E · `ink-800` #2B2D33 · `ink-600` #676D78.
- Placeholder: `ink-400` #9AA0A8.
- Viền: `line` #E3E6E7.

**Màu tối và màu chói: hạn chế**

| Token | Giá trị | Nguồn | Dùng ở đâu |
|---|---|---|---|
| `ink-dark` | #1D232E | [SITE] | **Chỉ section FAQ** (Master Layout yêu cầu nền tối). Đây là section tối duy nhất, ngoài footer của site |
| ~~`night`~~ #0D1229 | — | — | **Bỏ.** USP chuyển sang nền sáng |
| ~~`pine`~~ #004C38 | — | — | **Bỏ.** Số liệu dùng `ink-900` |
| ~~`sun-400`~~ #FFD730 | — | — | **Bỏ khỏi nền và tab.** Không còn dùng |

**Trạng thái** — giữ: `error` #DC3545 · `success` #11A45D (chỉ dùng cho icon).

### 1.2 Bộ màu hành trình (giữ từ v2)
| Họ màu | Chặng | `-50` chip | `-grad` vùng ảnh | `-line` viền | `-text` chữ | `-mid` (dùng cho đường gradient) |
|---|---|---|---|---|---|---|
| **Blue** | Lead · Marketing | #EEF4FF | #E4EEFF → #CDE0FF | #CDE0FF | #2B6AD1 | #7FA8F5 |
| **Purple** | Cơ hội · Sales | #F5F2FF | #F5F2FF → #E2D8FF | #E2D8FF | #7250D1 | #A893F0 |
| **Amber** | Hợp đồng · khoản phải thu | #FFF7E8 | #FFF7E8 → #FFEBC5 | #FFEBC5 | #8A5800 | #F2C46B |
| **Green** | Tiền đã thu · Finance | #E6FAF0 | #E6FAF0 → #C5F1DC | #C5F1DC | #0B7A43 | #6FD3A0 |

**Đường gradient hành trình** [COMP → PROPOSED]:
- **Giá trị:** `linear-gradient(90deg, #7FA8F5, #A893F0, #F2C46B, #6FD3A0)`, dày 3–4px.
- **Ý tưởng:** học cách monday dùng dải gradient nhiều màu như chữ ký thị giác. Ở đây gradient chạy đúng thứ tự lead → cơ hội → hợp đồng → tiền thu.
- **Chỉ dùng ở 3 chỗ:**
  1. Đường nối các viên state strip (Hero và cuối Workflow).
  2. Đường tiến độ thanh bước Workflow.
  3. Gạch chân mảnh dưới cụm "từ lead đến tiền thu" trong H1 (đã duyệt).

**Áp dụng màu hành trình** (giữ như v2):

| Nơi dùng | Cách tô màu |
|---|---|
| Icon tile Hero | Chiến dịch → blue · Cơ hội → purple · Báo giá / hợp đồng → amber · Công nợ → green · Báo cáo → orange |
| Core Benefits | Marketing → blue · Sales → purple · Lãnh đạo & Finance → green |
| Workflow | Bước 1 → blue · bước 2 → purple · bước 3 → amber · bước 4 → green |
| State strip | Cơ hội chưa chốt → purple · Giá trị đã ký → amber · Khoản phải thu → orange · Tiền đã thu → green |
| Tag Capabilities | Tiếp thị, Khách hàng → blue · Bán hàng → purple · Tài chính → green · Mở rộng → amber |

### 1.3 Quy tắc màu v3
1. **Nền section luôn sáng.** Chỉ được dùng `white`, `mist`, `cool`. Riêng FAQ dùng `ink-dark` (một lần duy nhất).
2. **Màu nằm trong khối, không nằm trên nền.** Pastel chỉ xuất hiện trong card, vùng ảnh, panel, chip, tag và khối bo tròn [COMP].
3. **Cam chỉ dành cho hành động.** Mỗi màn hình có 1 nút cam đặc.
4. **Không dùng màu chói làm diện tích lớn.** Màu "rực" chỉ còn ở đường gradient hành trình mảnh và icon nhỏ.
5. **Mỗi họ pastel gắn với đúng một chặng** trên toàn trang.
6. **Chữ thân bài** chỉ dùng `ink-900`, `ink-800`, `ink-600`.

### 1.4 – 1.7 Bo góc, bóng, khoảng cách, lưới, chuyển động
Điều chỉnh chuyển động so với v2:
- Bỏ "thanh trượt vàng của tab".
- Thay bằng **viên trắng trượt trên rãnh xám** (mục 3.6), 300ms.
- Nút cam vẫn có hiệu ứng nền #C54208 chạy từ trái sang phải [SITE].

| Nhóm | Giá trị |
|---|---|
| Bo góc | `r-sm` 4 · `r-md` 6 · `r-input` 8 · `r-lg` 12 · `r-xl` 16 · `r-2xl` 24 · `r-pill` 999 |
| Bóng | `shadow-sm` 0 1px 2px rgba(29,35,46,.06), 0 1px 3px rgba(29,35,46,.08) · `shadow-md` 0 8px 24px rgba(29,35,46,.08) · `shadow-lg` 0 24px 48px rgba(29,35,46,.12) · `shadow-modal` 0 32px 64px rgba(29,35,46,.20) · `ring-focus` 0 0 0 2px #FFF, 0 0 0 4px #C54208 |
| Chuyển động | `motion-fast` 150ms · `motion-base` 250ms · `motion-slow` 400ms · tự chuyển bước Workflow 6s · tắt hiệu ứng khi người dùng bật giảm chuyển động |
| Lớp chồng | header 100 · thanh CTA đáy mobile 110 · nút chat/Zalo nổi 120 · lớp phủ modal 200 · modal 210 |
| Thang khoảng cách | 4 · 8 · 12 · 16 · 20 · 24 · 32 · 40 · 48 · 56 · 64 · 80 · 96 · 120 |
| Khoảng cách (desktop / laptop / tablet / mobile) | Section 120 / 96 / 80 / 56 · header section → nội dung 56 / 48 / 40 / 32 · giữa card 24 / 24 / 20 / 16 · padding trong card 32 / 28 / 24 / 20 · padding panel lớn 48 / 40 / 32 / 20 |
| Lưới | 1440 → 1200 / 12 cột · 1280 → 1120 · 768 → 704 / 8 cột · 375 → 335 / 4 cột |

---

## 2. TYPOGRAPHY SCALE
**Font: Inter Tight** 400 / 500 / 600 / 700, theo site [SITE] (giấy phép OFL). Dự phòng: `-apple-system, "Segoe UI", Roboto, Arial, sans-serif`. Đã kiểm tra font đủ ký tự tiếng Việt.

| Cấp | Desktop | Laptop | Tablet | Mobile | Weight | Letter-spacing | Màu |
|---|---|---|---|---|---|---|---|
| H1 | 56/70 | 52/64 | 40/52 | 30/40 | 700 | −0.02em | ink-900 |
| H2 | 40/52 | 36/48 | 32/42 | 26/34 | 600 | −0.01em | ink-900 (FAQ: trắng) |
| H3 | 22/30 | 20/28 | 20/28 | 18/26 | 600 | 0 | ink-900 |
| H4 | 16/24 | 16/24 | 16/24 | 16/24 | 600 | 0 | ink-900 |
| Subheadline | 20/30 | 18/28 | 18/28 | 16/24 | 400 | 0 | ink-600 |
| Body | 16/26 | 16/26 | 16/26 | 15/24 | 400 | 0 | ink-800 |
| Body nhỏ | 14/22 | 14/22 | 14/22 | 14/22 | 400 | 0 | ink-600 |
| Eyebrow (badge) | 14/20 | 14/20 | 13/18 | 13/18 | 500, in hoa | +0.04em | orange-700 trên orange-50 |
| Overline card | 13/18 | 13/18 | 12/16 | 12/16 | 600, in hoa | +0.08em | `-text` của họ màu |
| Nút | 16/24 | 16/24 | 16/24 | 16/24 | 600 | 0 | — |
| Tag, chip | 12/16 | 12/16 | 12/16 | 12/16 | 500 | +0.01em | `-text` của họ màu |
| Số liệu lớn | 48/56 | 44/52 | 40/48 | 32/40 | 700, tabular-nums | −0.02em | **ink-900**; "K+" orange-500 |
| Caption | 13/20 | 13/20 | 13/20 | 13/20 | 400 | 0 | ink-600 |

**Quy tắc chữ:**
- 1 H1; mỗi section 1 H2.
- Headline tối đa 2 dòng (desktop), 3 dòng (mobile).
- `text-wrap: balance` cho headline.
- Chỉ tô màu một cụm trong headline.
- Không viết hoa toàn bộ heading.
- Không dùng chữ nghiêng.

**Căn lề:**
- Căn giữa: Hero, Core Benefits, Capabilities, Workflow, Proof.
- Căn trái: USP, Integration, FAQ, Final CTA.

**Điểm nhấn [COMP] (đã duyệt):** chữ "1AI" trong H2 của USP tô gradient chữ từ #2B6AD1 sang #7250D1. Cả hai đầu đều đạt trên 5:1 trên nền sáng. Đây là cách monday làm nổi chữ "AI".

---

## 3. COMPONENT STYLING RULES (thay đổi ở v3)

### 3.1 Nút (C01)
| Biến thể | Kích thước | Nền | Viền | Chữ | Hover |
|---|---|---|---|---|---|
| **Primary** | Cao 52 (mobile 48), padding 28, `r-pill` | `orange-500` | — | Trắng 16/600 | Nền `orange-700` chạy từ trái sang phải [SITE] |
| **Secondary** | Như primary | Trắng | 1.5px `ink-900` | `ink-900` | Nền `mist` |
| **Chat** (Hero) | Cao 48, padding 20 | Trắng | 1.5px `orange-500` | `orange-700` + icon chat | Nền `orange-100` |
| **Nhỏ (header)** | Cao 40 | `orange-500` | — | Trắng 14/600 | Như primary |

- **Link chữ:** trên nền sáng `orange-700`; trên `ink-dark` (FAQ) #FDBA9A.
- **Tương phản:** chữ trắng trên `orange-500` đạt 3.6:1, đúng như site đang dùng. Bù bằng chữ 16/600 và viền focus.
- Bỏ biến thể "primary trên `night`" vì không còn nền xanh đêm.

### 3.2 Eyebrow (C04) [SITE badge trang chủ]
- Khung: cao 32, padding 6 / 12, viền 1px `orange-500`, `r-sm`, nền `orange-50`.
- Chữ: 14/20, weight 500, in hoa, màu `orange-700`.
- Nội dung: "1CRM".

### 3.3 Selector (C05, Hero)
- Tile 148×104, checkbox góc trên trái, icon giữa, nhãn dưới (V1).
- Icon mang màu họ hành trình (mục 1.2); "Báo cáo cho lãnh đạo" màu orange.
- **Tile đang chọn:** nền `orange-100`, viền 1.5px `orange-500`, checkbox nền `orange-500`. Icon giữ màu họ.

### 3.4 State strip
- Viên trạng thái cao 40, `r-pill`, theo họ pastel:

| Trạng thái | Nền | Viền | Chữ |
|---|---|---|---|
| Cơ hội chưa chốt | purple-50 | purple-line | purple-text |
| Giá trị đã ký | amber-50 | amber-line | amber-text |
| Khoản phải thu | orange-100 | #FDDCCB | orange-700 |
| Tiền đã thu | green-50 | green-line | green-text |

- **Đường nối giữa các viên là đường gradient hành trình 3px** (thay cho mũi tên xám); mũi tên nhỏ `ink-400` ở cuối mỗi đoạn.
- Viên "Tiền đã thu" có icon check-circle.

### 3.5 Benefit card
- Section nền `mist`.
- Card trắng, `r-xl`, viền `line`.
- Vùng ảnh 16:10 dùng `-grad` theo bộ phận (Marketing blue, Sales purple, Lãnh đạo & Finance green). Khung ảnh UI đặt lệch xuống dưới phải [ML].
- Nhãn bộ phận: overline màu `-text`.

### 3.6 Tabs Capabilities [COMP]
- **Section:** nền trắng.
- **Thanh tab:**
  - rãnh nền `mist`, `r-pill`, padding 6;
  - **tab đang chọn là viên trắng có `shadow-sm` trượt theo**, chữ `ink-900` 600;
  - tab khác chữ `ink-600`.
  - Cách làm này giống thanh tab của monday, không dùng vàng.
- **Panel:** nền `sand`, `r-2xl`, 2 lớp card xếp chồng phía sau màu trắng viền `line` (V5).
- **Tag:** pastel theo tab.

### 3.7 Stepper Workflow
- **Section:** nền `cool` #F0F4FF.
- **Thanh bước:**
  - vòng số 28 nền `-50`, chữ `-text` theo họ màu;
  - bước đang chọn: vòng số nền `-text` đậm, chữ trắng.
- **Đường tiến độ:** đường gradient hành trình 3px. Phần chưa tới phủ lớp trắng 70% để mờ đi.
- **Panel:** nền trắng, `r-2xl`, `shadow-sm`, ảnh trái, chữ phải.
- **Data chip:** nền `-50`, viền `-line`, chữ `-text`.

### 3.8 USP 1AI — chuyển sang nền sáng
- **Section:** nền trắng.
- **Khối bo tròn `lilac`** bao trọn header và 3 card:
  - gradient chéo #F5F2FF → #EEF4FF, `r-2xl`, padding 56 (mobile 24);
  - có 2 quầng pastel mờ trang trí: tím #E2D8FF ở góc trên phải, xanh #CDE0FF ở góc dưới trái.
  - Đây là cách monday đặt khối màu trên nền trắng [COMP].
- **Card:** nền trắng, `r-xl`, viền `line`, `shadow-sm`.
  - Nhãn: overline #7250D1.
  - H3 `ink-900`, body `ink-600`.
- **H2:** `ink-900`; riêng chữ "1AI" tô gradient #2B6AD1 → #7250D1 (mục 2).
- **Nút:** primary cam.

### 3.9 Số liệu (Customer Proof)
- **Section:** nền `mist`.
- **3 ô số liệu:** card trắng, `r-lg`, `shadow-sm`, padding 32.
- **Mỗi ô:**
  - icon 20 trong chip tròn 40 nền `orange-100`;
  - số liệu `ink-900`, "K+" `orange-500`;
  - nhãn `ink-600`.
- Bỏ khung viền xanh rêu của v2.

### 3.10 Case card
- Card nền trắng (trên section `mist`), `r-2xl`, `shadow-sm`.
- Meta trên chip `amber-50`, chữ #8A5800.
- Ô mũi tên "Đọc câu chuyện" nền `orange-500`.

### 3.11 Integration
- **Section:** nền trắng.
- **Nhóm hệ sinh thái** (1SIGN / 1WORK / 1HRM): đặt trong khối `orange-50`, `r-xl`, padding 24.
- **Nhóm công cụ ngoài:** lưới ô logo trắng, viền `line`.

### 3.12 FAQ — section tối duy nhất
- **Section:** nền `ink-dark` #1D232E [ML].
- **Hàng câu hỏi:** nền #262C38, `r-lg`.
- **Icon +/−:** tròn 24, nền trắng, ký hiệu `ink-900`. Không dùng vàng.
- **Câu trả lời:** #C9CDD3. Bullet chấm cam.
- **Link "Chat với 1AI":** #FDBA9A.

### 3.13 Final CTA
- **Banner:** nền `orange-50`, viền #FDDCCB, `r-2xl`.
- **Khối visual trái:** gradient `peach` (#FFE4D6 → #FFC8BB), `r-xl`. Không dùng cam đậm.
- **Số bước:** tròn 28 nền `orange-500`, chữ trắng.

### 3.14 Hero
- **Nền:** trắng.
- **Trang trí:** 3 quầng pastel rất mờ (độ mờ 35–45%, viền nhòe rộng) phía sau visual sản phẩm [COMP]:
  - đào #FFE4D6 bên trái;
  - tím #E2D8FF ở giữa;
  - xanh #CDE0FF bên phải.
- **Bỏ** gradient vàng của v2.
- **H1:** gạch chân gradient hành trình mảnh (3px, cách chân chữ 6px) dưới cụm "từ lead đến tiền thu". Cụm này giữ màu `ink-900`, không tô màu chữ.

### 3.15 Giữ nguyên
Khung ảnh UI và placeholder, modal form, header, thanh CTA đáy mobile, icon, xử lý hình ảnh: xem Phụ lục P1–P5.

---

## 4. ASSET INVENTORY
Không đổi so với v2. Bảng đầy đủ ở Phụ lục P6; danh sách cần bổ sung ở `phase-04b-image-checklist.md`.

Bỏ asset A28 "quầng sáng xanh/cam trên nền tối". Thay bằng **quầng pastel trên nền sáng** (Hero, USP), dựng bằng CSS.

---

## 5. VISUAL HIERARCHY

### 5.1–5.4
Xem Phụ lục P7. Bổ sung:
- Nền sáng giúp các vùng ảnh và chip pastel thành tiêu điểm phụ. Nút cam vẫn là điểm đậm nhất mỗi màn hình.
- Đường gradient hành trình mảnh, không cạnh tranh với chữ.

### 5.5 Nhịp nền v3
| # | Section | Nền section | Màu nằm ở đâu |
|---|---|---|---|
| 1 | Hero | Trắng + quầng pastel mờ | Icon tile, state strip |
| 2 | Core Benefits | `mist` #F6F6F6 | Vùng ảnh card blue / purple / green |
| 3 | Capabilities | Trắng | Panel `sand`, tag pastel |
| 4 | Workflow | `cool` #F0F4FF | Vòng số, data chip, đường gradient |
| 5 | USP 1AI | Trắng | Khối bo tròn `lilac` |
| 6 | Customer Proof | `mist` | Chip cam nhạt, chip hổ phách |
| 7 | Integration | Trắng | Khối hệ sinh thái `orange-50`, logo màu gốc |
| 8 | FAQ | `ink-dark` (tối duy nhất) | — |
| 9 | Final CTA | Trắng | Banner `orange-50`, khối `peach` |
| — | Footer | Footer 1office.vn | — |

Không có 2 section liền nhau cùng nền. Màu tối chỉ còn FAQ (và footer của site).

---

## 6. VISUAL IMPLEMENTATION SPECIFICATION

### 6.1 Tương phản (thêm các cặp mới ở v3)
| Cặp màu | Tỉ lệ | Đạt |
|---|---|---|
| `ink-600` trên `mist` / `cool` / `sand` / `lilac` / `orange-50` | 4.82 / 4.73 / 4.56 / 4.72 / 4.88 | AA |
| `ink-900` trên `lilac` | 14.28 | AAA |
| Overline #7250D1 trên trắng | 5.55 | AA |
| Trắng trên `ink-dark` (FAQ) | 15.76 | AAA |

Các cặp đã tính ở v2 vẫn đúng:

| Cặp màu | Tỉ lệ |
|---|---|
| `orange-700` trên trắng / `orange-100` / `orange-50` | 5.05 / 4.57 / 4.74 |
| Trắng trên `orange-500` (nút, giữ theo site) | 3.59 |
| #2B6AD1 trên trắng / #EEF4FF | 5.14 / 4.66 |
| #7250D1 trên #F5F2FF | 5.03 |
| #8A5800 trên #FFF7E8 | 5.67 |
| #0B7A43 trên #E6FAF0 | 4.97 |
| Trắng trên vòng số đậm (blue / purple / amber / green) | 5.14 / 5.55 / 6.04 / 5.41 |
| #C9CDD3 / #FDBA9A trên #262C38 (FAQ) | 8.77 / 8.45 |

**Không dùng làm chữ:** các màu `-mid` của đường gradient · `success` #11A45D · hổ phách #F5A304 · `peach`.

### 6.2 Tóm tắt từng section
| Section | Nền | Màu nhấn |
|---|---|---|
| Hero | Trắng | Quầng pastel, icon pastel, cam (nút), gradient hành trình (state strip) |
| Core Benefits | Mist | Vùng ảnh blue / purple / green |
| Capabilities | Trắng | Panel sand, tag pastel |
| Workflow | Cool | 4 họ màu, gradient tiến độ |
| USP | Trắng | Khối lilac |
| Proof | Mist | Chip cam nhạt, chip hổ phách |
| Integration | Trắng | Khối cam nhạt |
| FAQ | Ink-dark | Trắng, cam |
| Final CTA | Trắng | Banner cam nhạt, khối đào |

### 6.3 Checklist thống nhất
Bản đầy đủ ở Phụ lục P8. Bổ sung ở v3:
- [ ] Không có nền section đậm ngoài FAQ.
- [ ] Không còn vàng #FFD730, xanh rêu #004C38, xanh đêm #0D1229.
- [ ] Pastel chỉ nằm trong khối (card, panel, chip), không làm nền section.
- [ ] Đường gradient hành trình chỉ xuất hiện ở đúng 3 chỗ: state strip, thanh bước Workflow, gạch chân H1.
- [ ] Gradient chữ chỉ dùng cho "1AI" trong H2 USP.

---

## 7. QUYẾT ĐỊNH DUYỆT v3 (09/11)
| # | Nội dung | Quyết định |
|---|---|---|
| 1 | Nền sáng toàn trang, chỉ FAQ nền tối. USP 1AI thành khối lilac trên nền trắng. Bỏ vàng, xanh rêu, xanh đêm | **Duyệt** |
| 2 | Đường gradient hành trình 4 màu ở state strip, thanh bước Workflow và gạch chân H1 | **Duyệt** (dùng cả 3 chỗ) |
| 3 | Gradient chữ "1AI" trong H2 USP | **Duyệt** |
| 4 | Chuyển FAQ sang nền sáng | **Không**. FAQ giữ nền `ink-dark` theo Master Layout |

**Bước tiếp theo:** Phase 05 (HTML development) chỉ bắt đầu khi có lệnh.

## 8. CẬP NHẬT v3.1 — NGOẠI LỆ CHO HERO (duyệt 09/11 cùng Hero v1.3)
Các ngoại lệ dưới đây **chỉ áp dụng cho Hero**. Section khác vẫn theo quy tắc v3, trừ khi được duyệt riêng.

| Quy tắc v3 | Ngoại lệ ở Hero | Lý do |
|---|---|---|
| Nền section chỉ dùng `white` / `mist` / `cool` | Gradient dọc trắng → `#FFF6F1` → `#FFE4D6`, kèm lưới chấm mờ phía trên | Hero bớt trắng bợt; tông cam nhạt gắn với màu thương hiệu |
| Gradient chữ chỉ cho "1AI" ở USP | Cụm "từ lead đến tiền thu" trong H1 dùng gradient `orange-700` → `orange-500` (tương phản ≥ 3.59:1, đạt mức chữ lớn) | Tạo điểm nhấn cho headline |
| Đường gradient hành trình chỉ ở 3 chỗ | Thêm 1 đường nét đứt trang trí nền Hero, nối 4 badge icon theo thứ tự lead → cơ hội → hợp đồng → tiền thu; chỉ hiện từ 1200px | Thể hiện "hành trình" bằng hình ảnh |
| H1 56/70 desktop, 30/40 mobile | H1 Hero 52/64 desktop; 26/34 mobile, letter-spacing −0.03em | Giữ headline 2 dòng desktop, 3 dòng mobile mà không tách cụm từ |
| Tile đang chọn nền `orange-100` | Nền `orange-50`, viền cam 1.5px; icon trong badge pastel 48px, vạch màu họ hành trình ở đáy tile | Tile sinh động hơn |

Chuyển động mới (badge nổi, chấm chạy theo đường, logo chạy ngang, gạch chân H1 chạy ra) đều tắt khi người dùng bật giảm chuyển động.

## PHỤ LỤC — NỘI DUNG GIỮ NGUYÊN TỪ v1 (đã đổi tên token theo v3)
*Các mục "giữ như v1" ở trên đều nằm ở đây. Tên token cũ đã đổi:*
- *`brand-btn` / `brand-500` → `orange-500`*
- *`brand-700` → `orange-700`*
- *`brand-50` → `orange-100`*
- *`surface-alt` / `gray-50` → `mist` (#F6F6F6)*

### P1. Khung ảnh UI (C06)
- **Khung:** nền trắng, `r-lg`, viền 1px `line`, `shadow-lg`.
- **Thanh trên:** cao 28, nền `mist`, có 3 chấm 8px màu `line`. Đây là khung trình duyệt chung chung, không mô phỏng giao diện 1Office.
- **Nền sau khung:** khối màu của section (vùng ảnh card, panel), `r-2xl`. Khung đặt lệch một cạnh [ML].
- **Placeholder khi chưa có ảnh:**
  - nền `mist`, gạch chéo mảnh màu `line`;
  - icon ảnh 32 màu `ink-400` ở giữa;
  - nhãn 13/20 `ink-600` theo mẫu **"[Ảnh UI thật] {tên màn hình} · {kích thước}"**;
  - **không vẽ bảng, nút hay số liệu giả bên trong.**
- **Ảnh tạm từ PDF 1CRM** (A05–A09) đặt trong cùng khung. Kèm nhãn nhỏ góc dưới "Ảnh tạm", **chỉ hiện trong bản demo**.

### P2. Modal form (C20, C21)
- **Lớp phủ:** `ink-900` 60%.
- **Modal:** rộng 560, `r-2xl`, padding 32, `shadow-modal`, nút đóng tròn 36.
- **Mobile:** bottom sheet toàn màn hình, bo 24 hai góc trên, thanh kéo 40×4.
- **Input / select:**
  - cao 48, `r-input`, viền `line`, chữ 15;
  - placeholder `ink-400`;
  - focus: viền `orange-500` và vòng 3px `orange-100`;
  - lỗi: viền và chữ 13 màu `error`.
- **Nhãn trường:** 13/18, weight 600, `ink-800`; dấu * màu `orange-700`.
- **Nút gửi:** primary rộng 100%.
- **Trạng thái thành công:** icon check-circle 48 màu `success`, câu cảm ơn nguyên văn.

### P3. Header (C22) và thanh CTA đáy mobile (C24)
- **Header:**
  - cao 72;
  - đầu trang: nền trong suốt;
  - khi cuộn: nền trắng 92% + blur 8 + `shadow-md`.
  - Anchor 15/500 `ink-800`; anchor của section đang xem màu `orange-700`.
- **Thanh đáy mobile:**
  - cao 72, nền trắng, viền trên `line`;
  - nút primary rộng 100%, cao 48.
  - Cụm nút chat/Zalo nổi đẩy lên trên thanh.

### P4. Icon (đã duyệt)
- **Bộ icon:** Lucide (giấy phép ISC), nét 1.5px, đầu nét tròn, lưới 24.
- **Cỡ:** 16 / 20 / 24 / 40.
- **Màu:**
  - mặc định `ink-600`;
  - icon tile và chip theo màu `-text` của họ hành trình;
  - trên nền tối #C9CDD3.
- **Không** trộn icon đặc với icon nét; không dùng emoji.
- **Icon 1SIGN / 1WORK / 1HRM** dùng icon chính thức của 1Office.
- **Icon 5 tile:**

| Tile | Icon | Màu |
|---|---|---|
| Chiến dịch & nuôi dưỡng lead | megaphone | blue |
| Cơ hội & pipeline | kanban | purple |
| Báo giá, hợp đồng & ký số | file-signature | amber |
| Công nợ & tiền đã thu | wallet | green |
| Báo cáo cho lãnh đạo | bar-chart-3 (bản mới: chart-column) | orange |

### P5. Xử lý hình ảnh
- **Ảnh UI:**
  - chỉ dùng ảnh chụp thật, đặt trong khung C06;
  - xuất WebP ×2, rộng tối đa 1600;
  - **che dữ liệu cá nhân**;
  - mobile dùng bản chụp app mobile.
- **Ảnh người:** chỉ dùng ảnh thật có quyền sử dụng. Không dùng ảnh stock người để đóng vai khách hàng hay nhân viên.
- **Không dùng** mockup thiết bị 3D, nhân vật hoạt hình, minh họa 3D.
- **Trang trí** chỉ dùng quầng pastel mờ trên nền sáng (Hero, khối USP) và đường gradient hành trình mảnh (v3).

### P6. Asset Inventory đầy đủ
| # | Asset | Section | Nguồn | Trạng thái | Bản demo dùng |
|---|---|---|---|---|---|
| A01 | Logo 1Office (SVG) | Header, Footer | 1office.vn | Có sẵn | Logo thật |
| A02 | Font Inter Tight | Toàn trang | 1office.vn / Google Fonts | Có sẵn | Font thật |
| A03 | Icon quote | Proof | 1office.vn | Có sẵn | Icon thật |
| A04 | Icon 1SIGN, 1WORK, 1HRM | Integration | Menu 1office.vn | Có sẵn, cần lấy file | Ô chữ |
| A05 | UI Kế hoạch thu (PDF tr.4) | Capabilities Tài chính; Benefits card 3; Workflow bước 4 | PDF 1CRM | **Dùng tạm (đã duyệt)** | Ảnh tạm PDF |
| A06 | UI Marketing, danh sách cuộc gọi (PDF tr.7) | Capabilities Tiếp thị | PDF 1CRM | **Dùng tạm** | Ảnh tạm PDF |
| A07 | UI Đơn hàng bán (PDF tr.10) | Capabilities Bán hàng | PDF 1CRM | **Dùng tạm** | Ảnh tạm PDF |
| A08 | UI Danh sách liên hệ (PDF tr.13) | Capabilities Khách hàng | PDF 1CRM | **Dùng tạm**, che tên và số điện thoại | Ảnh tạm PDF đã che |
| A09 | UI Tồn kho / Đề xuất / Khuyến mại (PDF tr.16, 19, 22) | Capabilities Mở rộng | PDF 1CRM | **Dùng tạm** | Ảnh tạm PDF |
| A10 | UI Pipeline / chi tiết cơ hội | Benefits card 2; Workflow bước 2 | Đội Product | Cần tìm | Placeholder |
| A11 | UI Hồ sơ lead | Benefits card 1; Workflow bước 1 | Đội Product | Cần tìm | Placeholder |
| A12 | UI Hợp đồng / phê duyệt / ký số | Workflow bước 3 | Đội Product | Cần tìm | Placeholder |
| A13 | UI hoặc motion Hero (4 trạng thái) | Hero | Đội Product + Design | Cần tìm (ưu tiên cao nhất) | Placeholder + state strip |
| A14 | UI 1AI Assistant | USP | Đội Product | Cần tìm | Placeholder |
| A15 | UI 1AI Dashboard | USP | Đội Product | Cần tìm | Placeholder |
| A16 | UI No-code | USP | Đội Product | Cần tìm | Placeholder |
| A17 | Logo Midomax, TinHoldings | Proof | Marketing 1Office | Cần tìm | Ô chữ |
| A18 | Ảnh case | Proof | Trang case 1office.vn | Cần tìm | Khối màu + tên công ty |
| A19 | Avatar 2 người nói | Proof | Trang 1CRM hiện tại | Có trên site, cần xác nhận | Chữ cái đầu |
| A20 | Dải logo khách hàng | Hero | Trang chủ 1office.vn | Placeholder (đã chốt) | 6 ô xám |
| A21–A24 | Logo chữ ký số, kênh chăm sóc, email & họp, lưu trữ | Integration | Brand kit chính thức | Cần tìm | Ô chữ |
| A25 | Visual Final CTA | Final CTA | Ảnh thật nội bộ / UI tổng quan | Cần tìm | Khối gradient + placeholder |
| A26 | Bộ icon Lucide | Toàn trang | Lucide | Cần tạo | Icon thật |
| A27 | Sơ đồ state strip | Hero, Workflow | Team dựng bằng code | Cần tạo | Component thật |
| A28 | Quầng pastel mờ trên nền sáng (v3) | Hero, USP | CSS | Cần tạo | CSS |
| A29 | Khung chat mô phỏng | Hero | Team dựng | Cần tạo, chỉ cho demo | Mô phỏng có nhãn |
| A30 | Widget chat 1AI thật | Toàn trang | home.1office.vn | Có sẵn (bản thật) | Không nhúng |

**Quy tắc asset tạm và mô phỏng:**
- Không tạo logo, ảnh chụp giả hay giao diện vẽ lại như thật.
- Placeholder logo là ô xám ghi tên bằng chữ thường.
- State strip không chứa số tiền, tên khách hay nút giả.
- **Khung chat mô phỏng:**
  - chỉ hiện câu hỏi tự gửi và trạng thái "1AI đang trả lời…";
  - có nhãn "Mô phỏng — câu trả lời thật do 1AI cung cấp";
  - không viết sẵn câu trả lời.
- Ảnh từ PDF chỉ cắt phần giao diện, che dữ liệu cá nhân.

### P7. Visual hierarchy (5.1–5.4)
**Tiêu điểm từng section:**

| Section | Tiêu điểm chính | Tiêu điểm phụ |
|---|---|---|
| Hero | H1 | Khung selector → nút demo |
| Core Benefits | 3 heading card | Vùng ảnh màu |
| Capabilities | Ảnh UI tab đang mở | H3 + tag |
| Workflow | Thanh 4 bước | Ảnh UI + data chip |
| USP | H2 | 3 card |
| Proof | "1,27 triệu" | Câu trích dẫn |
| Integration | H2 | Lưới logo |
| FAQ | H2 | Câu hỏi đang mở |
| Final CTA | H2 + nút primary | 3 bước |

**Thứ bậc heading:** H1 (1 lần) → H2 (mỗi section 1) → H3 (card, tab, bước) → H4 (nhãn nhóm, tên công ty) → overline.

**Độ nổi bật CTA (từ cao xuống thấp):**
1. Primary "Đăng ký demo miễn phí".
2. Primary USP "Xem cách 1AI hỗ trợ công việc" (trong khối lilac, v3).
3. Nút Chat (Hero).
4. ~~Secondary "Xem cách 1Office xử lý từ lead đến tiền thu"~~ (bỏ khỏi Hero ở v3.1).
5. Link chữ.

**Mật độ:**
- Tối đa 3 card mỗi hàng.
- Mô tả card tối đa 3 dòng (desktop), 5 dòng (mobile); không cắt chữ.
- Màn hình đầu desktop chỉ có header, eyebrow, H1, sub, selector, hàng nút demo.
- Khoảng cách trong card ≤ 24, giữa các card ≥ 24.

### P8. Checklist thống nhất (bản đầy đủ)
- [ ] Mọi màu, bo góc, bóng, khoảng cách lấy từ token.
- [ ] Mỗi màn hình 1 nút cam đặc (không tính header).
- [ ] Card cùng loại chung bo góc, padding, bóng.
- [ ] Icon cùng bộ Lucide, nét 1.5px.
- [ ] Mọi ảnh UI trong khung C06. Placeholder có nhãn "[Ảnh UI thật]".
- [ ] Không có logo, giao diện hay câu trả lời 1AI tự tạo như thật.
- [ ] Heading đúng thứ bậc.
- [ ] Tiếng Việt có dấu không bị cắt; kiểm tra trên Windows và macOS.
- [ ] Tương phản đạt bảng 6.1.
- [ ] Giảm chuyển động hoạt động đúng.
- [ ] Mỗi họ màu hành trình gắn đúng một chặng.
- [ ] Không dùng vàng, xanh rêu, xanh đêm (v3).
- [ ] Pastel chỉ nằm trong khối, không làm nền section (v3).
- [ ] Một font Inter Tight.
