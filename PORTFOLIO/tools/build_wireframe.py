#!/usr/bin/env python3
"""Ghép wireframe một section (vòng S-a) với header/footer thật và các section đã dựng.

    python3 -I tools/build_wireframe.py hero   →  wireframe/hero.html

Nguồn: wireframe/src/{id}.html (style + các phương án + script chọn ?opt=).
Section liền trước đã dựng thì đặt phía trên; section liền sau là khung giữ chỗ để thấy nhịp trang.
"""
import importlib.util
import json
import pathlib
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
spec = importlib.util.spec_from_file_location('pf_build', ROOT / 'tools' / 'build.py')
B = importlib.util.module_from_spec(spec)
spec.loader.exec_module(B)


def main(sid):
    cfg = json.loads(B.read(B.SRC / 'sections.json'))['pages']['index']
    ids = [s['id'] for s in cfg['sections']]
    i = ids.index(sid)
    css = [B.read(B.SRC / 'css' / n) for n in ('00-tokens.css', '01-base.css', '02-components.css', '90-dev-placeholder.css')]
    js = [B.read(B.SRC / 'js' / '00-core.js')]
    blocks = {}
    for slot in ('header', 'footer'):
        h, c, j = B.section_files(cfg[slot])
        blocks[slot] = h; css.append(c); js.append(j)
    body = []
    for s in cfg['sections'][:i]:            # các section trước: bản đã dựng hoặc khung giữ chỗ
        if s.get('status') == 'built':
            h, c, j = B.section_files(s['id']); body.append(h); css.append(c); js.append(j)
        else:
            body.append(B.placeholder(s))
    body.append(B.read(ROOT / 'wireframe' / 'src' / f'{sid}.html'))
    if i + 1 < len(ids):
        body.append(B.placeholder(cfg['sections'][i + 1]))

    page = B.read(B.SRC / 'page.html')
    rep = {
        '{{title_vi}}': f'Wireframe {sid} · S-a', '{{title_en}}': '',
        '{{desc_vi}}': '', '{{desc_en}}': '',
        '{{fonts}}': B.font_css(), '{{css}}': '\n'.join(x for x in css if x.strip()),
        '{{sprite}}': B.read(B.SRC / 'icons' / 'sprite.svg').strip(),
        '{{header}}': B.process_html(blocks['header']), '{{footer}}': B.process_html(blocks['footer']),
        '{{sections}}': B.process_html('\n'.join(body)),
        '{{js}}': '\n'.join(x for x in js if x.strip()),
    }
    for k, v in rep.items():
        page = page.replace(k, v)
    out = ROOT / 'wireframe' / f'{sid}.html'
    out.write_text(page, encoding='utf-8')
    print(f'[wireframe] {out.relative_to(ROOT)} · {out.stat().st_size // 1024} KB')


if __name__ == '__main__':
    main(sys.argv[1] if len(sys.argv) > 1 else 'hero')
