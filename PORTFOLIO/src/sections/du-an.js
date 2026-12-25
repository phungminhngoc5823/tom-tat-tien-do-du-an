/* S3 · Dự án. Chỉ chạy trong [data-section="du-an"].
   - Hiệu ứng chính duy nhất: số Kết quả (8 · 10 · 4) đếm lên một lần khi cuộn tới.
     Không chạy khi bật giảm chuyển động, ?fx=0 hoặc thiếu IntersectionObserver: số hiện sẵn.
     Trình đọc màn hình đọc số cuối (aria-label), không đọc số đang đếm. */
(function () {
  var root = document.querySelector('[data-section="du-an"]');
  if (!root) { return; }

  var nums = [].slice.call(root.querySelectorAll('[data-count]'));
  if (!nums.length || /[?&]fx=0(&|$)/.test(location.search) || !('IntersectionObserver' in window) ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches) { return; }

  nums.forEach(function (el) { el.setAttribute('aria-label', el.getAttribute('data-count')); });
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (!en.isIntersecting) { return; }
      io.unobserve(en.target);
      var el = en.target, to = Number(el.getAttribute('data-count')), t0 = performance.now(), dur = 1100;
      el.setAttribute('data-run', '');
      root.setAttribute('data-anim', 'run');
      (function tick(t) {
        var p = Math.min(1, (t - t0) / dur);
        el.textContent = String(Math.round((1 - Math.pow(1 - p, 3)) * to));
        if (p < 1) { requestAnimationFrame(tick); return; }
        el.removeAttribute('data-run');
        if (!root.querySelector('[data-run]')) { root.setAttribute('data-anim', 'done'); }
      })(t0);
    });
  }, { threshold: 0.6 });
  nums.forEach(function (el) { io.observe(el); });
})();
