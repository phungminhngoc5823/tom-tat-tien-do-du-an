/* Chạy trình duyệt cho tools/qa.py và tools/breaks.py (Playwright cài sẵn trong môi trường).
   node tools/browser-check.js <mode: qa|breaks> <file.html> <outdir> <widths csv> <langs csv> [compounds.txt]
   In JSON kết quả ra stdout. */
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

const [mode, file, outdir, widthsCsv, langsCsv, compFile] = process.argv.slice(2);
const widths = widthsCsv.split(',').map(Number);
const langs = langsCsv.split(',');
const url = 'file://' + path.resolve(file);
const compounds = compFile && fs.existsSync(compFile)
  ? fs.readFileSync(compFile, 'utf8').split('\n').map(s => s.trim()).filter(s => s && !s.startsWith('#') && s.includes(' '))
  : [];

function luminanceFns() {
  return `
  function parse(c){const m=c.match(/rgba?\\(([^)]+)\\)/);if(!m)return null;const p=m[1].split(',').map(x=>parseFloat(x));return {r:p[0],g:p[1],b:p[2],a:p.length>3?p[3]:1};}
  function lum(c){const f=v=>{v/=255;return v<=0.03928?v/12.92:Math.pow((v+0.055)/1.055,2.4)};return 0.2126*f(c.r)+0.7152*f(c.g)+0.0722*f(c.b);}
  function ratio(a,b){const x=lum(a),y=lum(b);return (Math.max(x,y)+0.05)/(Math.min(x,y)+0.05);}
  function bgOf(el){while(el&&el.nodeType===1){const c=parse(getComputedStyle(el).backgroundColor);if(c&&c.a>0.9)return c;el=el.parentElement;}return {r:255,g:255,b:255,a:1};}`;
}

async function qaPage(page, w, lang) {
  return page.evaluate(({ w, fns }) => {
    eval(fns);
    const r = { width: w };
    const doc = document.documentElement;
    r.overflowX = doc.scrollWidth - window.innerWidth;
    r.overflowEls = [];
    if (r.overflowX > 0) {
      document.querySelectorAll('body *').forEach(el => {
        const b = el.getBoundingClientRect();
        if (b.right > window.innerWidth + 1 && b.width > 0 && getComputedStyle(el).position !== 'fixed') {
          r.overflowEls.push((el.className && typeof el.className === 'string' ? '.' + el.className.split(' ')[0] : el.tagName.toLowerCase()) + ' right=' + Math.round(b.right));
        }
      });
      r.overflowEls = r.overflowEls.slice(0, 8);
    }
    // Anchor
    r.brokenAnchors = [...document.querySelectorAll('a[href^="#"]')].map(a => a.getAttribute('href'))
      .filter(h => h.length > 1 && !document.getElementById(h.slice(1)));
    // Ảnh thiếu alt
    r.imgNoAlt = [...document.querySelectorAll('img')].filter(i => !i.hasAttribute('alt')).map(i => i.src.slice(-40));
    // id trùng
    const ids = {}; document.querySelectorAll('[id]').forEach(e => { ids[e.id] = (ids[e.id] || 0) + 1; });
    r.dupIds = Object.keys(ids).filter(k => ids[k] > 1);
    // Heading
    const hs = [...document.querySelectorAll('h1,h2,h3,h4,h5,h6')].filter(h => h.offsetParent !== null);
    r.h1Count = hs.filter(h => h.tagName === 'H1').length;
    r.headingJumps = [];
    for (let i = 1; i < hs.length; i++) { const a = +hs[i - 1].tagName[1], b = +hs[i].tagName[1]; if (b - a > 1) r.headingJumps.push(hs[i - 1].tagName + '→' + hs[i].tagName + ' "' + hs[i].textContent.trim().slice(0, 30) + '"'); }
    // Tương phản chữ hiển thị
    r.lowContrast = [];
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    const seen = new Set();
    while (walker.nextNode()) {
      const t = walker.currentNode; if (!t.textContent.trim()) continue;
      const el = t.parentElement; if (!el || seen.has(el) || el.closest('[hidden],[aria-hidden="true"],.skip-link,.dev-placeholder')) continue;
      seen.add(el);
      const cs = getComputedStyle(el); if (cs.visibility === 'hidden' || cs.display === 'none' || el.getClientRects().length === 0) continue;
      const fg = parse(cs.color), bg = bgOf(el); if (!fg) continue;
      const size = parseFloat(cs.fontSize), bold = parseInt(cs.fontWeight, 10) >= 700;
      const need = (size >= 24 || (size >= 18.66 && bold)) ? 3 : 4.5;
      const cr = ratio(fg, bg);
      if (cr < need) r.lowContrast.push(`"${t.textContent.trim().slice(0, 30)}" ${cr.toFixed(2)}:1 (cần ${need})`);
    }
    // Vùng chạm nhỏ (mobile)
    r.smallTargets = w <= 768 ? [...document.querySelectorAll('a,button')].filter(e => { const b = e.getBoundingClientRect(); return b.width > 0 && b.height > 0 && (b.height < 24 || b.width < 24) && !e.closest('[hidden]') && !e.classList.contains('skip-link'); }).map(e => (e.textContent.trim() || e.getAttribute('aria-label') || e.tagName).slice(0, 30)) : [];
    r.htmlLang = doc.lang;
    return r;
  }, { w, fns: luminanceFns() });
}

async function breaksPage(page, w) {
  return page.evaluate(({ w, compounds }) => {
    const sel = 'h1,h2,h3,h4,p,li,dt,dd,a,button,span,small,figcaption,blockquote,label';
    const res = [];
    document.querySelectorAll(sel).forEach(el => {
      if (el.closest('[hidden],[aria-hidden="true"],.dev-placeholder,.skip-link,script,style')) return;
      if (el.getClientRects().length === 0) return;
      // chỉ phần tử có text node trực tiếp
      const texts = [...el.childNodes].filter(n => n.nodeType === 3 && n.textContent.trim());
      if (!texts.length) return;
      const words = [];
      texts.forEach(n => {
        const re = /\S+/g; let m; const s = n.textContent;
        while ((m = re.exec(s))) {
          const range = document.createRange(); range.setStart(n, m.index); range.setEnd(n, m.index + m[0].length);
          const rects = [...range.getClientRects()]; if (!rects.length) continue;
          words.push({ w: m[0], top: Math.round(rects[0].top), multi: rects.length > 1 });
        }
      });
      if (words.length < 2) return;
      const lines = [];
      words.forEach(x => { const last = lines[lines.length - 1]; if (!last || Math.abs(last.top - x.top) > 4) lines.push({ top: x.top, words: [x.w] }); else last.words.push(x.w); });
      const name = el.tagName.toLowerCase() + (typeof el.className === 'string' && el.className ? '.' + el.className.split(' ')[0] : '');
      const text = el.textContent.replace(/\s+/g, ' ').trim().slice(0, 60);
      if (lines.length >= 2) {
        const lastLine = lines[lines.length - 1];
        const tokens = lastLine.words.join(' ').split(/[\s\u00a0]+/);
        if (tokens.length === 1) res.push({ type: 'Chữ lẻ cuối dòng', el: name, text, detail: 'dòng cuối chỉ có "' + tokens[0] + '"' });
        lines.slice(1).forEach(l => { if (l.words[0] === '·' || l.words[0].startsWith('·')) res.push({ type: '"·" đứng đầu dòng', el: name, text, detail: '' }); });
        // cụm bị tách
        for (let i = 0; i < lines.length - 1; i++) {
          const join = lines[i].words[lines[i].words.length - 1] + ' ' + lines[i + 1].words[0];
          compounds.forEach(c => { const parts = c.split(' '); for (let k = 0; k < parts.length - 1; k++) { if (join.replace(/\u00a0/g, ' ').endsWith(parts[k] + ' ' + parts[k + 1]) || join.replace(/\u00a0/g, ' ') === parts[k] + ' ' + parts[k + 1]) res.push({ type: 'Cụm bị tách', el: name, text, detail: c }); } });
        }
      }
    });
    return { width: w, issues: res };
  }, { w, compounds });
}

(async () => {
  const browser = await chromium.launch();
  const out = { mode, file, results: [], console: [], interactions: [] };
  fs.mkdirSync(outdir, { recursive: true });
  for (const lang of langs) {
    for (const w of widths) {
      const ctx = await browser.newContext({ viewport: { width: w, height: w <= 768 ? 812 : 900 }, deviceScaleFactor: 1 });
      const page = await ctx.newPage();
      page.on('console', m => { if (m.type() === 'error' || m.type() === 'warning') out.console.push(`${lang}@${w}: [${m.type()}] ${m.text()}`); });
      page.on('pageerror', e => out.console.push(`${lang}@${w}: [pageerror] ${e.message}`));
      await page.goto(url + (lang === 'en' ? '?lang=en' : ''), { waitUntil: 'load' });
      await page.evaluate(() => document.fonts.ready);
      // Section có hiệu ứng vào trang gắn data-anim="run"; chờ chạy xong rồi mới đo/chụp
      await page.waitForFunction(() => !document.querySelector('[data-anim="run"]'), null, { timeout: 5000 }).catch(() => {});
      if (mode === 'qa') {
        const r = await qaPage(page, w, lang); r.lang = lang; out.results.push(r);
        await page.screenshot({ path: path.join(outdir, `${lang}-${w}-fold.png`) });
      } else {
        const r = await breaksPage(page, w); r.lang = lang; out.results.push(r);
      }
      await ctx.close();
    }
  }
  if (mode === 'qa') {
    // Tương tác: đổi ngôn ngữ, ngăn kéo menu, giảm chuyển động, cuộn tới anchor
    const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
    const p = await ctx.newPage();
    await p.goto(url, { waitUntil: 'load' });
    const t = [];
    await p.click('[data-lang-btn="en"]');
    t.push({ test: 'Bấm EN → <html lang="en">, lưu pf_lang=en, URL có ?lang=en', ok: await p.evaluate(() => document.documentElement.lang === 'en' && localStorage.getItem('pf_lang') === 'en' && location.search.includes('lang=en')) });
    t.push({ test: 'Thiếu bản EN → giữ chữ VI, gắn lang="vi" cho phần tử', ok: await p.evaluate(() => { const a = document.querySelector('.s-header__brand'); return a.textContent.includes('Ngọc') && a.getAttribute('lang') === 'vi'; }) });
    await p.goto(url, { waitUntil: 'load' });
    t.push({ test: 'Tải lại không tham số → nhớ EN từ localStorage', ok: await p.evaluate(() => document.documentElement.lang === 'en') });
    await p.click('[data-lang-btn="vi"]');
    t.push({ test: 'Bấm VI → <html lang="vi">, URL bỏ ?lang', ok: await p.evaluate(() => document.documentElement.lang === 'vi' && !location.search.includes('lang=')) });
    if (await p.evaluate(() => !!document.getElementById('nang-luc'))) {
      await p.click('.s-header__links a[href="#nang-luc"]');
      await p.waitForTimeout(900);
      t.push({ test: 'Bấm menu "Năng lực" → section không bị header che', ok: await p.evaluate(() => { const s = document.getElementById('nang-luc').getBoundingClientRect(); const h = document.querySelector('.s-header').getBoundingClientRect().height; return s.top >= h - 1; }) });
      t.push({ test: 'Header có bóng khi đã cuộn', ok: await p.evaluate(() => document.querySelector('.s-header').classList.contains('is-scrolled')) });
      t.push({ test: 'Menu đánh dấu section đang xem (aria-current)', ok: await p.evaluate(() => !!document.querySelector('.s-header__links a[aria-current="location"]')) });
    } else {
      // Trang con (/case/{slug}/): link header/footer trỏ về trang chủ, không còn anchor "#…" ngoài #main
      t.push({ test: 'Trang case · link menu, tên, nút Liên hệ trỏ về trang chủ (../../index.html#…)', ok: await p.evaluate(() => { const as = [...document.querySelectorAll('.s-header a, footer a')].filter(a => !/^mailto:/.test(a.getAttribute('href'))); return as.length > 0 && as.every(a => a.getAttribute('href') === '#main' || /^\.\.\/\.\.\/index\.html(#[a-z-]+)?$/.test(a.getAttribute('href'))) && document.querySelector('.s-header__links a').getAttribute('href') === '../../index.html#du-an'; }) });
      await p.evaluate(() => window.scrollTo(0, 400)); await p.waitForTimeout(300);
      t.push({ test: 'Trang case · header có bóng khi đã cuộn', ok: await p.evaluate(() => document.querySelector('.s-header').classList.contains('is-scrolled')) });
      const nav = await Promise.all([p.waitForNavigation({ waitUntil: 'load' }).catch(() => null), p.click('.s-header__links a[href$="#du-an"]')]);
      t.push({ test: 'Trang case · bấm "Dự án" ở menu → về trang chủ, tới #du-an', ok: await p.evaluate(() => /\/index\.html#du-an$/.test(location.href) && !!document.getElementById('du-an')) });
    }
    await ctx.close();
    const m = await browser.newContext({ viewport: { width: 375, height: 812 }, deviceScaleFactor: 2 });
    const mp = await m.newPage();
    await mp.goto(url, { waitUntil: 'load' });
    await mp.click('.s-header__menu-btn');
    t.push({ test: '375: bấm nút menu → mở ngăn kéo, aria-expanded=true, focus vào link đầu', ok: await mp.evaluate(() => { const b = document.querySelector('.s-header__menu-btn'); return b.getAttribute('aria-expanded') === 'true' && !document.getElementById('s-header-drawer').hidden && document.activeElement.closest('#s-header-drawer') !== null; }) });
    await mp.screenshot({ path: path.join(outdir, 'vi-375-drawer.png') });
    await mp.keyboard.press('Escape');
    t.push({ test: '375: Esc → đóng ngăn kéo, focus về nút menu', ok: await mp.evaluate(() => document.getElementById('s-header-drawer').hidden && document.activeElement.classList.contains('s-header__menu-btn')) });
    await m.close();
    // Hiệu ứng vào trang: chạy xong thì nội dung hiện đủ, chữ tách từng ký tự được trả về chữ liền
    const fx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
    const fp = await fx.newPage();
    await fp.goto(url, { waitUntil: 'load' });
    const hasAnim = await fp.evaluate(() => !!document.querySelector('[data-anim]'));
    if (hasAnim) {
      await fp.waitForFunction(() => !document.querySelector('[data-anim="run"]'), null, { timeout: 5000 }).catch(() => {});
      t.push({ test: 'Hiệu ứng vào trang chạy xong ≤ 5s: nội dung hiện đủ, không còn chữ tách ký tự', ok: await fp.evaluate(() => !document.querySelector('[data-anim="run"]') && !document.querySelector('.s-hero__ch') && [...document.querySelectorAll('[data-fx]')].every(el => getComputedStyle(el).opacity === '1')) });
    }
    await fx.close();
    const rm = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' });
    const rp = await rm.newPage();
    await rp.goto(url, { waitUntil: 'load' });
    t.push({ test: 'Giảm chuyển động → transition ≈ 0, cuộn không mượt', ok: await rp.evaluate(() => parseFloat(getComputedStyle(document.querySelector('.btn')).transitionDuration) < 0.02 && getComputedStyle(document.documentElement).scrollBehavior === 'auto') });
    t.push({ test: 'Giảm chuyển động → không chạy hiệu ứng vào trang, mọi nội dung hiện ngay (opacity 1)', ok: await rp.evaluate(() => !document.querySelector('[data-anim]') && [...document.querySelectorAll('[data-fx], [data-section] h1, [data-section] p')].every(el => getComputedStyle(el).opacity === '1')) });
    // Case 1 · C1 Mở đầu: giảm chuyển động → ảnh và lưới nằm sẵn
    if (await rp.evaluate(() => !!document.querySelector('[data-section="case1-mo-dau"]'))) {
      t.push({ test: 'Case 1 C1 · giảm chuyển động → không gắn data-anim/is-fx, ảnh desktop + mobile + lưới hiện sẵn (opacity 1, không dịch)', ok: await rp.evaluate(() => { const r = document.querySelector('[data-section="case1-mo-dau"]'); return !r.hasAttribute('data-anim') && !r.classList.contains('is-fx') && ['__br', '__mob', '__spec'].every(c => { const cs = getComputedStyle(r.querySelector('.s-case1-mo-dau' + c)); return cs.opacity === '1' && cs.transform === 'none'; }); }) });
    }
    // Case 1 · C2 Bối cảnh dự án: giảm chuyển động → số hiện sẵn
    if (await rp.evaluate(() => !!document.querySelector('[data-section="case1-tom-tat"]'))) {
      t.push({ test: 'Case 1 C2 · giảm chuyển động → không gắn data-anim/is-fx, 3 số hiện số cuối (11 · 4 · 8)', ok: await rp.evaluate(() => { const r = document.querySelector('[data-section="case1-tom-tat"]'); return !r.hasAttribute('data-anim') && !r.classList.contains('is-fx') && [...r.querySelectorAll('[data-count]')].map(n => n.textContent.trim()).join() === '11,4,8'; }) });
    }
    // Case 1 · C3 Bài toán + C4 Vai trò: giảm chuyển động → 3 ô nằm sẵn
    if (await rp.evaluate(() => !!document.querySelector('[data-section="case1-boi-canh"]'))) {
      t.push({ test: 'Case 1 C3 + C4 · giảm chuyển động → không gắn data-anim/is-fx, 3 ô Bài toán hiện sẵn (opacity 1, không dịch)', ok: await rp.evaluate(() => { const r = document.querySelector('[data-section="case1-boi-canh"]'); return !r.hasAttribute('data-anim') && !r.classList.contains('is-fx') && [...r.querySelectorAll('.s-case1-boi-canh__node')].every(n => { const cs = getComputedStyle(n); return cs.opacity === '1' && cs.transform === 'none'; }); }) });
    }
    // S3 · Dự án: thẻ có link phủ, số Kết quả (khi bật giảm chuyển động: số cuối, không đếm)
    if (await rp.evaluate(() => !!document.querySelector('[data-section="du-an"]'))) {
      t.push({ test: 'S3 · giảm chuyển động → số dự án ★ hiện số cuối, không gắn data-anim', ok: await rp.evaluate(() => { const r = document.querySelector('[data-section="du-an"]'); return !r.hasAttribute('data-anim') && [...r.querySelectorAll('[data-count]')].every(n => n.textContent.trim() === n.dataset.count); }) });
    }
    // S4 · Cách làm: giảm chuyển động → gạch nối và 5 nút số hiện sẵn
    if (await rp.evaluate(() => !!document.querySelector('[data-section="cach-lam"]'))) {
      t.push({ test: 'S4 · giảm chuyển động → không gắn data-anim/is-fx, 5 thẻ rõ (không mờ), đường nối + vòng lặp vẽ sẵn, thẻ 05 viền chữ ký', ok: await rp.evaluate(() => { const r = document.querySelector('[data-section="cach-lam"]'); const ns = [...r.querySelectorAll('.s-cach-lam__step')]; return !r.hasAttribute('data-anim') && !r.classList.contains('is-fx') && ns.length === 5 && ns.every(n => !n.classList.contains('is-dim')) && r.querySelectorAll('.s-cach-lam__wires path').length === 5 && ns[4].classList.contains('is-sig'); }) });
    }
    // S5 · Năng lực: giảm chuyển động → chấm hiện sẵn
    if (await rp.evaluate(() => !!document.querySelector('[data-section="nang-luc"]'))) {
      t.push({ test: 'S5 · giảm chuyển động → không gắn data-anim/is-fx, 10 chấm hiện sẵn (opacity 1)', ok: await rp.evaluate(() => { const r = document.querySelector('[data-section="nang-luc"]'); const h = [...r.querySelectorAll('.s-nang-luc__hit')]; return !r.hasAttribute('data-anim') && !r.classList.contains('is-fx') && h.length === 10 && h.every(x => getComputedStyle(x).opacity === '1'); }) });
    }
    // S7 · Về tôi: giảm chuyển động → thẻ ảnh hiện sẵn
    if (await rp.evaluate(() => !!document.querySelector('[data-section="ve-toi"]'))) {
      t.push({ test: 'S7 · giảm chuyển động → không gắn data-anim/is-fx, thẻ ảnh hiện sẵn (opacity 1, không dịch)', ok: await rp.evaluate(() => { const r = document.querySelector('[data-section="ve-toi"]'); const ph = r.querySelector('.s-ve-toi__photo'); const cs = getComputedStyle(ph); return !r.hasAttribute('data-anim') && !r.classList.contains('is-fx') && cs.opacity === '1' && cs.transform === 'none'; }) });
    }
    // S8 · Liên hệ: giảm chuyển động → lá thư nằm sẵn
    if (await rp.evaluate(() => !!document.querySelector('[data-section="lien-he"]'))) {
      t.push({ test: 'S8 · giảm chuyển động → không gắn data-anim/is-fx, lá thư nằm sẵn (không dịch dọc)', ok: await rp.evaluate(() => { const r = document.querySelector('[data-section="lien-he"]'); const m = new DOMMatrix(getComputedStyle(r.querySelector('.s-lien-he__letter')).transform); return !r.hasAttribute('data-anim') && !r.classList.contains('is-fx') && Math.abs(m.m42) < 1; }) });
    }
    await rm.close();
    const da = await browser.newContext({ viewport: { width: 1440, height: 900 } });
    const dp = await da.newPage();
    await dp.goto(url, { waitUntil: 'load' });
    if (await dp.evaluate(() => !!document.querySelector('[data-section="case1-mo-dau"]'))) {
      t.push({ test: 'Case 1 C1 · 1 H1 đúng copy; 2 tag N2 + N1; sub; 1 nút viền "Xem 1CRM ↗"; link "Dự án" về trang chủ #du-an; 2 ảnh có alt, ảnh nhúng sẵn (data:)', ok: await dp.evaluate(() => { const r = document.querySelector('[data-section="case1-mo-dau"]'); const h = document.querySelectorAll('h1'); const tg = [...r.querySelectorAll('.tag')].map(x => x.dataset.n).join(''); const b = r.querySelectorAll('.btn'); const im = [...r.querySelectorAll('img')]; return h.length === 1 && h[0].id === 's-case1-mo-dau-title' && h[0].textContent.replace(/\u00a0/g, ' ').trim() === 'Hệ thống landing page cho một nền tảng nhiều sản phẩm' && tg === '21' && !!r.querySelector('.s-case1-mo-dau__sub') && b.length === 1 && b[0].classList.contains('btn--secondary') && b[0].textContent.replace(/\u00a0/g, ' ').trim() === 'Xem 1CRM ↗' && r.querySelector('.s-case1-mo-dau__back').getAttribute('href') === '../../index.html#du-an' && im.length === 2 && im.every(i => i.alt && i.src.startsWith('data:image/webp') && i.complete && i.naturalWidth > 0); }) });
      t.push({ test: 'Case 1 C1 · lưới thông số 5 ô, mỗi ô 1 icon sprite; 1440: nằm trên 1 hàng; "Phối hợp" / "Công cụ" là nhãn nhỏ', ok: await dp.evaluate(() => { const r = document.querySelector('[data-section="case1-mo-dau"]'); const li = [...r.querySelectorAll('.s-case1-mo-dau__spec > li')]; const ids = li.map(x => x.querySelector('use') && x.querySelector('use').getAttribute('href')); const tops = new Set(li.map(x => Math.round(x.getBoundingClientRect().top))); const ks = [...r.querySelectorAll('.s-case1-mo-dau__k')].map(x => x.textContent.trim()).join('|'); return li.length === 5 && ids.join() === '#i-building-2,#i-briefcase,#i-calendar,#i-users,#i-wrench' && ids.every(id => !!document.querySelector('symbol' + id.replace('#', '#'))) && tops.size === 1 && ks === 'Phối hợp|Công cụ'; }) });
      await dp.waitForFunction(() => document.querySelector('[data-section="case1-mo-dau"]').getAttribute('data-anim') === 'done', null, { timeout: 4000 }).catch(() => {});
      t.push({ test: 'Case 1 C1 · tải trang → ảnh + lưới nhích lên một lần, kết thúc: hiện đủ, không dịch (data-anim="done")', ok: await dp.evaluate(() => { const r = document.querySelector('[data-section="case1-mo-dau"]'); return r.classList.contains('is-fx') && r.getAttribute('data-anim') === 'done' && ['__br', '__mob', '__spec'].every(c => { const cs = getComputedStyle(r.querySelector('.s-case1-mo-dau' + c)); return cs.opacity === '1' && cs.transform === 'none'; }); }) });
    }
    if (await dp.evaluate(() => !!document.querySelector('[data-section="case1-tom-tat"]'))) {
      t.push({ test: 'Case 1 C2 · H2 "Bối cảnh dự án"; 2 đoạn cùng cỡ chữ; 3 thẻ số (thẻ 11 trải cả hàng); chấm Live aria-hidden; trước khi cuộn tới: số = 0', ok: await dp.evaluate(() => { const r = document.querySelector('[data-section="case1-tom-tat"]'); const h = r.querySelector('h2#s-case1-tom-tat-title'); const ps = [...r.querySelectorAll('.s-case1-tom-tat__p')]; const c = [...r.querySelectorAll('.s-case1-tom-tat__card')]; return !!h && h.textContent.replace(/\u00a0/g, ' ').trim() === 'Bối cảnh dự án' && ps.length === 2 && getComputedStyle(ps[0]).fontSize === getComputedStyle(ps[1]).fontSize && c.length === 3 && c[0].getBoundingClientRect().width > c[1].getBoundingClientRect().width * 1.8 && r.querySelector('.s-case1-tom-tat__live').getAttribute('aria-hidden') === 'true' && r.classList.contains('is-fx') && [...r.querySelectorAll('[data-count]')].every(n => n.textContent.trim() === '0' && n.getAttribute('aria-label') === n.dataset.count); }) });
      await dp.evaluate(() => document.querySelector('.s-case1-tom-tat__stats').scrollIntoView({ block: 'center' }));
      await dp.waitForFunction(() => document.querySelector('[data-section="case1-tom-tat"]').getAttribute('data-anim') === 'done', null, { timeout: 4000 }).catch(() => {});
      t.push({ test: 'Case 1 C2 · cuộn tới → 3 số đếm lên một lần, dừng đúng số cuối (11 · 4 · 8)', ok: await dp.evaluate(() => { const r = document.querySelector('[data-section="case1-tom-tat"]'); return r.getAttribute('data-anim') === 'done' && [...r.querySelectorAll('[data-count]')].map(n => n.textContent.trim()).join() === '11,4,8'; }) });
      await dp.evaluate(() => window.scrollTo(0, 0));
    }
    if (await dp.evaluate(() => !!document.querySelector('[data-section="case1-boi-canh"]'))) {
      t.push({ test: 'Case 1 C3 + C4 · H2 "Bài toán" + "Vai trò"; 3 ô (ô 3 có nhãn "Outcome kỳ vọng"); 1440: 3 ô 1 hàng, ô 2 hẹp nhất; 6 nhãn Phụ trách; 2 dòng Phối hợp', ok: await dp.evaluate(() => { const r = document.querySelector('[data-section="case1-boi-canh"]'); const n = (e) => e.textContent.replace(/\u00a0/g, ' ').trim(); const h = [...r.querySelectorAll('h2')].map(n).join('|'); const nd = [...r.querySelectorAll('.s-case1-boi-canh__node')]; const w = nd.map(x => x.getBoundingClientRect().width); const tops = new Set(nd.map(x => Math.round(x.getBoundingClientRect().top))); return h === 'Bài toán|Vai trò' && nd.length === 3 && n(nd[2].querySelector('.s-case1-boi-canh__ol')) === 'Outcome kỳ vọng' && tops.size === 1 && w[1] < w[0] && w[1] < w[2] && r.querySelectorAll('.s-case1-boi-canh__chips li').length === 6 && r.querySelectorAll('.s-case1-boi-canh__co-list li').length === 2; }) });
      await dp.evaluate(() => document.querySelector('.s-case1-boi-canh__flow').scrollIntoView({ block: 'center' }));
      await dp.waitForFunction(() => document.querySelector('[data-section="case1-boi-canh"]').getAttribute('data-anim') === 'done', null, { timeout: 4000 }).catch(() => {});
      t.push({ test: 'Case 1 C3 + C4 · cuộn tới → đường nối + 3 ô hiện một lần, kết thúc: hiện đủ, không dịch (data-anim="done")', ok: await dp.evaluate(() => { const r = document.querySelector('[data-section="case1-boi-canh"]'); return r.classList.contains('is-fx') && r.getAttribute('data-anim') === 'done' && [...r.querySelectorAll('.s-case1-boi-canh__node')].every(n => { const cs = getComputedStyle(n); return cs.opacity === '1' && cs.transform === 'none'; }); }) });
      await dp.evaluate(() => window.scrollTo(0, 0));
    }
    if (await dp.evaluate(() => !!document.querySelector('[data-section="du-an"]'))) {
      t.push({ test: 'S3 · 4 thẻ, mỗi thẻ có link "Xem dự án" tới /case/{slug} và link phủ cả thẻ', ok: await dp.evaluate(() => { const cs = [...document.querySelectorAll('.s-du-an__card')]; return cs.length === 4 && cs.every(c => { const a = c.querySelector('a.s-du-an__go'); const r = c.getBoundingClientRect(); const o = a && a.getBoundingClientRect(); const af = a && getComputedStyle(a, '::after'); return a && /^\/case\/[a-z0-9-]+$/.test(a.getAttribute('href')) && af.position === 'absolute' && getComputedStyle(c).position === 'relative'; }); }) });
      await dp.evaluate(() => document.querySelector('.s-du-an__card--feat').scrollIntoView({ block: 'center' }));
      await dp.waitForTimeout(800);
      t.push({ test: 'S3 · bấm vào ảnh thẻ ★ → điểm bấm thuộc link case', ok: await dp.evaluate(() => { const m = document.querySelector('.s-du-an__card--feat .s-du-an__media').getBoundingClientRect(); const el = document.elementFromPoint(m.left + m.width / 2, m.top + m.height / 2); return !!(el && el.closest('a.s-du-an__go')); }) });
      for (const sel of ['.s-du-an__stats']) { await dp.evaluate(q => document.querySelector(q).scrollIntoView({ block: 'center' }), sel); await dp.waitForTimeout(300); }
      await dp.waitForFunction(() => document.querySelector('[data-section="du-an"]').getAttribute('data-anim') === 'done', null, { timeout: 4000 }).catch(() => {});
      t.push({ test: 'S3 · cuộn tới dự án ★ → số đếm lên một lần, dừng đúng số cuối (8 · 10 · 4)', ok: await dp.evaluate(() => { const r = document.querySelector('[data-section="du-an"]'); return r.getAttribute('data-anim') === 'done' && [...r.querySelectorAll('[data-count]')].every(n => n.textContent.trim() === n.dataset.count); }) });
    }
    if (await dp.evaluate(() => !!document.querySelector('[data-section="cach-lam"]'))) {
      t.push({ test: 'S4 · 5 bước <ol>, mỗi bước có nhãn Bước + h3 + Ví dụ; trước khi cuộn tới: đang chờ (thẻ mờ)', ok: await dp.evaluate(() => { const r = document.querySelector('[data-section="cach-lam"]'); const st = [...r.querySelectorAll('ol.s-cach-lam__flow > li')]; return st.length === 5 && st.every(li => li.querySelector('.eyebrow') && li.querySelector('h3') && li.querySelector('.s-cach-lam__ex li')) && r.classList.contains('is-fx') && !r.hasAttribute('data-anim') && st.every(li => li.classList.contains('is-dim')); }) });
      await dp.evaluate(() => document.querySelector('.s-cach-lam__flow').scrollIntoView({ block: 'center' }));
      await dp.waitForFunction(() => document.querySelector('[data-section="cach-lam"]').getAttribute('data-anim') === 'done', null, { timeout: 12000 }).catch(() => {});
      await dp.waitForTimeout(400);
      t.push({ test: 'S4 · cuộn tới → 5 thẻ sáng lần lượt, chấm chạy hết vòng, kết thúc: không thẻ mờ, chấm ẩn, thẻ 05 viền chữ ký (data-anim="done")', ok: await dp.evaluate(() => { const r = document.querySelector('[data-section="cach-lam"]'); const ns = [...r.querySelectorAll('.s-cach-lam__step')]; return r.getAttribute('data-anim') === 'done' && ns.every(n => !n.classList.contains('is-dim') && !n.classList.contains('is-active')) && getComputedStyle(r.querySelector('.wire-dot')).opacity === '0' && ns[4].classList.contains('is-sig'); }) });
    }
    if (await dp.evaluate(() => !!document.querySelector('[data-section="nang-luc"]'))) {
      t.push({ test: 'S5 · bảng 5 hàng × 4 cột dự án; mỗi hàng: tag N + h3 + 3 việc tiêu biểu + 2 chấm; 4 đầu cột link /case/{slug}; trước khi cuộn tới: chấm ẩn', ok: await dp.evaluate(() => { const r = document.querySelector('[data-section="nang-luc"]'); const rows = [...r.querySelectorAll('tbody > tr.s-nang-luc__row')]; const hs = [...r.querySelectorAll('thead .s-nang-luc__pc a')]; return rows.length === 5 && rows.every(tr => tr.querySelector('.tag[data-n]') && tr.querySelector('h3') && tr.querySelectorAll('.s-nang-luc__ex li').length === 3 && tr.querySelectorAll('.s-nang-luc__hit').length === 2) && hs.length === 4 && hs.every(a => /^\/case\/[a-z0-9-]+$/.test(a.getAttribute('href'))) && r.classList.contains('is-fx') && !r.hasAttribute('data-anim'); }) });
      await dp.evaluate(() => document.querySelector('.s-nang-luc__table').scrollIntoView({ block: 'center' }));
      await dp.waitForFunction(() => document.querySelector('[data-section="nang-luc"]').getAttribute('data-anim') === 'done', null, { timeout: 5000 }).catch(() => {});
      await dp.waitForTimeout(700);
      t.push({ test: 'S5 · cuộn tới → chấm nở lần lượt từng hàng, kết thúc: 10 chấm hiện đủ (data-anim="done")', ok: await dp.evaluate(() => { const r = document.querySelector('[data-section="nang-luc"]'); return r.getAttribute('data-anim') === 'done' && [...r.querySelectorAll('.s-nang-luc__hit')].every(x => getComputedStyle(x).opacity === '1'); }) });
      await dp.hover('.s-nang-luc__pc[data-col="3"] a');
      await dp.waitForTimeout(400);
      t.push({ test: 'S5 · rê vào cột "Vincom Retail" → soi cột: 3 hàng N3/N4/N5 sáng, N1/N2 mờ', ok: await dp.evaluate(() => { const r = document.querySelector('[data-section="nang-luc"]'); const on = [...r.querySelectorAll('.s-nang-luc__row.is-on')].map(x => x.dataset.n).join(''); return r.getAttribute('data-hl') === 'col' && on === '345'; }) });
      await dp.hover('.s-nang-luc__row[data-n="2"] .s-nang-luc__name');
      await dp.waitForTimeout(400);
      t.push({ test: 'S5 · rê vào hàng N2 → soi hàng; rời bảng → bỏ soi', ok: await dp.evaluate(() => { const r = document.querySelector('[data-section="nang-luc"]'); return r.getAttribute('data-hl') === 'row' && r.querySelectorAll('.s-nang-luc__row.is-on').length === 1 && r.querySelector('.s-nang-luc__row[data-n="2"]').classList.contains('is-on'); }) && (await dp.mouse.move(5, 5), await dp.waitForTimeout(300), await dp.evaluate(() => !document.querySelector('[data-section="nang-luc"]').hasAttribute('data-hl'))) });
    }
    if (await dp.evaluate(() => !!document.querySelector('[data-section="ve-toi"]'))) {
      t.push({ test: 'S7 · khung hồ sơ: H2 + sub; cột trái ảnh + tên + Học vấn + 3 chứng chỉ; cột phải giới thiệu + 4 nguyên tắc + 3 kinh nghiệm; trước khi cuộn tới: ảnh ẩn', ok: await dp.evaluate(() => { const r = document.querySelector('[data-section="ve-toi"]'); const ph = r.querySelector('.s-ve-toi__photo'); return !!r.querySelector('h2#s-ve-toi-title') && !!r.querySelector('.s-ve-toi__sub') && !!ph && !!r.querySelector('.s-ve-toi__name') && !!r.querySelector('.s-ve-toi__edu .s-ve-toi__deg') && r.querySelectorAll('.s-ve-toi__certs li').length === 3 && !!r.querySelector('.s-ve-toi__intro') && r.querySelectorAll('.s-ve-toi__pr > li').length === 4 && r.querySelectorAll('.s-ve-toi__fd > li').length === 3 && r.classList.contains('is-fx') && !r.hasAttribute('data-anim') && getComputedStyle(ph).opacity === '0'; }) });
      await dp.evaluate(() => document.querySelector('.s-ve-toi__win').scrollIntoView({ block: 'center' }));
      await dp.waitForFunction(() => document.querySelector('[data-section="ve-toi"]').getAttribute('data-anim') === 'done', null, { timeout: 5000 }).catch(() => {});
      await dp.waitForTimeout(400);
      t.push({ test: 'S7 · cuộn tới → thẻ ảnh trượt lên + xoay về một lần, kết thúc: ảnh hiện, không dịch (data-anim="done")', ok: await dp.evaluate(() => { const r = document.querySelector('[data-section="ve-toi"]'); const cs = getComputedStyle(r.querySelector('.s-ve-toi__photo')); return r.getAttribute('data-anim') === 'done' && cs.opacity === '1' && cs.transform === 'none'; }) });
    }
    if (await dp.evaluate(() => !!document.querySelector('[data-section="lien-he"]'))) {
      t.push({ test: 'S8 · lá thư: H2 + sub + 1 nút mailto, không accordion; tem và phong bì aria-hidden; trước khi cuộn tới: lá thư nằm trong phong bì (dịch 150px)', ok: await dp.evaluate(() => { const r = document.querySelector('[data-section="lien-he"]'); const a = [...r.querySelectorAll('a')]; const m = new DOMMatrix(getComputedStyle(r.querySelector('.s-lien-he__letter')).transform); return !!r.querySelector('h2#s-lien-he-title') && !!r.querySelector('.s-lien-he__sub') && a.length === 1 && /^mailto:/.test(a[0].getAttribute('href')) && a[0].classList.contains('btn--primary') && !r.querySelector('details, [aria-expanded]') && ['__stamp', '__back', '__front'].every(c => r.querySelector('.s-lien-he' + c).getAttribute('aria-hidden') === 'true') && r.classList.contains('is-fx') && !r.hasAttribute('data-anim') && Math.abs(m.m42 - 150) < 1; }) });
      await dp.evaluate(() => document.querySelector('.s-lien-he__env').scrollIntoView({ block: 'center' }));
      await dp.waitForFunction(() => document.querySelector('[data-section="lien-he"]').getAttribute('data-anim') === 'done', null, { timeout: 5000 }).catch(() => {});
      await dp.waitForTimeout(300);
      t.push({ test: 'S8 · cuộn tới → lá thư trượt lên khỏi phong bì một lần, kết thúc: không dịch, nút bấm được (không bị nắp phong bì che)', ok: await dp.evaluate(() => { const r = document.querySelector('[data-section="lien-he"]'); const m = new DOMMatrix(getComputedStyle(r.querySelector('.s-lien-he__letter')).transform); const b = r.querySelector('.s-lien-he__cta .btn').getBoundingClientRect(); const el = document.elementFromPoint(b.left + b.width / 2, b.top + b.height / 2); return r.getAttribute('data-anim') === 'done' && Math.abs(m.m42) < 1 && !!(el && el.closest('.s-lien-he__cta .btn')); }) });
    }
    await da.close();
    out.interactions = t;
  }
  await browser.close();
  process.stdout.write(JSON.stringify(out));
})().catch(e => { console.error(e); process.exit(1); });
