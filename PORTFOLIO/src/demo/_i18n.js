/* Lớp dịch VI → EN dùng chung cho các demo chạy trong iframe srcdoc (29/12).
   - Từ điển: window.I18N = [[vi, en], ...] do tools/build_*_demo.py chèn từ src/demo/<demo>/en.tsv.
   - Ngôn ngữ lấy từ trang cha (documentElement.lang) và nghe sự kiện "pf:lang" của trang cha.
   - Dịch text node, thuộc tính (aria-label, alt, title, placeholder) và giá trị textarea; giữ bản gốc để đổi lại VI.
   - MutationObserver dịch phần JS của demo vẽ thêm. Khớp nguyên văn (gộp khoảng trắng); "{n}" thay cho số. */
(function () {
  var M = {}, N = {}, RX = /\d+(?:[.,]\d+)*/g, ATTR = ['aria-label', 'alt', 'title', 'placeholder'];
  function norm(s) { return s.replace(/\s+/g, ' ').trim(); }
  (window.I18N || []).forEach(function (p) {
    var k = norm(p[0]), e = p[1].replace(/\\n/g, '\n');
    if (k.indexOf('{n}') > -1) N[k] = e; else M[k] = e;
  });
  function par() { try { return window.parent.document; } catch (e) { return null; } }
  var P = par(), cur = (P && P.documentElement.lang) || 'vi';

  function tr(s) {
    var k = norm(s); if (!k) return null;
    var e = Object.prototype.hasOwnProperty.call(M, k) ? M[k] : null;
    if (e === null) {
      var nums = k.match(RX);
      if (nums) { var kn = k.replace(RX, '{n}'); if (Object.prototype.hasOwnProperty.call(N, kn)) { var i = 0; e = N[kn].replace(/\{n\}/g, function () { return nums[i++]; }); } }
    }
    if (e === null) return null;
    var lead = s.match(/^\s*/)[0], tail = s.match(/\s*$/)[0];
    return lead + e + tail;
  }
  function pick(o) { return cur === 'en' && o.en !== null ? o.en : o.vi; }

  function text(n) {
    var o = n.__i18n;
    if (!o || (n.nodeValue !== o.vi && n.nodeValue !== o.en)) { o = n.__i18n = { vi: n.nodeValue, en: tr(n.nodeValue) }; }
    var w = pick(o); if (n.nodeValue !== w) n.nodeValue = w;
  }
  function attr(el, a) {
    var v = el.getAttribute(a); if (v === null) return;
    var s = el.__i18na || (el.__i18na = {}), o = s[a];
    if (!o || (v !== o.vi && v !== o.en)) { o = s[a] = { vi: v, en: tr(v) }; }
    var w = pick(o); if (v !== w) el.setAttribute(a, w);
  }
  function val(el) {
    var v = el.value, o = el.__i18nv;
    if (!o || (v !== o.vi && v !== o.en)) { o = el.__i18nv = { vi: v, en: tr(v) }; }
    var w = pick(o); if (v !== w) el.value = w;
  }
  function el(e) {
    ATTR.forEach(function (a) { if (e.hasAttribute(a)) attr(e, a); });
    if (e.tagName === 'TEXTAREA') val(e);
  }
  function run(root) {
    if (!root) return;
    if (root.nodeType === 3) { text(root); return; }
    if (root.nodeType !== 1 || /^(SCRIPT|STYLE)$/.test(root.tagName)) return;
    el(root);
    root.querySelectorAll('[aria-label],[alt],[title],[placeholder],textarea').forEach(el);
    var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, { acceptNode: function (n) { return n.parentNode && /^(SCRIPT|STYLE)$/.test(n.parentNode.nodeName) ? 2 : 1; } }), n;
    while ((n = w.nextNode())) text(n);
  }
  function setLang(l) {
    cur = l === 'en' ? 'en' : 'vi';
    document.documentElement.lang = cur;
    run(document.body);
    var t = document.querySelector('title'); if (t) run(t);
  }
  new MutationObserver(function (ms) {
    ms.forEach(function (m) {
      if (m.type === 'characterData') text(m.target);
      else if (m.type === 'attributes') attr(m.target, m.attributeName);
      else m.addedNodes.forEach(run);
    });
  }).observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ATTR });
  if (P) P.addEventListener('pf:lang', function (e) { setLang(e.detail && e.detail.lang); });
  window.I18N_T = function (s) { return cur === 'en' ? (tr(s) || s) : s; };
  setLang(cur);
})();
