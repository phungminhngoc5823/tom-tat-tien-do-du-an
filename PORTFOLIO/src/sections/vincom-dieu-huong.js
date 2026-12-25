/* Case Vincom · K6 Điều hướng. Chỉ chạy trong [data-section="vincom-dieu-huong"].
   Hiệu ứng chính, một lần khi cuộn tới: ảnh dự án tiếp trượt vào (24/12). Bỏ qua khi ?fx=0, thiếu IntersectionObserver
   hoặc bật giảm chuyển động (ảnh nằm sẵn). */
(function () {
  var r = document.querySelector('[data-section="vincom-dieu-huong"]');
  if (!r) return;
  var w = r.querySelector('[data-fx-target]');
  if (!w || /[?&]fx=0(&|$)/.test(location.search) || !('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  w.classList.add('is-fx');
  var io = new IntersectionObserver(function (e) {
    if (!e[0].isIntersecting) return;
    io.disconnect();
    requestAnimationFrame(function () {
      w.setAttribute('data-anim', 'run');
      setTimeout(function () { w.setAttribute('data-anim', 'done'); }, 1000);
    });
  }, { threshold: .4 });
  io.observe(w);
})();
