/* Case Vincom · K3 Cách tiếp cận. Chỉ chạy trong [data-section="vincom-tiep-can"].
   Tab 3 luồng Make.com ở mảng ④ Social automation: bấm hoặc phím ← → / Home / End. Không có hiệu ứng chuyển động. */
(function () {
  var r = document.querySelector('[data-section="vincom-tiep-can"]');
  if (!r) return;
  r.querySelectorAll('.s-vincom-tiep-can__flow').forEach(function (f) {
    var bs = [].slice.call(f.querySelectorAll('[role="tab"]')), ps = f.querySelectorAll('.s-vincom-tiep-can__flow__shot');
    function go(i, focus) {
      bs.forEach(function (b, j) { b.setAttribute('aria-selected', j === i ? 'true' : 'false'); b.tabIndex = j === i ? 0 : -1; });
      ps.forEach(function (p) { p.hidden = p.getAttribute('data-flow') !== String(i); });
      if (focus) bs[i].focus();
    }
    bs.forEach(function (b, i) {
      var id = 's-vincom-tiep-can-flow-' + i; b.id = id; ps[i].setAttribute('role', 'tabpanel'); ps[i].setAttribute('aria-labelledby', id);
      b.addEventListener('click', function () { go(i); });
      b.addEventListener('keydown', function (e) {
        var k = e.key, n = bs.length, t = k === 'ArrowRight' ? (i + 1) % n : k === 'ArrowLeft' ? (i - 1 + n) % n : k === 'Home' ? 0 : k === 'End' ? n - 1 : -1;
        if (t < 0) return; e.preventDefault(); go(t, true);
      });
    });
    go(0);
  });
})();
