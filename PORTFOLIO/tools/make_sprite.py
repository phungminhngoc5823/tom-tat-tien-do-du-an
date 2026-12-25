"""Ghép icon Lucide (lucide-static) thành sprite SVG. Dùng: python3 -I make_sprite.py <thư mục icons lucide> ../src/icons/icons.txt ../src/icons/sprite.svg"""
import re, sys, pathlib
src, listfile, out = sys.argv[1:4]
names = [l.strip() for l in open(listfile, encoding='utf-8') if l.strip() and not l.startswith('#')]
parts = []
for n in names:
    s = pathlib.Path(src, n + '.svg').read_text(encoding='utf-8')
    inner = re.search(r'<svg[^>]*>(.*)</svg>', s, re.S).group(1).strip()
    inner = re.sub(r'\s*\n\s*', '', inner)
    parts.append(f'<symbol id="i-{n}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">{inner}</symbol>')
pathlib.Path(out).write_text('<!-- Lucide icons (lucide-static v1.93.0, ISC) -->\n<svg xmlns="http://www.w3.org/2000/svg" width="0" height="0" style="position:absolute" aria-hidden="true" focusable="false">' + ''.join(parts) + '</svg>\n', encoding='utf-8')
print('icons:', len(parts))
