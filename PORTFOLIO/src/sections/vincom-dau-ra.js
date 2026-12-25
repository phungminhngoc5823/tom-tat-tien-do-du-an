/* Case Vincom · K4 Đầu ra. Chỉ chạy trong [data-section="vincom-dau-ra"].
   2 dải ảnh cùng cỡ: nút ‹ › cuộn một trang dải; bấm ảnh mở bản đầy đủ trong hộp thoại (Esc hoặc × để đóng, trả focus về ảnh).
   Cuộn mượt tắt khi bật giảm chuyển động. */
(function () {
  var r = document.querySelector('[data-section="vincom-dau-ra"]');
  if (!r) return;
  var still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  r.querySelectorAll('.s-vincom-dau-ra__strip').forEach(function (st) {
    var l = st.querySelector('.s-vincom-dau-ra__strip__l'), bs = st.querySelectorAll('.s-vincom-dau-ra__arr button');
    function upd() { if (!bs.length) return; bs[0].disabled = l.scrollLeft < 4; bs[1].disabled = l.scrollLeft + l.clientWidth >= l.scrollWidth - 4; }
    bs.forEach(function (b) {
      b.addEventListener('click', function () {
        l.scrollBy({ left: (b.getAttribute('data-d') > 0 ? 1 : -1) * l.clientWidth, behavior: still ? 'auto' : 'smooth' });
      });
    });
    l.addEventListener('scroll', upd, { passive: true }); window.addEventListener('resize', upd); upd();
  });
  var d = r.querySelector('.s-vincom-dau-ra__lb');
  if (!d || !d.showModal) return;
  var im = d.querySelector('.s-vincom-dau-ra__lb__img'), cap = d.querySelector('.s-vincom-dau-ra__lb__cap'), last;
  r.addEventListener('click', function (e) {
    var b = e.target.closest('.s-vincom-dau-ra__z'); if (!b) return;
    var s = b.querySelector('img'); last = b; im.src = s.currentSrc || s.src; im.alt = s.alt; cap.textContent = s.alt; d.showModal();
  });
  d.querySelector('.s-vincom-dau-ra__lb__x').addEventListener('click', function () { d.close(); });
  d.addEventListener('click', function (e) { if (e.target === d) d.close(); });
  d.addEventListener('close', function () { if (last) last.focus(); });
})();
