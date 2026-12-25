"""QA tự động: tràn ngang, console, anchor, alt, id trùng, heading, tương phản, vùng chạm, tương tác (ngôn ngữ, menu, giảm chuyển động).
Dùng (từ PORTFOLIO):  python3 -I tools/qa.py [dist/index.html] [--langs vi,en]
Kết quả: qa/qa-report.md + ảnh màn đầu ở qa/shots/.
"""
import json, pathlib, subprocess, sys, datetime
ROOT = pathlib.Path(__file__).resolve().parent.parent
WIDTHS = '1440,1280,1024,768,375,320'
args = [a for a in sys.argv[1:] if not a.startswith('--')]
langs = 'vi,en' if '--langs' not in sys.argv else sys.argv[sys.argv.index('--langs') + 1]
target = ROOT / (args[0] if args else 'dist/index.html')
shots = ROOT / 'qa' / 'shots'
raw = subprocess.run(['node', str(ROOT / 'tools' / 'browser-check.js'), 'qa', str(target), str(shots), WIDTHS, langs],
                     capture_output=True, text=True, check=True).stdout
d = json.loads(raw)
L = [f'# QA report · {target.relative_to(ROOT)}', f'**Chạy:** {datetime.datetime.now():%d/%m/%Y %H:%M} · cỡ {WIDTHS} · ngôn ngữ {langs}', '']
L += ['| Ngôn ngữ | Cỡ | Tràn ngang | Anchor hỏng | Ảnh thiếu alt | id trùng | H1 | Nhảy cấp heading | Tương phản thấp | Vùng chạm < 24px |', '|---|---|---|---|---|---|---|---|---|---|']
fails = 0
for r in d['results']:
    bad = [r['overflowX'] > 0, r['brokenAnchors'], r['imgNoAlt'], r['dupIds'], r['headingJumps'], r['lowContrast'], r['smallTargets']]
    fails += sum(bool(x) for x in bad)
    L.append(f"| {r['lang']} | {r['width']} | {'❌ ' + str(r['overflowX']) + 'px' if r['overflowX'] > 0 else '✅'} | {len(r['brokenAnchors']) or '✅'} | {len(r['imgNoAlt']) or '✅'} | {len(r['dupIds']) or '✅'} | {r['h1Count']} | {len(r['headingJumps']) or '✅'} | {len(r['lowContrast']) or '✅'} | {len(r['smallTargets']) or '✅'} |")
details = []
for r in d['results']:
    for k, name in [('overflowEls', 'Phần tử tràn'), ('brokenAnchors', 'Anchor hỏng'), ('imgNoAlt', 'Ảnh thiếu alt'), ('dupIds', 'id trùng'), ('headingJumps', 'Nhảy cấp heading'), ('lowContrast', 'Tương phản thấp'), ('smallTargets', 'Vùng chạm nhỏ')]:
        if r.get(k):
            details.append(f"- {r['lang']}@{r['width']} · {name}: " + '; '.join(map(str, r[k][:6])))
if details:
    L += ['', '## Chi tiết'] + details
L += ['', '## Console', *(['- ' + c for c in d['console']] or ['✅ Không có lỗi / cảnh báo'])]
L += ['', '## Tương tác', '| Kiểm tra | Kết quả |', '|---|---|']
for t in d['interactions']:
    L.append(f"| {t['test']} | {'✅' if t['ok'] else '❌'} |")
    fails += 0 if t['ok'] else 1
fails += len(d['console'])
L += ['', f'**Tổng lỗi: {fails}**', '', 'Ghi chú: H1 = 0 là bình thường khi Hero chưa dựng. Ảnh màn đầu: `qa/shots/`.']
(ROOT / 'qa').mkdir(exist_ok=True)
(ROOT / 'qa' / 'qa-report.md').write_text('\n'.join(L) + '\n', encoding='utf-8')
print('\n'.join(L))
sys.exit(1 if fails else 0)
