/* Case 4 · Cách tiếp cận. Chỉ chạy trong [data-section="case4-tiep-can"].
   Nút "Xem mẫu ↓": phát sự kiện case4:sample {k} để K4 (case4-dau-ra) mở đúng tab.
   Hiệu ứng chính, một lần khi cuộn tới: đường kẻ ma trận vẽ từ trái sang, chữ hiện theo hàng.
   Bỏ qua khi ?fx=0, thiếu IntersectionObserver hoặc bật giảm chuyển động: nội dung hiện sẵn. */
(function () {
  var r = document.querySelector('[data-section="case4-tiep-can"]');
  if (!r) return;
  r.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-go]'); if (!b || !r.contains(b)) return;
    document.dispatchEvent(new CustomEvent('case4:sample', { detail: { k: b.getAttribute('data-go') } }));
  });
  var w = r.querySelector('[data-fx-target]');
  if (!w || /[?&]fx=0(&|$)/.test(location.search) || !('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  w.classList.add('is-fx');
  var io = new IntersectionObserver(function (e) {
    if (!e[0].isIntersecting) return;
    io.disconnect();
    requestAnimationFrame(function () { w.setAttribute('data-anim', 'run'); setTimeout(function () { w.setAttribute('data-anim', 'done'); }, 1800); });
  }, { rootMargin: '0px 0px -15% 0px' });
  io.observe(w);
})();
