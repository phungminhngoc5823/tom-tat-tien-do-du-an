"""Soát xuống dòng xấu: chữ lẻ một tiếng ở dòng cuối, cụm trong vn-compounds.txt bị tách, "·" đứng đầu dòng.
Dùng (từ PORTFOLIO):  python3 -I tools/breaks.py [dist/index.html] [--langs vi,en]
Kết quả: qa/breaks-report.md.
"""
import json, pathlib, subprocess, sys, datetime
ROOT = pathlib.Path(__file__).resolve().parent.parent
WIDTHS = '1440,1280,1024,768,375,320'
args = [a for a in sys.argv[1:] if not a.startswith('--')]
langs = 'vi,en' if '--langs' not in sys.argv else sys.argv[sys.argv.index('--langs') + 1]
target = ROOT / (args[0] if args else 'dist/index.html')
raw = subprocess.run(['node', str(ROOT / 'tools' / 'browser-check.js'), 'breaks', str(target), str(ROOT / 'qa' / 'shots'), WIDTHS, langs, str(ROOT / 'src' / 'vn-compounds.txt')],
                     capture_output=True, text=True, check=True).stdout
d = json.loads(raw)
L = [f'# Breaks report · {target.relative_to(ROOT)}', f'**Chạy:** {datetime.datetime.now():%d/%m/%Y %H:%M} · cỡ {WIDTHS} · ngôn ngữ {langs}', '',
     '| Ngôn ngữ | Cỡ | Loại | Phần tử | Chữ | Chi tiết |', '|---|---|---|---|---|---|']
n = 0
for r in d['results']:
    for i in r['issues']:
        n += 1
        L.append(f"| {r['lang']} | {r['width']} | {i['type']} | `{i['el']}` | {i['text']} | {i['detail']} |")
if not n:
    L.append('| — | — | ✅ Không có xuống dòng xấu | | | |')
L += ['', f'**Tổng: {n}**']
(ROOT / 'qa').mkdir(exist_ok=True)
(ROOT / 'qa' / 'breaks-report.md').write_text('\n'.join(L) + '\n', encoding='utf-8')
print('\n'.join(L))
sys.exit(1 if n else 0)
