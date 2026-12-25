"""Tạo PORTFOLIO/foundation-preview.html từ tools/l4_tokens.json (bước L4).
Chữ lấy nguyên văn từ phase-04-copy-vi.md (S1 Hero, S3 H2 + card 1). Layout Hero cố ý đơn giản: chỉ để so nhận diện.
Dùng: python3 -I build_l4_preview.py l4_tokens.json ../foundation-preview.html
"""
import json, sys, html

T = json.load(open(sys.argv[1], encoding='utf-8'))
OUT = sys.argv[2]

def vars_for(k, d):
    v = [f"--bg:{d['bg']}", f"--surface:{d['surface']}", f"--alt:{d['alt']}", f"--line:{d['line']}",
         f"--ink-900:{d['ink900']}", f"--ink-800:{d['ink800']}", f"--ink-600:{d['ink600']}",
         f"--accent:{d['accent']}", f"--accent-hover:{d['accent_hover']}", f"--on-accent:{d['on_accent']}",
         f"--link:{d['link']}",
         f"--font-head:'{d['font_head']}', Georgia, serif" if (k == 'A' or d.get('serif')) else f"--font-head:'{d['font_head']}', system-ui, sans-serif",
         f"--font-body:'{d['font_body']}', system-ui, sans-serif"]
    for n, r in d['radius'].items():
        v.append(f"--r-{n}:{r}px")
    mids = []
    for n, f in d['fam'].items():
        i = n[1]
        v += [f"--n{i}-50:{f['c50']}", f"--n{i}-line:{f['line']}", f"--n{i}-text:{f['text']}", f"--n{i}-mid:{f['mid']}"]
        mids.append(f['mid'])
    v.append(f"--sig:linear-gradient(90deg,{','.join(mids)})")
    return ';'.join(v)

NAMES = {'N1': 'Research & Strategy', 'N2': 'Product Marketing', 'N3': 'Growth & Analytics',
         'N4': 'Brand & Customer Experience', 'N5': 'Marketing Ops & Automation'}

PERSONA = {
    'A': 'Chữ serif cho tiêu đề, nền trắng ngà, nút màu mực. Màu chỉ nằm ở 5 họ pastel và đường gradient. Gợi cảm giác người viết, làm chiến lược.',
    'B': 'Grotesk đậm có cá tính, nền trắng lạnh, một màu nhấn xanh cobalt, card bo lớn kiểu bento. Gợi cảm giác người làm sản phẩm SaaS.',
    'C': 'Chữ tròn dễ đọc, nút và tag bo tròn hẳn, màu nhấn xanh mòng két. Gợi cảm giác gần gũi, gần với bộ nhân vật Nhân sự số.',
}

INTRO = ('Hiện tôi đang làm Product Marketing tại 1Office, trước đó phụ trách truyền thông thương hiệu và social media '
         'cho chuỗi Vincom Retail. Với cả B2B và B2C, mục tiêu của tôi đều là truyền tải thông điệp để khách hàng thấy rõ '
         'sản phẩm giải quyết được vấn đề gì của họ.')

def block(k, d):
    sw = ''.join(
        f'<li class="sw"><span class="sw-chip" style="background:var(--n{n[1]}-50);border-color:var(--n{n[1]}-line);color:var(--n{n[1]}-text)">{n} · {html.escape(NAMES[n])}</span>'
        f'<span class="sw-dots"><i style="background:var(--n{n[1]}-50)"></i><i style="background:var(--n{n[1]}-line)"></i><i style="background:var(--n{n[1]}-mid)"></i><i style="background:var(--n{n[1]}-text)"></i></span></li>'
        for n in d['fam'])
    r = d['radius']
    return f'''
<section class="dir dir-{k.lower()}{' serif' if (k == 'A' or d.get('serif')) else ''}" id="huong-{k.lower()}" data-dir="{k.lower()}" style="{vars_for(k, d)}">
  <header class="dir-head">
    <p class="dir-label">Hướng {k} · {html.escape(d['name'])}</p>
    <p class="dir-spec">Tiêu đề: <b>{d['font_head']}</b> · Nội dung: <b>{d['font_body']}</b> · Màu nhấn <b>{d['accent']}</b> · Bo góc card {r['xl']}px, nút {"viên thuốc" if r['btn'] > 100 else str(r['btn']) + "px"}</p>
    <p class="dir-persona">{PERSONA.get(k, d.get('persona', ''))}</p>
  </header>

  <div class="hero">
    <div class="hero-text">
      <p class="badge"><span class="dot" aria-hidden="true"></span>Đang tìm cơ hội mới</p>
      <p class="hello">Xin chào, tôi là <strong>Minh Ngọc</strong></p>
      <h1 class="big"><span class="u">Product Marketing</span></h1>
      <p class="intro">{INTRO}</p>
      <div class="btns"><a class="btn btn-primary" href="#">Xem dự án</a><a class="btn btn-secondary" href="#">Tải CV</a></div>
    </div>
    <div class="hero-pic"><div class="avatar" role="img" aria-label="Ảnh chân dung (placeholder)"><span>Ảnh chân dung<br><small>placeholder</small></span></div></div>
  </div>

  <div class="palette">
    <p class="mini">5 họ pastel · N1–N5 <span>(chip · viền · gradient · chữ)</span></p>
    <ul class="sw-list">{sw}</ul>
    <div class="sig" aria-hidden="true"></div>
    <p class="mini">Đường gradient chữ ký: N1 → N5</p>
  </div>

  <div class="work">
    <h2 class="h2">Những dự án tôi làm gần đây</h2>
    <p class="sub">Từ B2B đến B2C, mỗi dự án đều bắt đầu từ insight khách hàng cho đến thông điệp và kênh triển khai.</p>
    <article class="card">
      <div class="frame"><div class="frame-bar"><i></i><i></i><i></i></div><img src="assets/live/1crm-desktop-fold.png" alt="Màn đầu landing page 1CRM trên 1office.vn"></div>
      <div class="card-body">
        <ul class="tags"><li class="tag t2">Product Marketing</li><li class="tag t1">Research &amp; Strategy</li><li class="tag t0">2026</li></ul>
        <h3 class="h3">★ Hệ thống landing page 1Office</h3>
        <dl class="fields">
          <div><dt>Mục tiêu</dt><dd>Xây dựng hệ thống landing page theo product, use case, segment và ngành trong đợt tái cấu trúc website của 1Office.</dd></div>
          <div><dt>Phạm vi</dt><dd>11 trang · research, positioning &amp; messaging, master layout theo category, copywriting, bản demo HTML dựng bằng AI.</dd></div>
          <div class="res"><dt>Kết quả</dt><dd><span class="num">8</span> trang live · <span class="num">10</span> trang trong ~5 tuần · <span class="num">4</span> master layout dùng chung</dd></div>
        </dl>
        <a class="link" href="#">Xem dự án →</a>
      </div>
    </article>
  </div>
</section>'''

CSS = r'''
*{box-sizing:border-box;margin:0;padding:0}
[hidden]{display:none!important}
html{-webkit-text-size-adjust:100%}
body{font-family:'Be Vietnam Pro',system-ui,sans-serif;background:#ECEDEF;color:#222;line-height:1.5}
.top{position:sticky;top:0;z-index:10;background:#fff;border-bottom:1px solid #ddd;padding:12px 24px;display:flex;flex-wrap:wrap;gap:8px 20px;align-items:center;font-size:14px}
.top b{font-weight:600}.top a{color:#333}.top .note{color:#666;flex-basis:100%;font-size:13px}
.dir{background:var(--bg);color:var(--ink-800);font-family:var(--font-body);max-width:1440px;margin:24px auto;padding:56px 120px 80px;border-radius:4px}
.dir-head{border-bottom:1px dashed var(--line);padding-bottom:20px;margin-bottom:48px}
.dir-label{font:700 13px/1.4 var(--font-body);letter-spacing:.06em;text-transform:uppercase;color:var(--ink-600)}
.dir-spec{font-size:14px;color:var(--ink-600);margin-top:4px}.dir-spec b{color:var(--ink-900);font-weight:600}
.dir-persona{font-size:14px;color:var(--ink-800);margin-top:6px;max-width:72ch}
/* Hero (layout đơn giản, chỉ để so nhận diện) */
.hero{display:grid;grid-template-columns:7fr 5fr;gap:48px;align-items:center}
.badge{display:inline-flex;align-items:center;gap:8px;font-size:14px;font-weight:500;color:var(--ink-800);background:var(--surface);border:1px solid var(--line);padding:6px 14px;border-radius:var(--r-btn)}
.dot{width:8px;height:8px;border-radius:50%;background:#1E9E62;box-shadow:0 0 0 3px rgba(30,158,98,.18)}
.hello{margin-top:24px;font-size:20px;color:var(--ink-800)}.hello strong{color:var(--ink-900);font-weight:700}
.big{font-family:var(--font-head);color:var(--ink-900);font-size:clamp(44px,7.2vw,104px);line-height:1.02;letter-spacing:-.03em;margin-top:8px;text-wrap:balance}
.big{width:fit-content;max-width:100%}
.big::after{content:"";display:block;height:6px;border-radius:6px;background:var(--sig);margin-top:.12em}
.intro{margin-top:24px;font-size:18px;line-height:1.65;color:var(--ink-800);max-width:58ch}
.btns{display:flex;flex-wrap:wrap;gap:12px;margin-top:32px}
.btn{display:inline-flex;align-items:center;justify-content:center;min-height:52px;padding:0 28px;border-radius:var(--r-btn);font:600 16px/1 var(--font-body);text-decoration:none;transition:background .2s}
.btn-primary{background:var(--accent);color:var(--on-accent)}.btn-primary:hover{background:var(--accent-hover)}
.btn-secondary{background:var(--surface);color:var(--ink-900);box-shadow:inset 0 0 0 1.5px var(--ink-900)}.btn-secondary:hover{background:var(--alt)}
.btn:focus-visible,.link:focus-visible{outline:none;box-shadow:0 0 0 2px #fff,0 0 0 4px var(--accent)}
.hero-pic{display:flex;justify-content:center}
.avatar{width:100%;max-width:420px;aspect-ratio:4/5;border-radius:var(--r-xl);background:var(--alt);position:relative;display:grid;place-items:center;overflow:hidden;color:var(--ink-600);font-size:15px;text-align:center}
.avatar::before{content:"";position:absolute;inset:auto -20% -30% -20%;height:60%;background:var(--sig);filter:blur(48px);opacity:.55}
.avatar span{position:relative}
/* Palette */
.palette{margin-top:72px;padding:28px;border:1px solid var(--line);border-radius:var(--r-lg);background:var(--surface)}
.mini{font-size:13px;font-weight:600;color:var(--ink-900)}.mini span{font-weight:400;color:var(--ink-600)}
.sw-list{list-style:none;display:grid;grid-template-columns:repeat(5,1fr);gap:12px;margin:14px 0 20px}
.sw{display:flex;flex-direction:column;gap:8px}
.sw-chip{display:inline-block;border:1px solid;border-radius:var(--r-btn);padding:5px 10px;font-size:12px;font-weight:600;line-height:1.35}
.sw-dots{display:flex;gap:4px}.sw-dots i{width:22px;height:22px;border-radius:6px;border:1px solid rgba(0,0,0,.06)}
.sig{height:4px;border-radius:4px;background:var(--sig);margin-bottom:8px}
/* Card */
.work{margin-top:72px}
.h2{font-family:var(--font-head);color:var(--ink-900);font-size:40px;line-height:1.25;letter-spacing:-.015em;font-weight:600}
.sub{margin-top:12px;font-size:18px;color:var(--ink-600);max-width:60ch}
.card{margin-top:40px;display:grid;grid-template-columns:1.1fr 1fr;gap:0;background:var(--surface);border:1px solid var(--line);border-radius:var(--r-xl);overflow:hidden;box-shadow:0 8px 24px rgba(20,20,40,.06)}
.frame{background:var(--n2-50);padding:32px 0 0 32px;display:flex;flex-direction:column}
.frame-bar{background:#fff;border-radius:var(--r-md) 0 0 0;padding:9px 12px;display:flex;gap:6px;border:1px solid var(--line);border-bottom:0;border-right:0}
.frame-bar i{width:9px;height:9px;border-radius:50%;background:var(--line)}
.frame img{display:block;width:100%;height:100%;object-fit:cover;object-position:left top;border-left:1px solid var(--line);min-height:260px}
.card-body{padding:32px 36px}
.tags{list-style:none;display:flex;flex-wrap:wrap;gap:8px}
.tag{font-size:12px;font-weight:600;padding:4px 10px;border-radius:var(--r-btn);border:1px solid}
.t1{background:var(--n1-50);border-color:var(--n1-line);color:var(--n1-text)}
.t2{background:var(--n2-50);border-color:var(--n2-line);color:var(--n2-text)}
.t0{background:var(--alt);border-color:var(--line);color:var(--ink-600)}
.h3{font-family:var(--font-head);color:var(--ink-900);font-size:26px;line-height:1.3;font-weight:600;margin-top:16px}
.fields{margin-top:18px;display:grid;gap:14px}
.fields dt{font-size:12px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:var(--ink-600)}
.fields dd{font-size:15px;line-height:1.6;color:var(--ink-800);margin-top:2px}
.res dd{color:var(--ink-900);font-weight:500}.num{font-family:var(--font-head);font-weight:700;font-size:20px;font-variant-numeric:tabular-nums}
.link{display:inline-block;margin-top:22px;font-weight:600;color:var(--link);text-decoration:underline;text-underline-offset:4px;text-decoration-thickness:1.5px}
/* Biến thể theo hướng */
.serif .big,.serif .h2,.serif .h3{font-weight:500}
.serif .big{letter-spacing:-.02em}
.serif .num{font-weight:600}
.dir-b .big{font-weight:800}.dir-b .h2,.dir-b .h3{font-weight:700}
.dir-c .big{font-weight:600;letter-spacing:-.035em}.dir-c .h2,.dir-c .h3{font-weight:600}
.dir-c .fields dd{font-size:16px}
/* Mobile */
@media (max-width:1100px){.dir{padding:48px 48px 64px}}
@media (max-width:768px){
  .dir{padding:32px 20px 48px;margin:12px auto}
  .hero{grid-template-columns:1fr;gap:32px}
  .hero-pic{justify-content:flex-start}.avatar{max-width:220px}
  .intro{font-size:16px}.hello{font-size:18px}
  .sw-list{grid-template-columns:1fr 1fr}
  .h2{font-size:26px;line-height:1.3}.sub{font-size:16px}
  .card{grid-template-columns:1fr}.card-body{padding:24px 20px}.h3{font-size:21px}
  .frame{padding:20px 0 0 20px}.frame img{min-height:180px}
  .btn{flex:1 1 auto}
}
@media (prefers-reduced-motion:reduce){*{transition:none!important}}
'''

FONTS = ('https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;500;600;700'
         '&family=Bricolage+Grotesque:opsz,wght@12..96,600;12..96,700;12..96,800'
         '&family=Lexend:wght@500;600;700&family=Newsreader:opsz,wght@6..72,500;6..72,600;6..72,700'
         '&family=Nunito:wght@400;600;700&display=swap')

JS = r'''
(function(){var p=new URLSearchParams(location.search).get('dir');
if(p){document.querySelectorAll('.dir').forEach(function(s){if(s.dataset.dir!==p)s.hidden=true;});
var t=document.querySelector('.top');if(t)t.hidden=true;}})();
'''

doc = f'''<!DOCTYPE html>
<html lang="vi">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>L4 · Foundation preview · 3 hướng nhận diện</title>
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="{FONTS}">
<style>{CSS}</style>
</head>
<body>
<nav class="top" aria-label="Chọn hướng"><b>L4 · {len(T)} hướng nhận diện</b>{''.join(f'<a href="#huong-{k.lower()}">{k} · {d["name"]}</a>' for k, d in T.items())}
<span class="note">Hero dùng layout đơn giản, giống nhau ở cả 3 hướng, để so nhận diện (màu, chữ, bo góc), chưa phải phương án layout S1. Thêm ?dir={'|'.join(k.lower() for k in T)} để xem riêng một hướng.</span></nav>
<main>{''.join(block(k, d) for k, d in T.items())}</main>
<script>{JS}</script>
</body>
</html>
'''
open(OUT, 'w', encoding='utf-8').write(doc)
print('OK', OUT)
