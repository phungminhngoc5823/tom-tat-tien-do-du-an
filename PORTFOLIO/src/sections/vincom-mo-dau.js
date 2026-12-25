/* Case Vincom · K1 Mở đầu. Chỉ chạy trong [data-section="vincom-mo-dau"].
   Hiệu ứng chính, một lần khi tải trang: ảnh desktop → mobile → lưới thông số nhích lên 20px.
   Bỏ qua khi ?fx=0 hoặc bật giảm chuyển động (mọi thứ nằm sẵn). */
(function () {
  var r = document.querySelector('[data-section="vincom-mo-dau"]');
  if (!r) return;
  if (/[?&]fx=0(&|$)/.test(location.search) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  r.classList.add('is-fx');
  requestAnimationFrame(function () {
    requestAnimationFrame(function () {
      r.setAttribute('data-anim', 'run');
      setTimeout(function () { r.setAttribute('data-anim', 'done'); }, 1600);
    });
  });
})();
