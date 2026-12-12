---
title: Community
icon: fas fa-pen-to-square
order: 3
---

<style>
  .gb-card {
    display: flex;
    align-items: center;
    gap: 1.1rem;
    padding: 1.3rem 1.5rem;
    margin: 0 0 1.5rem;
    border-radius: 18px;
    color: #fff;
    background: #1b2a4a;
    box-shadow: 0 10px 30px rgba(27, 42, 74, 0.15);
  }
  .gb-card i {
    flex: none;
    width: 3rem;
    height: 3rem;
    display: grid;
    place-items: center;
    border-radius: 14px;
    font-size: 1.3rem;
    background: rgba(255, 255, 255, 0.12);
  }
  .gb-card .gb-t { font-size: 1.15rem; font-weight: 800; }
</style>

<div class="gb-card">
  <i class="fas fa-pen-to-square"></i>
  <div class="gb-t">Community</div>
</div>

{%- assign gc = site.comments.giscus -%}
<div class="giscus"></div>
<script src="https://giscus.app/client.js" data-repo="{{ gc.repo }}" data-repo-id="{{ gc.repo_id }}" data-category="{{ gc.category }}" data-category-id="{{ gc.category_id }}" data-mapping="pathname" data-strict="0" data-reactions-enabled="0" data-emit-metadata="0" data-input-position="top" data-theme="{{ '/assets/css/giscus-theme.css' | absolute_url }}" data-lang="ko" data-loading="lazy" crossorigin="anonymous" async></script>
