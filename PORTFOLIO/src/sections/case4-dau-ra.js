/* Case 4 · Sản phẩm đầu ra. Chỉ chạy trong [data-section="case4-dau-ra"].
   Tab 4 nhóm (bấm hoặc phím mũi tên). Hiệu ứng chính, một lần khi cuộn tới: ô ảnh hiện dần.
   Bỏ qua hiệu ứng khi ?fx=0, thiếu IntersectionObserver hoặc bật giảm chuyển động: nội dung hiện sẵn. */
(function () {
  var r = document.querySelector('[data-section="case4-dau-ra"]');
  if (!r) return;
  var ts = [].slice.call(r.querySelectorAll('[role="tab"]')), ps = [].slice.call(r.querySelectorAll('[role="tabpanel"]'));
  function sel(t, focus) { ts.forEach(function (x) { var on = x === t; x.setAttribute('aria-selected', String(on)); x.tabIndex = on ? 0 : -1; });
    ps.forEach(function (p) { p.hidden = p.getAttribute('data-k') !== t.getAttribute('data-k'); }); if (focus) t.focus(); }
  ts.forEach(function (t, i) { t.id = 's-case4-dau-ra-tab' + i; var p = ps[i]; if (p) { p.id = 's-case4-dau-ra-pan' + i; t.setAttribute('aria-controls', p.id); p.setAttribute('aria-labelledby', t.id); }
    t.addEventListener('click', function () { sel(t); });
    t.addEventListener('keydown', function (e) { var d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0; if (!d) return; e.preventDefault(); sel(ts[(i + d + ts.length) % ts.length], true); }); });
  /* Nút "Xem mẫu ↓" ở K3 (case4-tiep-can) báo qua sự kiện case4:sample {k}: mở đúng tab rồi cuộn tới. */
  document.addEventListener('case4:sample', function (e) { var t = ts.filter(function (x) { return x.getAttribute('data-k') === String(e.detail && e.detail.k); })[0]; if (!t) return; sel(t);
    r.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' }); });
  if (ts.length) sel(ts.filter(function (t) { return t.getAttribute('aria-selected') === 'true'; })[0] || ts[0]);
  var w = r.querySelector('[data-fx-target]');
  if (!w || /[?&]fx=0(&|$)/.test(location.search) || !('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var ns = [].slice.call(w.querySelectorAll('[data-to]'));
  w.classList.add('is-fx');
  ns.forEach(function (n) { n.setAttribute('aria-label', n.getAttribute('data-to')); n.textContent = '0'; });
  var io = new IntersectionObserver(function (e) {
    if (!e[0].isIntersecting) return;
    io.disconnect();
    requestAnimationFrame(function () {
      w.setAttribute('data-anim', 'run');
      var t0 = performance.now();
      if (ns.length) (function tick(t) { var x = Math.min(1, (t - t0) / 1100), k = 1 - Math.pow(1 - x, 3);
        ns.forEach(function (n) { n.textContent = String(Math.round(k * Number(n.getAttribute('data-to')))); }); if (x < 1) requestAnimationFrame(tick); })(t0);
      setTimeout(function () { w.setAttribute('data-anim', 'done'); }, 1600);
    });
  }, { rootMargin: '0px 0px -20% 0px' });
  io.observe(w);
})();
