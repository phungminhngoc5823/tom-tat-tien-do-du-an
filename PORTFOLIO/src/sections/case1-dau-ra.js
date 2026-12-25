/* Case 1 · C7 Sản phẩm đầu ra. Chỉ chạy trong [data-section="case1-dau-ra"].
   Tab dọc (WAI-ARIA: mũi tên, Home, End). Hiệu ứng chính, một lần khi cuộn tới: khung desktop tự cuộn hết trang (8 giây),
   dừng ngay khi người xem chạm/cuộn/bấm phím trong khung hoặc đổi tab. Bỏ qua khi ?fx=0, thiếu IntersectionObserver
   hoặc bật giảm chuyển động. Khối Nhân sự số: bấm ô phong cách để đổi ảnh nhóm. */
(function () {
  var r = document.querySelector('[data-section="case1-dau-ra"]');
  if (!r) return;
  var tabs = [].slice.call(r.querySelectorAll('.s-case1-dau-ra__tab')), stop = false;
  function sel(t) {
    stop = true;
    tabs.forEach(function (x) {
      var on = x === t, p = document.getElementById(x.getAttribute('aria-controls'));
      x.setAttribute('aria-selected', on ? 'true' : 'false'); x.tabIndex = on ? 0 : -1;
      if (on) p.removeAttribute('data-off'); else p.setAttribute('data-off', '');
    });
  }
  tabs.forEach(function (t, i) {
    t.addEventListener('click', function () { sel(t); });
    t.addEventListener('keydown', function (e) {
      var k = e.key, j = -1, n = tabs.length;
      if (k === 'ArrowDown' || k === 'ArrowRight') j = (i + 1) % n;
      if (k === 'ArrowUp' || k === 'ArrowLeft') j = (i - 1 + n) % n;
      if (k === 'Home') j = 0; if (k === 'End') j = n - 1;
      if (j > -1) { e.preventDefault(); tabs[j].focus(); sel(tabs[j]); }
    });
  });
  var de = r.querySelector('.s-case1-dau-ra__de');
  [].forEach.call(r.querySelectorAll('.s-case1-dau-ra__th'), function (b, _, all) {
    b.addEventListener('click', function () {
      [].forEach.call(r.querySelectorAll('.s-case1-dau-ra__th'), function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
      de.setAttribute('data-st', b.dataset.st);
      [].forEach.call(r.querySelectorAll('.s-case1-dau-ra__gi'), function (im) { im.classList.toggle('is-on', im.dataset.st === b.dataset.st); });
    });
  });
  var w = r.querySelector('[data-fx-target]'), v = r.querySelector('.s-case1-dau-ra__panel:not([data-off]) .s-case1-dau-ra__view');
  if (!w || !v || /[?&]fx=0(&|$)/.test(location.search) || !('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  ['wheel', 'touchstart', 'pointerdown', 'keydown'].forEach(function (ev) { v.addEventListener(ev, function () { stop = true; }, { passive: true }); });
  w.classList.add('is-fx');
  var io = new IntersectionObserver(function (e) {
    if (!e[0].isIntersecting) return;
    io.disconnect();
    w.setAttribute('data-anim', 'run');
    var t0 = null, D = 8000;
    function step(ts) {
      if (stop) { w.setAttribute('data-anim', 'done'); return; }
      if (t0 === null) t0 = ts;
      var x = Math.min(1, (ts - t0) / D), k = x < .5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2;
      v.scrollTop = (v.scrollHeight - v.clientHeight) * k;
      if (x < 1) requestAnimationFrame(step); else w.setAttribute('data-anim', 'done');
    }
    setTimeout(function () { requestAnimationFrame(step); }, 400);
  }, { threshold: .45 });
  io.observe(w);
})();
