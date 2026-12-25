/* Case 1 · Deep dive. Chỉ chạy trong [data-section="case1-deep-dive"].
   Hiệu ứng chính, một lần khi cuộn tới: ảnh đầu cột nhô lên, đường kẻ từng hàng chạy trái → phải.
   Bỏ qua khi ?fx=0, thiếu IntersectionObserver hoặc bật giảm chuyển động (bảng nằm sẵn). */
(function () {
  var r = document.querySelector('[data-section="case1-deep-dive"]');
  if (!r) return;
  var w = r.querySelector('[data-fx-target]');
  if (!w || /[?&]fx=0(&|$)/.test(location.search) || !('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  w.classList.add('is-fx');
  var io = new IntersectionObserver(function (e) {
    if (!e[0].isIntersecting) return;
    io.disconnect();
    w.setAttribute('data-anim', 'run');
    setTimeout(function () { w.setAttribute('data-anim', 'done'); }, 1600);
  }, { threshold: .2 });
  io.observe(w);
})();
