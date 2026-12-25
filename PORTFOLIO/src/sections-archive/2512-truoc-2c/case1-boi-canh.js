/* Case 1 · C3 "Bài toán" + C4 "Vai trò". Chỉ chạy trong [data-section="case1-boi-canh"].
   Hiệu ứng chính, một lần khi cuộn tới: đường nối chạy từ trái, 3 ô hiện lần lượt (01 → 02 → Outcome kỳ vọng).
   Bỏ qua khi ?fx=0, thiếu IntersectionObserver hoặc bật giảm chuyển động (mọi thứ nằm sẵn). */
(function () {
  var r = document.querySelector('[data-section="case1-boi-canh"]');
  if (!r) return;
  if (/[?&]fx=0(&|$)/.test(location.search) || !('IntersectionObserver' in window) ||
    window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var tg = r.querySelector('[data-fx-target]') || r;
  r.classList.add('is-fx');
  var io = new IntersectionObserver(function (e) {
    if (!e[0].isIntersecting) return;
    io.disconnect();
    r.setAttribute('data-anim', 'run');
    setTimeout(function () { r.setAttribute('data-anim', 'done'); }, 1900);
  }, { threshold: 0.35 });
  io.observe(tg);
})();
