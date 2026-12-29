# Portfolio Website — PHASE 04: COPY BẢN EN (trang chủ + 4 trang case)

**Ngày:** 26/12/2026 · **Phiên bản:** v1.1 (29/12: chuốt 22 câu theo Humanizer, Ngọc duyệt, chi tiết `phase-04c-en-humanizer.md`) · **Trạng thái:** **Ngọc duyệt nháp 26/12** ("Duyệt nháp EN"), **đã gắn vào trang** (L8, 26/12), **Ngọc duyệt bản EN trên trang 26/12**. Thay thế v0.1 nháp.
**Gắn vào trang:** từ điển `src/en-dict.tsv` (VI ⇥ EN, soạn từ file này) + `python3 -I tools/i18n_en.py --write` ghi `data-en` / `data-en-{alt,aria-label,title}` vào `src/sections/*.html`. Sửa chữ EN: sửa ở đây, sửa dòng tương ứng trong `en-dict.tsv`, chạy lại công cụ rồi build.
**Nguồn:** `phase-04-copy-vi.md` v4.1 (cùng thứ tự, cùng mã S/K). Bản EN bám sát nghĩa bản Việt: không thêm claim, không thêm số, không đổi cấu trúc.
**Sau khi duyệt:** đổ vào `data-en` của từng section (bước L8 trong `prompts-claude-code.md`), rồi kiểm tra xuống dòng ở 6 cỡ với `?lang=en`.

## 0. Quy ước dịch

**Giữ nguyên tiếng Anh như bản Việt:** positioning, messaging, key message, landing page, master layout, use case, segment, benchmark, ICP, pain point, insight, lead, lead magnet, nurture, ABM, CRM, SEO, KPI, QA, demo, deck, proposal, owned media, campaign, fanpage, tenant, knowledge base, workflow.
**Tên riêng giữ nguyên:** 1Office, 1CRM, 1WORK, 1SIGN, 1AI, Vincom Retail, MyVincom App, Xanh SM, V-Creator, AREA Green Leadership 2025, Dream Christmas, Almond Việt Nam, ĐHQGHN → **VNU Hanoi** (Q-EN2 đóng 28/12: đúng tên trên bằng).

| Bản Việt | Bản EN | Ghi chú |
|---|---|---|
| TTTM | shopping mall | |
| Nhân sự số | Digital Employee | khớp tên "DE Templates" đang dùng |
| Đang tìm cơ hội mới | Open to new opportunities | |
| Đang xem | Viewing | trong danh sách 4 dự án |
| Live / Sắp ra mắt / Đang hoàn thiện | Live / Coming soon / In progress | |
| Phối hợp | Worked with | |
| Tôi phụ trách | My role | |
| Đã che (D12) | (redacted) | |
| 🟢 đo được · 🔵 công bố / kết quả chung | 🟢 measured · 🔵 published / shared result | |
| Dữ liệu mẫu | sample data | |

**Không dịch:** chữ trong ảnh chụp (bài đăng, landing page, banner, báo cáo) và chữ bên trong 3 demo case 3 (giao diện sản phẩm thật bằng tiếng Việt). Xem Q-EN4.

---

# PHẦN 1 · TRANG CHỦ

## S0 · HEADER
- Wordmark: **Phùng Minh Ngọc**
- Menu: Projects · How I work · Skills · About
- Nút: Contact · VI | EN
- Title tag: Phùng Minh Ngọc · Marketing
- Meta description: Minh Ngọc, Product Marketing at 1Office. Positioning, landing pages, B2B SaaS lead generation, and brand communication for Vincom Retail.
- *(Giao diện)* Skip to content

## S1 · HERO
- Badge: ● Open to new opportunities
- Lời chào: Hi, I'm **Minh Ngọc**
- Chữ lớn: **Marketing**
- Dòng vai trò: Product · Brand · Growth · Strategy
- Đoạn giới thiệu:
  > I currently work in Product Marketing at 1Office. Before that, I handled brand communication and social media for the Vincom Retail mall chain. B2B or B2C, my goal is the same: a message clear enough that customers see which of their problems the product solves.
- Nút: View projects

## S3 · DỰ ÁN
- **H2:** Recent projects
- **Sub:** Every project starts with customer insight, then the message, then the channels.
- **Nhãn trường card:** Problem · Role · Results · Highlight
- **Nút:** View details → · **Nút phụ (card 3):** Try the demo →

### ★ 1 · 1Office landing page system
- **Tag:** Product Marketing · Research & Strategy · B2B · 2026
- **Problem:** A multi-product platform needs a page for each customer group that answers that group's own questions.
- **Role:** Research, positioning & messaging, master layout, copywriting, HTML demo.
- **Results:** 8 pages live · 10 demos in ~5 weeks · 4 shared master layouts
- **Highlight:** Benchmarked 44 competitor landing pages before locking the framework for each category.

### 2 · Communications for Vincom Retail
- **Tag:** Brand & CX · Marketing Ops · B2C · 2025
- **Problem:** A nationwide mall chain needs seasonal and campaign communications that stay consistent across the chain's channels and each mall's own fanpage.
- **Role:** Owned media, brand proposals & decks, campaigns, social automation.
- **Results:**
  - Directly managed Facebook, Threads, Zalo OA, the website and MyVincom App
  - Dream Christmas rolled out at **14** malls in 18 days
  - **91** fanpages, posting time cut from half a day to 15–30 minutes
- **Highlight:** An automated posting workflow for the whole chain, with a demo you can try.

### 3 · AI for Sales & Marketing
- **Tag:** Product Marketing · Research & Strategy · B2B · 2026
- **Problem:** Shorten the path from prospect to sales: automated product advice, a new lead channel, and a way to put the right customers first.
- **Role:** Chatbot knowledge base, survey content, lead scoring criteria.
- **Results:** 1AI chatbot advising visitors on the website · AI Readiness survey from questionnaire to report · ICP Scoring in use since 07/2026
- **Highlight:** 3 demos you can try right inside the case.

### 4 · Multi-channel B2B lead gen
- **Tag:** Growth & Analytics · B2B · 2026
- **Problem:** One message has to travel through 6 channels, each with its own format, and still bring in leads that fit the ICP.
- **Role:** Social & Ads content, landing pages, ABM email sequences, SEO, lead screening in the CRM.
- **Results:** An average of **358** L1 leads per campaign · **3** industry campaigns · **6** content channels
- **Highlight:** ABM email sequences built end to end, from the confirmation email to nurture emails for each customer group.

## S4 · CÁCH LÀM
- **H2:** How I run a project
- **Sub:** Whether it's a landing page, a campaign or a content project, I follow the same 5 steps.
- *(Nhãn bước)* Step 01 … Step 05

| # | Bước | Nội dung | Ví dụ |
|---|---|---|---|
| 1 | Goals & inputs | Clarify goals, KPIs, audience and resources; lock the scope before execution. | KPI: ICP-fit leads for each campaign |
| 2 | Research | ICP, pain points, customer insight and competitive benchmark. | **44** competitor landing pages · **6** pain points shared by ≥ 3 ICPs |
| 3 | Strategy | Positioning, key message, and channel and format choices for each customer group. | **4** master layouts by category · Campaign topics based on Labour Code changes |
| 4 | Execution | Deliver content, landing pages and campaigns; use AI and automation to save time. | Demo ready the day the input arrives · Auto-post for **91** fanpages |
| 5 | QA & optimize | Check quality, handle feedback, track results and adjust for the next round. | **29** feedback items in one round · Monthly creator report |

## S5 · NĂNG LỰC
- **H2:** What I do well
- **Sub:** 5 skill areas, each tied to a specific project.
- **Cột dự án:** 1Office landing pages · Vincom Retail · AI Sales & Marketing · Multi-channel B2B lead gen

| # | Năng lực | Mô tả | Việc tiêu biểu |
|---|---|---|---|
| N1 | Research & Strategy | ICP research, pain point mapping, competitive analysis. | ICP research guideline · Pain points synthesised from sales materials · Benchmark of **44** landing pages |
| N2 | Product Marketing | Positioning, messaging and claim control for B2B SaaS products. | Positioning for **11** landing pages · Claim and data source control · 1AI chatbot knowledge base |
| N3 | Growth & Analytics | Lead generation, tracking and optimisation based on data. | 6-channel content for lead gen · Lead tracking by source · Monthly creator report |
| N4 | Brand & Customer Experience | Cross-channel brand consistency, customer journey. | Customer journey for malls · AREA 2025 proposal & deck · Digital Employee character set |
| N5 | Marketing Ops & Automation | Workflow automation, standardised operating processes. | Make.com for fanpages · Mall implementation deck · Landing page review process |

- **Công cụ:** Google Analytics · SEMrush · CRM · Claude / ChatGPT · Make.com · n8n · Figma · Canva · CapCut · WordPress · Ladipage · Excel *(giữ nguyên)*

## S7 · VỀ TÔI
- **H2:** About me
- **Sub:** Background, principles and experience.
- **Giới thiệu:**
  > I graduated in Brand Management from VNU Hanoi. I'm now a Product Marketing Executive at 1Office, where I handle positioning and messaging for B2B SaaS products and build the landing pages, lead generation content and AI tools that help sales. Before that, I spent a year on brand communication and social media for the Vincom Retail mall chain, covering owned media, campaigns and the content operations process.

**Working principles**

| # | Nguyên tắc | Giải nghĩa |
|---|---|---|
| 01 | Professional | Agree on the brief, deadline and scope clearly, and flag issues early so we can adjust in time. |
| 02 | Clear communication | Keep conversations short and focused, and always end with a clearly agreed output. |
| 03 | Win-win collaboration | Clarify what each side needs, then agree on a way of working that suits both. |
| 04 | Standardised processes | Template and automate repetitive work to save time and raise output. |

**Education:** Bachelor of Brand Management · VNU Hanoi · GPA 3.6 · 09/2021 – 07/2025
**Certificates:** TOEIC 905 · HSK5 · MOS Excel 978
**Experience:**

| Thời gian | Vị trí |
|---|---|
| 04/2026 – present | Product Marketing Executive · 1Office |
| 01/2025 – 01/2026 | Marketing Intern · Vincom Retail |
| 05/2024 – 07/2024 | Content & Digital Marketing Intern · Almond Việt Nam |

## S8 · LIÊN HỆ
- **H2:** I'm looking for new opportunities
- **Sub:** Product Marketing · Brand · Growth · Strategy. Full-time, onsite or remote.
- **Nút:** Email me

## S9 · FOOTER
Phùng Minh Ngọc · phungminhngoc5823@gmail.com · © 2026

## Panel case (trang chủ)
- Open in its own page ↗ · *(nhãn đọc màn hình)* Close · *(tiêu đề khung)* Project details

---

# PHẦN 2 · TRANG CASE

**Nhãn chung:** ← All projects · Problem & role · Approach · Output · Results & lessons · Next project · All projects · Viewing · ← Back to home · Email me · Lessons · Results · My role · Worked with · Tools · Channels

---

## CASE 1 · HỆ THỐNG LANDING PAGE 1OFFICE

### K1 · Mở đầu
- **Tag:** Product Marketing · Research & Strategy · B2B
- **H1:** A landing page system for a multi-product platform
- **Sub:** 11 pages by product, use case, segment and industry, built on a standardised master layout for each category.
- **Meta:** 1Office · Product Marketing Executive · 11/2026 – present · Tools: Claude, Google Sheets, Figma, HTML/CSS
- **Nút:** View 1CRM ↗
- **3 số:** **11** landing pages · 3 groups: Product, Solution, AI & No-code | **4** master layouts · Product, Use case, Solution, Capability | **8** pages live · 10 demos in ~5 weeks

### K2 · Bài toán & vai trò
> 1Office is a business management platform with many modules, used by companies of many sizes and industries. The old pages spoke in general terms and didn't answer the questions each ICP actually asks. In the website restructure, each page had to answer one question for one group of readers, stay consistent with the positioning across the system and lead to a demo sign-up.
- **My role:** research · positioning & messaging · master layout · copywriting · HTML demo · QA before handover
- **Worked with:** PMM manager reviewed positioning and content · product development team published to the website

### K3 · Cách tiếp cận
**From benchmark to each page**
1. **Benchmarked 44 competitor landing pages** by hero, messaging, proof and CTA → Hero Anatomy table.
2. **Built 4 master layouts** for Product, Use case, Solution and Capability → pages of the same type share one framework.
3. **Locked positioning for each page** from product and sales materials; claims sorted into 3 levels: sourced · needs confirmation · removed → HTML demo for the manager to review on the real interface.

**Three page groups** (tab Product · Solution · AI & No-code)

*Product · "What does this product solve?"*
| Trang | Positioning & key message | Trạng thái |
|---|---|---|
| ★ 1CRM | CRM software covering the whole sales journey, from lead to payment | Live ↗ |
| 1WORK | Receive documents, approve, assign tasks and track progress in one flow | Live ↗ |
| ★ 1SIGN | Sign digitally inside the workflow and keep the signed copy with the right file | Coming soon |

*Solution · "Is it right for my business?"*
| Trang | Góc tiếp cận | Positioning & key message | Trạng thái |
|---|---|---|---|
| HR | Use case | Timekeeping, payroll and HR records on one system | Live ↗ |
| Operations | Use case | Approval workflows, documents and e-signatures configured for each business | Live ↗ |
| CEO / Owner | Use case | The daily management rhythm: track numbers, approve and assign work on one system | Live ↗ |
| ★ SME | Segment | Run operations on one platform, starting from your priority need | Live ↗ |
| Manufacturing | Industry | Multi-shift staff and office–factory coordination, without replacing the core production system | Live ↗ |
| Design & Construction | Industry | Keep track of files awaiting approval and finalise crew attendance per project | Live ↗ |

*AI & No-code · "What is new and different?"*
| Trang | Positioning & key message | Trạng thái |
|---|---|---|
| DE Templates | A hub page and sub pages for each Digital Employee template | In progress |
| No-code | Businesses build their own apps, forms and workflows the way they operate; clearly separated from Automation and AI Agents | Coming soon |

**Expanded content for the 3 ★ pages** (Problem → Positioning)
- **1CRM:** CRM is a crowded market, so the page had to show clearly where 1CRM differs without superlative claims → a category-based headline stressing end-to-end scope; vendor-published figures (60%) kept separate from customer proof
- **1SIGN:** a new product with no positioning doc; legal risk if customers mistook 1Office for a digital signature provider (CA) → positioned as a platform for signing inside workflows that connects to digital signature providers; only customer cases with real e-signing used (EQuest, Tasco)
- **SME:** SMEs are usually stuck on one specific problem, are not ready to budget for all-in-one, and pick tools by trial and error → 1Office as a flexible platform that starts from one function and expands when needed; headline stressing "start from your priority need"

### K4 · Đầu ra
- *(Chú thích)* Digital Employee character set: 4 roles × 4 styles. · Line art · Line art on dark · 2D · 3D

### K5 · Kết quả & bài học
- **Results by page:** 1CRM: the reference page for later Product pages, internal QA 77 → 86/100 🟢 · 1SIGN: first demo on the same day as the input 🟢 · SME: Hero rewritten from 6 pain points shared by ≥ 3 ICPs 🟢 · Conversion after go-live [PENDING]
- **Lessons:**
  - **Positioning first, layout second.** A page that tries to cover many problems ends up thin on all of them. Each page should answer one question for one group of readers.
  - **Standardise the framework so the time goes into messaging.** With a master layout per category, each new page only has to solve positioning, not redesign the structure.
  - **Claim control is part of positioning.** In B2B SaaS, one figure without a clear source can weaken trust in the whole page.

### K6 · Điều hướng
Next project: Communications for Vincom Retail → · All projects · ← Back to home · Email me

---

## CASE 2 · TRUYỀN THÔNG VINCOM RETAIL

### K1 · Mở đầu
- **Tag:** Brand & Customer Experience · Marketing Ops · B2C
- **H1:** Brand communication & social media for the Vincom mall chain
- **Sub:** Owned media, campaigns and brand materials for Vincom's nationwide shopping mall network.
- **Meta:** Vincom Retail · Marketing Intern · 01/2025 – 01/2026 · Channels: Facebook, Threads, Zalo OA, Website, MyVincom App · Tools: Make.com, Canva, CapCut
- **3 số:** **5** owned media channels managed directly | **14** malls · Dream Christmas in 18 days | **91** fanpages · posting cut from half a day to 15–30 minutes

### K2 · Bài toán & vai trò
> Vincom Retail runs a nationwide chain of shopping malls, each with its own fanpage, tenants and event calendar. The chain's channels cover seasonal and system-wide campaigns, while each mall's fanpage posts local programmes; big campaigns need many departments working together at once.
- **My role:** owned media · brand proposals & decks · campaigns · social automation
- **Worked with:** Marketing team · mall management boards · production vendors

### K3 · Cách tiếp cận
**① Owned media & seasonal content**
A seasonal content calendar (Tết, summer, Christmas…), with one consistent message across 5 owned media channels; briefing and reviewing vendor output.

**② Proposals & brand materials**
Client proposals, partnership proposals, and the presentation deck for the AREA Green Leadership 2025 submission.

**③ Dream Christmas (Vincom × Xanh SM) · 06–23/12/2025**
Customer journey · an operating flow with a check step where PG staff hand over to mall management · training script · an implementation deck shared by 14 malls.

**④ Social automation** [DEMO]
- **Problem:** Posting one update to 91 fanpages took about half a day, since each mall has its own tenants and schedule.
- **Try it:** Pick a sample brief (tenant, programme, channel) → see AI write a caption for each channel → see the posting and post-publish workflow.
- **Logic behind it:** A Make.com + AI workflow: write captions, post, edit and pin comments for each mall and tenant.
- **My part:** Built the multi-channel content logic and the automated flow for posting, editing and pinning comments.
- *(Giao diện)* Coming soon · Content flow · Tenant posting flow · Edit, delete & top comment flow

**More:** monthly report for the V-Creator programme (from 09/2025), trial tracking with Apify · 6 TikTok videos produced in 1–2 days each before a vendor was in place.

### K4 · Đầu ra
- *(Nhãn nhóm ảnh)* Facebook posts · TikTok videos · Deck · proposal · Key visual · cover · V-Creator materials

### K5 · Kết quả & bài học
| Mảng | Kết quả |
|---|---|
| Shared results (not personal) | V-Creator 2.4 billion+ views, 40,000+ videos 🔵 · Vincom Retail won the AREA Green Leadership 2025 award 🔵 |
- **Lessons:**
  - **At chain scale, content needs a standard process to reach every mall.** Automate the repeatable parts and the team has time for the creative parts, while 91 fanpages stay in sync.
  - **Multi-site campaigns succeed or fail at handover.** Operating materials must be clear enough for 14 locations to do the same thing without asking again.
  - **Proposals and decks are brand communication too.** Writing for a partner or an awards jury comes down to the same question: what does the reader need to make a decision?

### K6 · Điều hướng
Next project: AI for Sales & Marketing → · All projects · Email me

---

## CASE 3 · ỨNG DỤNG AI CHO SALES & MARKETING

### K1 · Mở đầu
- **Tag:** Product Marketing · AI · B2B
- **H1:** AI for Sales & Marketing
- **Sub:** A product advice chatbot, an AI readiness survey for lead generation and a prospect scoring model, with 3 demos to try.
- **Meta:** 1Office · Product Marketing Executive · 05/2026 – present · Worked with: Dev, GSO, Sales · Tools: Claude, ChatGPT, Google Sheets, CRM
- **3 mốc:** **1AI** · chatbot live on 1office.vn | **AI Readiness** · from questionnaire to report | **ICP Scoring** · used by sales since 07/2026
- *(Chú thích ảnh)* 1AI · chatbot · AI Readiness · report · ICP Scoring · guideline

### K2 · Bài toán & vai trò
> Three projects, one goal: shorten the path from prospect to sales. Customers ask about the product at any hour, the team needs new lead magnets, and sales needs to know who to prioritise.
- **My role:** knowledge base and conversation flow for 1AI · survey and report content for AI Readiness · updating ICP Scoring criteria and formula
- **Worked with:** Dev · GSO · Sales

### K3 · Cách tiếp cận
**01 · 1AI Chatbot** [DEMO]
- **Problem:** The chatbot's answers must stay consistent with product documentation, while customers ask in terms of their own problems.
- **Try it:** Ask 1AI a product question → see the answer on the left and the processing behind it on the right (prompt, retrieved documents, conversation branch).
- **Logic behind it:** A knowledge base compiled from existing product documents, rewritten around customer questions; conversation flows by scenario.
- **My part:** Designed prompts, compiled product documents into a knowledge base and built conversation flows for 1AI.

**02 · AI Readiness Snapshot** [DEMO]
- **Problem:** The team needed a new lead magnet that could also measure a company's AI readiness.
- **Try it:** Answer a short 4-step survey → get a snapshot of AI readiness · Nút: View sample report.
- **Logic behind it:** Answers are combined into an AI maturity level, a capability overview and suggested next steps.
- **My part:** Worked on everything from the questionnaire and report visuals to the handover and distribution content.

**03 · ICP Scoring Simulator** [DEMO]
- **Problem:** Sales needs to know which customers to prioritise.
- **Try it:** Enter a sample lead → see the L1 score (profile fit) and L2 score (needs, sales signals) → routing result.
- **Logic behind it:** L1 scores fit by role, industry and company size; L2 adds needs and sales signals to set the priority level.
- **My part:** ICP research, data tracking, helping update the scoring logic and building the demo form.

- *(Giao diện)* Open demo ↓ · Demo · Based on a real project · sample data

### K4 · Đầu ra
- *(Giao diện)* Output · tab 01 1AI Chatbot · 02 AI Readiness Snapshot · 03 ICP Scoring Simulator

### K5 · Kết quả & bài học
- **Results:** 1AI chatbot live on the website · AI Readiness fully handed over · ICP Scoring in use since 07/2026.
- **Lessons:** *(Ngọc xác nhận bản Việt 28/12)*
  - **A chatbot is only as good as its knowledge base.** Rewrite documents around customer questions, one idea per entry, with product limits stated clearly, and the chatbot answers correctly. It is still positioning and messaging work; the first reader just happens to be an AI.
  - **A lead magnet has to give value first.** Companies take the survey to get an assessment of themselves, and 1Office gets the data along the way.
  - **A scoring model only matters if sales trusts and uses it.** Criteria need updating with real data and must be simple enough for sales to check against.

### K6 · Điều hướng
Next project: Multi-channel B2B lead gen → · All projects · ← Back to home · Email me

---

## CASE 4 · LEAD GEN B2B ĐA KÊNH

### K1 · Mở đầu
- **Tag:** Growth & Analytics · Content · B2B
- **H1:** Multi-channel content for B2B lead gen campaigns, from ads to CRM
- **Sub:** 3 industry campaigns, each with its own lead magnet; one message adapted across Social & Ads, landing pages, ABM email and SEO.
- **Meta:** 1Office · Product Marketing Executive · 2026 · Worked with: Digital team, Sales · Channels: Facebook Ads, LinkedIn, Zalo, landing page, email, SEO, CRM · Campaigns completed
- **3 số:** **358** L1 leads · average per campaign | **3** campaigns · Construction, Manufacturing, Labour Code | **6** content channels · Facebook Ads, LinkedIn, Zalo, landing page, email, SEO
- *(Chú thích ảnh)* Facebook Ads · Labour Code · Landing page · Construction · ABM email · Manufacturing

### K2 · Bài toán & vai trò
> The Marketing team runs a lead gen campaign every month, each using an industry ebook as the lead magnet. Leads have to fit the ICP, not just hit a number. The hardest part is keeping one message consistent across many channels, each with its own format and its own level of reader interest.
- **3 campaigns I wrote content for:** Controlling progress and costs in construction projects (Construction – Contracting) · Workforce Management Playbook – Managing factory staff (Manufacturing) · Labour Code 2026 compliance review
- **Worked with:** Digital team ran the ads · Sales took over screened leads

### K3 · Cách tiếp cận
**One message, adapted for each channel**

| Kênh | Vai trò trong funnel | Thông điệp chuyển thể | Tôi làm |
|---|---|---|---|
| *(tiêu đề cột)* Channel | Role in the funnel | Adapted message | What I did |
| **Social & Ads** · Facebook, LinkedIn, Zalo | Grab attention, filter the right people | Name a specific industry risk | Proposed and compared 2 ad options; content for each platform |
| **Landing page** | Convert into leads | Prove the document is worth downloading | Content for 3 landing pages |
| **ABM email** | Nurture from start to finish | Lead from the document to the solution | Confirmation email → 3–6 email sequence by customer group |
| **SEO** | Bring long-term traffic | Answer what readers are searching for | SEO articles on the campaign topic |
| **CRM** | Screen before handing to sales | — | Lead qualification by ICP criteria, lead tracking by source |

**Choosing the topic:** campaign topics tie to ICP industries, best-selling modules and legal changes. For example, the Labour Code campaign was built around HRM (the best-selling module) and the labour rules changing in 2026.
- *(Giao diện)* View samples ↓

### K4 · Đầu ra
Tab: **Ads** (5 creatives) · **Landing page** (3 pages) · **ABM email** (4 banners) · **SEO** (1 article)
- *(Nhãn ảnh)* Facebook Ads, LinkedIn · Construction · Labour Code

### K5 · Kết quả & bài học
- **Results:** an average of 358 L1 leads per campaign · 3 campaigns delivered across all 6 channels · leads screened before handover to sales.
- **Lessons:**
  - **The topic screens leads before any channel does.** A campaign tied to a real risk (the 2026 law changes) draws the people who actually have to deal with it. With the right topic, each channel only needs to state the risk and the value of the document clearly.
  - **Each channel does one job.** Someone seeing an ad, someone reading a landing page and someone opening an email are at three different levels of interest; asking one channel to do several jobs dilutes the message.
  - **Lead screening is marketing's job too.** Qualification criteria reflect the same ICP the message targets, so sales spends advisory time on the right customers.

### K6 · Điều hướng
Next project: 1Office landing page system → · All projects · ← Back to home · Email me

---

## CÂU HỎI CHO NGỌC (Q-EN)
> **26/12:** Ngọc duyệt cả nháp, không trả lời riêng từng câu → áp phương án trong nháp: Q-EN1 giữ 4 tên case · Q-EN2 VNU Hanoi / Brand Management · Q-EN3 How I work / Skills · Q-EN4 chữ trong ảnh + demo case 3 giữ tiếng Việt (alt ảnh có bản EN) · Q-EN5 **đã sửa bản Việt về đúng copy** (S4: 2 chỗ "ebook" → "chiến dịch"; S5 N3: bỏ "Phân tích hiệu quả video", thêm "Content 6 kênh cho lead gen" lên đầu, theo QC v4 H19/H20/H23) · Q-EN6 dùng chữ giao diện như nháp. Q-EN2 vẫn cần Ngọc xác nhận tên trên bằng.

1. **Tên 4 case bằng tiếng Anh:** "1Office landing page system" · "Vincom Retail communications" · "AI for Sales & Marketing" · "Multi-channel B2B lead gen". Giữ hay đổi? **→ 26/12: Ngọc đổi tên case Vincom thành "Communications for Vincom Retail"** (bản cũ hay rơi chữ "communications" xuống dòng cuối).
2. **ĐHQGHN → "VNU Hanoi"** và "Quản trị Thương hiệu" → "Brand Management": đúng tên trên bằng của Ngọc chưa? → **Đóng 28/12: Ngọc xác nhận đúng tên trên bằng.**
3. **Menu:** "How I work" (Cách làm) và "Skills" (Năng lực): đồng ý không, hay muốn "Process" / "Capabilities"?
4. **Chữ trong ảnh và 3 demo case 3** giữ tiếng Việt (giao diện sản phẩm thật). Đồng ý không?
5. **Bản Việt đang dựng lệch copy ở trang chủ S4** (phát hiện khi soạn EN): ví dụ bước 1 đang ghi "KPI lead đúng ICP cho từng **ebook**" và bước 3 "Chủ đề **ebook** theo thay đổi Luật Lao động", trong khi copy v4.1 ghi "chiến dịch". S5 có thêm "Phân tích hiệu quả video" không có trong copy. Em sửa bản Việt về đúng copy khi gắn EN nhé?
6. **Chữ giao diện ngoài copy** (đánh dấu *(Giao diện)* ở trên, ví dụ "Open in its own page ↗", "View samples ↓", "Open demo ↓"): đồng ý luôn hay muốn sửa?
