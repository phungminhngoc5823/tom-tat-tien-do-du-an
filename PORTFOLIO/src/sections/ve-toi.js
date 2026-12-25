/* S7 · Về tôi (AC1 v5b, Ngọc duyệt 19/12). Chỉ chạy trong [data-section="ve-toi"].
   Hiệu ứng chính, một lần: thẻ ảnh trượt lên + xoay về khi vào khung nhìn.
   Bỏ qua khi ?fx=0, thiếu IntersectionObserver hoặc bật giảm chuyển động (ảnh hiện sẵn). */
(function () {
  var r = document.querySelector('[data-section="ve-toi"]');
  if (!r) return;
  if (/[?&]fx=0(&|$)/.test(location.search) || !('IntersectionObserver' in window) ||
    window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var tg = r.querySelector('[data-fx-target]') || r;
  r.classList.add('is-fx');
  var io = new IntersectionObserver(function (e) {
    if (!e[0].isIntersecting) return;
    io.disconnect();
    r.setAttribute('data-anim', 'run');
    setTimeout(function () { r.setAttribute('data-anim', 'done'); }, 1000);
  }, { threshold: 0.3 });
  io.observe(tg);
})();
