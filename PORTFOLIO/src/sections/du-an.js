/* S3 · Dự án. Chỉ chạy trong [data-section="du-an"].
   29/12 · Gói A ① (ref Lula Sites R19-8): bỏ hiệu ứng số đếm (số 8 · 10 · 4 hiện sẵn). Hiệu ứng chính mới: ảnh trong khung
   tự cuộn khi rê thẻ (CSS). Máy không rê được (điện thoại, máy tính bảng): mỗi thẻ cuộn 1 lần khi vào giữa màn rồi trở về đầu.
   Không chạy khi bật giảm chuyển động, ?fx=0 hoặc thiếu IntersectionObserver. */
(function () {
  var root = document.querySelector('[data-section="du-an"]');
  if (!root || matchMedia('(hover: hover)').matches || /[?&]fx=0(&|$)/.test(location.search) ||
      !('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) { return; }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (!en.isIntersecting) { return; }
      io.unobserve(en.target);
      var card = en.target, img = card.querySelector('.s-du-an__roll'), ms = 8000;
      if (img) { ms = parseFloat(getComputedStyle(img).getPropertyValue('--roll')) * 1000 || ms; }
      card.classList.add('is-roll');
      setTimeout(function () { card.classList.remove('is-roll'); }, ms + 1600);
    });
  }, { threshold: 0.55 });
  [].forEach.call(root.querySelectorAll('.s-du-an__card'), function (c) { if (c.querySelector('.s-du-an__roll')) { io.observe(c); } });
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
