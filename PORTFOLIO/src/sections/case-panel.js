/* Bước 3 · Panel case (D "thẻ nở thành tấm", 26/12). Khối nằm trong [data-section="case-panel"].
   Ngoại lệ có chủ đích: lắng nghe link "/case/{slug}" trên cả trang chủ (thẻ S3, bảng S5) để mở panel thay vì chuyển trang.
   URL đổi sang case/{slug}/ (history); Back / Esc / × / bấm nền đóng, giữ nguyên vị trí đang đọc, focus về link vừa bấm.
   Link có mục (vd. "/case/x#dau-ra", nút "Thử demo" 28/12): panel mở case và cuộn tới mục đó.
   Trong panel: ẩn header trang case; link "/case/x" đổi case ngay trong panel; link về trang chủ ("Tất cả dự án", "Về trang chủ") đóng panel.
   Tắt (link đi trang như cũ) khi mở bằng file:// hoặc khi trang nằm trong khung (bản xuất một file). */
(function () {
  var pp = document.querySelector('[data-section="case-panel"]');
  if (!pp || location.protocol === 'file:' || window.top !== window) return;
  document.body.appendChild(pp);
  var base = new URL('./', location.href).href, sheet = pp.querySelector('.s-case-panel__sheet'), f = pp.querySelector('.s-case-panel__f'),
      ttl = pp.querySelector('.s-case-panel__t'), opn = pp.querySelector('.s-case-panel__open'), x = pp.querySelector('.s-case-panel__x'),
      still = matchMedia('(prefers-reduced-motion: reduce)').matches, homeTitle = document.title,
      bg = [].slice.call(document.body.children).filter(function (n) { return n !== pp && n.tagName !== 'SCRIPT'; }),
      cur = null, last = null, pushed = false;
  function slugOf(h) { var m = (h || '').match(/\/case\/([\w-]+)/); return m ? m[1] : null; }
  function url(s) { return base + 'case/' + s + '/'; }
  function hashOf(h) { var m = (h || '').match(/#([\w-]+)$/); return m ? m[1] : ''; }
  function jump(hs) {
    var d; try { d = f.contentDocument; } catch (e) { return; }
    if (!d || !d.body) return;
    var el = hs && d.getElementById(hs);
    if (el) el.scrollIntoView({ block: 'start' }); else if (f.contentWindow) f.contentWindow.scrollTo(0, 0);
  }
  function cardOf(s) { var a = document.querySelector('.s-du-an__card a[href*="/case/' + s + '"]'); return a && a.closest('.s-du-an__card'); }
  function label(card) { var n = card && card.querySelector('h3'), t = n ? n.textContent.trim() : ''; ttl.textContent = t; pp.querySelector('.s-case-panel__ld p').textContent = t; }
  function setTint(el) {
    var cs = el ? getComputedStyle(el) : null;
    ['--t50', '--tl'].forEach(function (k) { var v = cs && cs.getPropertyValue(k).trim(); if (v) pp.style.setProperty(k, v); else pp.style.removeProperty(k); });
  }
  function load(s, hs) {
    if (cur === s) return true;
    cur = s; pp.classList.remove('is-ready');
    var u = url(s) + 'index.html' + (hs ? '#' + hs : '');
    try { if (f.contentWindow && f.contentWindow.location.href !== 'about:blank') { f.contentWindow.location.replace(u); } else { f.src = u; } } catch (e) { f.src = u; }
    opn.href = url(s);
  }
  function open(s, from, push, hs) {
    var card = (from && from.closest('.s-du-an__card')) || cardOf(s);
    setTint(card);
    if (from) last = from;
    var src = (from && from.closest('.s-du-an__card')) || from, r = src && src.getBoundingClientRect();
    if (!r) { pp.style.removeProperty('--ct'); pp.style.removeProperty('--cl'); pp.style.removeProperty('--cr'); pp.style.removeProperty('--cb'); }
    label(card);
    var same = load(s, hs);
    if (push) { try { history.pushState({ pp: s, h: hs || '' }, '', url(s) + (hs ? '#' + hs : '')); pushed = true; } catch (e) {} }
    var shown = !pp.hidden;
    pp.hidden = false;
    if (same && (hs || from)) requestAnimationFrame(function () { jump(hs); });  /* cùng case: cuộn sau khi panel hiện (iframe ẩn thì không cuộn được) */
    if (shown) return;
    if (r) {
      var q = sheet.getBoundingClientRect(), m = function (n) { return Math.max(0, n) + 'px'; };
      pp.style.setProperty('--ct', m(r.top - q.top)); pp.style.setProperty('--cl', m(r.left - q.left));
      pp.style.setProperty('--cr', m(q.right - r.right)); pp.style.setProperty('--cb', m(q.bottom - r.bottom));
    }
    document.documentElement.classList.add('s-case-panel-lock');
    bg.forEach(function (n) { n.inert = true; });
    requestAnimationFrame(function () { requestAnimationFrame(function () { pp.classList.add('is-in'); x.focus({ preventScroll: true }); }); });
  }
  function close() {
    if (pp.hidden) return;
    pp.classList.remove('is-in');
    setTimeout(function () {
      pp.hidden = true; pp.classList.remove('is-ready');
      document.documentElement.classList.remove('s-case-panel-lock');
      bg.forEach(function (n) { n.inert = false; });
      document.title = homeTitle;
      if (last) last.focus({ preventScroll: true });
    }, still ? 0 : 420);
  }
  function req() { if (pushed && history.state && history.state.pp) history.back(); else close(); }
  document.addEventListener('click', function (e) {
    var a = e.target.closest('a[href*="/case/"]');
    if (!a || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || pp.contains(a)) return;
    var s = slugOf(a.getAttribute('href')); if (!s) return;
    e.preventDefault(); open(s, a, true, hashOf(a.getAttribute('href')));
  });
  pp.addEventListener('click', function (e) { if (e.target.closest('[data-close]')) req(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !pp.hidden) req(); });
  window.addEventListener('popstate', function (e) {
    var s = e.state && e.state.pp;
    if (s) { pushed = true; open(s, null, false, e.state.h); } else close();
  });
  f.addEventListener('load', function () {
    var d; try { d = f.contentDocument; } catch (er) { return; }
    if (!d || !d.body) return;
    var st = d.createElement('style');
    st.textContent = '.s-header{display:none!important} html{scroll-padding-top:16px}';
    d.head.appendChild(st);
    if (d.title) document.title = d.title;
    var hs = hashOf(f.contentWindow.location.href); if (hs) jump(hs);
    d.addEventListener('keydown', function (e) { if (e.key === 'Escape') req(); });
    d.addEventListener('click', function (e) {
      var a = e.target.closest('a[href]'); if (!a || e.metaKey || e.ctrlKey) return;
      var h = a.getAttribute('href'), s = slugOf(h);
      if (s) { e.preventDefault(); if (s !== cur) { var c = cardOf(s); setTint(c); label(c); load(s); try { history.pushState({ pp: s }, '', url(s)); } catch (er) {} } return; }
      if (/index\.html/.test(h) && !/^mailto:/.test(h)) { e.preventDefault(); req(); }
    });
    pp.classList.add('is-ready');
  });
})();
