/* Case 3 AI · K4 Đầu ra (dải ảnh + hộp thoại chép từ Vincom). Chỉ chạy trong [data-section="case3-dau-ra"].
   2 dải ảnh cùng cỡ: nút ‹ › cuộn một trang dải; bấm ảnh mở bản đầy đủ trong hộp thoại (Esc hoặc × để đóng, trả focus về ảnh).
   Cuộn mượt tắt khi bật giảm chuyển động. */
(function () {
  var r = document.querySelector('[data-section="case3-dau-ra"]');
  if (!r) return;
  var still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  r.querySelectorAll('.s-case3-dau-ra__strip').forEach(function (st) {
    var l = st.querySelector('.s-case3-dau-ra__strip__l'), bs = st.querySelectorAll('.s-case3-dau-ra__arr button');
    function upd() { if (!bs.length) return; bs[0].disabled = l.scrollLeft < 4; bs[1].disabled = l.scrollLeft + l.clientWidth >= l.scrollWidth - 4; }
    bs.forEach(function (b) {
      b.addEventListener('click', function () {
        l.scrollBy({ left: (b.getAttribute('data-d') > 0 ? 1 : -1) * l.clientWidth, behavior: still ? 'auto' : 'smooth' });
      });
    });
    l.addEventListener('scroll', upd, { passive: true }); window.addEventListener('resize', upd); upd();
  });
  var d = r.querySelector('.s-case3-dau-ra__lb');
  if (!d || !d.showModal) return;
  var im = d.querySelector('.s-case3-dau-ra__lb__img'), cap = d.querySelector('.s-case3-dau-ra__lb__cap'), last;
  r.addEventListener('click', function (e) {
    var b = e.target.closest('.s-case3-dau-ra__z'); if (!b) return;
    var s = b.querySelector('img'); last = b; im.src = s.currentSrc || s.src; im.alt = s.alt; cap.textContent = s.alt; d.showModal();
  });
  d.querySelector('.s-case3-dau-ra__lb__x').addEventListener('click', function () { d.close(); });
  d.addEventListener('click', function (e) { if (e.target === d) d.close(); });
  d.addEventListener('close', function () { if (last) last.focus(); });
})();

/* Case 3 AI · K4 demo tương tác: iframe srcdoc (3 module 1AI · AI Readiness · ICP Scoring).
   Chép @font-face của trang vào iframe, tự đổi chiều cao theo nội dung, nhận sự kiện case3:demo từ K3 để mở module.
   Cuộn mượt tắt khi bật giảm chuyển động. Thiếu JS: dải "Ảnh từ dự án thật" bên dưới vẫn hiển thị. */
(function () {
  var r = document.querySelector('[data-section="case3-dau-ra"]');
  var f = r && r.querySelector('.s-case3-demo__f');
  if (!f) return;
  var still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  function fonts() {
    var css = '';
    for (var i = 0; i < document.styleSheets.length; i++) {
      var x; try { x = document.styleSheets[i].cssRules; } catch (e) { continue; }
      for (var j = 0; j < x.length; j++) if (x[j].type === 5) css += x[j].cssText + '\n';
    }
    return css;
  }
  function inject() {
    try {
      var d = f.contentDocument; if (!d || !d.head || d.getElementById('pf-fonts')) return;
      var st = d.createElement('style'); st.id = 'pf-fonts'; st.textContent = fonts(); d.head.appendChild(st);
    } catch (e) {}
  }
  function to(off) {
    var y = f.getBoundingClientRect().top + window.scrollY + (off || 0) - 80;
    window.scrollTo({ top: y, behavior: still ? 'auto' : 'smooth' });
  }
  f.addEventListener('load', inject);
  if (f.contentDocument && f.contentDocument.readyState === 'complete') inject();
  window.addEventListener('message', function (ev) {
    if (ev.source !== f.contentWindow || !ev.data) return;
    if (ev.data.type === 'marketing-lab-height' && ev.data.height > 200) f.style.height = Math.ceil(ev.data.height) + 'px';
    if (ev.data.type === 'marketing-lab-scroll') to(ev.data.offset);
  });
  document.addEventListener('case3:demo', function (e) {
    var d = e.detail || {};
    try { f.contentWindow.postMessage({ type: 'marketing-lab-station', station: d.station, open: d.open || undefined }, '*'); } catch (x) {}
    to(0);
  });
})();
