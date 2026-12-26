/* Case 4 · Bài toán & vai trò. Chỉ chạy trong [data-section="case4-bai-toan"].
   Hiệu ứng chính, một lần khi cuộn tới: 3 thẻ chiến dịch hiện lần lượt.
   Bỏ qua khi ?fx=0, thiếu IntersectionObserver hoặc bật giảm chuyển động: nội dung hiện sẵn. */
(function () {
  var r = document.querySelector('[data-section="case4-bai-toan"]');
  if (!r) return;
  var w = r.querySelector('[data-fx-target]');
  if (!w || /[?&]fx=0(&|$)/.test(location.search) || !('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  w.classList.add('is-fx');
  var io = new IntersectionObserver(function (e) {
    if (!e[0].isIntersecting) return;
    io.disconnect();
    requestAnimationFrame(function () { w.setAttribute('data-anim', 'run'); setTimeout(function () { w.setAttribute('data-anim', 'done'); }, 1800); });
  }, { rootMargin: '0px 0px -15% 0px' });
  io.observe(w);
})();
