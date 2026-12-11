---
# the default layout is 'page'
icon: fas fa-info-circle
order: 4
---

> LLM과 LLM 보안에 대한 도메인 지식 함양을 목표
{: .prompt-tip }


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

## 주요 포스팅
+ LLM 보안과 관련된 논문 리뷰
+ LLM 구조, 원리 개념
+ 보안 동아리 활동
+ 자격증 및 취업 준비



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

