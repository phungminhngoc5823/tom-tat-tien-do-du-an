/* S3 · Dự án. Chỉ chạy trong [data-section="du-an"].
   - Hiệu ứng chính duy nhất: số Kết quả (8 · 10 · 4) đếm lên một lần khi cuộn tới.
     Không chạy khi bật giảm chuyển động, ?fx=0 hoặc thiếu IntersectionObserver: số hiện sẵn.
     Trình đọc màn hình đọc số cuối (aria-label), không đọc số đang đếm. */
(function () {
  var root = document.querySelector('[data-section="du-an"]');
  if (!root) { return; }

  var nums = [].slice.call(root.querySelectorAll('[data-count]'));
  if (!nums.length || /[?&]fx=0(&|$)/.test(location.search) || !('IntersectionObserver' in window) ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches) { return; }

  nums.forEach(function (el) { el.setAttribute('aria-label', el.getAttribute('data-count')); });
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (!en.isIntersecting) { return; }
      io.unobserve(en.target);
      var el = en.target, to = Number(el.getAttribute('data-count')), t0 = performance.now(), dur = 1100;
      el.setAttribute('data-run', '');
      root.setAttribute('data-anim', 'run');
      (function tick(t) {
        var p = Math.min(1, (t - t0) / dur);
        el.textContent = String(Math.round((1 - Math.pow(1 - p, 3)) * to));
        if (p < 1) { requestAnimationFrame(tick); return; }
        el.removeAttribute('data-run');
        if (!root.querySelector('[data-run]')) { root.setAttribute('data-anim', 'done'); }
      })(t0);
    });
  }, { threshold: 0.6 });
  nums.forEach(function (el) { io.observe(el); });
})();

/* 29/12 · bộ lọc theo nhóm năng lực: thẻ có tag data-n trùng nhóm thì hiện; "Tất cả" hiện cả 4.
   Không JS → hàng lọc ẩn, 4 thẻ hiện đủ. Thông báo số thẻ cho trình đọc màn hình (aria-live). */
(function () {
  var root = document.querySelector('[data-section="du-an"]');
  if (!root) { return; }
  var bar = root.querySelector('.s-du-an__filter'), live = root.querySelector('[data-s-du-an-live]');
  if (!bar) { return; }
  var chips = [].slice.call(bar.querySelectorAll('.s-du-an__chip'));
  var cards = [].slice.call(root.querySelectorAll('.s-du-an__card'));
  cards.forEach(function (c) {
    c._n = [].map.call(c.querySelectorAll('.s-du-an__tag .tag[data-n]'), function (t) { return t.getAttribute('data-n'); });
  });
  bar.hidden = false;
  function say(n) {
    if (!live) { return; }
    var lang = document.documentElement.lang === 'en' ? 'en' : 'vi';
    live.textContent = ((n === 1 && live.getAttribute('data-' + lang + '-t1')) || live.getAttribute('data-' + lang + '-t') || '').replace('{n}', n);
  }
  bar.addEventListener('click', function (e) {
    var b = e.target.closest('.s-du-an__chip');
    if (!b || b.getAttribute('aria-pressed') === 'true') { return; }
    var f = b.getAttribute('data-f'), n = 0;
    chips.forEach(function (c) { c.setAttribute('aria-pressed', String(c === b)); });
    cards.forEach(function (c) {
      var on = f === 'all' || c._n.indexOf(f) > -1;
      c.classList.remove('is-in');
      if (on) { n++; if (c.hidden) { c.hidden = false; void c.offsetWidth; c.classList.add('is-in'); } } else { c.hidden = true; }
    });
    say(n);
  });
})();
