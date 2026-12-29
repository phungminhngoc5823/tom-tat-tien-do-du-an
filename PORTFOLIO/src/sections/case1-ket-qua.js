/* Case 1 · K5 Kết quả & bài học. Chỉ chạy trong [data-section="case1-ket-qua"].
   Hiệu ứng chính, một lần khi cuộn tới: thẻ kết quả hiện lần lượt.
   Bỏ qua khi ?fx=0, thiếu IntersectionObserver hoặc giảm chuyển động. */
(function () {
  var r = document.querySelector('[data-section="case1-ket-qua"]');
  if (!r) return;
  if (/[?&]fx=0(&|$)/.test(location.search) || !('IntersectionObserver' in window) ||
    window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var tg = r.querySelector('[data-fx-target]');
  r.classList.add('is-fx');
  var io = new IntersectionObserver(function (e) {
    if (!e[0].isIntersecting) return;
    io.disconnect();
    r.setAttribute('data-anim', 'run');
    setTimeout(function () { r.setAttribute('data-anim', 'done'); }, 1400);
  }, { threshold: 0.25 });
  io.observe(tg);
})();
