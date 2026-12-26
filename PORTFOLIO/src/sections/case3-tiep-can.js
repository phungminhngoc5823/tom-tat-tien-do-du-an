/* Case 3 AI · K3 Cách tiếp cận. Chỉ chạy trong [data-section="case3-tiep-can"].
   Tab 3 demo (WAI-ARIA, phím ← → Home End). Nút "Mở demo ↓" và "Xem báo cáo mẫu" gửi sự kiện case3:demo
   để K4 mở đúng module trong demo và cuộn tới. */
(function () {
  var r = document.querySelector('[data-section="case3-tiep-can"]');
  if (!r) return;
  var bs = [].slice.call(r.querySelectorAll('[role="tab"]')), ps = r.querySelectorAll('[role="tabpanel"]');
  function go(i, f) {
    bs.forEach(function (b, j) { b.setAttribute('aria-selected', j === i ? 'true' : 'false'); b.tabIndex = j === i ? 0 : -1; });
    ps.forEach(function (p, j) { p.hidden = j !== i; });
    if (f) bs[i].focus();
  }
  bs.forEach(function (b, i) {
    b.addEventListener('click', function () { go(i); });
    b.addEventListener('keydown', function (e) {
      var n = bs.length, t = e.key === 'ArrowRight' ? (i + 1) % n : e.key === 'ArrowLeft' ? (i - 1 + n) % n : e.key === 'Home' ? 0 : e.key === 'End' ? n - 1 : -1;
      if (t < 0) return; e.preventDefault(); go(t, true);
    });
  });
  if (bs.length) go(0);
  r.addEventListener('click', function (e) {
    var b = e.target.closest('[data-station], [data-lb="ar-report"]'); if (!b) return;
    var st = b.getAttribute('data-station') || 'readiness';
    document.dispatchEvent(new CustomEvent('case3:demo', { detail: { station: st, open: b.hasAttribute('data-lb') ? 'report' : '' } }));
  });
})();
