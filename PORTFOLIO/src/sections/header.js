/* S0 · Header: bóng khi cuộn, ngăn kéo menu (mobile/tablet), đánh dấu section đang xem. Chỉ chạy trong [data-section="header"]. */
(function () {
  'use strict';
  var root = document.querySelector('[data-section="header"]');
  if (!root) { return; }
  var btn = root.querySelector('.s-header__menu-btn');
  var drawer = root.querySelector('#s-header-drawer');
  var mq = window.matchMedia('(min-width: 1024px)');

  // Bóng + viền khi cuộn
  function onScroll() { root.classList.toggle('is-scrolled', window.scrollY > 4); }
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  // Ngăn kéo menu
  function label(open) {
    var key = open ? 'Đóng menu' : 'Mở menu';
    btn.setAttribute('data-vi-aria-label', key);
    btn.setAttribute('aria-label', key);
  }
  function setOpen(open, returnFocus) {
    btn.setAttribute('aria-expanded', String(open));
    drawer.hidden = !open;
    label(open);
    if (open) {
      var first = drawer.querySelector('a');
      if (first) { first.focus(); }
    } else if (returnFocus) {
      btn.focus();
    }
  }
  btn.addEventListener('click', function () { setOpen(btn.getAttribute('aria-expanded') !== 'true'); });
  drawer.addEventListener('click', function (e) { if (e.target.closest('a')) { setOpen(false); } });
  root.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && btn.getAttribute('aria-expanded') === 'true') { setOpen(false, true); }
  });
  mq.addEventListener('change', function (e) { if (e.matches) { setOpen(false); } });

  // Đánh dấu section đang xem
  var links = Array.prototype.slice.call(root.querySelectorAll('a[href^="#"]')).filter(function (a) { return a.getAttribute('href').length > 1 && a.getAttribute('href') !== '#top' && a.getAttribute('href') !== '#main'; });
  var targets = {};
  links.forEach(function (a) {
    var id = a.getAttribute('href').slice(1);
    var t = document.getElementById(id);
    if (t) { targets[id] = t; }
  });
  if (!('IntersectionObserver' in window) || !Object.keys(targets).length) { return; }
  var visible = {};
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) { visible[en.target.id] = en.isIntersecting ? en.intersectionRatio : 0; });
    var best = null, max = 0;
    Object.keys(visible).forEach(function (id) { if (visible[id] > max) { max = visible[id]; best = id; } });
    links.forEach(function (a) {
      if (best && a.getAttribute('href') === '#' + best) { a.setAttribute('aria-current', 'location'); } else { a.removeAttribute('aria-current'); }
    });
  }, { rootMargin: '-' + (parseInt(getComputedStyle(document.documentElement).getPropertyValue('--header-h'), 10) || 72) + 'px 0px -45% 0px', threshold: [0, 0.25, 0.5, 0.75, 1] });
  Object.keys(targets).forEach(function (id) { io.observe(targets[id]); });
})();
