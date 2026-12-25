/* Case Vincom · K5 Kết quả & bài học. Chỉ chạy trong [data-section="vincom-ket-qua"].
   Hiệu ứng chính, một lần khi cuộn tới: 3 bài học hiện lần lượt. Bỏ qua khi ?fx=0, thiếu IntersectionObserver
   hoặc bật giảm chuyển động (nội dung hiện sẵn). */
(function () {
  var r = document.querySelector('[data-section="vincom-ket-qua"]');
  if (!r) return;
  var el = r.querySelector('[data-fx]');
  if (!el || /[?&]fx=0(&|$)/.test(location.search) || !('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  el.classList.add('is-fx');
  var io = new IntersectionObserver(function (e) { if (e[0].isIntersecting) { io.disconnect(); el.classList.add('is-in'); } }, { threshold: .2 });
  io.observe(el);
})();
