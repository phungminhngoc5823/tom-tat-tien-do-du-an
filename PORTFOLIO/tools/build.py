"""Ghép portfolio thành một file HTML mỗi trang.
Dùng (từ thư mục PORTFOLIO):  python3 -I tools/build.py
- Đọc src/sections.json, src/page.html.
- CSS: 00-tokens → 01-base → 02-components → CSS từng section đã dựng (→ 90-dev-placeholder nếu còn placeholder).
- JS: 00-core.js → JS từng section (mỗi file đã tự bọc IIFE, chỉ chạy trong [data-section]).
- Font: nhúng woff2 (latin + vietnamese) dạng base64 theo src/fonts/faces.json.
- Icon: chèn src/icons/sprite.svg.
- Ảnh: src="@img/<đường dẫn trong src/img>" → nhúng base64 (giữ một file mỗi trang).
- Trang con (vd. /case/{slug}/): khoá "home" trong sections.json (vd. "../../index.html") → link "#…" của header/footer
  trỏ về trang chủ (#top → trang chủ; #main giữ nguyên).
- Chữ: nối cụm trong src/vn-compounds.txt bằng U+00A0; số + chữ liền sau; không để "·" đầu dòng.
  Áp cho chữ hiển thị và thuộc tính data-vi (data-en dùng src/en-compounds.txt).
"""
import base64, html, json, pathlib, re, sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
SRC = ROOT / 'src'
NBSP = '\u00a0'


def read(p):
    return pathlib.Path(p).read_text(encoding='utf-8')


def load_compounds(name):
    p = SRC / name
    if not p.exists():
        return []
    items = [l.strip() for l in read(p).splitlines() if l.strip() and not l.lstrip().startswith('#')]
    items = [i for i in items if ' ' in i]
    return sorted(set(items), key=len, reverse=True)


VN = load_compounds('vn-compounds.txt')
# Bản EN: cụm trong en-compounds.txt + các cụm không dấu của vn-compounds.txt (breaks.py soát cả hai ngôn ngữ theo vn-compounds)
EN = sorted(set(load_compounds('en-compounds.txt')) | {c for c in VN if c.isascii()}, key=len, reverse=True)
RE_NUM = re.compile(r'(?<![\w])(~?\d[\d.,]*[+%]?|[\d]+[KkMm]\+?)[ ](?=[^\s·|<>])')
RE_DOT = re.compile(r'[ ]·[ ]')


RE_RANGE = re.compile(r'(\d)–(\d)')


def fix_text(s, compounds):
    for c in compounds:
        for v in {c, c.replace('&', '&amp;')}:  # trong HTML, "&" nằm dưới dạng &amp;
            if v in s:  # chỉ khớp trọn từ (29/12: "lead gen" từng dính vào "lead generation")
                s = re.sub(r'(?<![\w-])' + re.escape(v) + r'(?![\w-])', v.replace(' ', NBSP), s)
    # Bản EN: năm (2025, 2026…) không nối với chữ sau, tránh cụm không ngắt quá dài trong cột hẹp
    s = RE_NUM.sub(lambda m: m.group(0) if compounds is EN and re.fullmatch(r'(19|20)\d\d', m.group(1)) else m.group(1) + NBSP, s)
    s = RE_DOT.sub(NBSP + '· ', s)
    s = RE_RANGE.sub('\\1\u2060–\u2060\\2', s)  # khoảng số "15–30": không xuống dòng ở dấu gạch
    return s


RE_ATTR = re.compile(r'(data-(vi|en)(?:-[a-z-]+)?)="([^"]*)"')


def no_widow(s):
    """Bản EN: nối hai từ cuối bằng U+00A0 để dòng cuối không còn một chữ lẻ (câu ≥ 3 từ).
    Từ cuối rất ngắn (số đếm, "it"…) thì nối thêm một từ nữa. Cụm không ngắt sau khi nối ≤ 24 ký tự (tính từng đoạn giữa các dấu gạch nối)."""
    def strip(x):
        return re.sub(r'&lt;.*?&gt;', '', x)
    if len(strip(s).split()) < 3:
        return s
    t = strip(s).rstrip()
    if t.rfind(NBSP) > t.rfind(' '):  # đã nối rồi (process_html chạy nhiều lượt) → giữ nguyên
        return s

    def last_space(end):
        i = s.rfind(' ', 0, end)
        while i > 0 and s.count('&lt;', i, end) != s.count('&gt;', i, end):  # không chèn vào trong thẻ đã escape
            i = s.rfind(' ', 0, i)
        return i
    i = last_space(len(s))
    if i <= 0:
        return s
    cuts = [i]
    if len(strip(s[i + 1:]).strip()) <= 3:
        k = last_space(i)
        if k > 0:
            cuts.append(k)
    j = last_space(min(cuts))
    run = strip(s[j + 1:]).replace('&amp;', '&')
    if max(len(x) for x in re.split(r"(?<=-)", run)) > 24:  # dấu gạch nối vẫn ngắt được (20 → 24 ký tự, 29/12)
        return s
    total = len(strip(s[s.rfind('&gt;') + 4:] if '&gt;' in s else s).split())  # chỉ đếm đoạn chữ sau thẻ cuối (bỏ nhãn đi kèm)
    if len(run.split()) > max(3, total - 2):  # không để cụm dính nuốt gần hết câu ("Content / for 3 landing pages")
        return s
    if len(run.split()) > 2 and total < 7:  # câu ngắn (tiêu đề, tên dự án): chỉ nối 2 từ cuối, tránh "1Office / landing page system" (29/12)
        cuts = cuts[:1]
    for c in cuts:
        s = s[:c] + NBSP + s[c + 1:]
    return s


def process_html(markup):
    """Áp fix_text cho text node (ngoài <style>/<script>/<svg>) và giá trị data-vi / data-en."""
    out, skip, widow_next = [], None, False
    for part in re.split(r'(<[^>]+>)', markup):
        if part.startswith('<'):
            tag = re.match(r'</?\s*([a-zA-Z0-9]+)', part)
            name = tag.group(1).lower() if tag else ''
            if skip:
                if part.startswith('</') and name == skip:
                    skip = None
                out.append(part)
                continue
            if name in ('style', 'script', 'svg') and not part.startswith('</') and not part.endswith('/>'):
                skip = name
            same = ' data-en=""' in part  # 29/12: bản EN dùng lại chữ VI (thường là chữ tiếng Anh) → cũng chống chữ lẻ cuối dòng
            widow_next = same
            part = RE_ATTR.sub(lambda m: m.group(0) if m.group(1).endswith('-href') else
                               f'{m.group(1)}="{no_widow(fix_text(fix_text(m.group(3), VN), EN)) if same and m.group(1) == "data-vi" else no_widow(fix_text(m.group(3), VN)) if m.group(1) == "data-vi" else fix_text(m.group(3), VN)}"' if m.group(2) == 'vi' else
                               f'{m.group(1)}="{no_widow(fix_text(m.group(3), EN)) if m.group(1) == "data-en" else fix_text(m.group(3), EN)}"',
                               part)
            out.append(part)
        else:
            out.append(part if skip else (no_widow(fix_text(fix_text(part, VN), EN)) if widow_next and part.strip() else no_widow(fix_text(part, VN))))  # 29/12: VI cũng chống chữ lẻ, thay cho text-wrap: pretty
            if part.strip():
                widow_next = False
    return ''.join(out)


def font_css():
    faces = json.loads(read(SRC / 'fonts' / 'faces.json'))
    cache, rules = {}, []
    for f in faces:
        fn = f['file']
        if fn not in cache:
            cache[fn] = base64.b64encode((SRC / 'fonts' / fn).read_bytes()).decode('ascii')
        rules.append("@font-face{font-family:'%s';font-style:normal;font-weight:%s;font-display:swap;"
                     "src:url(data:font/woff2;base64,%s) format('woff2');unicode-range:%s}"
                     % (f['family'], f['weight'], cache[fn], f['unicode_range']))
    return '\n'.join(rules)


RE_IMG = re.compile(r'src="@img/([^"]+)"')
MIME = {'webp': 'image/webp', 'png': 'image/png', 'jpg': 'image/jpeg', 'jpeg': 'image/jpeg', 'svg': 'image/svg+xml'}


def embed_images(markup):
    def rep(m):
        f = SRC / 'img' / m.group(1)
        return f'src="data:{MIME[f.suffix[1:].lower()]};base64,{base64.b64encode(f.read_bytes()).decode("ascii")}"'
    return RE_IMG.sub(rep, markup)


RE_HASH = re.compile(r'(<a\b[^>]*?\s)href="#([a-z0-9-]*)"')  # chỉ thẻ <a>; <use href="#i-…"> của icon giữ nguyên


def to_home(markup, home):
    """Header/footer dùng chung: ở trang con, anchor trang chủ đổi thành {home}#id."""
    def rep(m):
        pre, a = m.group(1), m.group(2)
        if a == 'main':
            return m.group(0)
        return pre + (f'href="{home}"' if a in ('', 'top') else f'href="{home}#{a}"')
    return RE_HASH.sub(rep, markup)


def section_files(sid):
    base = SRC / 'sections' / sid
    get = lambda ext: read(f'{base}.{ext}') if pathlib.Path(f'{base}.{ext}').exists() else ''
    return get('html'), get('css'), get('js')


def placeholder(s):
    label = html.escape(s.get('label', s['id']))
    alt = ' section--alt' if s.get('bg') == 'alt' else ''  # nền xen kẽ (Mốc R, G-R1); section đã dựng tự gắn lớp trong html
    return (f'<section class="dev-placeholder{alt}" id="{s["id"]}" data-section="{s["id"]}" aria-label="{label}">'
            f'<div class="container"><div class="dev-placeholder__box"><div><b>{label}</b>'
            f'Khung giữ chỗ khi dev · section chưa dựng</div></div></div></section>')


def build_page(key, cfg):
    css = [read(SRC / 'css' / n) for n in ('00-tokens.css', '01-base.css', '02-components.css')]
    js = [read(SRC / 'js' / '00-core.js')]
    blocks, has_ph = {}, False
    for slot in ('header', 'footer'):
        h, c, j = section_files(cfg[slot])
        blocks[slot] = to_home(h, cfg['home']) if cfg.get('home') else h
        css.append(c)
        js.append(j)
    body = []
    for s in cfg['sections']:
        if s.get('status') == 'built':
            h, c, j = section_files(s['id'])
            body.append(h)
            css.append(c)
            js.append(j)
        else:
            body.append(placeholder(s))
            has_ph = True
    if has_ph:
        css.append(read(SRC / 'css' / '90-dev-placeholder.css'))

    page = read(SRC / 'page.html')
    rep = {
        '{{title_vi}}': html.escape(cfg['title_vi']), '{{title_en}}': html.escape(cfg.get('title_en', '')),
        '{{desc_vi}}': html.escape(cfg['desc_vi']), '{{desc_en}}': html.escape(cfg.get('desc_en', '')),
        '{{fonts}}': font_css(), '{{css}}': '\n'.join(x for x in css if x.strip()),
        '{{sprite}}': read(SRC / 'icons' / 'sprite.svg').strip(),
        '{{header}}': process_html(blocks['header']), '{{footer}}': process_html(blocks['footer']),
        '{{sections}}': embed_images(process_html('\n'.join(body))),
        '{{js}}': '\n'.join(x for x in js if x.strip()),
    }
    for k, v in rep.items():
        page = page.replace(k, v)
    # Tiêu đề trang cũng nối cụm (chỉ phần data-vi/data-en; nội dung <title> giữ nguyên để SEO đọc thường)
    out = ROOT / cfg['out']
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_text(page, encoding='utf-8')
    built = sum(1 for s in cfg['sections'] if s.get('status') == 'built')
    print(f'[build] {key}: {out.relative_to(ROOT)} · {out.stat().st_size // 1024} KB · section đã dựng {built}/{len(cfg["sections"])}'
          + (' · CÒN PLACEHOLDER' if has_ph else ''))


REDIRECT = """<!DOCTYPE html>
<html lang="vi"><head><meta charset="utf-8"><title>Đã chuyển trang</title>
<meta name="robots" content="noindex"><link rel="canonical" href="{to}">
<meta http-equiv="refresh" content="0; url={to}"><script>location.replace({to_js} + location.search + location.hash);</script>
</head><body><p>Trang đã chuyển: <a href="{to}">mở trang mới</a>.</p></body></html>
"""


def write_redirects(cfg):
    # 24/12: URL cũ của trang đã đổi slug → trang nhỏ chuyển hướng sang URL mới (giữ ?query và #hash).
    for src, to in cfg.get('redirects', {}).items():
        out = ROOT / src
        out.parent.mkdir(parents=True, exist_ok=True)
        out.write_text(REDIRECT.format(to=html.escape(to), to_js=json.dumps(to)), encoding='utf-8')
        print(f'[build] chuyển hướng: {src} → {to}')


def main():
    cfg = json.loads(read(SRC / 'sections.json'))
    only = sys.argv[1:] or list(cfg['pages'])
    for key in only:
        build_page(key, cfg['pages'][key])
    if not sys.argv[1:]:
        write_redirects(cfg)


if __name__ == '__main__':
    main()
