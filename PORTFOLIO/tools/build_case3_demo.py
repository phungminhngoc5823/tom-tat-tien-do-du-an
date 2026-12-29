"""Case 3 AI · K4 demo tương tác (26/12).
Ghép src/demo/case3-lab/ (lab.html + lab.css + lab.js + data.json + 2 logo) thành một tài liệu HTML,
rồi thay thuộc tính srcdoc của iframe trong src/sections/case3-dau-ra.html.
Dùng (từ PORTFOLIO):  python3 -I tools/build_case3_demo.py   → sau đó chạy tools/build.py
  --out <file>: chỉ ghi bản demo chạy riêng để thử.
Ghi chú: trọng số ICP trong lab.js là SỐ MẪU, không phải trọng số thật của 1Office.
"""
import base64, html, json, pathlib, re, sys
ROOT = pathlib.Path(__file__).resolve().parent.parent
H = ROOT / 'src' / 'demo' / 'case3-lab'
SEC = ROOT / 'src' / 'sections' / 'case3-dau-ra.html'


def b64(p, mime):
    return f'data:{mime};base64,' + base64.b64encode(p.read_bytes()).decode()


def lab_doc():
    d = json.loads((H / 'data.json').read_text(encoding='utf-8'))
    s = (H / 'lab.html').read_text(encoding='utf-8')
    s = s.replace('__CSS__', (H / 'lab.css').read_text(encoding='utf-8'))
    s = s.replace('__JS__', (H / 'lab.js').read_text(encoding='utf-8'))
    s = s.replace('__DATA__', json.dumps(d, ensure_ascii=False).replace('</', '<\\/'))
    s = s.replace('__LOGO__', b64(H / 'logo.png', 'image/png')).replace('__MARK__', b64(H / 'ai-mark.png', 'image/png'))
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
    doc = lab_doc()
    if '--out' in sys.argv:
        out = pathlib.Path(sys.argv[sys.argv.index('--out') + 1])
        out.write_text(doc, encoding='utf-8')
        print(f'[demo] {out}')
        return
    s = SEC.read_text(encoding='utf-8')
    new, n = re.subn(r'(<iframe class="s-case3-demo__f"[^>]*?srcdoc=")[^"]*(")', lambda m: m.group(1) + html.escape(doc, quote=True) + m.group(2), s, count=1)
    assert n == 1, 'không thấy iframe .s-case3-demo__f'
    SEC.write_text(new, encoding='utf-8')
    print(f'[demo] đã cập nhật srcdoc trong {SEC.relative_to(ROOT)} · {len(doc) // 1024} KB')


if __name__ == '__main__':
    main()
