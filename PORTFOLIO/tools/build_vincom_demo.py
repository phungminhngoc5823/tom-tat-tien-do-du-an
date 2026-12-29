"""Case Vincom · K3 ④ Social automation · demo tương tác (28/12).
Ghép src/demo/vincom-auto/ (auto.html + auto.css + auto.js + data.json + fila.webp) thành một tài liệu HTML,
rồi thay thuộc tính srcdoc của iframe .s-vincom-tiep-can__demo__f trong src/sections/vincom-tiep-can.html.
Dùng (từ PORTFOLIO):  python3 -I tools/build_vincom_demo.py   → sau đó chạy tools/build.py
  --out <file>: chỉ ghi bản demo chạy riêng để thử.
Dữ liệu: order mẫu FILA (khách thuê, chương trình công khai 03–17/09/2025) lấy từ module Marketing Automation của port cũ.
"""
import base64, html, json, pathlib, re, sys
ROOT = pathlib.Path(__file__).resolve().parent.parent
H = ROOT / 'src' / 'demo' / 'vincom-auto'
SEC = ROOT / 'src' / 'sections' / 'vincom-tiep-can.html'


def doc():
    d = json.loads((H / 'data.json').read_text(encoding='utf-8'))
    s = (H / 'auto.html').read_text(encoding='utf-8')
    s = s.replace('__CSS__', (H / 'auto.css').read_text(encoding='utf-8'))
    s = s.replace('__JS__', (H / 'auto.js').read_text(encoding='utf-8'))
    s = s.replace('__DATA__', json.dumps(d, ensure_ascii=False).replace('</', '<\\/'))
    s = s.replace('__IMG__', 'data:image/webp;base64,' + base64.b64encode((H / 'fila.webp').read_bytes()).decode())
    return i18n(s, H)


def i18n(s, folder):
    """Chèn lớp dịch EN (29/12): từ điển folder/en.tsv + src/demo/_i18n.js, ngay trước </body>."""
    pairs = []
    for l in (folder / 'en.tsv').read_text(encoding='utf-8').splitlines():
        if l.strip() and not l.startswith('#') and '\t' in l:
            pairs.append(l.split('\t', 1))
    js = (folder.parent / '_i18n.js').read_text(encoding='utf-8')
    tag = '<script>window.I18N=' + json.dumps(pairs, ensure_ascii=False).replace('</', '<\\/') + ';</script><script>' + js + '</script>'
    assert s.count('</body>') == 1
    return s.replace('</body>', tag + '</body>')


def main():
    out = doc()
    if '--out' in sys.argv:
        p = pathlib.Path(sys.argv[sys.argv.index('--out') + 1]); p.write_text(out, encoding='utf-8'); print(f'[demo] {p}'); return
    s = SEC.read_text(encoding='utf-8')
    new, n = re.subn(r'(<iframe class="s-vincom-tiep-can__demo__f"[^>]*?srcdoc=")[^"]*(")', lambda m: m.group(1) + html.escape(out, quote=True) + m.group(2), s, count=1)
    assert n == 1, 'không thấy iframe .s-vincom-tiep-can__demo__f'
    SEC.write_text(new, encoding='utf-8')
    print(f'[demo] đã cập nhật srcdoc trong {SEC.relative_to(ROOT)} · {len(out) // 1024} KB')


if __name__ == '__main__':
    main()
