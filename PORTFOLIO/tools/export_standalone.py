"""Xuất một file HTML standalone gồm mọi trang đã dựng (trang chủ + các trang case trong dist/).
Dùng (từ thư mục PORTFOLIO, sau build.py):  python3 -I tools/export_standalone.py [tên-file-ra.html]
- Mỗi trang dist/ giữ nguyên (đã nhúng font, ảnh, CSS, JS), cất dạng base64 trong file vỏ.
- File vỏ hiện trang trong một iframe toàn màn hình (srcdoc) và tự chuyển trang khi bấm link:
  "/case/{slug}" → trang case nếu đã dựng; "../../index.html#…" → trang chủ, cuộn tới mục.
  Trang case chưa dựng: hiện thông báo nhỏ, không chuyển trang.
- Địa chỉ trong thanh trình duyệt dạng #/ , #/case/{slug}#muc → nút Back / Forward dùng được, gửi link mở thẳng trang.
- Section còn là khung giữ chỗ (dev-placeholder) bị bỏ khỏi bản xuất.
"""
import base64, datetime, json, pathlib, re, sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
CFG = json.loads((ROOT / 'src' / 'sections.json').read_text(encoding='utf-8'))
OUT = ROOT / 'export' / (sys.argv[1] if len(sys.argv) > 1 else f'portfolio-standalone-{datetime.date.today():%Y%m%d}.html')


def page_html(out):
    s = (ROOT / out).read_text(encoding='utf-8')
    return re.sub(r'<section class="dev-placeholder[^"]*".*?</section>\s*', '', s, flags=re.S)


pages, skipped = {}, []
for key, p in CFG['pages'].items():
    route = '/' if key == 'index' else '/case/' + p['out'].split('/case/')[1].split('/')[0]
    if not (ROOT / p['out']).exists():
        sys.exit(f'Thiếu {p["out"]}: chạy tools/build.py trước')
    skipped += [f'{route} · {s["label"]}' for s in p['sections'] if s.get('status') != 'built']
    pages[route] = {'t': p['title_vi'], 'b': base64.b64encode(page_html(p['out']).encode('utf-8')).decode('ascii')}

SHELL = r'''<!DOCTYPE html>
<html lang="vi">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>__TITLE__</title>
<!-- Bản xuất standalone __DATE__ (tools/export_standalone.py). Trang: __ROUTES__.
     Bỏ khỏi bản xuất (chưa dựng): __SKIPPED__ -->
<style>
html, body { margin: 0; height: 100%; background: #fff; }
#pf-frame { display: block; width: 100%; height: 100%; border: 0; }
#pf-toast { position: fixed; left: 50%; bottom: 24px; z-index: 9; max-width: calc(100% - 32px); padding: 12px 18px; border-radius: 999px; background: #12152B; color: #fff;
  font: 600 14px/1.4 system-ui, sans-serif; box-shadow: 0 16px 40px -16px rgba(18,21,43,.5); transform: translate(-50%, 140%); opacity: 0; transition: transform .3s, opacity .3s; pointer-events: none; }
#pf-toast.is-on { transform: translate(-50%, 0); opacity: 1; }
</style>
</head>
<body>
<iframe id="pf-frame" title="Portfolio Phùng Minh Ngọc"></iframe>
<div id="pf-toast" role="status" aria-live="polite"></div>
<script>
(function () {
  var PAGES = __PAGES__;
  var f = document.getElementById('pf-frame'), toast = document.getElementById('pf-toast'), cache = {}, cur = null, tt;
  function html(r) { if (!cache[r]) { var b = atob(PAGES[r].b), u = new Uint8Array(b.length); for (var i = 0; i < b.length; i++) u[i] = b.charCodeAt(i); cache[r] = new TextDecoder('utf-8').decode(u); } return cache[r]; }
  function say(t) { toast.textContent = t; toast.classList.add('is-on'); clearTimeout(tt); tt = setTimeout(function () { toast.classList.remove('is-on'); }, 2600); }
  function parse(h) { h = (h || '').replace(/^#/, ''); if (!h || h[0] !== '/') return { r: '/', a: h }; var i = h.indexOf('#', 1); return { r: i < 0 ? h : h.slice(0, i), a: i < 0 ? '' : h.slice(i + 1) }; }
  function jump(a) { var d = f.contentDocument; if (!d) return; var el = a && d.getElementById(a); if (el) el.scrollIntoView(); else f.contentWindow.scrollTo(0, 0); }
  function show(r, a) {
    if (!PAGES[r]) r = '/';
    document.title = PAGES[r].t;
    if (r === cur) { jump(a); return; }
    cur = r; f.onload = function () { wire(); jump(a); setTimeout(function () { jump(a); }, 60); if (a) setTimeout(function () { jump(a); }, 400); };
    f.srcdoc = html(r);
  }
  function go(r, a) { var h = '#' + r + (a ? '#' + a : ''); if (location.hash === h) show(r, a); else location.hash = h; }
  function route(href) {
    if (!href) return null;
    if (/^(mailto:|tel:)/.test(href)) return null;
    if (/^https?:/.test(href)) return { ext: href };
    var m = href.match(/^\/case\/([\w-]+)\/?(?:#(.*))?$/); if (m) return { r: '/case/' + m[1], a: m[2] || '' };
    m = href.match(/^(?:\.\.\/)*(?:index\.html)?(?:#(.*))?$/); if (m && /index\.html|^\/$|^\/#/.test(href)) return { r: '/', a: m[1] || '' };
    if (/^\/#/.test(href)) return { r: '/', a: href.slice(2) };
    if (href[0] === '#' && href.length > 1) return { r: cur, a: href.slice(1), same: true };
    return null;
  }
  function wire() {
    var d = f.contentDocument; if (!d) return;
    d.addEventListener('click', function (e) {
      var l = e.target.closest && e.target.closest('a[href]'); if (!l || (e.defaultPrevented && l.getAttribute('href')[0] !== '#') || e.button || e.metaKey || e.ctrlKey || e.shiftKey) return;
      var x = route(l.getAttribute('href')); if (!x) return;
      if (x.ext) { e.preventDefault(); window.open(x.ext, '_blank', 'noopener'); return; }
      e.preventDefault();
      if (x.same) { // link trong trang (#muc): trong srcdoc, "#…" trỏ về file vỏ, nên tự cuộn
        var el = d.getElementById(x.a); if (!el) return;
        el.scrollIntoView({ behavior: f.contentWindow.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
        history.replaceState(null, '', '#' + cur + '#' + x.a); return;
      }
      if (!PAGES[x.r]) { say('Trang dự án này đang hoàn thiện.'); return; }
      go(x.r, x.a);
    });
  }
  window.addEventListener('hashchange', function () { var p = parse(location.hash); show(p.r, p.a); });
  var p = parse(location.hash); show(p.r, p.a);
})();
</script>
</body>
</html>
'''
out = (SHELL.replace('__PAGES__', json.dumps(pages, separators=(',', ':')))
       .replace('__TITLE__', CFG['pages']['index']['title_vi'])
       .replace('__DATE__', f'{datetime.date.today():%d/%m/%Y}')
       .replace('__ROUTES__', ' · '.join(pages))
       .replace('__SKIPPED__', ' · '.join(skipped) or 'không có'))
OUT.parent.mkdir(exist_ok=True)
OUT.write_text(out, encoding='utf-8')
print(f'[export] {OUT.relative_to(ROOT)} · {OUT.stat().st_size // 1024} KB · trang: {", ".join(pages)} · bỏ: {", ".join(skipped) or "không"}')
