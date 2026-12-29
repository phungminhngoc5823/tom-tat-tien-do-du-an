"""Chuẩn bị bản đăng GitHub Pages từ dist/ → site/ (29/12, N-6).
Dùng (từ PORTFOLIO, sau build.py):  python3 -I tools/publish_pages.py
GitHub Pages của repo chạy ở thư mục con (…github.io/<repo>/), nên link gốc "/case/{slug}" phải đổi sang đường dẫn tương đối:
  trang chủ:  /case/x  → ./case/x/      trang case:  /case/x  → ../../case/x/
Vẫn giữ chuỗi "/case/" trong link để case-panel.js nhận ra (a[href*="/case/"]). Thêm .nojekyll.
Ảnh nhúng base64 (src="data:image/…") được tách ra site/img/<băm>.<đuôi> để trang nhẹ, trình duyệt tải dần (29/12);
ảnh trong demo srcdoc và SVG trong CSS giữ nguyên.
Đẩy site/ lên nhánh gh-pages: xem phase-06 (29/12 · GitHub Pages)."""
import base64, hashlib, pathlib, re, shutil

ROOT = pathlib.Path(__file__).resolve().parent.parent
DIST, SITE = ROOT / 'dist', ROOT / 'site'
if SITE.exists():
    for p in sorted(SITE.rglob('*'), reverse=True):
        p.unlink() if p.is_file() else p.rmdir()
SITE.mkdir(exist_ok=True)
LINK = re.compile(r'href="/case/([\w-]+)(#[\w-]+)?"')
IMG = re.compile(r'(\s(?:src|href|poster)=")data:image/(webp|png|jpeg|gif);base64,([A-Za-z0-9+/=]+)(")')
EXT = {'jpeg': 'jpg'}
(SITE / 'img').mkdir(exist_ok=True)
n = m_img = 0; kb = 0
for src in DIST.rglob('*.html'):
    rel = src.relative_to(DIST)
    out = SITE / rel
    out.parent.mkdir(parents=True, exist_ok=True)
    t = src.read_text(encoding='utf-8')
    pre = './case/' if len(rel.parts) == 1 else '../' * (len(rel.parts) - 1) + 'case/'
    t, k = LINK.subn(lambda m: f'href="{pre}{m.group(1)}/{m.group(2) or ""}"', t)
    n += k
    up = '' if len(rel.parts) == 1 else '../' * (len(rel.parts) - 1)
    def ext(m):
        global m_img, kb
        raw = base64.b64decode(m.group(3)); name = hashlib.sha1(raw).hexdigest()[:12] + '.' + EXT.get(m.group(2), m.group(2))
        f = SITE / 'img' / name
        if not f.exists():
            f.write_bytes(raw); kb += len(raw) // 1024
        m_img += 1
        return f'{m.group(1)}{up}img/{name}{m.group(4)}'
    t = IMG.sub(ext, t)
    out.write_text(t, encoding='utf-8')
(SITE / '.nojekyll').write_text('', encoding='utf-8')
left = [str(p.relative_to(SITE)) for p in SITE.rglob('*.html') if re.search(r'(href|src)="/(?!/)', p.read_text(encoding='utf-8'))]
print(f'[pages] site/ · {sum(1 for _ in SITE.rglob("*.html"))} trang · đổi {n} link /case/ · tách {m_img} ảnh ({len(list((SITE / "img").iterdir()))} file, {kb // 1024} MB) · còn link gốc: {left or "không"}')
