/* S8 · Liên hệ (D "Lá thư", Ngọc chọn 19/12). Chỉ chạy trong [data-section="lien-he"].
   Hiệu ứng chính, một lần: lá thư trượt lên khỏi phong bì khi vào khung nhìn.
   Bỏ qua khi ?fx=0, thiếu IntersectionObserver hoặc bật giảm chuyển động (lá thư nằm sẵn). */
(function () {
  var r = document.querySelector('[data-section="lien-he"]');
  if (!r) return;
  if (/[?&]fx=0(&|$)/.test(location.search) || !('IntersectionObserver' in window) ||
    window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var tg = r.querySelector('[data-fx-target]') || r;
  r.classList.add('is-fx');
  var io = new IntersectionObserver(function (e) {
    if (!e[0].isIntersecting) return;
    io.disconnect();
    r.setAttribute('data-anim', 'run');
    setTimeout(function () { r.setAttribute('data-anim', 'done'); }, 1300);
  }, { threshold: 0.35 });
  io.observe(tg);
})();
