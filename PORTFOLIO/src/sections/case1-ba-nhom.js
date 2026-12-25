/* Case 1 · Ba nhóm trang. Chỉ chạy trong [data-section="case1-ba-nhom"].
   1) Tab WAI-ARIA: bấm / ← → / Home / End đổi nhóm.
   2) Dải vuốt ≤ 767: chấm vị trí (aria-hidden) theo thẻ đang thấy.
   2b) Thẻ ★: nút mở ngăn "Bài toán → Cách định vị" dưới lưới (25/12, X1).
   3) Hiệu ứng chính, một lần khi cuộn tới: thẻ của nhóm đang mở hiện lần lượt.
      Bỏ qua khi ?fx=0, thiếu IntersectionObserver hoặc bật giảm chuyển động (mọi thứ nằm sẵn). */
(function () {
  var r = document.querySelector('[data-section="case1-ba-nhom"]');
  if (!r) return;
  var tabs = [].slice.call(r.querySelectorAll('[role="tab"]'));
  function sel(tab, focus) {
    tabs.forEach(function (x) {
      var on = x === tab;
      x.setAttribute('aria-selected', on ? 'true' : 'false');
      x.tabIndex = on ? 0 : -1;
      var p = document.getElementById(x.getAttribute('aria-controls'));
      if (on) p.removeAttribute('data-off'); else p.setAttribute('data-off', '');
    });
    if (focus) tab.focus();
  }
  tabs.forEach(function (tab, i) {
    tab.addEventListener('click', function () { sel(tab); });
    tab.addEventListener('keydown', function (e) {
      var k = e.key, j = k === 'ArrowRight' ? i + 1 : k === 'ArrowLeft' ? i - 1 : k === 'Home' ? 0 : k === 'End' ? tabs.length - 1 : null;
      if (j === null) return;
      e.preventDefault();
      sel(tabs[(j + tabs.length) % tabs.length], true);
    });
  });

  [].forEach.call(r.querySelectorAll('.s-case1-ba-nhom__grid'), function (g) {
    var n = g.children.length, d = document.createElement('div');
    d.className = 's-case1-ba-nhom__pager';
    d.setAttribute('aria-hidden', 'true');
    for (var i = 0; i < n; i++) d.appendChild(document.createElement('i'));
    d.firstChild.className = 'is-on';
    g.parentNode.insertBefore(d, g.nextSibling);
    g.addEventListener('scroll', function () {
      var w = g.children[0].getBoundingClientRect().width || 1, k = Math.min(Math.round(g.scrollLeft / w), n - 1);
      [].forEach.call(d.children, function (x, j) { x.className = j === k ? 'is-on' : ''; });
    }, { passive: true });
  });

  /* 25/12 · X1: nút ★ mở ngăn dưới lưới; mỗi tab chỉ 1 ngăn mở. ≤ 767: khi vuốt tới thẻ ★ khác mà đang có ngăn mở → ngăn đổi theo. */
  function showStar(pan, key, on) {
    [].forEach.call(pan.querySelectorAll('.s-case1-ba-nhom__card--star'), function (c) {
      var me = on && c.getAttribute('data-star') === key, b = c.querySelector('.s-case1-ba-nhom__more');
      c.classList.toggle('is-on', me); b.setAttribute('aria-expanded', me ? 'true' : 'false');
      document.getElementById(b.getAttribute('aria-controls')).hidden = !me;
    });
  }
  [].forEach.call(r.querySelectorAll('.s-case1-ba-nhom__more'), function (b) {
    b.addEventListener('click', function () {
      var c = b.closest('.s-case1-ba-nhom__card--star');
      showStar(b.closest('[role="tabpanel"]'), c.getAttribute('data-star'), b.getAttribute('aria-expanded') !== 'true');
    });
  });
  var mob = window.matchMedia('(max-width: 767px)');
  [].forEach.call(r.querySelectorAll('.s-case1-ba-nhom__grid'), function (g) {
    var t;
    g.addEventListener('scroll', function () {
      clearTimeout(t);
      t = setTimeout(function () {
        if (!mob.matches) return;
        var pan = g.closest('[role="tabpanel"]');
        if (!pan.querySelector('.s-case1-ba-nhom__card--star.is-on')) return;
        var w = g.children[0].getBoundingClientRect().width || 1, c = g.children[Math.min(Math.round(g.scrollLeft / w), g.children.length - 1)];
        if (c.classList.contains('s-case1-ba-nhom__card--star') && !c.classList.contains('is-on')) showStar(pan, c.getAttribute('data-star'), true);
      }, 160);
    }, { passive: true });
  });

  if (/[?&]fx=0(&|$)/.test(location.search) || !('IntersectionObserver' in window) ||
    window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var tg = r.querySelector('[data-fx-target]') || r;
  r.classList.add('is-fx');
  var io = new IntersectionObserver(function (e) {
    if (!e[0].isIntersecting) return;
    io.disconnect();
    r.setAttribute('data-anim', 'run');
    setTimeout(function () { r.setAttribute('data-anim', 'done'); }, 1600);
  }, { threshold: 0.2 });
  io.observe(tg);
})();
