/* Case 1 · C2 "Bối cảnh dự án". Chỉ chạy trong [data-section="case1-tom-tat"].
   Hiệu ứng chính, một lần khi cuộn tới: 3 số trong bento đếm lên (11 · 4 · 8).
   Bỏ qua khi ?fx=0, thiếu IntersectionObserver hoặc bật giảm chuyển động: số hiện sẵn.
   Trình đọc màn hình đọc số cuối (aria-label), không đọc số đang đếm. */
(function () {
  var r = document.querySelector('[data-section="case1-tom-tat"]');
  if (!r) return;
  var nums = [].slice.call(r.querySelectorAll('[data-count]'));
  if (!nums.length || /[?&]fx=0(&|$)/.test(location.search) || !('IntersectionObserver' in window) ||
    window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var tg = r.querySelector('[data-fx-target]') || r;
  r.classList.add('is-fx');
  nums.forEach(function (el) { el.setAttribute('aria-label', el.getAttribute('data-count')); el.textContent = '0'; });
  var io = new IntersectionObserver(function (e) {
    if (!e[0].isIntersecting) return;
    io.disconnect();
    r.setAttribute('data-anim', 'run');
    var t0 = performance.now(), dur = 1100;
    (function tick(t) {
      var p = Math.min(1, (t - t0) / dur), k = 1 - Math.pow(1 - p, 3);
      nums.forEach(function (el) { el.textContent = String(Math.round(k * Number(el.getAttribute('data-count')))); });
      if (p < 1) { requestAnimationFrame(tick); return; }
      r.setAttribute('data-anim', 'done');
    })(t0);
  }, { threshold: 0.35 });
  io.observe(tg);
})();
