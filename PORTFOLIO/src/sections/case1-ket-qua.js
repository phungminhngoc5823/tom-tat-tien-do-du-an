/* Case 1 · K5 Kết quả & bài học. Chỉ chạy trong [data-section="case1-ket-qua"].
   Hiệu ứng chính, một lần khi cuộn tới: thẻ kết quả hiện lần lượt, số 1CRM đếm 77 → 86.
   Bỏ qua khi ?fx=0, thiếu IntersectionObserver hoặc giảm chuyển động (số cuối 86 nằm sẵn). */
(function () {
  var r = document.querySelector('[data-section="case1-ket-qua"]');
  if (!r) return;
  if (/[?&]fx=0(&|$)/.test(location.search) || !('IntersectionObserver' in window) ||
    window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var tg = r.querySelector('[data-fx-target]'), n = r.querySelector('[data-to]');
  r.classList.add('is-fx');
  if (n) n.textContent = '77';
  var io = new IntersectionObserver(function (e) {
    if (!e[0].isIntersecting) return;
    io.disconnect();
    r.setAttribute('data-anim', 'run');
    if (n) {
      var to = +n.getAttribute('data-to'), t0 = performance.now();
      (function tick(t) { var p = Math.min(1, (t - t0) / 1100); n.textContent = Math.round(77 + (to - 77) * (1 - Math.pow(1 - p, 3))); if (p < 1) requestAnimationFrame(tick); })(t0);
    }
    setTimeout(function () { r.setAttribute('data-anim', 'done'); }, 1400);
  }, { threshold: 0.25 });
  io.observe(tg);
})();
