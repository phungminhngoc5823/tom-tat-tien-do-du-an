/* Case 1 · K3 · 3 bước. Chỉ chạy trong [data-section="case1-tiep-can"].
   1) Bấm ảnh → dialog phóng to (Esc / nút × / bấm nền để đóng, focus trả về ảnh).
   2) Hiệu ứng chính, một lần khi cuộn tới: 3 thẻ hiện lần lượt. Bỏ qua khi ?fx=0, thiếu IntersectionObserver hoặc giảm chuyển động. */
(function () {
  var r = document.querySelector('[data-section="case1-tiep-can"]');
  if (!r) return;
  var d = r.querySelector('.s-case1-tiep-can__lb');
  if (d && d.showModal) {
    var im = d.querySelector('.s-case1-tiep-can__lb-img'), cap = d.querySelector('.s-case1-tiep-can__lb-cap'), last = null;
    r.addEventListener('click', function (e) {
      var b = e.target.closest('.s-case1-tiep-can__btn');
      if (!b) return;
      var s = b.querySelector('img');
      last = b; im.src = s.currentSrc || s.src; im.alt = s.alt; cap.textContent = s.alt;
      d.showModal();
    });
    d.querySelector('.s-case1-tiep-can__lb-x').addEventListener('click', function () { d.close(); });
    d.addEventListener('click', function (e) { if (e.target === d) d.close(); });
    d.addEventListener('close', function () { if (last) last.focus(); });
  } else {
    [].forEach.call(r.querySelectorAll('.s-case1-tiep-can__btn'), function (b) { b.style.cursor = 'default'; });
  }
  if (/[?&]fx=0(&|$)/.test(location.search) || !('IntersectionObserver' in window) ||
    window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var tg = r.querySelector('[data-fx-target]');
  r.classList.add('is-fx');
  var io = new IntersectionObserver(function (e) {
    if (!e[0].isIntersecting) return;
    io.disconnect();
    r.setAttribute('data-anim', 'run');
    setTimeout(function () { r.setAttribute('data-anim', 'done'); }, 1400);
  }, { threshold: 0.2 });
  io.observe(tg);
})();
