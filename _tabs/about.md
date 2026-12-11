---
# the default layout is 'page'
icon: fas fa-info-circle
order: 4
---

<style>
  .term {
    background: #1e1e1e;
    color: #d4d4d4;
    border-radius: 10px;
    margin: 0 0 1.5rem;
    font-family: "SFMono-Regular", Consolas, "Liberation Mono", Menlo, monospace;
    font-size: 0.92rem;
    box-shadow: 0 6px 18px rgba(0, 0, 0, 0.18);
    overflow: hidden;
  }
  .term-bar {
    display: flex;
    align-items: center;
    gap: 6px;
    padding: 0.55rem 0.8rem;
    background: #2d2d2d;
  }
  .term-bar span { width: 11px; height: 11px; border-radius: 50%; display: inline-block; }
  .term-bar .t-title { width: auto; height: auto; margin-left: 0.6rem; font-size: 0.8rem; color: #9a9a9a; }
  .term-body { padding: 0.9rem 1.1rem 1.1rem; min-height: 19rem; white-space: pre-wrap; line-height: 1.7; }
  .term-body .p { color: #6a9955; }
  .term-body .c { color: #dcdcaa; }
  .term-body .o { color: #9cdcfe; }
  .term-cursor {
    display: inline-block;
    width: 0.55em;
    height: 1.05em;
    background: #d4d4d4;
    vertical-align: text-bottom;
    animation: term-blink 1s steps(1) infinite;
  }
  @keyframes term-blink { 50% { opacity: 0; } }
</style>

<div class="term">
  <div class="term-bar">
    <span style="background:#ff5f56"></span><span style="background:#ffbd2e"></span><span style="background:#27c93f"></span>
    <span class="t-title">hhj7048@blog: ~</span>
  </div>
  <div class="term-body" id="term-body"></div>
</div>

<script>
  (function () {
    var body = document.getElementById('term-body');
    if (!body) return;
    var lines = [
      { cmd: 'whoami', out: 'HHJ7048' },
      { cmd: 'cat role.txt', out: 'Yeungnam Univ. · LLM Security Researcher' },
      { cmd: 'cat goal.txt', out: 'LLM과 LLM 보안에 대한 도메인 지식 함양을 목표' },
      { cmd: 'cat interests.txt', out: 'prompt-injection  system-prompt-leakage  guard-model' },
      { cmd: 'ls posts/', out: '- LLM 보안과 관련된 논문 리뷰
- LLM 구조, 원리 개념
- 보안 동아리 활동
- 자격증 및 취업 준비' }
    ];
    var PROMPT = '$ ';
    function esc(s) { return s.replace(/&/g, '&amp;').replace(/</g, '&lt;'); }
    function promptHtml(cmd) { return '<span class="p">' + PROMPT + '</span><span class="c">' + esc(cmd) + '</span>'; }
    var cursor = '<span class="term-cursor"></span>';
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      body.innerHTML = lines.map(function (l) {
        return promptHtml(l.cmd) + '\n<span class="o">' + esc(l.out) + '</span>';
      }).join('\n') + '\n<span class="p">' + PROMPT + '</span>' + cursor;
      return;
    }
    var done = '';
    var i = 0;
    function typeLine() {
      if (i >= lines.length) {
        body.innerHTML = done + '<span class="p">' + PROMPT + '</span>' + cursor;
        return;
      }
      var l = lines[i];
      var n = 0;
      (function step() {
        body.innerHTML = done + promptHtml(l.cmd.slice(0, n)) + cursor;
        if (n < l.cmd.length) {
          n++;
          setTimeout(step, 55 + Math.random() * 60);
        } else {
          setTimeout(function () {
            done += promptHtml(l.cmd) + '\n<span class="o">' + esc(l.out) + '</span>\n';
            i++;
            body.innerHTML = done + cursor;
            setTimeout(typeLine, 450);
          }, 300);
        }
      })();
    }
    setTimeout(typeLine, 400);
  })();
</script>

## 기술 스택

<style>
  .stack-group { margin: 0.6rem 0 1.2rem; }
  .stack-group .stack-label {
    font-size: 0.85rem;
    font-weight: 600;
    opacity: 0.6;
    margin-bottom: 0.45rem;
  }
  .stack-badges { display: flex; flex-wrap: wrap; gap: 0.45rem; }
  .stack-badge {
    --c: #6c757d;
    display: inline-flex;
    align-items: center;
    gap: 0.4rem;
    padding: 0.3rem 0.75rem;
    border-radius: 999px;
    font-size: 0.9rem;
    font-weight: 600;
    border: 1px solid color-mix(in srgb, var(--c) 45%, transparent);
    background: color-mix(in srgb, var(--c) 12%, transparent);
  }
  .stack-badge i, .stack-badge .emoji { color: var(--c); }
</style>

<div class="stack-group">
  <div class="stack-label">Language &amp; Tools</div>
  <div class="stack-badges">
    <span class="stack-badge" style="--c:#5c6bc0"><i class="fas fa-c"></i>C</span>
    <span class="stack-badge" style="--c:#3776ab"><i class="fab fa-python"></i>Python</span>
    <span class="stack-badge" style="--c:#ee4c2c"><i class="fas fa-fire"></i>PyTorch</span>
    <span class="stack-badge" style="--c:#f5a623"><span class="emoji">🤗</span>Hugging Face</span>
    <span class="stack-badge" style="--c:#e76f00"><i class="fab fa-java"></i>Java</span>
    <span class="stack-badge" style="--c:#d9a400"><i class="fab fa-linux"></i>Linux</span>
  </div>
</div>

<div class="stack-group">
  <div class="stack-label">Math</div>
  <div class="stack-badges">
    <span class="stack-badge" style="--c:#8e44ad"><i class="fas fa-square-root-variable"></i>미적분</span>
    <span class="stack-badge" style="--c:#16a085"><i class="fas fa-table-cells"></i>선형대수</span>
    <span class="stack-badge" style="--c:#0984e3"><i class="fas fa-diagram-project"></i>이산수학</span>
    <span class="stack-badge" style="--c:#2e86de"><i class="fas fa-chart-simple"></i>통계학</span>
  </div>
</div>

<div class="stack-group">
  <div class="stack-label">Computer Science</div>
  <div class="stack-badges">
    <span class="stack-badge" style="--c:#e84393"><i class="fas fa-layer-group"></i>자료구조</span>
    <span class="stack-badge" style="--c:#636e72"><i class="fas fa-microchip"></i>논리회로</span>
    <span class="stack-badge" style="--c:#0097e6"><i class="fas fa-memory"></i>컴퓨터구조</span>
    <span class="stack-badge" style="--c:#27ae60"><i class="fas fa-network-wired"></i>컴퓨터네트워크</span>
    <span class="stack-badge" style="--c:#a55eea"><i class="fas fa-brain"></i>인공지능</span>
    <span class="stack-badge" style="--c:#e67e22"><i class="fab fa-osi"></i>오픈소스 SW</span>
  </div>
</div>

<div class="stack-group">
  <div class="stack-label">Security</div>
  <div class="stack-badges">
    <span class="stack-badge" style="--c:#2d98da"><i class="fas fa-shield-halved"></i>보안기초</span>
    <span class="stack-badge" style="--c:#b7795b"><i class="fas fa-terminal"></i>시스템 프로그래밍 보안</span>
    <span class="stack-badge" style="--c:#c0392b"><i class="fas fa-user-shield"></i>LLM 보안</span>
  </div>
</div>



<hr>

<style>
  .visitor-counter {
    width: 100%;
    max-width: 600px;
    margin: 2rem auto;
    border-collapse: collapse;
    table-layout: fixed;
  }
  .visitor-counter th,
  .visitor-counter td {
    width: 50%;
    border: 1px solid color-mix(in srgb, currentColor 18%, transparent);
    padding: 1.1rem 0.6rem;
    text-align: center;
  }
  .visitor-counter thead th {
    font-size: clamp(0.95rem, 3.5vw, 1.2rem);
    font-weight: 600;
    opacity: 0.65;
  }
  .visitor-counter tbody td {
    font-size: clamp(1.6rem, 8vw, 2.6rem);
    font-weight: 700;
    line-height: 1.3;
  }
</style>

<table id="visitor-counter" class="visitor-counter">
  <thead>
    <tr>
      <th>오늘 조회수</th>
      <th>전체 조회수</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td id="vc-today">-</td>
      <td id="vc-total">-</td>
    </tr>
  </tbody>
</table>

<script src="{{ '/assets/js/visitor-counter.js' | relative_url }}" defer></script>
<hr>

