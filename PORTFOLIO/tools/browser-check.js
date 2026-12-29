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
          words.push({ w: m[0], top: Math.round(rects[rects.length - 1].top), multi: rects.length > 1 }); // từ gập ở dấu gạch nối: tính theo dòng chứa phần cuối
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
      await page.goto(url + '?lang=' + lang, { waitUntil: 'load' });  // 29/12: mặc định EN, nên ghi rõ ngôn ngữ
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
    // 29/12: mặc định tiếng Anh; ?lang=vi ghi đè
    t.push({ test: 'Mở không tham số → mặc định <html lang="en">', ok: await p.evaluate(() => document.documentElement.lang === 'en') });
    await p.click('[data-lang-btn="vi"]');
    t.push({ test: 'Bấm VI → <html lang="vi">, lưu pf_lang=vi, URL có ?lang=vi', ok: await p.evaluate(() => document.documentElement.lang === 'vi' && localStorage.getItem('pf_lang') === 'vi' && location.search.includes('lang=vi')) });
    await p.goto(url, { waitUntil: 'load' });
    t.push({ test: 'Tải lại không tham số → nhớ VI từ localStorage', ok: await p.evaluate(() => document.documentElement.lang === 'vi') });
    await p.click('[data-lang-btn="en"]');
    t.push({ test: 'Bấm EN → <html lang="en">, URL bỏ ?lang', ok: await p.evaluate(() => document.documentElement.lang === 'en' && localStorage.getItem('pf_lang') === 'en' && !location.search.includes('lang=')) });
    t.push({ test: 'Thiếu bản EN → giữ chữ VI, gắn lang="vi" cho phần tử', ok: await p.evaluate(() => { const a = document.querySelector('.s-header__brand'); return a.textContent.includes('Ngọc') && a.getAttribute('lang') === 'vi'; }) });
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
    // Case 1 · Ba nhóm trang · 375: thẻ thành dải vuốt ngang, có chấm vị trí, trang không tràn
    await mp.goto(url + '?fx=0', { waitUntil: 'load' });
    if (await mp.evaluate(() => !!document.querySelector('[data-section="case1-ba-nhom"]'))) {
      await mp.click('#s-case1-ba-nhom-t1');
      t.push({ test: 'Case 1 Ba nhóm trang · 375: tab Solution → 6 thẻ trên 1 dải vuốt ngang (cuộn được), 6 chấm vị trí aria-hidden, trang không tràn ngang', ok: await mp.evaluate(() => { const g = document.querySelector('#s-case1-ba-nhom-p1 .s-case1-ba-nhom__grid'); const tops = new Set([...g.children].map(c => Math.round(c.getBoundingClientRect().top))); const pg = g.nextElementSibling; return g.children.length === 6 && tops.size === 1 && g.scrollWidth > g.clientWidth + 100 && pg && pg.getAttribute('aria-hidden') === 'true' && pg.children.length === 6 && document.documentElement.scrollWidth <= document.documentElement.clientWidth; }) });
      await mp.evaluate(() => { const g = document.querySelector('#s-case1-ba-nhom-p1 .s-case1-ba-nhom__grid'); g.style.scrollSnapType = 'none'; g.scrollLeft = g.children[2].offsetLeft - 16; g.dispatchEvent(new Event('scroll')); });
      await mp.waitForTimeout(150);
      t.push({ test: 'Case 1 Ba nhóm trang · 375: vuốt tới thẻ 3 → chấm thứ 3 sáng', ok: await mp.evaluate(() => { const pg = document.querySelector('#s-case1-ba-nhom-p1 .s-case1-ba-nhom__grid').nextElementSibling; return pg.children[2].classList.contains('is-on') && pg.querySelectorAll('.is-on').length === 1; }) });
      await mp.click('#s-case1-ba-nhom-t0'); await mp.evaluate(() => { const g = document.querySelector('#s-case1-ba-nhom-p0 .s-case1-ba-nhom__grid'); g.style.scrollSnapType = 'none'; g.scrollLeft = g.children[2].offsetLeft - 16; g.dispatchEvent(new Event('scroll')); }); await mp.waitForTimeout(400);
      t.push({ test: 'Case 1 Ba nhóm ★ · 375: ngăn 1CRM đang mở, vuốt tới thẻ 1SIGN → ngăn đổi sang 1SIGN; ngăn nằm dưới dải vuốt; trang không tràn ngang', ok: await mp.evaluate(() => { const d = document.getElementById('s-case1-ba-nhom-x-1sign'); const g = document.querySelector('#s-case1-ba-nhom-p0 .s-case1-ba-nhom__grid'); return !d.hidden && document.getElementById('s-case1-ba-nhom-x-1crm').hidden && d.getBoundingClientRect().top >= g.getBoundingClientRect().bottom && document.documentElement.scrollWidth <= document.documentElement.clientWidth; }) });
    }
    // Case 1 · C5 Cách làm · 375: 1 cột, Đầu ra nằm dưới nút bước, ảnh 2 cột, trang không tràn
    if (await mp.evaluate(() => !!document.querySelector('[data-section="case1-cach-lam"]'))) {
      t.push({ test: 'Case 1 C5 Cách làm · 375: 5 bước 1 cột, nút Đầu ra nằm dưới nút bước, ảnh 2 cột (bước 03: ảnh đầu chiếm cả hàng), không có vòng lặp, trang không tràn ngang', ok: await mp.evaluate(() => { const r = document.querySelector('[data-section="case1-cach-lam"]'); const rows = [...r.querySelectorAll('.s-case1-cach-lam__row')]; const below = rows.every(x => x.querySelector('.s-case1-cach-lam__out').getBoundingClientRect().top > x.querySelector('.s-case1-cach-lam__node').getBoundingClientRect().bottom); const sh = [...rows[1].querySelectorAll('.s-case1-cach-lam__shot')]; const s3 = [...rows[2].querySelectorAll('.s-case1-cach-lam__shot')]; return rows.length === 5 && below && Math.round(sh[0].getBoundingClientRect().top) === Math.round(sh[1].getBoundingClientRect().top) && s3[0].getBoundingClientRect().width > s3[1].getBoundingClientRect().width * 1.8 && getComputedStyle(r.querySelector('.s-case1-cach-lam__loop')).display === 'none' && document.documentElement.scrollWidth <= document.documentElement.clientWidth; }) });
    }
    // Case 1 · C9 Điều hướng · 375: thẻ 1 cột, ảnh bìa nằm trên chữ, trang không tràn
    if (await mp.evaluate(() => !!document.querySelector('[data-section="case1-dieu-huong"]'))) {
      t.push({ test: 'Case 1 C9 Điều hướng · 375: thẻ 1 cột (vùng ảnh bìa nằm trên phần chữ, cùng bề ngang), nút email nằm dưới thẻ, trang không tràn ngang', ok: await mp.evaluate(() => { const r = document.querySelector('[data-section="case1-dieu-huong"]'); const m = r.querySelector('.s-case1-dieu-huong__media').getBoundingClientRect(), x = r.querySelector('.s-case1-dieu-huong__tx').getBoundingClientRect(), c = r.querySelector('.s-case1-dieu-huong__card').getBoundingClientRect(), b = r.querySelector('.s-case1-dieu-huong__mail').getBoundingClientRect(); return m.bottom <= x.top + 1 && Math.abs(m.width - x.width) < 2 && b.top >= c.bottom && document.documentElement.scrollWidth <= document.documentElement.clientWidth; }) });
    }
    // Case 1 · C7 Sản phẩm đầu ra · 375: tab thành nút viên ngang, desktop + điện thoại cùng hàng, dải phong cách 2 cột, trang không tràn
    if (await mp.evaluate(() => !!document.querySelector('[data-section="case1-dau-ra"]'))) {
      t.push({ test: 'Case 1 C7 Đầu ra · 375: 3 nút trang cùng hàng (nhãn nhóm ẩn), điện thoại nằm bên phải khung desktop, dải phong cách 2 cột, trang không tràn ngang', ok: await mp.evaluate(() => { const r = document.querySelector('[data-section="case1-dau-ra"]'); const tb = [...r.querySelectorAll('.s-case1-dau-ra__tab')]; const p = r.querySelector('.s-case1-dau-ra__panel:not([data-off])'); const br = p.querySelector('.s-case1-dau-ra__br').getBoundingClientRect(), ph = p.querySelector('.s-case1-dau-ra__phone').getBoundingClientRect(); const th = [...r.querySelectorAll('.s-case1-dau-ra__th')].map(x => Math.round(x.getBoundingClientRect().top)); return tb.length === 3 && new Set(tb.map(x => Math.round(x.getBoundingClientRect().top))).size === 1 && getComputedStyle(r.querySelector('.s-case1-dau-ra__grp')).display === 'none' && ph.left > br.left + br.width / 2 && th[0] === th[1] && th[2] === th[3] && th[2] > th[0] && document.documentElement.scrollWidth <= document.documentElement.clientWidth; }) });
    }
    // Case 1 · Deep dive · 375: mỗi trang một khối dọc (đầu cột → Bài toán → Positioning), nhãn trường hiện trong ô, trang không tràn
    if (await mp.evaluate(() => !!document.querySelector('[data-section="case1-deep-dive"]'))) {
      t.push({ test: 'Case 1 Deep dive · 375: bảng 1 cột, thứ tự trang ① → ② → ③ (đầu cột trên 2 ô của trang đó), nhãn trường hiện trong ô, cột nhãn ẩn, trang không tràn ngang', ok: await mp.evaluate(() => { const r = document.querySelector('[data-section="case1-deep-dive"]'); const ch = [...r.querySelectorAll('.s-case1-deep-dive__ch')]; const rows = [...r.querySelectorAll('tbody tr')]; const y = (e) => e.getBoundingClientRect().top; let ok = ch.length === 3; ch.forEach((h, k) => { const cells = rows.map(tr => tr.querySelectorAll('td')[k]); ok = ok && cells.every((c, i) => y(c) > y(h) && (i === 0 || y(c) > y(cells[i - 1]))) && (k === 0 || y(h) > y(rows[rows.length - 1].querySelectorAll('td')[k - 1])); }); const ml = r.querySelector('.s-case1-deep-dive__ml'); const rh = r.querySelector('.s-case1-deep-dive__rh'); return ok && getComputedStyle(ml).display === 'block' && getComputedStyle(rh).display === 'none' && document.documentElement.scrollWidth <= document.documentElement.clientWidth; }) });
    }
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
    // Case 1 · Ba nhóm trang: giảm chuyển động → thẻ nằm sẵn
    if (await rp.evaluate(() => !!document.querySelector('[data-section="case1-ba-nhom"]'))) {
      t.push({ test: 'Case 1 Ba nhóm trang · giảm chuyển động → không gắn data-anim/is-fx, thẻ hiện sẵn (opacity 1, không dịch)', ok: await rp.evaluate(() => { const r = document.querySelector('[data-section="case1-ba-nhom"]'); return !r.hasAttribute('data-anim') && !r.classList.contains('is-fx') && [...r.querySelectorAll('.s-case1-ba-nhom__pan:not([data-off]) .s-case1-ba-nhom__card')].every(n => { const cs = getComputedStyle(n); return cs.opacity === '1' && cs.transform === 'none'; }); }) });
    }
    // Case 1 · C5 Cách làm: giảm chuyển động → trục, nút, Đầu ra nằm sẵn
    if (await rp.evaluate(() => !!document.querySelector('[data-section="case1-cach-lam"]'))) {
      t.push({ test: 'Case 1 C5 Cách làm · giảm chuyển động → không gắn data-anim/is-fx, trục tô đủ, nút + Đầu ra hiện sẵn (opacity 1, không dịch)', ok: await rp.evaluate(() => { const r = document.querySelector('[data-section="case1-cach-lam"]'); return !r.hasAttribute('data-anim') && !r.classList.contains('is-fx') && getComputedStyle(r.querySelector('.s-case1-cach-lam__spine i')).transform === 'none' && [...r.querySelectorAll('.s-case1-cach-lam__node, .s-case1-cach-lam__out')].every(n => { const cs = getComputedStyle(n); return cs.opacity === '1' && cs.transform === 'none'; }); }) });
    }
    // Case 1 · K3 3 bước + K5: giảm chuyển động → hiện sẵn
    if (await rp.evaluate(() => !!document.querySelector('[data-section="case1-tiep-can"]'))) {
      t.push({ test: 'Case 1 K3 · giảm chuyển động → không gắn data-anim/is-fx, 3 thẻ hiện sẵn (opacity 1, không dịch)', ok: await rp.evaluate(() => { const r = document.querySelector('[data-section="case1-tiep-can"]'); return !r.hasAttribute('data-anim') && !r.classList.contains('is-fx') && [...r.querySelectorAll('.s-case1-tiep-can__it')].every(x => getComputedStyle(x).opacity === '1' && getComputedStyle(x).transform === 'none'); }) });
    }
    if (await rp.evaluate(() => !!document.querySelector('[data-section="case1-ket-qua"]'))) {
      t.push({ test: 'Case 1 K5 · giảm chuyển động → không gắn data-anim/is-fx, số 1CRM = 86 sẵn, thẻ hiện sẵn', ok: await rp.evaluate(() => { const r = document.querySelector('[data-section="case1-ket-qua"]'); return !r.hasAttribute('data-anim') && !r.classList.contains('is-fx') && r.querySelector('[data-to]').textContent === '86' && [...r.querySelectorAll('.s-case1-ket-qua__c')].every(x => getComputedStyle(x).opacity === '1'); }) });
    }
    // Case Vincom · K5: giảm chuyển động → 3 bài học hiện sẵn
    if (await rp.evaluate(() => !!document.querySelector('[data-section="vincom-ket-qua"]'))) {
      t.push({ test: 'Case Vincom K5 · giảm chuyển động → không gắn is-fx, 3 bài học hiện sẵn (opacity 1, không dịch)', ok: await rp.evaluate(() => { const r = document.querySelector('[data-section="vincom-ket-qua"]'); const ls = [...r.querySelectorAll('.s-vincom-ket-qua__ed__l')]; return !r.querySelector('.is-fx') && ls.length === 3 && ls.every(x => getComputedStyle(x).opacity === '1' && getComputedStyle(x).transform === 'none'); }) });
    }
    // Case 1 · C9: giảm chuyển động → bìa xoè sẵn
    if (await rp.evaluate(() => !!document.querySelector('[data-section="case1-dieu-huong"]'))) {
      t.push({ test: 'Case 1 C9 Điều hướng · giảm chuyển động → không gắn data-anim/is-fx, ảnh dự án tiếp hiện sẵn (opacity 1)', ok: await rp.evaluate(() => { const w = document.querySelector('[data-section="case1-dieu-huong"] [data-fx-target]'); const im = w.querySelector('.s-case1-dieu-huong__img'); return !w.hasAttribute('data-anim') && !w.classList.contains('is-fx') && !!im && getComputedStyle(im).opacity === '1'; }) });
    }
    // Case 1 · C7: giảm chuyển động → khung desktop không tự cuộn
    if (await rp.evaluate(() => !!document.querySelector('[data-section="case1-dau-ra"]'))) {
      await rp.evaluate(() => document.querySelector('.s-case1-dau-ra__pages').scrollIntoView({ block: 'center' }));
      await rp.waitForTimeout(1500);
      t.push({ test: 'Case 1 C7 Đầu ra · giảm chuyển động → không gắn data-anim/is-fx, khung desktop đứng ở đầu trang (scrollTop 0)', ok: await rp.evaluate(() => { const w = document.querySelector('[data-section="case1-dau-ra"] [data-fx-target]'); return !w.hasAttribute('data-anim') && !w.classList.contains('is-fx') && w.querySelector('.s-case1-dau-ra__panel:not([data-off]) .s-case1-dau-ra__view').scrollTop === 0; }) });
    }
    // Case 1 · Deep dive: giảm chuyển động → bảng nằm sẵn
    if (await rp.evaluate(() => !!document.querySelector('[data-section="case1-deep-dive"]'))) {
      t.push({ test: 'Case 1 Deep dive · giảm chuyển động → không gắn data-anim/is-fx, ảnh đầu cột hiện sẵn (opacity 1, không dịch), đường kẻ đủ', ok: await rp.evaluate(() => { const w = document.querySelector('[data-section="case1-deep-dive"] [data-fx-target]'); return !w.hasAttribute('data-anim') && !w.classList.contains('is-fx') && [...w.querySelectorAll('.s-case1-deep-dive__th img')].every(i => { const cs = getComputedStyle(i); return cs.opacity === '1' && cs.transform === 'none'; }) && [...w.querySelectorAll('.s-case1-deep-dive__td')].every(c => getComputedStyle(c, '::before').transform === 'none'); }) });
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
    await dp.goto(url + '?lang=vi', { waitUntil: 'load' });  // các kiểm tra riêng viết theo chữ VI
    if (await dp.evaluate(() => !!document.querySelector('[data-section="case1-mo-dau"]'))) {
      t.push({ test: 'Case 1 C1 · 1 H1 đúng copy; 2 tag N2 + N1; sub; 1 nút viền "Xem 1CRM ↗"; link "Dự án" về trang chủ #du-an; 2 ảnh có alt, ảnh nhúng sẵn (data:)', ok: await dp.evaluate(() => { const r = document.querySelector('[data-section="case1-mo-dau"]'); const h = document.querySelectorAll('h1'); const tg = [...r.querySelectorAll('.tag')].map(x => x.dataset.n).join(''); const b = r.querySelectorAll('.btn'); const im = [...r.querySelectorAll('img')]; return h.length === 1 && h[0].id === 's-case1-mo-dau-title' && h[0].textContent.replace(/\u00a0/g, ' ').trim() === 'Hệ thống landing page cho một nền tảng nhiều sản phẩm' && tg === '21' && !!r.querySelector('.s-case1-mo-dau__sub') && b.length === 1 && b[0].classList.contains('btn--secondary') && b[0].textContent.replace(/\u00a0/g, ' ').trim() === 'Xem 1CRM ↗' && r.querySelector('.s-case1-mo-dau__back').getAttribute('href') === '../../index.html#du-an' && im.length === 2 && im.every(i => i.alt && i.src.startsWith('data:image/webp') && i.complete && i.naturalWidth > 0); }) });
      t.push({ test: 'Case 1 K1 · lưới thông số 4 ô (bỏ Phối hợp, 25/12), mỗi ô 1 icon sprite; 1440: nằm trên 1 hàng; "Công cụ" là nhãn nhỏ', ok: await dp.evaluate(() => { const r = document.querySelector('[data-section="case1-mo-dau"]'); const li = [...r.querySelectorAll('.s-case1-mo-dau__spec > li')]; const ids = li.map(x => x.querySelector('use') && x.querySelector('use').getAttribute('href')); const tops = new Set(li.map(x => Math.round(x.getBoundingClientRect().top))); const ks = [...r.querySelectorAll('.s-case1-mo-dau__k')].map(x => x.textContent.trim()).join('|'); return li.length === 4 && ids.join() === '#i-building-2,#i-briefcase,#i-calendar,#i-wrench' && ids.every(id => !!document.querySelector('symbol' + id.replace('#', '#'))) && tops.size === 1 && ks === 'Công cụ'; }) });
      t.push({ test: 'Case 1 K1 · tag thêm B2B; nút Xem 1CRM link https://1office.vn/1crm tab mới; dải 3 thẻ số 11 · 4 · 8 (nhãn đúng copy v4.1) dưới lưới thông số, 1440: 1 hàng; chấm Live aria-hidden', ok: await dp.evaluate(() => { const r = document.querySelector('[data-section="case1-mo-dau"]'); const n = (e) => e.textContent.replace(/\u00a0/g, ' ').trim(); const b = r.querySelector('.btn'); const st = [...r.querySelectorAll('.s-case1-mo-dau__stat')]; const spec = r.querySelector('.s-case1-mo-dau__spec').getBoundingClientRect(); return n(r.querySelector('.tags__end')) === 'B2B' && b.getAttribute('href') === 'https://1office.vn/1crm' && b.target === '_blank' && /noopener/.test(b.rel) && st.length === 3 && st.map(x => n(x.querySelector('.s-case1-mo-dau__num'))).join() === '11,4,8' && st.map(x => n(x.querySelector('.s-case1-mo-dau__c'))).join('|') === '3 nhóm Product, Solution, AI & No-code|Product, Use case, Solution, Capability|10 bản demo trong ~5 tuần' && new Set(st.map(x => Math.round(x.getBoundingClientRect().top))).size === 1 && st[0].getBoundingClientRect().top > spec.bottom && r.querySelector('.s-case1-mo-dau__live').getAttribute('aria-hidden') === 'true'; }) });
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
    if (await dp.evaluate(() => !!document.querySelector('[data-section="case1-ba-nhom"]'))) {
      t.push({ test: 'Case 1 Ba nhóm trang · tiêu đề h3 (phần tiếp của K3), không câu dẫn; 3 tab (tablist, aria-controls khớp panel); chỉ panel 1 hiện; 11 thẻ, 9 ảnh nhúng sẵn (data:), 2 ô kẻ chéo; 1440: 3 thẻ Product trên 1 hàng; câu hỏi là h3', ok: await dp.evaluate(() => { const r = document.querySelector('[data-section="case1-ba-nhom"]'); const n = (e) => e.textContent.replace(/\u00a0/g, ' ').trim(); const tabs = [...r.querySelectorAll('[role="tab"]')]; const pans = [...r.querySelectorAll('[role="tabpanel"]')]; const vis = pans.filter(x => getComputedStyle(x).display !== 'none'); const c0 = [...pans[0].querySelectorAll('.s-case1-ba-nhom__card')]; return n(r.querySelector('h3.s-case1-ba-nhom__h2')) === 'Ba nhóm trang' && !r.querySelector('.s-case1-ba-nhom__lead') && !!r.querySelector('[role="tablist"]') && tabs.length === 3 && tabs.every((x, i) => x.getAttribute('aria-controls') === pans[i].id) && tabs[0].getAttribute('aria-selected') === 'true' && vis.length === 1 && vis[0] === pans[0] && r.querySelectorAll('.s-case1-ba-nhom__card').length === 11 && [...r.querySelectorAll('.s-case1-ba-nhom__img img')].filter(i => i.src.startsWith('data:image/webp')).length === 9 && r.querySelectorAll('.s-case1-ba-nhom__img--none').length === 2 && new Set(c0.map(c => Math.round(c.getBoundingClientRect().top))).size === 1 && pans.every(p => n(p.querySelector('h4')).startsWith('“')); }) });
      await dp.focus('#s-case1-ba-nhom-t0');
      await dp.keyboard.press('ArrowRight');
      t.push({ test: 'Case 1 Ba nhóm trang · phím → : chọn + focus tab Solution, panel Solution hiện (6 thẻ, 2 hàng), tab cũ tabindex -1', ok: await dp.evaluate(() => { const t1 = document.getElementById('s-case1-ba-nhom-t1'); const p1 = document.getElementById('s-case1-ba-nhom-p1'); const cs = [...p1.querySelectorAll('.s-case1-ba-nhom__card')]; return document.activeElement === t1 && t1.getAttribute('aria-selected') === 'true' && !p1.hasAttribute('data-off') && document.getElementById('s-case1-ba-nhom-p0').hasAttribute('data-off') && document.getElementById('s-case1-ba-nhom-t0').tabIndex === -1 && cs.length === 6 && new Set(cs.map(c => Math.round(c.getBoundingClientRect().top))).size === 2; }) });
      await dp.keyboard.press('End');
      t.push({ test: 'Case 1 Ba nhóm trang · phím End → tab AI & No-code; 2 thẻ căn giữa sân khấu (lệch ≤ 2px)', ok: await dp.evaluate(() => { const p2 = document.getElementById('s-case1-ba-nhom-p2'); const cs = [...p2.querySelectorAll('.s-case1-ba-nhom__card')]; const g = p2.querySelector('.s-case1-ba-nhom__grid').getBoundingClientRect(); const L = cs[0].getBoundingClientRect().left - g.left, R = g.right - cs[cs.length - 1].getBoundingClientRect().right; return document.activeElement.id === 's-case1-ba-nhom-t2' && cs.length === 2 && Math.abs(L - R) <= 2; }) });
      await dp.keyboard.press('Home');
      t.push({ test: 'Case 1 Ba nhóm ★ (X1) · Product: 1CRM + 1SIGN có ★ và nút "Bài toán → Cách định vị"; mặc định mở 1CRM (aria-expanded, ngăn dưới lưới hiện, chữ đúng copy); 1SIGN key message rút gọn; 1440: 3 thẻ cùng rộng, 1 hàng', ok: await dp.evaluate(() => { const p0 = document.getElementById('s-case1-ba-nhom-p0'); const n = (e) => e.textContent.replace(/\u00a0/g, ' ').trim(); const st = [...p0.querySelectorAll('.s-case1-ba-nhom__card--star')]; const cs = [...p0.querySelectorAll('.s-case1-ba-nhom__card')]; const w = new Set(cs.map(c => Math.round(c.getBoundingClientRect().width))); const d = document.getElementById('s-case1-ba-nhom-x-1crm'); const g = p0.querySelector('.s-case1-ba-nhom__grid').getBoundingClientRect(); return st.map(c => c.dataset.star).join() === '1crm,1sign' && st.every(c => n(c.querySelector('.s-case1-ba-nhom__more')) === 'Bài toán → Cách định vị') && st[0].querySelector('.s-case1-ba-nhom__more').getAttribute('aria-expanded') === 'true' && !d.hidden && d.getBoundingClientRect().top >= g.bottom && n(d).includes('tách số vendor công bố (60%) khỏi customer proof') && document.getElementById('s-case1-ba-nhom-x-1sign').hidden && n(cs[2].querySelector('.s-case1-ba-nhom__msg')) === 'Ký số ngay trong quy trình, lưu bản đã ký đúng hồ sơ liên quan' && w.size === 1 && new Set(cs.map(c => Math.round(c.getBoundingClientRect().top))).size === 1; }) });
      await dp.click('#s-case1-ba-nhom-p0 [aria-controls="s-case1-ba-nhom-x-1sign"]'); await dp.waitForTimeout(150);
      t.push({ test: 'Case 1 Ba nhóm ★ (X1) · bấm nút 1SIGN → ngăn 1SIGN mở (EQuest, Tasco), ngăn 1CRM đóng, chỉ 1 thẻ viền chọn; thẻ không đổi cỡ', ok: await dp.evaluate(() => { const p0 = document.getElementById('s-case1-ba-nhom-p0'); const cs = [...p0.querySelectorAll('.s-case1-ba-nhom__card')]; return !document.getElementById('s-case1-ba-nhom-x-1sign').hidden && document.getElementById('s-case1-ba-nhom-x-1sign').textContent.includes('EQuest, Tasco') && document.getElementById('s-case1-ba-nhom-x-1crm').hidden && p0.querySelectorAll('.s-case1-ba-nhom__card--star.is-on').length === 1 && new Set(cs.map(c => Math.round(c.getBoundingClientRect().width))).size === 1; }) });
      await dp.click('#s-case1-ba-nhom-p0 [aria-controls="s-case1-ba-nhom-x-1sign"]'); await dp.waitForTimeout(150);
      t.push({ test: 'Case 1 Ba nhóm ★ (X1) · bấm lại → đóng, không ngăn nào mở trong tab Product; tab Solution mặc định mở SME', ok: await dp.evaluate(() => { const p0 = document.getElementById('s-case1-ba-nhom-p0'); return [...p0.querySelectorAll('.s-case1-ba-nhom__dr')].every(d => d.hidden) && !p0.querySelector('.s-case1-ba-nhom__card--star.is-on') && !document.getElementById('s-case1-ba-nhom-x-sme').hidden; }) });
      await dp.evaluate(() => document.querySelector('.s-case1-ba-nhom__stage').scrollIntoView({ block: 'center' }));
      await dp.waitForFunction(() => document.querySelector('[data-section="case1-ba-nhom"]').getAttribute('data-anim') === 'done', null, { timeout: 4000 }).catch(() => {});
      t.push({ test: 'Case 1 Ba nhóm trang · cuộn tới → thẻ hiện lần lượt một lần, kết thúc: hiện đủ, không dịch (data-anim="done")', ok: await dp.evaluate(() => { const r = document.querySelector('[data-section="case1-ba-nhom"]'); return r.classList.contains('is-fx') && r.getAttribute('data-anim') === 'done' && document.getElementById('s-case1-ba-nhom-t0').getAttribute('aria-selected') === 'true' && [...r.querySelectorAll('.s-case1-ba-nhom__pan:not([data-off]) .s-case1-ba-nhom__card')].every(n => { const cs = getComputedStyle(n); return cs.opacity === '1' && cs.transform === 'none'; }); }) });
      await dp.evaluate(() => window.scrollTo(0, 0));
    }
    if (await dp.evaluate(() => !!document.querySelector('[data-section="case1-cach-lam"]'))) {
      t.push({ test: 'Case 1 C5 Cách làm · H2 "Cách làm"; 5 bước (h3 đúng copy), 5 chấm icon; 10 đầu ra: 9 ảnh nhúng sẵn (data:) có alt, 1 ô chờ ảnh (báo cáo QA); 1440: nút bước và Đầu ra cùng hàng; vòng lặp nằm giữa chấm 04 và 05', ok: await dp.evaluate(() => { const r = document.querySelector('[data-section="case1-cach-lam"]'); const n = (e) => e.textContent.replace(/\u00a0/g, ' ').trim(); const names = [...r.querySelectorAll('.s-case1-cach-lam__nm')].map(n); const imgs = [...r.querySelectorAll('.s-case1-cach-lam__btn img')]; const dots = r.querySelectorAll('.s-case1-cach-lam__dot'); const L = r.querySelector('.s-case1-cach-lam__loop').getBoundingClientRect(); const d3 = dots[3].getBoundingClientRect(), d4 = dots[4].getBoundingClientRect(); const row = r.querySelector('.s-case1-cach-lam__row'); const nb = row.querySelector('.s-case1-cach-lam__node').getBoundingClientRect(), ob = row.querySelector('.s-case1-cach-lam__out').getBoundingClientRect(); return n(r.querySelector('h2')) === 'Cách làm' && JSON.stringify(names) === JSON.stringify(['Mục tiêu & input', 'Research', 'Strategy', 'Execution', 'QA & optimize']) && dots.length === 5 && r.querySelectorAll('.s-case1-cach-lam__shot').length === 10 && imgs.length === 9 && imgs.every(i => i.src.startsWith('data:image/webp') && i.alt.length > 5) && r.querySelectorAll('.s-case1-cach-lam__shot--todo').length === 1 && ob.left > nb.right && ob.top < nb.bottom && Math.abs(L.top - (d3.top + d3.height / 2)) <= 2 && Math.abs(L.bottom - (d4.top + d3.height / 2)) <= 3; }) });
      await dp.evaluate(() => document.querySelector('.s-case1-cach-lam__canvas').scrollIntoView({ block: 'start' }));
      await dp.waitForFunction(() => document.querySelector('[data-section="case1-cach-lam"]').getAttribute('data-anim') === 'done', null, { timeout: 5000 }).catch(() => {});
      t.push({ test: 'Case 1 C5 Cách làm · cuộn tới → trục tô màu + bước hiện lần lượt một lần, kết thúc: hiện đủ, không dịch (data-anim="done")', ok: await dp.evaluate(() => { const r = document.querySelector('[data-section="case1-cach-lam"]'); return r.classList.contains('is-fx') && r.getAttribute('data-anim') === 'done' && getComputedStyle(r.querySelector('.s-case1-cach-lam__spine i')).transform === 'none' && [...r.querySelectorAll('.s-case1-cach-lam__node, .s-case1-cach-lam__out')].every(n => { const cs = getComputedStyle(n); return cs.opacity === '1' && cs.transform === 'none'; }); }) });
      const zb = dp.locator('.s-case1-cach-lam__btn').nth(2);
      await zb.scrollIntoViewIfNeeded();
      await zb.click();
      await dp.waitForTimeout(300);
      t.push({ test: 'Case 1 C5 Cách làm · bấm ảnh "pain point map" → khung phóng to mở (modal), ảnh lớn rộng hơn ảnh thu nhỏ, chú thích = alt', ok: await dp.evaluate(() => { const d = document.querySelector('.s-case1-cach-lam__lb'); const im = d.querySelector('img'); const th = document.querySelectorAll('.s-case1-cach-lam__btn img')[2]; return d.open && d.matches(':modal') && im.src === th.src && im.getBoundingClientRect().width > th.getBoundingClientRect().width * 1.5 && d.querySelector('figcaption').textContent === th.alt; }) });
      await dp.keyboard.press('Escape');
      await dp.waitForTimeout(200);
      t.push({ test: 'Case 1 C5 Cách làm · Esc → đóng khung, focus về ảnh vừa bấm', ok: await dp.evaluate(() => !document.querySelector('.s-case1-cach-lam__lb').open && document.activeElement === document.querySelectorAll('.s-case1-cach-lam__btn')[2]) });
      await dp.evaluate(() => window.scrollTo(0, 0));
    }
    // Case 1 · K2 · K3 3 bước · K5 (Bước 2c, 25/12)
    if (await dp.evaluate(() => !!document.querySelector('[data-section="case1-bai-toan"]'))) {
      t.push({ test: 'Case 1 K2 · H2 "Bài toán & vai trò"; 1 đoạn đúng copy v4.1 (không còn "Outcome kỳ vọng"); 6 nhãn Tôi phụ trách; 2 dòng Phối hợp; nền alt; 1440: 2 cột', ok: await dp.evaluate(() => { const r = document.querySelector('[data-section="case1-bai-toan"]'); const n = (e) => e.textContent.replace(/\u00a0/g, ' ').trim(); const ps = r.querySelectorAll('.s-case1-bai-toan__p'); const a = r.querySelector('.s-case1-bai-toan__txt').getBoundingClientRect(), b = r.querySelector('.s-case1-bai-toan__role').getBoundingClientRect(); return n(r.querySelector('h2')) === 'Bài toán & vai trò' && ps.length === 1 && n(ps[0]).startsWith('1Office là nền tảng quản trị doanh nghiệp nhiều phân hệ') && n(ps[0]).endsWith('và dẫn tới đăng ký demo.') && !/Outcome/.test(r.textContent) && r.querySelectorAll('.s-case1-bai-toan__chips li').length === 6 && r.querySelectorAll('.s-case1-bai-toan__co-list li').length === 2 && r.classList.contains('section--alt') && b.left > a.right - 1; }) });
    }
    // Case Vincom (Bước 2d, 25/12): K1 · K2 · K3 tab luồng · K4 dải ảnh + phóng to · K6
    if (await dp.evaluate(() => !!document.querySelector('[data-section="vincom-mo-dau"]'))) {
      t.push({ test: 'Case Vincom K1 · H1 đúng copy; 5 ô thông số; 3 thẻ số (91 · 5 · 14), không chấm 🟢; 3 ảnh kênh có alt', ok: await dp.evaluate(() => { const r = document.querySelector('[data-section="vincom-mo-dau"]'); const n = (e) => e.textContent.replace(/\u00a0/g, ' ').replace(/\s+/g, ' ').trim(); return n(r.querySelector('h1')) === 'Brand communication & social media cho chuỗi trung tâm thương mại Vincom' && r.querySelectorAll('.s-vincom-mo-dau__spec li').length === 5 && [...r.querySelectorAll('.s-vincom-mo-dau__num')].map(n).join('|') === '91|5|14' && !r.querySelector('[aria-label="đo được"]') && [...r.querySelectorAll('.s-vincom-mo-dau__w-trio img')].length === 3 && [...r.querySelectorAll('.s-vincom-mo-dau__w-trio img')].every(i => i.alt && i.src.startsWith('data:image/webp')); }) });
      t.push({ test: 'Case Vincom K2 · 2 cột cùng hàng @1440; 3 ý Bài toán (ý 2 kết thúc ".", ý 3 bắt đầu "Campaign"); 4 ý Tôi phụ trách; dòng Phối hợp', ok: await dp.evaluate(() => { const r = document.querySelector('[data-section="vincom-bai-toan"]'); const n = (e) => e.textContent.replace(/\u00a0/g, ' ').trim(); const cols = [...r.querySelectorAll('.s-vincom-bai-toan__k2h__col')]; const b = [...cols[0].querySelectorAll('li p')].map(n); return cols.length === 2 && Math.round(cols[0].getBoundingClientRect().top) === Math.round(cols[1].getBoundingClientRect().top) && b.length === 3 && b[1].endsWith('tại chỗ.') && b[2].startsWith('Campaign lớn') && cols[1].querySelectorAll('li').length === 4 && n(r.querySelector('.s-vincom-bai-toan__k2h__co')).includes('team Marketing · ban quản lý TTTM · nhà thầu sản xuất'); }) });
      await dp.evaluate(() => document.querySelector('[data-section="vincom-tiep-can"] [role="tablist"]').scrollIntoView({ block: 'center' }));
      const fl0 = await dp.evaluate(() => { const f = document.querySelector('[data-section="vincom-tiep-can"]'); return f.querySelectorAll('.s-vincom-tiep-can__hl__r').length === 4 && [...f.querySelectorAll('.s-vincom-tiep-can__flow__shot')].filter(x => !x.hidden).length === 1; });
      await dp.click('[data-section="vincom-tiep-can"] [role="tab"]:nth-child(2)');
      const fl1 = await dp.evaluate(() => { const f = document.querySelector('[data-section="vincom-tiep-can"]'); const sh = [...f.querySelectorAll('.s-vincom-tiep-can__flow__shot')]; return f.querySelectorAll('[role="tab"]')[1].getAttribute('aria-selected') === 'true' && !sh[1].hidden && sh[0].hidden && sh[2].hidden; });
      await dp.keyboard.press('ArrowRight');
      const fl2 = await dp.evaluate(() => { const f = document.querySelector('[data-section="vincom-tiep-can"]'); return document.activeElement === f.querySelectorAll('[role="tab"]')[2] && !f.querySelectorAll('.s-vincom-tiep-can__flow__shot')[2].hidden; });
      t.push({ test: 'Case Vincom K3 · 3 mảng + ④ mở rộng; tab 3 luồng Make.com: bấm luồng 2 → hiện ảnh 2; phím → sang luồng 3', ok: fl0 && fl1 && fl2 });
      await dp.evaluate(() => document.querySelector('[data-section="vincom-dau-ra"]').scrollIntoView({ block: 'start' }));
      const k4a = await dp.evaluate(() => { const r = document.querySelector('[data-section="vincom-dau-ra"]'); const same = (sel) => { const b = [...r.querySelectorAll(sel + ' .s-vincom-dau-ra__c__m')].map(x => x.getBoundingClientRect()); return b.length && new Set(b.map(x => Math.round(x.width))).size === 1 && new Set(b.map(x => Math.round(x.height))).size === 1; }; return r.querySelectorAll('.s-vincom-dau-ra__strip__l--v li').length === 9 && r.querySelectorAll('.s-vincom-dau-ra__strip__l--h li').length === 13 && same('.s-vincom-dau-ra__strip__l--v') && same('.s-vincom-dau-ra__strip__l--h') && r.querySelectorAll('.s-vincom-dau-ra__legend li').length === 4 ; });
      await dp.click('[data-section="vincom-dau-ra"] .s-vincom-dau-ra__strip:nth-of-type(2) .s-vincom-dau-ra__arr button[data-d="1"]').catch(() => {});
      await dp.waitForTimeout(900);
      const k4b = await dp.evaluate(() => [...document.querySelectorAll('[data-section="vincom-dau-ra"] .s-vincom-dau-ra__strip__l')].some(l => l.scrollLeft > 0));
      await dp.click('[data-section="vincom-dau-ra"] .s-vincom-dau-ra__strip__l--h li:first-child .s-vincom-dau-ra__z');
      await dp.waitForTimeout(200);
      const k4c = await dp.evaluate(() => { const d = document.querySelector('.s-vincom-dau-ra__lb'); return d.open && !!d.querySelector('.s-vincom-dau-ra__lb__img').alt; });
      await dp.keyboard.press('Escape');
      await dp.waitForTimeout(200);
      const k4d = await dp.evaluate(() => !document.querySelector('.s-vincom-dau-ra__lb').open && document.activeElement.classList.contains('s-vincom-dau-ra__z'));
      t.push({ test: 'Case Vincom K4 · 2 dải: dọc 9 ảnh (có Zalo OA đã che), ngang 13 ảnh, trong mỗi dải mọi khung cùng cỡ; 4 mảng chú giải; nút › cuộn dải; bấm ảnh mở hộp thoại có alt; Esc đóng, focus về ảnh', ok: k4a && k4b && k4c && k4d });
      t.push({ test: 'Case Vincom K6 · dự án tiếp = Ứng dụng AI cho Sales & Marketing; dải 4 dự án, 02 "Đang xem" (aria-current)', ok: await dp.evaluate(() => { const r = document.querySelector('[data-section="vincom-dieu-huong"]'); const n = (e) => e.textContent.replace(/\u00a0/g, ' ').trim(); const cur = r.querySelector('[aria-current="page"]'); return n(r.querySelector('#s-vincom-dieu-huong-title')) === 'Ứng dụng AI cho Sales & Marketing' && !!cur && cur.getAttribute('href') === '/case/vincom-retail' && n(cur).includes('Đang xem'); }) });
    }
    if (await dp.evaluate(() => !!document.querySelector('[data-section="case1-tiep-can"]'))) {
      t.push({ test: 'Case 1 K3 · H2 "Cách tiếp cận" + h3 "Từ benchmark đến từng trang"; 3 bước, chữ đậm đúng copy; 3 ảnh nhúng sẵn có alt; 3 viên claim (có nguồn · cần xác nhận · lược bỏ); 1440: 3 thẻ 1 hàng, cùng rộng', ok: await dp.evaluate(() => { const r = document.querySelector('[data-section="case1-tiep-can"]'); const n = (e) => e.textContent.replace(/\u00a0/g, ' ').trim(); const it = [...r.querySelectorAll('.s-case1-tiep-can__it')]; const im = [...r.querySelectorAll('.s-case1-tiep-can__btn img')]; return n(r.querySelector('h2')) === 'Cách tiếp cận' && n(r.querySelector('h3')) === 'Từ benchmark đến từng trang' && it.length === 3 && it.map(x => n(x.querySelector('b'))).join('|') === 'Benchmark 44 landing page đối thủ|Xây dựng 4 master layout|Chốt positioning từng trang' && im.length === 3 && im.every(i => i.alt && i.src.startsWith('data:image/webp')) && [...r.querySelectorAll('.s-case1-tiep-can__claim')].map(n).join('|') === 'có nguồn|cần xác nhận|lược bỏ' && new Set(it.map(x => Math.round(x.getBoundingClientRect().top))).size === 1 && new Set(it.map(x => Math.round(x.getBoundingClientRect().width))).size === 1; }) });
      await dp.evaluate(() => document.querySelector('.s-case1-tiep-can__steps').scrollIntoView({ block: 'center' }));
      await dp.waitForFunction(() => document.querySelector('[data-section="case1-tiep-can"]').getAttribute('data-anim') === 'done', null, { timeout: 4000 }).catch(() => {});
      t.push({ test: 'Case 1 K3 · cuộn tới → 3 thẻ hiện lần lượt một lần, kết thúc: hiện đủ, không dịch (data-anim="done")', ok: await dp.evaluate(() => { const r = document.querySelector('[data-section="case1-tiep-can"]'); return r.classList.contains('is-fx') && r.getAttribute('data-anim') === 'done' && [...r.querySelectorAll('.s-case1-tiep-can__it')].every(x => getComputedStyle(x).opacity === '1' && getComputedStyle(x).transform === 'none'); }) });
      const zb2 = dp.locator('.s-case1-tiep-can__btn').nth(2); await zb2.click(); await dp.waitForTimeout(300);
      t.push({ test: 'Case 1 K3 · bấm ảnh decision log → khung phóng to (modal), ảnh lớn rộng hơn ảnh nhỏ, chú thích = alt', ok: await dp.evaluate(() => { const d = document.querySelector('.s-case1-tiep-can__lb'); const th = document.querySelectorAll('.s-case1-tiep-can__btn img')[2]; return d.open && d.querySelector('img').getBoundingClientRect().width > th.getBoundingClientRect().width && d.querySelector('.s-case1-tiep-can__lb-cap').textContent === th.alt; }) });
      await dp.keyboard.press('Escape'); await dp.waitForTimeout(200);
      t.push({ test: 'Case 1 K3 · Esc → đóng khung, focus về ảnh vừa bấm', ok: await dp.evaluate(() => !document.querySelector('.s-case1-tiep-can__lb').open && document.activeElement === document.querySelectorAll('.s-case1-tiep-can__btn')[2]) });
      await dp.evaluate(() => window.scrollTo(0, 0));
    }
    if (await dp.evaluate(() => !!document.querySelector('[data-section="case1-ket-qua"]'))) {
      t.push({ test: 'Case 1 K5 · H2 "Kết quả & bài học"; 3 kết quả theo trang (1CRM · 1SIGN · SME, mỗi trang 1 chấm Đo được có aria-label) + ô Conversion sau go-live "CHỜ"; 3 bài học (h3 đúng copy); không lặp 3 số K1', ok: await dp.evaluate(() => { const r = document.querySelector('[data-section="case1-ket-qua"]'); const n = (e) => e.textContent.replace(/\u00a0/g, ' ').trim(); const cs = [...r.querySelectorAll('.s-case1-ket-qua__c')]; return n(r.querySelector('h2')) === 'Kết quả & bài học' && cs.length === 4 && r.querySelectorAll('.s-case1-ket-qua__ok[aria-label]').length === 3 && n(cs[3]).includes('Conversion sau go-live') && n(cs[3].querySelector('.s-case1-ket-qua__wait')) === 'CHỜ' && n(cs[1]).includes('demo đầu tiên trong ngày nhận input') && n(cs[2]).includes('Hero viết lại từ 6 pain point chung của ≥ 3 ICP') && [...r.querySelectorAll('.s-case1-ket-qua__lb')].map(n).join('|') === 'Positioning chốt trước, layout theo sau.|Chuẩn hoá phần khung để dồn thời gian cho messaging.|Claim control là một phần của positioning.' && !/trang go-live|master layout ·/.test(n(r.querySelector('.s-case1-ket-qua__frame'))); }) });
      await dp.evaluate(() => document.querySelector('.s-case1-ket-qua__frame').scrollIntoView({ block: 'center' }));
      await dp.waitForFunction(() => document.querySelector('[data-section="case1-ket-qua"]').getAttribute('data-anim') === 'done', null, { timeout: 4000 }).catch(() => {});
      t.push({ test: 'Case 1 K5 · cuộn tới → thẻ hiện lần lượt, số 1CRM đếm 77 → 86 một lần; kết thúc: 86, aria-label "77 → 86/100"', ok: await dp.evaluate(() => { const r = document.querySelector('[data-section="case1-ket-qua"]'); return r.getAttribute('data-anim') === 'done' && r.querySelector('[data-to]').textContent === '86' && r.querySelector('.s-case1-ket-qua__big').getAttribute('aria-label') === '77 → 86/100' && [...r.querySelectorAll('.s-case1-ket-qua__c')].every(x => getComputedStyle(x).opacity === '1'); }) });
      await dp.evaluate(() => window.scrollTo(0, 0));
    }
    // Case 1 · C9 Điều hướng (1440): thẻ dự án tiếp là một link, chữ đúng copy, nút email, hiệu ứng bìa xoè một lần
    if (await dp.evaluate(() => !!document.querySelector('[data-section="case1-dieu-huong"]'))) {
      t.push({ test: 'Case 1 C9 Điều hướng · thẻ là <a> tới /case/vincom-retail, tên đọc được (aria-labelledby: "Dự án tiếp" + tên), heading cấp 2 "Truyền thông Vincom Retail"; 2 tag (Brand & CX · Marketing Ops), câu bài toán đúng copy v4.1; nút "Gửi email cho tôi" mailto; 1440: chữ trái, ảnh bìa phải cùng hàng', ok: await dp.evaluate(() => { const r = document.querySelector('[data-section="case1-dieu-huong"]'); const n = (e) => e.textContent.replace(/\u00a0/g, ' ').trim(); const a = r.querySelector('a.s-case1-dieu-huong__card'); const h = r.querySelector('[role="heading"][aria-level="2"]'); const m = r.querySelector('.s-case1-dieu-huong__media').getBoundingClientRect(), x = r.querySelector('.s-case1-dieu-huong__tx').getBoundingClientRect(); const btn = r.querySelector('.s-case1-dieu-huong__mail a.btn'); return !!a && a.getAttribute('href') === '/case/vincom-retail' && a.getAttribute('aria-labelledby').split(' ').map(id => n(document.getElementById(id))).join(' ') === 'Dự án tiếp Truyền thông Vincom Retail' && n(h) === 'Truyền thông Vincom Retail' && [...r.querySelectorAll('.s-case1-dieu-huong__tags .tag')].map(n).join('|') === 'Brand & CX|Marketing Ops' && n(r.querySelector('.s-case1-dieu-huong__g')) === 'Chuỗi TTTM toàn quốc cần truyền thông mùa lễ hội và chiến dịch đồng bộ trên kênh chuỗi lẫn fanpage từng trung tâm.' && [...r.querySelectorAll('.s-case1-dieu-huong__m__t')].map(n).join('|') === 'Hệ thống landing page 1Office|Truyền thông Vincom Retail|Ứng dụng AI cho Sales & Marketing|Lead gen B2B đa kênh' && n(btn) === 'Gửi email cho tôi' && btn.getAttribute('href') === 'mailto:phungminhngoc5823@gmail.com' && m.left >= x.right - 1 && Math.abs(m.top - x.top) < 2; }) });
      await dp.evaluate(() => document.querySelector('.s-case1-dieu-huong__card').scrollIntoView({ block: 'center' }));
      await dp.waitForFunction(() => document.querySelector('.s-case1-dieu-huong__card').getAttribute('data-anim') === 'done', null, { timeout: 4000 }).catch(() => {});
      t.push({ test: 'Case 1 C9 Điều hướng · cuộn tới → ảnh dự án tiếp trượt vào một lần (is-fx + data-anim="done", ảnh hiện đủ)', ok: await dp.evaluate(() => { const w = document.querySelector('.s-case1-dieu-huong__card'); const im = w.querySelector('.s-case1-dieu-huong__img'); return w.classList.contains('is-fx') && w.getAttribute('data-anim') === 'done' && getComputedStyle(im).opacity === '1' && im.complete && im.naturalWidth > 0; }) });
    }
    // Case 1 · K4 Đầu ra (1440): tab dọc 3 trang, ảnh nhúng, tự cuộn một lần, đổi tab, Nhân sự số đổi phong cách
    if (await dp.evaluate(() => !!document.querySelector('[data-section="case1-dau-ra"]'))) {
      t.push({ test: 'Case 1 K4 Đầu ra · tiêu đề "Đầu ra"; thứ tự phong cách: line art · line art nền tối · 2D · 3D; nền alt', ok: await dp.evaluate(() => { const r = document.querySelector('[data-section="case1-dau-ra"]'); return r.querySelector('h2').textContent.replace(/\u00a0/g, ' ').trim() === 'Đầu ra' && [...r.querySelectorAll('.s-case1-dau-ra__th')].map(b => b.dataset.st).join() === 'la,lad,2d,3d' && r.classList.contains('section--alt'); }) });
      t.push({ test: 'Case 1 K4 Đầu ra · H2 "Đầu ra"; tablist dọc 3 tab (1WORK · CEO / Chủ DN · Sản xuất, đều Live), 1 panel hiện; 6 ảnh trang nhúng sẵn (data:); không còn câu "Mỗi nhóm"; Nhân sự số: h3, câu chú thích đúng copy, 4 vai trò, 4 nút phong cách (3D đang chọn), 4 ảnh nhóm + 4 ảnh nhỏ nhúng sẵn', ok: await dp.evaluate(() => { const r = document.querySelector('[data-section="case1-dau-ra"]'); const n = (e) => e.textContent.replace(/\u00a0/g, ' ').trim(); const tb = [...r.querySelectorAll('[role="tab"]')]; const im = [...r.querySelectorAll('img')]; return n(r.querySelector('h2')) === 'Đầu ra' && r.querySelector('[role="tablist"]').getAttribute('aria-orientation') === 'vertical' && tb.map(x => n(x.querySelector('.s-case1-dau-ra__nm'))).join('|') === '1WORK|CEO / Chủ DN|Sản xuất' && r.querySelectorAll('.s-case1-dau-ra__st--live').length === 3 && r.querySelectorAll('[role="tabpanel"]:not([data-off])').length === 1 && !r.textContent.includes('Mỗi nhóm') && n(r.querySelector('h3')) === 'Nhân sự số' && n(r.querySelector('.s-case1-dau-ra__cap')) === 'Hệ nhân vật Nhân sự số: 4 vai trò × 4 phong cách.' && [...r.querySelectorAll('.s-case1-dau-ra__name')].map(n).join('|') === 'Marketing|Nhân sự|Sales|Phòng ban khác' && [...r.querySelectorAll('.s-case1-dau-ra__th')].map(x => n(x)).join('|') === 'Line art|Line art nền tối|2D|3D' && r.querySelector('.s-case1-dau-ra__th[aria-pressed="true"]').dataset.st === '3d' && im.length === 14 && im.every(i => i.src.startsWith('data:image/webp')); }) });
      await dp.evaluate(() => document.querySelector('.s-case1-dau-ra__pages').scrollIntoView({ block: 'center' }));
      await dp.waitForFunction(() => document.querySelector('.s-case1-dau-ra__pages').getAttribute('data-anim') === 'done', null, { timeout: 12000 }).catch(() => {});
      t.push({ test: 'Case 1 C7 Đầu ra · cuộn tới → khung desktop tự cuộn hết trang một lần (data-anim="done", scrollTop chạm đáy); điện thoại đứng yên (không có vùng cuộn)', ok: await dp.evaluate(() => { const w = document.querySelector('.s-case1-dau-ra__pages'); const v = w.querySelector('.s-case1-dau-ra__panel:not([data-off]) .s-case1-dau-ra__view'); const pv = w.querySelector('.s-case1-dau-ra__panel:not([data-off]) .s-case1-dau-ra__pv'); return w.classList.contains('is-fx') && w.getAttribute('data-anim') === 'done' && v.scrollTop >= v.scrollHeight - v.clientHeight - 2 && pv.scrollHeight <= pv.clientHeight + 1; }) });
      await dp.focus('#s-case1-dau-ra-t-1work'); await dp.keyboard.press('ArrowDown');
      t.push({ test: 'Case 1 C7 Đầu ra · mũi tên xuống → tab CEO / Chủ DN được chọn + focus, panel CEO hiện, panel 1WORK ẩn', ok: await dp.evaluate(() => { const t2 = document.getElementById('s-case1-dau-ra-t-ceo'); return t2.getAttribute('aria-selected') === 'true' && document.activeElement === t2 && !document.getElementById('s-case1-dau-ra-p-ceo').hasAttribute('data-off') && document.getElementById('s-case1-dau-ra-p-1work').hasAttribute('data-off'); }) });
      await dp.click('.s-case1-dau-ra__th[data-st="lad"]'); await dp.waitForTimeout(400);
      t.push({ test: 'Case 1 C7 Đầu ra · bấm "Line art nền tối" → nút được chọn, ảnh nhóm tương ứng hiện (opacity 1), các ảnh khác ẩn, nền khối chuyển màu mực', ok: await dp.evaluate(() => { const r = document.querySelector('[data-section="case1-dau-ra"]'); const on = [...r.querySelectorAll('.s-case1-dau-ra__gi')].filter(i => getComputedStyle(i).opacity === '1'); return r.querySelector('.s-case1-dau-ra__th[aria-pressed="true"]').dataset.st === 'lad' && on.length === 1 && on[0].dataset.st === 'lad' && getComputedStyle(r.querySelector('.s-case1-dau-ra__hero')).backgroundColor === 'rgb(18, 21, 43)'; }) });
    }
    // Case 1 · Deep dive (1440): bảng thật 3 trang × 2 trường, chữ đúng copy, ảnh nhúng, cuộn tới → hiệu ứng chạy một lần
    if (await dp.evaluate(() => !!document.querySelector('[data-section="case1-deep-dive"]'))) {
      t.push({ test: 'Case 1 Deep dive · H2 "Deep dive"; <table> 3 cột trang (th scope=col, tiêu đề đúng copy) × 2 hàng (th scope=row Bài toán · Positioning), 6 ô; 3 ảnh nhúng sẵn (data:); 1440: 3 đầu cột cùng hàng, ô cùng hàng thẳng nhau; "all-in-one" không tách dòng', ok: await dp.evaluate(() => { const r = document.querySelector('[data-section="case1-deep-dive"]'); const n = (e) => e.textContent.replace(/\u00a0/g, ' ').trim(); const ch = [...r.querySelectorAll('thead th[scope="col"]')]; const rh = [...r.querySelectorAll('tbody th[scope="row"]')]; const tds = [...r.querySelectorAll('tbody td')]; const top = (e) => Math.round(e.getBoundingClientRect().top); const nw = r.querySelector('.s-case1-deep-dive__nw'); return n(r.querySelector('h2')) === 'Deep dive' && !!r.querySelector('table') && ch.length === 3 && ch.map(h => n(h.querySelector('.s-case1-deep-dive__tt'))).join('|') === 'Positioning cho trang Product đầu tiên|Định vị khi chưa có positioning doc|Định vị cho doanh nghiệp vừa làm vừa dò' && rh.map(n).join('|') === 'Bài toán|Positioning' && tds.length === 6 && [...r.querySelectorAll('.s-case1-deep-dive__th img')].filter(i => i.src.startsWith('data:image/webp')).length === 3 && new Set(ch.map(top)).size === 1 && new Set(tds.slice(0, 3).map(top)).size === 1 && new Set(tds.slice(3).map(top)).size === 1 && !!nw && nw.getClientRects().length === 1; }) });
      await dp.evaluate(() => document.querySelector('.s-case1-deep-dive__wrap').scrollIntoView({ block: 'center' }));
      await dp.waitForFunction(() => document.querySelector('.s-case1-deep-dive__wrap').getAttribute('data-anim') === 'done', null, { timeout: 4000 }).catch(() => {});
      await dp.waitForTimeout(1000);
      t.push({ test: 'Case 1 Deep dive · cuộn tới → ảnh nhô lên + đường kẻ chạy một lần, kết thúc: ảnh hiện đủ, kẻ đủ (data-anim="done")', ok: await dp.evaluate(() => { const w = document.querySelector('.s-case1-deep-dive__wrap'); return w.classList.contains('is-fx') && w.getAttribute('data-anim') === 'done' && [...w.querySelectorAll('.s-case1-deep-dive__th img')].every(i => { const cs = getComputedStyle(i); return cs.opacity === '1' && cs.transform === 'none'; }) && [...w.querySelectorAll('.s-case1-deep-dive__td')].every(c => getComputedStyle(c, '::before').transform === 'none'); }) });
    }
    if (await dp.evaluate(() => !!document.querySelector('[data-section="du-an"]'))) {
      t.push({ test: 'S3 · 4 thẻ, mỗi thẻ có link "Xem dự án" tới /case/{slug} và link phủ cả thẻ', ok: await dp.evaluate(() => { const cs = [...document.querySelectorAll('.s-du-an__card')]; return cs.length === 4 && cs.every(c => { const a = c.querySelector('a.s-du-an__go'); const r = c.getBoundingClientRect(); const o = a && a.getBoundingClientRect(); const af = a && getComputedStyle(a, '::after'); return a && /^\/case\/[a-z0-9-]+$/.test(a.getAttribute('href')) && af.position === 'absolute' && getComputedStyle(c).position === 'relative'; }); }) });
      await dp.evaluate(() => document.querySelector('.s-du-an__card--feat').scrollIntoView({ block: 'center' }));
      await dp.waitForTimeout(800);
      t.push({ test: 'S3 · bấm vào ảnh thẻ ★ → điểm bấm thuộc link case', ok: await dp.evaluate(() => { const m = document.querySelector('.s-du-an__card--feat .s-du-an__media').getBoundingClientRect(); const el = document.elementFromPoint(m.left + m.width / 2, m.top + m.height / 2); return !!(el && el.closest('a.s-du-an__go')); }) });
      for (const sel of ['.s-du-an__stats']) { await dp.evaluate(q => document.querySelector(q).scrollIntoView({ block: 'center' }), sel); await dp.waitForTimeout(300); }
      await dp.waitForTimeout(200);
      t.push({ test: 'S3 · Gói A ①: số 8 · 10 · 4 hiện sẵn (không đếm); 4 thẻ có khung ảnh cuộn; rê thẻ ★ → ảnh trong khung cuộn xuống', ok: await (async () => { const pre = await dp.evaluate(() => { const r = document.querySelector('[data-section="du-an"]'); return !r.hasAttribute('data-anim') && [...r.querySelectorAll('[data-count]')].every(n => n.textContent.trim() === n.dataset.count) && [...r.querySelectorAll('.s-du-an__card')].every(c => c.querySelector('.s-du-an__roll > img')); }); await dp.hover('.s-du-an__card--feat .s-du-an__media', { force: true }); await dp.waitForTimeout(2500); const ty = await dp.evaluate(() => new DOMMatrix(getComputedStyle(document.querySelector('.s-du-an__card--feat .s-du-an__desk > img')).transform).m42); await dp.mouse.move(2, 2); return pre && ty < -50; })() });
    }
    if (await dp.evaluate(() => !!document.querySelector('[data-section="cach-lam"]'))) {
      t.push({ test: 'S4 · 5 bước <ol>, mỗi bước có nhãn Bước + h3 + Ví dụ; Gói A ②: thẻ hiện sẵn (không mờ), câu dẫn tách từ, trước khi cuộn tới còn từ chưa sáng', ok: await dp.evaluate(() => { const r = document.querySelector('[data-section="cach-lam"]'); const st = [...r.querySelectorAll('ol.s-cach-lam__flow > li')]; const w = [...r.querySelectorAll('.s-cach-lam__sub .s-cach-lam__w')]; return st.length === 5 && st.every(li => li.querySelector('.eyebrow') && li.querySelector('h3') && li.querySelector('.s-cach-lam__ex li')) && !r.classList.contains('is-fx') && st.every(li => !li.classList.contains('is-dim')) && w.length > 5 && w.some(x => !x.classList.contains('is-on')); }) });
      await dp.evaluate(() => document.querySelector('.s-cach-lam__sub').scrollIntoView({ block: 'center' }));
      await dp.waitForTimeout(300);
      await dp.waitForTimeout(400);
      t.push({ test: 'S4 · cuộn tới giữa màn → câu dẫn sáng đủ; thẻ 05 viền chữ ký; chấm chạy ẩn', ok: await dp.evaluate(() => { const r = document.querySelector('[data-section="cach-lam"]'); const ns = [...r.querySelectorAll('.s-cach-lam__step')]; return [...r.querySelectorAll('.s-cach-lam__w')].every(x => x.classList.contains('is-on')) && getComputedStyle(r.querySelector('.wire-dot')).opacity === '0' && ns[4].classList.contains('is-sig'); }) });
    }
    if (await dp.evaluate(() => !!document.querySelector('[data-section="nang-luc"]'))) {
      t.push({ test: 'S5 · bảng 5 hàng × 4 cột dự án; mỗi hàng: tag N + h3 + 3 việc tiêu biểu + 2 chấm; 4 đầu cột link /case/{slug} theo thứ tự LP 1Office · Vincom · AI · Lead gen; trước khi cuộn tới: chấm ẩn', ok: await dp.evaluate(() => { const r = document.querySelector('[data-section="nang-luc"]'); const rows = [...r.querySelectorAll('tbody > tr.s-nang-luc__row')]; const hs = [...r.querySelectorAll('thead .s-nang-luc__pc a')]; return rows.length === 5 && rows.every(tr => tr.querySelector('.tag[data-n]') && tr.querySelector('h3') && tr.querySelectorAll('.s-nang-luc__ex li').length === 3 && tr.querySelectorAll('.s-nang-luc__hit').length === 2) && hs.length === 4 && hs.map(a => a.getAttribute('href')).join(' ') === '/case/landing-page-1office /case/vincom-retail /case/ai-sales-marketing /case/lead-gen-b2b-da-kenh' && r.classList.contains('is-fx') && !r.hasAttribute('data-anim'); }) });
      await dp.evaluate(() => document.querySelector('.s-nang-luc__table').scrollIntoView({ block: 'center' }));
      await dp.waitForFunction(() => document.querySelector('[data-section="nang-luc"]').getAttribute('data-anim') === 'done', null, { timeout: 5000 }).catch(() => {});
      await dp.waitForTimeout(700);
      t.push({ test: 'S5 · cuộn tới → chấm nở lần lượt từng hàng, kết thúc: 10 chấm hiện đủ (data-anim="done")', ok: await dp.evaluate(() => { const r = document.querySelector('[data-section="nang-luc"]'); return r.getAttribute('data-anim') === 'done' && [...r.querySelectorAll('.s-nang-luc__hit')].every(x => getComputedStyle(x).opacity === '1'); }) });
      await dp.hover('.s-nang-luc__pc[data-col="1"] a');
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
