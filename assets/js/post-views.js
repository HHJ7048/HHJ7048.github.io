// 글 상단(작성자 / 읽는 시간 줄)에 글별 조회수를 표시한다.
// about 탭의 visitor-counter.js와 같은 abacus 카운터를 쓰고,
// 같은 브라우저에서는 글마다 하루 1회만 증가시킨다.
(function () {
  var meta = document.querySelector('article .post-meta .d-flex > div');
  if (!meta || !window.crypto || !crypto.subtle) return;

  var BASE = 'https://abacus.jasoncameron.dev';
  var NS = 'hhj7048-github-io';

  var wrap = document.createElement('span');
  wrap.className = 'post-views';
  wrap.style.marginRight = '0.75rem';
  wrap.innerHTML = '<i class="far fa-eye fa-fw me-1"></i><em>-</em> 조회';
  meta.insertBefore(wrap, meta.firstChild);
  var numEl = wrap.querySelector('em');

  // abacus 키는 영문/숫자만 허용되므로 글 주소(한글 포함)를 해시해서 키로 쓴다.
  var path = decodeURIComponent(location.pathname).replace(/\/+$/, '') || '/';
  var todayStr = new Date().toLocaleDateString('sv-SE', { timeZone: 'Asia/Seoul' });

  function call(action, key) {
    return fetch(BASE + '/' + action + '/' + NS + '/' + key).then(function (res) {
      if (res.status === 404) return { value: 0 };
      if (!res.ok) throw new Error('HTTP ' + res.status);
      return res.json();
    }).then(function (data) { return data.value; });
  }

  crypto.subtle.digest('SHA-256', new TextEncoder().encode(path))
    .then(function (buf) {
      var hex = Array.from(new Uint8Array(buf)).slice(0, 12)
        .map(function (b) { return b.toString(16).padStart(2, '0'); }).join('');
      var key = 'post-' + hex;
      var flagKey = 'hhj7048_post_' + hex + '_' + todayStr;

      var counted = false;
      try { counted = localStorage.getItem(flagKey) === '1'; } catch (e) {}

      if (counted) return call('get', key);
      return call('hit', key).then(function (v) {
        try { localStorage.setItem(flagKey, '1'); } catch (e) {}
        return v;
      });
    })
    .then(function (v) { numEl.textContent = Number(v).toLocaleString(); })
    .catch(function (err) { console.error('[post-views]', err); });
})();
