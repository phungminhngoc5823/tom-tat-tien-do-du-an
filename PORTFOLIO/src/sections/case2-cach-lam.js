/* Case 2 · Cách làm. Chỉ chạy trong [data-section="case2-cach-lam"].
   Hiệu ứng chính, một lần khi cuộn tới: 5 cột hiện lần lượt, đường nối chạy qua.
   Bỏ qua hiệu ứng khi ?fx=0, thiếu IntersectionObserver hoặc bật giảm chuyển động: nội dung hiện sẵn. */
(function () {
  var r = document.querySelector('[data-section="case2-cach-lam"]');
  if (!r) return;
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
