/* S5 · Năng lực (D2, Ngọc chốt 19/12). Chỉ chạy trong [data-section="nang-luc"].
   1) Hiệu ứng chính, một lần: chấm nở lần lượt từng hàng khi bảng vào khung nhìn.
      Bỏ qua khi ?fx=0, thiếu IntersectionObserver hoặc bật giảm chuyển động (chấm hiện sẵn).
   2) Soi theo thao tác (≥ 1200): rê vào hàng → hàng tô màu nhóm; rê/focus đầu cột dự án hoặc ô chấm → cột sáng,
      các năng lực dự án đó chứng minh hiện rõ, phần còn lại mờ. Không đổi nội dung, chỉ đổi độ nhấn. */
(function () {
  var r = document.querySelector('[data-section="nang-luc"]');
  if (!r) return;
  var tb = r.querySelector('.s-nang-luc__table');

  var noFx = /[?&]fx=0(&|$)/.test(location.search) || !('IntersectionObserver' in window) ||
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!noFx) {
    r.classList.add('is-fx');
    var io = new IntersectionObserver(function (e) {
      if (!e[0].isIntersecting) return;
      io.disconnect();
      r.setAttribute('data-anim', 'run');
      setTimeout(function () { r.setAttribute('data-anim', 'done'); }, 1100);
    }, { threshold: 0.35 });
    io.observe(tb);
  }

  var wide = window.matchMedia('(min-width: 1200px)');
  function clear() {
    r.removeAttribute('data-hl');
    r.querySelectorAll('.is-on, .is-col').forEach(function (el) { el.classList.remove('is-on', 'is-col'); });
  }
  function row(tr) { if (!wide.matches) return; clear(); r.setAttribute('data-hl', 'row'); tr.classList.add('is-on'); }
  function col(i) {
    if (!wide.matches) return;
    clear(); r.setAttribute('data-hl', 'col');
    r.querySelectorAll('[data-col="' + i + '"]').forEach(function (el) {
      el.classList.add('is-col');
      if (el.querySelector('.s-nang-luc__hit')) { el.classList.add('is-on'); el.parentNode.classList.add('is-on'); }
    });
  }
  r.querySelectorAll('.s-nang-luc__row').forEach(function (tr) {
    [tr.querySelector('.s-nang-luc__name'), tr.querySelector('.s-nang-luc__ex')].forEach(function (el) {
      el.addEventListener('mouseenter', function () { row(tr); });
    });
    tr.querySelectorAll('.s-nang-luc__cell').forEach(function (td) {
      td.addEventListener('mouseenter', function () { col(td.getAttribute('data-col')); });
    });
  });
  r.querySelectorAll('.s-nang-luc__pc').forEach(function (th) {
    var i = th.getAttribute('data-col'), a = th.querySelector('a');
    th.addEventListener('mouseenter', function () { col(i); });
    a.addEventListener('focus', function () { col(i); });
    a.addEventListener('blur', clear);
  });
  tb.addEventListener('mouseleave', clear);
})();
