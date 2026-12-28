/* Demo Social automation (case Vincom · K3 ④). 3 bước: order → nội dung 3 kênh → đăng tải & sau đăng.
   Gửi chiều cao cho trang cha (vincom-auto-height), gọi trang cha mở ảnh luồng Make.com thật (vincom-auto-flow). */
var $ = function (id) { return document.getElementById(id); };
var still = matchMedia('(prefers-reduced-motion: reduce)').matches;
var step = 0, reached = 0, ch = 'facebook', timers = [];
function esc(x) { return String(x).replace(/[&<>"']/g, function (m) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#039;' }[m]; }); }
function report() { if (window.parent !== window) window.parent.postMessage({ type: 'vincom-auto-height', height: Math.ceil(document.querySelector('.ax').getBoundingClientRect().height) + 8 }, '*'); }
function clear() { timers.forEach(clearTimeout); timers = []; }
function later(fn, ms) { timers.push(setTimeout(fn, ms)); }

$('fB').value = D.order.content;
$('fK').value = D.order.topComment;
$('cmT').textContent = D.order.topComment;

/* đối tượng gửi: BQL thì ẩn ô tenant (order mẫu là của tenant) */
document.querySelectorAll('[data-sender]').forEach(function (b) {
  b.addEventListener('click', function () {
    document.querySelectorAll('[data-sender]').forEach(function (x) { x.setAttribute('aria-checked', x === b ? 'true' : 'false'); });
    $('fdTenant').hidden = b.dataset.sender === 'bql';
    report();
  });
});

function go(n, fromBtn) {
  clear();
  step = n; reached = Math.max(reached, n);
  [0, 1, 2].forEach(function (i) { $('p' + i).hidden = i !== n; });
  document.querySelectorAll('.ax-steps button').forEach(function (b, i) {
    b.disabled = i > reached;
    b.classList.toggle('done', i < reached && i !== n);
    if (i === n) b.setAttribute('aria-current', 'step'); else b.removeAttribute('aria-current');
  });
  if (n === 2) run();
  report();
  if (fromBtn && window.parent !== window) window.parent.postMessage({ type: 'vincom-auto-scroll' }, '*');
}
document.querySelectorAll('[data-go]').forEach(function (b) { b.addEventListener('click', function () { go(+b.dataset.go, true); }); });

/* bước 2 */
function render() {
  var o = D.outputs, el = $('chO'), img = '<img class="post__img" src="' + document.querySelector('.md img').src + '" alt="" width="480" height="480">';
  document.querySelectorAll('.ch__tabs [role=tab]').forEach(function (t) {
    var on = t.dataset.ch === ch; t.setAttribute('aria-selected', on ? 'true' : 'false'); t.tabIndex = on ? 0 : -1;
    if (on) el.setAttribute('aria-labelledby', t.id);
  });
  if (ch === 'zalo') {
    var z = o.zalo;
    el.innerHTML = '<div class="zf zf--t"><span>Tiêu đề</span><p>' + esc(z.title) + '</p></div><div class="zf"><span>Mô tả ngắn</span><p>' + esc(z.excerpt) + '</p></div><div class="zf"><span>Nội dung · phần 1</span><p>' + esc(z.part1) + '</p></div><div class="zf"><span>Nội dung · phần 2</span><p>' + esc(z.part2) + '</p></div>';
  } else {
    var who = ch === 'facebook' ? ['Vincom Mega Mall Times City', 'Fanpage TTTM · bài ảnh'] : ['Vincom Mega Mall Times City', 'TikTok · caption'];
    el.innerHTML = '<div class="post__h"><span class="post__av" aria-hidden="true">VC</span><div><b>' + who[0] + '</b><span>' + who[1] + '</span></div></div><div class="post__t">' + esc(o[ch]) + '</div>' + img;
  }
  el.scrollTop = 0;
  report();
}
var tabs = [].slice.call(document.querySelectorAll('.ch__tabs [role=tab]'));
tabs.forEach(function (t, i) {
  t.addEventListener('click', function () { ch = t.dataset.ch; render(); });
  t.addEventListener('keydown', function (e) {
    var n = tabs.length, k = e.key, j = k === 'ArrowRight' ? (i + 1) % n : k === 'ArrowLeft' ? (i - 1 + n) % n : k === 'Home' ? 0 : k === 'End' ? n - 1 : -1;
    if (j < 0) return; e.preventDefault(); ch = tabs[j].dataset.ch; render(); tabs[j].focus();
  });
});
$('gen').addEventListener('click', function () {
  ch = 'facebook'; go(1, true);
  if (still) { $('ld').hidden = true; $('ch').hidden = false; render(); return; }
  $('ch').hidden = true; $('ld').hidden = false; report();
  later(function () { $('ld').hidden = true; $('ch').hidden = false; render(); }, 1100);
});

/* bước 3: 6 bước lần lượt chuyển sang ✓ */
function run() {
  var ls = [].slice.call(document.querySelectorAll('#pl li'));
  ls.forEach(function (l) { l.classList.remove('ok', 'on'); });
  if (still) { ls.forEach(function (l) { l.classList.add('ok'); }); return; }
  ls.forEach(function (l, i) {
    later(function () { l.classList.add('on'); }, 250 + i * 420);
    later(function () { l.classList.remove('on'); l.classList.add('ok'); }, 250 + i * 420 + 380);
  });
}
document.querySelectorAll('.fl__b').forEach(function (b) {
  b.addEventListener('click', function () { if (window.parent !== window) window.parent.postMessage({ type: 'vincom-auto-flow', flow: +b.dataset.flow }, '*'); });
});
$('again').addEventListener('click', function () { reached = 0; go(0, true); });

window.addEventListener('resize', report);
if (window.ResizeObserver) new ResizeObserver(report).observe(document.querySelector('.ax'));
go(0);
