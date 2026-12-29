/* S4 · Cách làm (A4, Ngọc chọn 18/12). Chỉ chạy trong [data-section="cach-lam"].
   Vẽ đường nối giữa các thẻ bước theo vị trí thật (vẽ lại khi đổi cỡ màn hình).
   Hiệu ứng chính duy nhất, chạy một lần khi cuộn tới: 5 thẻ sáng lần lượt, chấm chạy dọc đường nối rồi theo vòng lặp về 01.
   Không chạy khi bật giảm chuyển động, ?fx=0 hoặc thiếu IntersectionObserver: vẽ sẵn đường nối, thẻ 05 giữ viền chữ ký. */
(function () {

(function(){ var r = document.querySelector('.s-cach-lam'); if (!r) return; var n = r.querySelectorAll('.s-cach-lam__step'); var last = n[n.length - 1];
  function rest(){ if (r.getAttribute('data-anim') !== 'run') last.classList.add('is-sig'); else last.classList.remove('is-sig'); }
  rest(); new MutationObserver(rest).observe(r, { attributes: true, attributeFilter: ['data-anim', 'class'] }); })();

var S4W = (function(){
  function orth(p, r){ r = r || 12; var d = 'M' + p[0][0] + ' ' + p[0][1];
    for (var i = 1; i < p.length - 1; i++) { var a = p[i-1], b = p[i], c = p[i+1];
      var l1 = Math.hypot(b[0]-a[0], b[1]-a[1]), l2 = Math.hypot(c[0]-b[0], c[1]-b[1]); var rr = Math.min(r, l1/2, l2/2);
      var u1 = [(b[0]-a[0])/l1, (b[1]-a[1])/l1], u2 = [(c[0]-b[0])/l2, (c[1]-b[1])/l2];
      d += ' L' + (b[0]-u1[0]*rr) + ' ' + (b[1]-u1[1]*rr) + ' Q' + b[0] + ' ' + b[1] + ' ' + (b[0]+u2[0]*rr) + ' ' + (b[1]+u2[1]*rr); }
    var z = p[p.length-1]; return d + ' L' + z[0] + ' ' + z[1]; }
  function box(el, host){ var a = el.getBoundingClientRect(), h = host.getBoundingClientRect();
    return { l: a.left-h.left, t: a.top-h.top, r: a.right-h.left, b: a.bottom-h.top, cx: (a.left+a.right)/2-h.left, cy: (a.top+a.bottom)/2-h.top, w: a.width, h: a.height }; }
  function fx(){ return !(/[?&]fx=0(&|$)/.test(location.search) || !('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches); }
  function travel(dot, d, ms){ dot.style.offsetPath = "path('" + d + "')"; dot.style.opacity = 1;
    return dot.animate([{ offsetDistance: '0%' }, { offsetDistance: '100%' }], { duration: ms, easing: 'cubic-bezier(.45,0,.2,1)', fill: 'forwards' }).finished; }
  var wait = function(ms){ return new Promise(function(r){ setTimeout(r, ms); }); };
  return { orth: orth, box: box, fx: fx, travel: travel, wait: wait };
})();

(function(){
  var root = document.querySelector('[data-section="cach-lam"]'); if (!root) return;
  var body = root.querySelector('.s-cach-lam__body'), g = root.querySelector('.s-cach-lam__wires'), dot = root.querySelector('.wire-dot');
  var nodes = [].slice.call(root.querySelectorAll('.s-cach-lam__step')), pill = root.querySelector('.s-cach-lam__cursor'), badge = root.querySelector('.s-cach-lam__loop');
  var segs = [], loop = '';
  function draw(){
    var b = nodes.map(function(n){ return S4W.box(n, body); }), W = body.clientWidth, one = b[1].t > b[0].b - 1 && Math.abs(b[1].l - b[0].l) < 2, Y = 23;
    segs = [];
    for (var i = 0; i < 4; i++) { var a = b[i], c = b[i+1], p;
      if (one) p = [[a.l + 23, a.b], [c.l + 23, c.t]];
      else if (Math.abs(a.t - c.t) < 2) p = [[a.r, a.t + Y], [c.l, c.t + Y]];
      else { var gy = (Math.max(b[0].b, b[1].b, b[2].b) + c.t) / 2; p = [[a.cx, a.b], [a.cx, gy], [c.cx, gy], [c.cx, c.t]]; }
      segs.push(S4W.orth(p)); }
    var L = b[4], F = b[0], lp;
    if (one) { lp = [[L.l + 23, L.b], [L.l + 23, L.b + 18], [-24 + L.l + 4, L.b + 18], [-24 + F.l + 4, F.t + Y], [F.l, F.t + Y]]; badge.style.left = (F.l - 20) + 'px'; badge.style.top = ((F.t + L.b) / 2) + 'px'; }
    else { var xr = W - 34, yt = 30; lp = [[L.r, L.t + Y], [xr, L.t + Y], [xr, yt], [F.cx, yt], [F.cx, F.t]]; badge.style.left = xr + 'px'; badge.style.top = ((L.t + Y + yt) / 2 + 40) + 'px'; }
    loop = S4W.orth(lp, 16);
    g.innerHTML = segs.map(function(d){ return '<path class="wire" d="' + d + '"/>'; }).join('') + '<path class="wire wire--loop" d="' + loop + '"/>';
  }
  function pillTo(i){ var r = S4W.box(nodes[i], body); pill.style.left = Math.max(8, r.r - pill.offsetWidth + 10) + 'px'; pill.style.top = (r.t - 15) + 'px'; }
  draw(); pillTo(4); addEventListener('resize', function(){ draw(); pillTo(cur); });
  var cur = 4;
  return;  // 29/12 · Gói A ② (ref Lula Sites R19-3): tắt hiệu ứng chấm chạy; đường nối vẽ sẵn, 5 thẻ hiện sẵn. Hiệu ứng chính mới: câu dẫn sáng dần theo cuộn (cuối file).
  if (!S4W.fx()) return;
  root.classList.add('is-fx'); nodes.forEach(function(n){ n.classList.add('is-dim'); }); pill.style.opacity = 0;
  var io = new IntersectionObserver(async function(e){ if (!e[0].isIntersecting) return; io.disconnect(); root.setAttribute('data-anim', 'run');
    pill.style.opacity = 1;
    for (var i = 0; i < 5; i++) { cur = i; nodes[i].classList.remove('is-dim'); nodes[i].classList.add('is-active'); pillTo(i); await S4W.wait(450);
      if (i < 4) await S4W.travel(dot, segs[i], 420); nodes[i].classList.remove('is-active'); }
    await S4W.travel(dot, loop, 900); dot.style.opacity = 0; cur = 4; pillTo(4);
    root.setAttribute('data-anim', 'done'); }, { threshold: .3 });
  io.observe(body);
})();

})();

/* 29/12 · Gói A ② (ref Lula Sites R19-3): câu dẫn S4 sáng dần từng từ theo tiến độ cuộn (xám nhạt → mực), chạy cả hai chiều cuộn.
   Tách từ theo dấu cách thường (cụm nối NBSP giữ nguyên một khối). Tách lại khi đổi ngôn ngữ (00-core.js thay chữ rồi phát "pf:lang").
   Không chạy khi bật giảm chuyển động, ?fx=0: câu hiện đủ màu như cũ. */
(function () {
  var root = document.querySelector('[data-section="cach-lam"]'); if (!root) { return; }
  var el = root.querySelector('.s-cach-lam__sub'); if (!el) { return; }
  if (/[?&]fx=0(&|$)/.test(location.search) || matchMedia('(prefers-reduced-motion: reduce)').matches) { return; }
  var words = [], lit = -1, ticking = false;
  function esc(t) { return t.replace(/&/g, '&amp;').replace(/</g, '&lt;'); }
  function split() {
    var t = el.textContent.replace(/[ \t\n]+/g, ' ').trim();
    el.innerHTML = t.split(' ').map(function (w) { return '<span class="s-cach-lam__w">' + esc(w) + '</span>'; }).join(' ');
    words = [].slice.call(el.querySelectorAll('.s-cach-lam__w')); lit = -1; el.classList.add('is-split'); paint();
  }
  function paint() {
    ticking = false;
    var r = el.getBoundingClientRect(), vh = window.innerHeight || 800;
    var p = (vh * 0.9 - r.top) / (vh * 0.34);  // sáng từ khi câu chạm 90% màn, sáng đủ khi lên tới ~56% (trước giữa màn) p = p < 0 ? 0 : p > 1 ? 1 : p;
    var n = Math.round(p * words.length); if (n === lit) { return; } lit = n;
    words.forEach(function (w, i) { w.classList.toggle('is-on', i < n); });
  }
  function onScroll() { if (!ticking) { ticking = true; requestAnimationFrame(paint); } }
  split();
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  document.addEventListener('pf:lang', function () { setTimeout(split, 0); });
})();
