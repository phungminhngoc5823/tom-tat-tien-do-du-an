/* Case Vincom · K3 Cách tiếp cận. Chỉ chạy trong [data-section="vincom-tiep-can"].
   Tab 3 luồng Make.com ở mảng ④ Social automation: bấm hoặc phím ← → / Home / End. Không có hiệu ứng chuyển động. */
(function () {
  var r = document.querySelector('[data-section="vincom-tiep-can"]');
  if (!r) return;
  r.querySelectorAll('.s-vincom-tiep-can__flow').forEach(function (f) {
    var bs = [].slice.call(f.querySelectorAll('[role="tab"]')), ps = f.querySelectorAll('.s-vincom-tiep-can__flow__shot');
    function go(i, focus) {
      bs.forEach(function (b, j) { b.setAttribute('aria-selected', j === i ? 'true' : 'false'); b.tabIndex = j === i ? 0 : -1; });
      ps.forEach(function (p) { p.hidden = p.getAttribute('data-flow') !== String(i); });
      if (focus) bs[i].focus();
    }
    bs.forEach(function (b, i) {
      var id = 's-vincom-tiep-can-flow-' + i; b.id = id; ps[i].setAttribute('role', 'tabpanel'); ps[i].setAttribute('aria-labelledby', id);
      b.addEventListener('click', function () { go(i); });
      b.addEventListener('keydown', function (e) {
        var k = e.key, n = bs.length, t = k === 'ArrowRight' ? (i + 1) % n : k === 'ArrowLeft' ? (i - 1 + n) % n : k === 'Home' ? 0 : k === 'End' ? n - 1 : -1;
        if (t < 0) return; e.preventDefault(); go(t, true);
      });
    });
    go(0);
  });
})();

/* 28/12 · P-3: demo Social automation (iframe srcdoc). Nút "Mở demo ↓" mở / đóng khung (aria-expanded);
   chép @font-face của trang vào iframe; chiều cao theo nội dung; demo gọi "Xem luồng thật" → đổi tab ảnh Make.com và cuộn tới.
   Giảm chuyển động: cuộn không mượt. Thiếu JS: khung demo ẩn, 3 ảnh luồng Make.com vẫn xem được. */
(function () {
  var r = document.querySelector('[data-section="vincom-tiep-can"]');
  var btn = r && r.querySelector('.s-vincom-tiep-can__demo__btn');
  var box = r && r.querySelector('#vincom-auto-demo');
  var f = box && box.querySelector('iframe');
  if (!btn || !f) return;
  var still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var lbl = btn.querySelector('span');
  function txt(open) {
    var en = document.documentElement.lang === 'en';
    var v = open ? (en ? 'Close demo ↑' : 'Đóng demo ↑') : (en ? 'Open demo ↓' : 'Mở demo ↓');
    lbl.textContent = v; lbl.setAttribute('data-vi', open ? 'Đóng demo ↑' : 'Mở demo ↓'); lbl.setAttribute('data-en', open ? 'Close demo ↑' : 'Open demo ↓');
  }
  function to(el, off) { window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - (off || 88), behavior: still ? 'auto' : 'smooth' }); }
  function fonts() {
    var css = '';
    for (var i = 0; i < document.styleSheets.length; i++) {
      var x; try { x = document.styleSheets[i].cssRules; } catch (e) { continue; }
      for (var j = 0; j < x.length; j++) if (x[j].type === 5) css += x[j].cssText + '\n';
    }
    return css;
  }
  function inject() {
    try { var d = f.contentDocument; if (!d || !d.head || d.getElementById('pf-fonts')) return;
      var st = d.createElement('style'); st.id = 'pf-fonts'; st.textContent = fonts(); d.head.appendChild(st); } catch (e) {}
  }
  f.addEventListener('load', inject);
  btn.addEventListener('click', function () {
    var open = btn.getAttribute('aria-expanded') !== 'true';
    btn.setAttribute('aria-expanded', open ? 'true' : 'false'); box.hidden = !open; txt(open);
    if (open) { inject(); to(box, 96); }
  });
  window.addEventListener('message', function (ev) {
    if (ev.source !== f.contentWindow || !ev.data) return;
    if (ev.data.type === 'vincom-auto-height' && ev.data.height > 200) f.style.height = Math.ceil(ev.data.height) + 'px';
    if (ev.data.type === 'vincom-auto-scroll' && box.getBoundingClientRect().top < 0) to(box, 96);
    if (ev.data.type === 'vincom-auto-flow') {
      var fl = r.querySelector('.s-vincom-tiep-can__flow'), t = fl && fl.querySelector('[role="tab"][data-flow="' + ev.data.flow + '"]');
      if (!t) return; t.click(); to(fl, 96);
      fl.classList.add('is-ping'); setTimeout(function () { fl.classList.remove('is-ping'); }, 1400);
    }
  });
})();
