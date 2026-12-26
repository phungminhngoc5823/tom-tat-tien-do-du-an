"""Gắn bản EN vào section (bước L8).

Dùng (từ thư mục PORTFOLIO):
  python3 -I tools/i18n_en.py            # kiểm tra: in số đoạn còn thiếu bản dịch, không ghi file
  python3 -I tools/i18n_en.py --write    # ghi data-en vào src/sections/*.html
  python3 -I tools/i18n_en.py --missing out.txt   # ghi danh sách đoạn chữ Việt chưa có trong từ điển

Nguồn chữ: src/en-dict.tsv (VI <tab> EN), soạn theo phase-04-copy-en.md (Ngọc duyệt 26/12).
- Phần tử đã có data-vi: dịch giá trị data-vi theo từng đoạn chữ (text node), giữ nguyên thẻ, ghi vào data-en.
- Phần chưa gắn (section dựng sau, như case3-*, case4-*): phần tử có chữ trực tiếp được gắn thêm
  data-vi (giữ nguyên nội dung) + data-en; có thẻ con thì thêm data-i18n-html. Chỉ gắn khi bản EN khác bản VI.
- Không dịch: chữ trong <svg>, <script>, <style>, <iframe> (demo case 3 giữ tiếng Việt, Q-EN4), thuộc tính alt/aria.
"""
import html as H
import json
import pathlib
import re
import sys
from html.parser import HTMLParser

ROOT = pathlib.Path(__file__).resolve().parent.parent
SRC = ROOT / 'src'
VN = re.compile(r'[À-ÃÈ-ÊÌÍÒ-ÕÙÚÝà-ãè-êìíò-õùúýĂăĐđĨĩŨũƠơƯưẠ-ỹ]')
ASCII_VI = re.compile(r'\b(nay|theo|cho|ban|bao|cao|cua|tren|sang)\b', re.I)  # chữ Việt không dấu hay gặp
INLINE = {'b', 'strong', 'i', 'em', 'small', 'span', 'a', 'sup', 'sub', 'abbr', 'code'}
VOID = {'br', 'img', 'input', 'meta', 'link', 'hr', 'source', 'wbr', 'use', 'path', 'circle', 'rect', 'line', 'polyline', 'col'}
SKIP = {'script', 'style', 'svg', 'iframe', 'template', 'noscript'}


def norm(t):
    t = H.unescape(t).replace('\u00a0', ' ').replace('\u2060', '')
    return re.sub(r'\s+', ' ', t).strip()


def load_dict():
    d, pre = {}, []
    for ln in (SRC / 'en-dict.tsv').read_text(encoding='utf-8').splitlines():
        if not ln.strip() or ln.startswith('#'):
            continue
        vi, en = ln.split('\t', 1)
        if vi.startswith('@'):
            pre.append((vi[1:], en))
            continue
        d[norm(vi)] = en.strip()
    return d, pre


D, PREFIX = load_dict() if (SRC / 'en-dict.tsv').exists() else ({}, [])
ATTRS = ('alt', 'aria-label', 'title')


def tr_attr(v, where):
    """Dịch giá trị thuộc tính; hỗ trợ tiền tố cố định (vd "Phóng to: ")."""
    for vi, en in PREFIX:
        if v.startswith(vi):
            tail = v[len(vi):]
            rest = tr_attr(tail, where)
            if rest is None and not need(norm(tail)):
                rest = tail  # phần sau tiền tố đã là tiếng Anh / tên riêng
            return en + rest if rest is not None else None
    k = norm(v)
    if k in D:
        return D[k]
    if need(k):
        MISSING.setdefault('[attr] ' + k, set()).add(where)
    return None
MISSING = {}


def need(t):
    return bool(VN.search(t) or ASCII_VI.search(t))


def tr_node(t, where):
    k = norm(t)
    if not k:
        return t
    if k in D:
        lead = t[:len(t) - len(t.lstrip())]
        trail = t[len(t.rstrip()):]
        return lead + D[k] + trail
    if need(k):
        MISSING.setdefault(k, set()).add(where)
    return t


def tr_frag(frag, where):
    """Dịch một đoạn HTML theo từng text node; ưu tiên khớp nguyên đoạn (kể cả thẻ)."""
    k = norm(frag)
    if k in D:
        return D[k]
    out, skip = [], 0
    for part in re.split(r'(<[^>]+>)', frag):
        if part.startswith('<'):
            m = re.match(r'</?\s*([a-zA-Z0-9-]+)', part)
            tag = m.group(1).lower() if m else ''
            if tag in SKIP:
                skip += -1 if part.startswith('</') else (0 if part.endswith('/>') else 1)
            out.append(part)
        else:
            out.append(part if skip else H.escape(tr_node(H.unescape(part), where), quote=False))
    return ''.join(out)


class Tree(HTMLParser):
    def __init__(self, src):
        super().__init__(convert_charrefs=False)
        self.src, self.stack, self.els = src, [], []
        self.lines = [0] + [m.end() for m in re.finditer('\n', src)]

    def off(self):
        ln, c = self.getpos()
        return self.lines[ln - 1] + c

    def handle_starttag(self, tag, attrs):
        o = self.off()
        e = dict(tag=tag, a=dict(attrs), s=o, se=self.src.index('>', o) + 1, kids=[], direct=False,
                 parent=self.stack[-1] if self.stack else None)
        if self.stack:
            self.stack[-1]['kids'].append(e)
        self.els.append(e)
        if tag in VOID:
            e['ce'] = e['se']
        else:
            self.stack.append(e)

    def handle_startendtag(self, tag, attrs):
        self.handle_starttag(tag, attrs)
        if tag not in VOID and self.stack and self.stack[-1]['tag'] == tag:
            e = self.stack.pop()
            e['ce'] = e['se']

    def handle_endtag(self, tag):
        o = self.off()
        for i in range(len(self.stack) - 1, -1, -1):
            if self.stack[i]['tag'] == tag:
                for e in self.stack[i:]:
                    e['ce'] = o
                del self.stack[i:]
                break

    def handle_data(self, d):
        if self.stack and re.search(r'[A-Za-zÀ-ỹđĐ]', d):
            self.stack[-1]['direct'] = True


def in_skip(e):
    p = e
    while p:
        if p['tag'] in SKIP:
            return True
        p = p['parent']
    return False


def has_vi_anc(e):
    p = e['parent']
    while p:
        if 'data-vi' in p['a']:
            return True
        p = p['parent']
    return False


def process(sid, src):
    t = Tree(src)
    t.feed(src)
    edits = []  # (start, end, text)
    units = set()
    for e in t.els:
        if 'ce' not in e or in_skip(e):
            continue
        if 'data-vi' in e['a']:
            vi = H.unescape(e['a']['data-vi'])
            en = tr_frag(vi, sid) if '<' in vi else H.escape(tr_node(vi, sid), quote=False)
            if norm(en) == norm(vi):
                en = ''
            st = src[e['s']:e['se']]
            m = re.search(r'\sdata-en="[^"]*"', st)
            new = f' data-en="{H.escape(H.unescape(en), quote=True) if en else ""}"'
            if m:
                edits.append((e['s'] + m.start(), e['s'] + m.end(), new))
            else:
                edits.append((e['se'] - 1, e['se'] - 1, new))
            continue
        if not e['direct'] or has_vi_anc(e):
            continue
        u = e
        while u['tag'] in INLINE and u['parent'] and u['parent']['direct'] and not in_skip(u['parent']):
            u = u['parent']
        if id(u) in units or 'data-vi' in u['a']:
            continue
        p, nested = u['parent'], False
        while p:
            if id(p) in units:
                nested = True
                break
            p = p['parent']
        if nested:
            continue
        units.add(id(u))
    # Bỏ đơn vị nằm trong đơn vị khác (đơn vị cha được chọn sau con)
    sel = [e for e in t.els if id(e) in units]
    keep = []
    for e in sel:
        p, nested = e['parent'], False
        while p:
            if id(p) in units:
                nested = True
                break
            p = p['parent']
        if not nested:
            keep.append(e)
    for e in keep:
        inner = src[e['se']:e['ce']]
        has_tag = '<' in inner
        en = tr_frag(inner, sid) if has_tag else H.escape(tr_node(H.unescape(inner), sid), quote=False)
        if norm(en) == norm(inner):
            continue
        attrs = f' data-vi="{H.escape(H.unescape(inner).strip(), quote=True)}" data-en="{H.escape(H.unescape(en).strip(), quote=True)}"'
        if has_tag:
            attrs += ' data-i18n-html'
        st = src[e['s']:e['se']]
        pos = e['se'] - (2 if st.endswith('/>') else 1)
        edits.append((pos, pos, attrs))
    for e in t.els:
        if in_skip(e) and e['tag'] != 'iframe':
            continue
        st = src[e['s']:e['se']]
        have = [a.strip() for a in e['a'].get('data-i18n-attr', '').split(',') if a.strip()]
        add = []
        for a in ATTRS:
            v = e['a'].get(a)
            if v is None:
                continue
            v = H.unescape(v)
            en = tr_attr(v, sid)
            if en is None or norm(en) == norm(v):
                continue
            if a in have:
                m = re.search(r'\sdata-en-' + re.escape(a) + r'="[^"]*"', st)
                new = f' data-en-{a}="{H.escape(en, quote=True)}"'
                if m:
                    edits.append((e['s'] + m.start(), e['s'] + m.end(), new))
                else:
                    pos = e['se'] - (2 if st.endswith('/>') else 1)
                    edits.append((pos, pos, new))
            else:
                add.append((a, v, en))
        if add:
            attrs = ''
            if not have:
                attrs += f' data-i18n-attr="{",".join(a for a, _, _ in add)}"'
            else:
                m = re.search(r'\sdata-i18n-attr="[^"]*"', st)
                edits.append((e['s'] + m.start(), e['s'] + m.end(), f' data-i18n-attr="{",".join(have + [a for a, _, _ in add])}"'))
            for a, v, en in add:
                attrs += f' data-vi-{a}="{H.escape(v, quote=True)}" data-en-{a}="{H.escape(en, quote=True)}"'
            pos = e['se'] - (2 if st.endswith('/>') else 1)
            edits.append((pos, pos, attrs))
    for s, e_, txt in sorted(edits, key=lambda x: -x[0]):
        src = src[:s] + txt + src[e_:]
    return src


def main():
    write = '--write' in sys.argv
    cfg = json.loads((SRC / 'sections.json').read_text(encoding='utf-8'))
    ids = []
    for pg in cfg['pages'].values():
        for s in [pg.get('header', 'header')] + [x['id'] for x in pg['sections']] + [pg.get('footer', 'footer')]:
            if s and s not in ids:
                ids.append(s)
    changed = 0
    for sid in ids:
        f = SRC / 'sections' / f'{sid}.html'
        if not f.exists():
            continue
        src = f.read_text(encoding='utf-8')
        out = process(sid, src)
        if out != src:
            changed += 1
            if write:
                f.write_text(out, encoding='utf-8')
    print(f'[i18n_en] section đổi: {changed} · đoạn chữ Việt chưa có bản dịch: {len(MISSING)}' + ('' if write else ' (chưa ghi, thêm --write)'))
    if '--missing' in sys.argv:
        p = sys.argv[sys.argv.index('--missing') + 1]
        pathlib.Path(p).write_text('\n'.join(f'{k}\t\t# {",".join(sorted(v))}' for k, v in MISSING.items()) + '\n', encoding='utf-8')


if __name__ == '__main__':
    main()
