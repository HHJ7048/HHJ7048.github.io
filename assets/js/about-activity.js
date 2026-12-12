/*
 * about 탭 Posting Log: 글 쓴 날짜를 월별 카드에 점으로 찍는다.
 * 글 목록은 about.md의 <script type="application/json" id="act-data">에 빌드할 때 Liquid로 들어간다.
 * 점 크기·진하기: 그날 쓴 글 수 (1편 l1, 2편 l2, 3편 이상 l3). 점을 누르면 그날 글로 이동.
 */
(function () {
  var box = document.getElementById('act-months');
  var dataEl = document.getElementById('act-data');
  if (!box || !dataEl) return;

  var posts;
  try { posts = JSON.parse(dataEl.textContent); } catch (e) { return; }
  if (!posts.length) return;

  var byDay = {};
  posts.forEach(function (p) { (byDay[p.d] = byDay[p.d] || []).push(p); });

  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
  }

  var today = new Date().toLocaleDateString('sv-SE', { timeZone: 'Asia/Seoul' });
  var dates = Object.keys(byDay).sort();
  var first = dates[0].split('-').map(Number);
  var now = today.split('-').map(Number);

  var y = first[0], m = first[1];
  var html = '';
  var busiest = dates[0];

  while (y < now[0] || (y === now[0] && m <= now[1])) {
    var days = new Date(y, m, 0).getDate();
    var lead = (new Date(y, m - 1, 1).getDay() + 6) % 7; /* 월요일 시작 */
    var cells = '';
    var count = 0;
    for (var i = 0; i < lead; i++) cells += '<span></span>';
    for (var d = 1; d <= days; d++) {
      var key = y + '-' + pad(m) + '-' + pad(d);
      var list = byDay[key];
      var cls = 'act-day' + (key === today ? ' today' : '');
      if (list) {
        count += list.length;
        if (list.length > byDay[busiest].length) busiest = key;
        cls += ' l' + Math.min(list.length, 3);
        var tip = key + ' · ' + list.length + '편\n' + list.map(function (p) { return '· ' + p.t; }).join('\n');
        cells += '<a class="' + cls + '" href="' + esc(list[0].u) + '" title="' + esc(tip) + '" aria-label="' + esc(tip) + '"></a>';
      } else {
        cells += '<span class="' + cls + '" title="' + key + '"></span>';
      }
    }
    html += '<div class="act-month' + (count ? ' has' : '') + '">' +
      '<div class="act-mh"><b>' + y + '.' + pad(m) + '</b><span>' + (count ? count + '편' : '') + '</span></div>' +
      '<div class="act-grid">' + cells + '</div></div>';
    m++;
    if (m > 12) { m = 1; y++; }
  }

  box.innerHTML = html;

  var sum = document.getElementById('act-sum');
  if (sum) {
    sum.textContent = dates.length + '일 동안 ' + posts.length + '편 · 가장 많이 쓴 날 ' +
      busiest.replace(/-/g, '.') + ' (' + byDay[busiest].length + '편)';
  }
})();
