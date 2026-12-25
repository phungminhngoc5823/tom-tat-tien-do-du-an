/* Case 1 · C5 Cách làm. Chỉ chạy trong [data-section="case1-cach-lam"].
   1) Vòng lặp ↻ QA → Execution: đặt theo vị trí thật của chấm bước 04 và 05 (đổi theo khổ màn hình).
   2) Bấm ảnh Đầu ra → khung phóng to (dialog; Esc hoặc nút × đóng, bấm nền ngoài ảnh cũng đóng; focus trả về ảnh vừa bấm).
   3) Hiệu ứng chính, một lần khi cuộn tới: trục tô màu từ trên xuống, nút + nhánh + Đầu ra hiện lần lượt.
      Bỏ qua khi ?fx=0, thiếu IntersectionObserver hoặc bật giảm chuyển động (mọi thứ nằm sẵn). */
(function () {
  var r = document.querySelector('[data-section="case1-cach-lam"]');
  if (!r) return;
  var cv = r.querySelector('.s-case1-cach-lam__canvas'), L = r.querySelector('.s-case1-cach-lam__loop'), dots = r.querySelectorAll('.s-case1-cach-lam__dot');
  function loop() {
    if (!L || dots.length < 5) return;
    var c = cv.getBoundingClientRect(), a = dots[3].getBoundingClientRect(), b = dots[4].getBoundingClientRect();
    L.style.top = (a.top + a.height / 2 - c.top) + 'px';
    L.style.height = (b.top - a.top) + 'px';
  }
  loop();
  window.addEventListener('resize', loop);
  if (window.ResizeObserver) new ResizeObserver(loop).observe(cv);

  var d = r.querySelector('.s-case1-cach-lam__lb');
  if (d && d.showModal) {
    var im = d.querySelector('.s-case1-cach-lam__lb-img'), cap = d.querySelector('.s-case1-cach-lam__lb-cap'), last = null;
    r.addEventListener('click', function (e) {
      var b = e.target.closest('.s-case1-cach-lam__btn');
      if (!b) return;
      var s = b.querySelector('img');
      last = b;
      im.src = s.currentSrc || s.src;
      im.alt = s.alt;
      cap.textContent = s.alt;
      d.showModal();
    });
    d.querySelector('.s-case1-cach-lam__lb-x').addEventListener('click', function () { d.close(); });
    d.addEventListener('click', function (e) { if (e.target === d) d.close(); });
    d.addEventListener('close', function () { if (last) last.focus(); });
  } else {
    [].forEach.call(r.querySelectorAll('.s-case1-cach-lam__btn'), function (b) { b.style.cursor = 'default'; });
  }

  if (/[?&]fx=0(&|$)/.test(location.search) || !('IntersectionObserver' in window) ||
    window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  r.classList.add('is-fx');
  var io = new IntersectionObserver(function (e) {
    if (!e[0].isIntersecting) return;
    io.disconnect();
    r.setAttribute('data-anim', 'run');
    setTimeout(function () { r.setAttribute('data-anim', 'done'); loop(); }, 2400);
  }, { threshold: 0.2 });
  io.observe(cv);
})();
