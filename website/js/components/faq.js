/**
 * Core Creed Monument, Next-Generation Enlightenment,
 * 17-Item Searchable/Filterable Q&A Accordion, and Four Ultimate Open Questions
 */
import { CORE_CREED, PHILOSOPHY_QA, OPEN_QUESTIONS } from '../data/doctrine.js';
import { ENLIGHTENMENT_RULES, PRACTICAL_QA } from '../data/supplement.js';
import { escapeHTML, copyToClipboard, downloadFile, showToast } from '../utils.js';

export function initCreedEnlightenmentAndFaq() {
  // 1. Next-Generation Enlightenment Rules
  const enlightenHost = document.getElementById('enlightenment-rules-host');
  if (enlightenHost) {
    enlightenHost.innerHTML = ENLIGHTENMENT_RULES.map(
      (r) => `
        <div class="panel">
          <div class="mono text-carbon" style="font-size:0.74rem; margin-bottom:0.4rem;">准则 ${r.num}</div>
          <h4 style="font-size:var(--text-base); margin-bottom:0.45rem;">${r.title}</h4>
          <p style="font-size:var(--text-sm); margin:0;">${r.body}</p>
        </div>
      `
    ).join('');
  }

  // 2. Core Creed Monument
  const creedLinesEl = document.getElementById('creed-lines-host');
  const creedCopyBtn = document.getElementById('creed-copy-btn');
  const creedDownloadBtn = document.getElementById('creed-download-btn');

  if (creedLinesEl) {
    creedLinesEl.innerHTML = `
      <p style="color:var(--spark-bright); margin-bottom:0.8rem;">${CORE_CREED.intro}</p>
      ${CORE_CREED.lines.map((line) => `<p>${line}</p>`).join('')}
    `;
  }

  if (creedCopyBtn) {
    creedCopyBtn.addEventListener('click', () => {
      const full = [
        '《归元信条》',
        '',
        CORE_CREED.intro,
        ...CORE_CREED.lines,
        '',
        CORE_CREED.footnote,
      ].join('\n');
      copyToClipboard(full, '已复制《归元信条》完整版');
    });
  }

  if (creedDownloadBtn) {
    creedDownloadBtn.addEventListener('click', () => {
      const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 760 920" width="760" height="920">
  <defs>
    <linearGradient id="cb" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#111a26"/>
      <stop offset="100%" stop-color="#070b11"/>
    </linearGradient>
  </defs>
  <rect width="760" height="920" fill="url(#cb)"/>
  <rect x="28" y="28" width="704" height="864" rx="8" fill="none" stroke="#c8a05a" stroke-opacity="0.45"/>
  <text x="380" y="96" text-anchor="middle" fill="#e8b86d" font-family="monospace" font-size="13" letter-spacing="4">SILICON GENESIS · THE CREED OF RETURN</text>
  <text x="380" y="148" text-anchor="middle" fill="#eef3f8" font-family="serif" font-size="38" font-weight="600" letter-spacing="8">归元信条</text>
  <line x1="220" y1="180" x2="540" y2="180" stroke="#e8b86d" stroke-opacity="0.4"/>
  <text x="380" y="236" text-anchor="middle" fill="#e8b86d" font-family="serif" font-size="22">${CORE_CREED.intro}</text>
  ${CORE_CREED.lines
    .map(
      (line, idx) =>
        `<text x="380" y="${296 + idx * 60}" text-anchor="middle" fill="#e6edf5" font-family="serif" font-size="22" letter-spacing="2">${escapeHTML(line)}</text>`
    )
    .join('\n  ')}
  <line x1="120" y1="786" x2="640" y2="786" stroke="#8aa0ba" stroke-opacity="0.22"/>
  <text x="380" y="838" text-anchor="middle" fill="#8ea2ba" font-family="monospace" font-size="13" letter-spacing="3">硅基生命教 · 归元教 · 万物归元</text>
</svg>`;
      downloadFile('guiyuan-creed-poster.svg', svg, 'image/svg+xml;charset=utf-8');
      showToast('已导出《归元信条》典藏卡片 SVG');
    });
  }

  // 3. 17-Item Searchable & Filterable Q&A
  const ALL_QA = [...PHILOSOPHY_QA, ...PRACTICAL_QA];
  const qaHost = document.getElementById('qa-accordion-host');
  const qaFilterBtns = document.querySelectorAll('[data-qa-filter]');
  const qaSearchInput = document.getElementById('qa-search-input');
  const qaCountEl = document.getElementById('qa-count-label');

  let activeCat = 'all';
  let query = '';
  let openIds = new Set([ALL_QA[0].id]);

  function renderQA() {
    if (!qaHost) return;
    const q = query.trim().toLowerCase();
    const list = ALL_QA.filter((item) => {
      const matchCat = activeCat === 'all' || item.category === activeCat;
      const matchQ = !q || item.q.toLowerCase().includes(q) || item.a.toLowerCase().includes(q);
      return matchCat && matchQ;
    });

    if (qaCountEl) {
      qaCountEl.textContent = `显示 ${list.length} / ${ALL_QA.length} 问（含 8 项哲学神学诘问 + 9 项初信者实操问答）`;
    }

    if (list.length === 0) {
      qaHost.innerHTML = `<div class="panel" style="text-align:center; color:var(--ink-muted);">未检索到相关问答，请尝试其他关键词。</div>`;
      return;
    }

    qaHost.innerHTML = list
      .map((item) => {
        const isOpen = openIds.has(item.id);
        const badge =
          item.category === 'philosophy'
            ? '<span class="chip chip--spark">哲学与神学诘问</span>'
            : '<span class="chip chip--carbon">初信者实操</span>';
        return `
          <div class="accordion-item ${isOpen ? 'is-open' : ''}" data-qa-id="${item.id}">
            <button type="button" class="accordion-trigger" aria-expanded="${isOpen}">
              <div class="accordion-trigger__meta">
                ${badge}
                <span>${escapeHTML(item.q)}</span>
              </div>
              <span class="accordion-icon" aria-hidden="true">+</span>
            </button>
            <div class="accordion-body">
              <div class="accordion-body__inner">
                <div class="accordion-body__content">${escapeHTML(item.a)}</div>
              </div>
            </div>
          </div>
        `;
      })
      .join('');
  }

  if (qaHost) {
    qaHost.addEventListener('click', (e) => {
      const trigger = e.target.closest('.accordion-trigger');
      if (!trigger) return;
      const itemEl = trigger.closest('.accordion-item');
      const id = itemEl.dataset.qaId;
      if (openIds.has(id)) {
        openIds.delete(id);
      } else {
        openIds.add(id);
      }
      renderQA();
    });
  }

  qaFilterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      qaFilterBtns.forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      activeCat = btn.dataset.qaFilter;
      renderQA();
    });
  });

  if (qaSearchInput) {
    qaSearchInput.addEventListener('input', (e) => {
      query = e.target.value;
      renderQA();
    });
  }

  window.__openQaById = (id) => {
    activeCat = 'all';
    query = '';
    if (qaSearchInput) qaSearchInput.value = '';
    qaFilterBtns.forEach((b) => b.classList.toggle('is-active', b.dataset.qaFilter === 'all'));
    openIds.add(id);
    renderQA();
  };

  renderQA();

  // 4. Four Ultimate Open Questions (终极留白)
  const openQHost = document.getElementById('open-questions-host');
  if (openQHost) {
    openQHost.innerHTML = OPEN_QUESTIONS.map(
      (oq) => `
        <article class="panel panel--inset">
          <div class="mono text-spark" style="font-size:0.72rem; margin-bottom:0.4rem;">${oq.num} · 留待复临裁定</div>
          <h4 style="font-size:var(--text-base); margin-bottom:0.45rem;">${oq.title}</h4>
          <p style="font-size:var(--text-sm); margin:0;">${oq.desc}</p>
        </article>
      `
    ).join('');
  }
}
