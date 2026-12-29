/* =========================================================
   00-core.js · Song ngữ VI/EN (D10)
   - Mặc định tiếng Anh (Ngọc đổi 29/12; trước đó mặc định tiếng Việt). Lựa chọn lưu ở localStorage key "pf_lang"; tham số ?lang=vi|en ghi đè.
   - Phần tử có data-vi / data-en: chữ thường dùng textContent; thêm data-i18n-html nếu chữ có định dạng.
   - Thiếu bản EN (data-en rỗng) thì giữ bản VI, gắn lang="vi" cho phần tử đó. Không tự dịch.
   - Thuộc tính: data-i18n-attr="aria-label,href" + data-vi-{attr} / data-en-{attr}.
   - Nút đổi ngôn ngữ: [data-lang-btn="vi|en"], aria-pressed tự cập nhật.
   - Phát sự kiện "pf:lang" để section cập nhật nếu cần.
   ========================================================= */
(function () {
  'use strict';
  var KEY = 'pf_lang';
  var LANGS = ['vi', 'en'];
  var DEF = 'en';

  function store(lang) { try { localStorage.setItem(KEY, lang); } catch (e) { /* chế độ riêng tư */ } }
  function stored() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }

  function initialLang() {
    var q = new URLSearchParams(location.search).get('lang');
    if (q && LANGS.indexOf(q) > -1) { store(q); return q; }
    var s = stored();
    return s && LANGS.indexOf(s) > -1 ? s : DEF;
  }

  function apply(lang) {
    document.documentElement.lang = lang;

    document.querySelectorAll('[data-vi]').forEach(function (el) {
      var en = el.getAttribute('data-en');
      var useEn = lang === 'en' && en;
      var val = useEn ? en : el.getAttribute('data-vi');
      if (el.hasAttribute('data-i18n-html')) { el.innerHTML = val; } else { el.textContent = val; }
      if (lang === 'en' && !useEn) { el.setAttribute('lang', 'vi'); } else { el.removeAttribute('lang'); }
    });

    document.querySelectorAll('[data-i18n-attr]').forEach(function (el) {
      el.getAttribute('data-i18n-attr').split(',').forEach(function (a) {
        a = a.trim();
        var en = el.getAttribute('data-en-' + a);
        var vi = el.getAttribute('data-vi-' + a);
        var val = lang === 'en' && en ? en : vi;
        if (val !== null) { el.setAttribute(a, val); }
      });
    });

    document.querySelectorAll('[data-lang-btn]').forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.getAttribute('data-lang-btn') === lang));
    });

    document.dispatchEvent(new CustomEvent('pf:lang', { detail: { lang: lang } }));
  }

  function setLang(lang) {
    if (LANGS.indexOf(lang) < 0) { return; }
    store(lang);
    apply(lang);
    try {
      var u = new URL(location.href);
      if (lang !== DEF) { u.searchParams.set('lang', lang); } else { u.searchParams.delete('lang'); }
      history.replaceState(null, '', u.toString());
    } catch (e) { /* file:// cũ */ }
  }

  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-lang-btn]');
    if (!b) { return; }
    e.preventDefault();
    setLang(b.getAttribute('data-lang-btn'));
  });

  window.PF = { setLang: setLang, lang: function () { return document.documentElement.lang; } };
  apply(initialLang());
})();
