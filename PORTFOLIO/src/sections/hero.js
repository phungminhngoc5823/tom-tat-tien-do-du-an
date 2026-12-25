/* S1 · Hero — hiệu ứng vào trang (hiệu ứng chính duy nhất, chạy một lần). Chỉ chạy trong [data-section="hero"].
   - Không JS hoặc bật giảm chuyển động: không làm gì, mọi nội dung hiện ngay.
   - ?fx=0: tắt hiệu ứng (để so sánh trước/sau).
   - Trong lúc chạy, section mang data-anim="run" (QA chờ tới khi thành "done" rồi mới đo). */
(function () {
  var root = document.querySelector('[data-section="hero"]');
  if (!root) { return; }
  if (/[?&]fx=0(&|$)/.test(location.search)) { root.classList.add('is-fx-off'); return; }
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { return; }

  // Tách "Marketing" thành từng chữ cái để nổi lên lần lượt; bản đọc cho trình đọc màn hình giữ nguyên chữ liền.
  var d = root.querySelector('.s-hero__display');
  var word = d.textContent.trim();
  d.textContent = '';
  var sr = document.createElement('span');
  sr.className = 'visually-hidden';
  sr.textContent = word;
  var letters = document.createElement('span');
  letters.setAttribute('aria-hidden', 'true');
  word.split('').forEach(function (ch, i) {
    var s = document.createElement('span');
    s.className = 's-hero__ch';
    s.style.setProperty('--i', i);
    s.textContent = ch;
    letters.appendChild(s);
  });
  d.appendChild(sr);
  d.appendChild(letters);

  root.setAttribute('data-anim', 'run');
  root.classList.add('is-anim');
  requestAnimationFrame(function () { requestAnimationFrame(function () { root.classList.add('is-in'); }); });

  // Xong hiệu ứng: trả về chữ liền (giữ kerning của font), bỏ trạng thái chạy.
  setTimeout(function () {
    d.textContent = word;
    root.classList.remove('is-anim', 'is-in');
    root.setAttribute('data-anim', 'done');
  }, 2600);

})();
