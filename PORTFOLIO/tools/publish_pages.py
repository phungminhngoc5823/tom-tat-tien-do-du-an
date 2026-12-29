"""Chuẩn bị bản đăng GitHub Pages từ dist/ → site/ (29/12, N-6).
Dùng (từ PORTFOLIO, sau build.py):  python3 -I tools/publish_pages.py
GitHub Pages của repo chạy ở thư mục con (…github.io/<repo>/), nên link gốc "/case/{slug}" phải đổi sang đường dẫn tương đối:
  trang chủ:  /case/x  → ./case/x/      trang case:  /case/x  → ../../case/x/
Vẫn giữ chuỗi "/case/" trong link để case-panel.js nhận ra (a[href*="/case/"]). Thêm .nojekyll.
Đẩy site/ lên nhánh gh-pages: xem phase-06 (29/12 · GitHub Pages)."""
import pathlib, re, shutil

ROOT = pathlib.Path(__file__).resolve().parent.parent
DIST, SITE = ROOT / 'dist', ROOT / 'site'
if SITE.exists():
    for p in sorted(SITE.rglob('*'), reverse=True):
        p.unlink() if p.is_file() else p.rmdir()
SITE.mkdir(exist_ok=True)
LINK = re.compile(r'href="/case/([\w-]+)(#[\w-]+)?"')
n = 0
for src in DIST.rglob('*.html'):
    rel = src.relative_to(DIST)
    out = SITE / rel
    out.parent.mkdir(parents=True, exist_ok=True)
    t = src.read_text(encoding='utf-8')
    pre = './case/' if len(rel.parts) == 1 else '../' * (len(rel.parts) - 1) + 'case/'
    t, k = LINK.subn(lambda m: f'href="{pre}{m.group(1)}/{m.group(2) or ""}"', t)
    n += k
    out.write_text(t, encoding='utf-8')
(SITE / '.nojekyll').write_text('', encoding='utf-8')
left = [str(p.relative_to(SITE)) for p in SITE.rglob('*.html') if re.search(r'(href|src)="/(?!/)', p.read_text(encoding='utf-8'))]
print(f'[pages] site/ · {sum(1 for _ in SITE.rglob("*.html"))} trang · đổi {n} link /case/ · còn link gốc: {left or "không"}')
