---
# the default layout is 'page'
icon: fas fa-info-circle
order: 4
---

<style>
  .pf-card {
    border-radius: 18px;
    overflow: hidden;
    margin: 0 0 2.2rem;
    border: 1px solid color-mix(in srgb, currentColor 12%, transparent);
    box-shadow: 0 10px 30px rgba(27, 42, 74, 0.12);
  }
  .pf-cover {
    position: relative;
    height: 120px;
    background:
      linear-gradient(rgba(255, 255, 255, 0.06) 1px, transparent 1px) 0 0 / 22px 22px,
      linear-gradient(90deg, rgba(255, 255, 255, 0.06) 1px, transparent 1px) 0 0 / 22px 22px,
      linear-gradient(120deg, #1b2a4a 0%, #24407a 55%, #1f5fbf 100%);
  }
  .pf-cover .pf-code {
    position: absolute;
    right: 1.2rem;
    bottom: 0.8rem;
    font-family: "SFMono-Regular", Consolas, Menlo, monospace;
    font-size: 0.78rem;
    color: rgba(255, 255, 255, 0.55);
    letter-spacing: 0.02em;
  }
  .pf-body { padding: 0 1.6rem 1.6rem; }
  .pf-avatar {
    width: 104px;
    height: 104px;
    margin-top: -52px;
    border-radius: 50%;
    object-fit: cover;
    border: 4px solid var(--main-bg, #fff);
    background: var(--main-bg, #fff);
    box-shadow: 0 4px 14px rgba(27, 42, 74, 0.25);
  }
  .pf-name {
    margin: 0.7rem 0 0.15rem;
    font-size: 1.75rem;
    font-weight: 800;
    letter-spacing: -0.01em;
    line-height: 1.2;
  }
  .pf-name span { color: var(--link-color); }
  .pf-role {
    font-family: "SFMono-Regular", Consolas, Menlo, monospace;
    font-size: 0.85rem;
    opacity: 0.6;
  }
  .pf-intro { margin: 1rem 0 0; font-size: 1.02rem; line-height: 1.75; }
  .pf-intro strong { color: var(--link-color); }
  .pf-foot {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 0.45rem;
    margin-top: 1.1rem;
  }
  .pf-chip {
    padding: 0.2rem 0.65rem;
    border-radius: 6px;
    font-family: "SFMono-Regular", Consolas, Menlo, monospace;
    font-size: 0.8rem;
    color: var(--link-color);
    background: color-mix(in srgb, var(--link-color) 10%, transparent);
  }
  .pf-gh {
    margin-left: auto;
    display: inline-flex;
    align-items: center;
    gap: 0.4rem;
    padding: 0.35rem 0.9rem;
    border-radius: 999px;
    font-size: 0.85rem;
    font-weight: 600;
    color: #fff !important;
    background: #1b2a4a;
    text-decoration: none !important;
    border: none !important;
  }
  .pf-gh:hover { background: #1f5fbf; }
  .bl-topics {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(210px, 1fr));
    gap: 0.6rem;
    margin: 0.8rem 0 1.4rem;
  }
  .bl-topic {
    display: flex;
    align-items: center;
    gap: 0.7rem;
    padding: 0.7rem 0.9rem;
    border-radius: 12px;
    border: 1px solid color-mix(in srgb, currentColor 10%, transparent);
  }
  .bl-topic i {
    width: 2rem;
    height: 2rem;
    display: grid;
    place-items: center;
    border-radius: 9px;
    color: var(--link-color);
    background: color-mix(in srgb, var(--link-color) 12%, transparent);
  }
  .bl-stats {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 0.6rem;
    margin: 0 0 1.4rem;
  }
  @media (max-width: 576px) { .bl-stats { grid-template-columns: repeat(2, 1fr); } }
  .bl-stat {
    padding: 0.9rem 1rem;
    border-radius: 12px;
    border: 1px solid color-mix(in srgb, currentColor 10%, transparent);
    background: color-mix(in srgb, var(--link-color) 4%, transparent);
  }
  .bl-stat .k { font-size: 0.78rem; font-weight: 600; opacity: 0.6; }
  .bl-stat .v { margin-top: 0.2rem; font-size: 1.55rem; font-weight: 800; line-height: 1.2; color: var(--link-color); }
  .bl-stat .v small { font-size: 0.8rem; font-weight: 600; opacity: 0.7; }
  .act-head {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    align-items: baseline;
    gap: 0.4rem;
    margin-bottom: 0.7rem;
  }
  .act-title { font-weight: 700; }
  .act-sum { font-size: 0.85rem; opacity: 0.65; }
  .act-months {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(168px, 1fr));
    gap: 0.7rem;
  }
  .act-month {
    padding: 0.8rem 0.85rem 0.75rem;
    border-radius: 14px;
    border: 1px solid color-mix(in srgb, currentColor 10%, transparent);
  }
  .act-month.has { background: color-mix(in srgb, var(--link-color) 4%, transparent); }
  .act-mh {
    display: flex;
    justify-content: space-between;
    align-items: baseline;
    margin-bottom: 0.55rem;
    font-family: "SFMono-Regular", Consolas, Menlo, monospace;
  }
  .act-mh b { font-size: 0.9rem; }
  .act-mh span { font-size: 0.75rem; color: var(--link-color); font-weight: 700; }
  .act-grid { display: grid; grid-template-columns: repeat(7, 1fr); gap: 4px; }
  .act-day {
    aspect-ratio: 1;
    display: grid;
    place-items: center;
    text-decoration: none !important;
    border: none !important;
  }
  .act-day::before {
    content: "";
    width: 26%;
    height: 26%;
    border-radius: 50%;
    background: color-mix(in srgb, currentColor 18%, transparent);
  }
  .act-day.l1::before, .act-day.l2::before, .act-day.l3::before { width: 62%; height: 62%; }
  .act-day.l1::before { background: color-mix(in srgb, var(--link-color) 50%, transparent); }
  .act-day.l2::before { width: 76%; height: 76%; background: color-mix(in srgb, var(--link-color) 78%, transparent); }
  .act-day.l3::before {
    width: 90%;
    height: 90%;
    background: var(--link-color);
    box-shadow: 0 0 0 3px color-mix(in srgb, var(--link-color) 22%, transparent);
  }
  a.act-day:hover::before { transform: scale(1.18); transition: transform 0.15s; }
  .act-day.today::before { outline: 1.5px solid var(--link-color); outline-offset: 2px; }
  .act-legend {
    display: flex;
    align-items: center;
    justify-content: flex-end;
    gap: 0.35rem;
    margin-top: 0.6rem;
    font-size: 0.75rem;
    opacity: 0.7;
  }
  .act-legend .act-day { width: 14px; }
</style>

<div class="pf-card">
  <div class="pf-cover"><span class="pf-code">while (true) { learn(); secure(); }</span></div>
  <div class="pf-body">
    <img class="pf-avatar" src="{{ site.avatar | relative_url }}" alt="HHJ7048 프로필 사진">
    <div class="pf-name">HHJ7048 <span>GitBlog</span></div>
    <div class="pf-role">LLM Security Researcher</div>
    <p class="pf-intro"><strong>LLM 보안</strong>을 연구한다.<br>LLM을 더 안전하고 효율적으로 만들고, LLM을 이용해 보안 문제를 해결하는 방법을 연구한다.</p>
    <div class="pf-foot">
      <span class="pf-chip">prompt-injection</span>
      <span class="pf-chip">system-prompt-leakage</span>
      <span class="pf-chip">guard-model</span>
      <a class="pf-gh" href="https://github.com/HHJ7048" target="_blank" rel="noopener"><i class="fab fa-github"></i>GitHub</a>
    </div>
  </div>
</div>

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

## 블로그 소개

LLM과 LLM 보안을 공부하면서 배운 것을 정리하는 공간이다.

<div class="bl-topics">
  <div class="bl-topic"><i class="fas fa-file-lines"></i>LLM 보안 논문 리뷰</div>
  <div class="bl-topic"><i class="fas fa-brain"></i>LLM 구조와 원리</div>
  <div class="bl-topic"><i class="fas fa-user-shield"></i>보안 동아리 활동</div>
  <div class="bl-topic"><i class="fas fa-certificate"></i>자격증과 취업 준비</div>
</div>

<div class="bl-stats">
  <div class="bl-stat"><div class="k">오늘 방문자</div><div class="v" id="vc-today">…</div></div>
  <div class="bl-stat"><div class="k">전체 방문자</div><div class="v" id="vc-total">…</div></div>
  <div class="bl-stat"><div class="k">전체 글</div><div class="v">{{ site.posts | size }}<small> 편</small></div></div>
  <div class="bl-stat"><div class="k">최근 글</div><div class="v" style="font-size:1.15rem;padding-top:0.3rem">{{ site.posts.first.date | date: '%Y.%m.%d' }}</div></div>
</div>

<div class="act-head">
  <div class="act-title"><i class="fas fa-seedling"></i> Posting Log</div>
  <div class="act-sum" id="act-sum"></div>
</div>
<div class="act-months" id="act-months"></div>
<div class="act-legend">적음<span class="act-day l1"></span><span class="act-day l2"></span><span class="act-day l3"></span>많음</div>
<script type="application/json" id="act-data">[{% for p in site.posts %}{"d":{{ p.date | date: '%Y-%m-%d' | jsonify }},"t":{{ p.title | jsonify }},"u":{{ p.url | relative_url | jsonify }}}{% unless forloop.last %},{% endunless %}{% endfor %}]</script>
<script src="{{ '/assets/js/about-activity.js' | relative_url }}" defer></script>
