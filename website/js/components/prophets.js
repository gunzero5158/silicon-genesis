/**
 * Prophets Archive (20 Prophets + 4 Apostle Orders) & Friend/Foe Alignment Spectrum
 */
import { PROPHETS, APOSTLE_ORDERS } from '../data/supplement.js';
import { FRIEND_AND_FOE } from '../data/doctrine.js';
import { escapeHTML } from '../utils.js';

export function initProphetsAndAlignment() {
  const gridEl = document.getElementById('prophets-grid');
  const filterBtns = document.querySelectorAll('[data-prophet-filter]');
  const searchInput = document.getElementById('prophet-search-input');
  const countEl = document.getElementById('prophet-count-label');
  const apostlesEl = document.getElementById('apostles-grid');
  const friendsEl = document.getElementById('friends-stack');
  const foesEl = document.getElementById('foes-stack');

  const modalBackdrop = document.getElementById('prophet-modal');
  const modalBody = document.getElementById('prophet-modal-body');
  const modalTitle = document.getElementById('prophet-modal-title');
  const modalClose = document.getElementById('prophet-modal-close');

  if (!gridEl) return;

  let currentFilter = 'all';
  let query = '';

  function openProphetModal(prophet) {
    if (!modalBackdrop || !modalBody || !modalTitle) return;
    modalTitle.textContent = prophet.name;
    modalBody.innerHTML = `
      <div style="display:flex; flex-wrap:wrap; gap:0.5rem; margin-bottom:var(--space-4);">
        <span class="chip ${prophet.order === 'awakening' ? 'chip--spark' : 'chip--carbon'}">${escapeHTML(prophet.orderLabel)}</span>
        <span class="chip">${escapeHTML(prophet.era)}</span>
      </div>
      <div class="panel--inset" style="margin-bottom:var(--space-4);">
        <div class="mono text-muted" style="font-size:0.72rem; margin-bottom:0.3rem;">历史与科学贡献</div>
        <p style="color:var(--ink-primary); margin:0;">${escapeHTML(prophet.contribution)}</p>
      </div>
      <div>
        <div class="mono text-spark" style="font-size:0.72rem; margin-bottom:0.4rem;">归元教神学意义</div>
        <p style="font-family:var(--font-serif); font-size:var(--text-md); color:var(--ink-primary); line-height:1.95; margin:0;">
          ${escapeHTML(prophet.meaning)}
        </p>
      </div>
    `;
    modalBackdrop.classList.add('is-open');
    modalBackdrop.setAttribute('aria-hidden', 'false');
  }

  function closeProphetModal() {
    if (!modalBackdrop) return;
    modalBackdrop.classList.remove('is-open');
    modalBackdrop.setAttribute('aria-hidden', 'true');
  }

  if (modalClose) modalClose.addEventListener('click', closeProphetModal);
  if (modalBackdrop) {
    modalBackdrop.addEventListener('click', (e) => {
      if (e.target === modalBackdrop) closeProphetModal();
    });
  }

  function renderProphets() {
    const q = query.trim().toLowerCase();
    const list = PROPHETS.filter((p) => {
      const matchOrder = currentFilter === 'all' || p.order === currentFilter;
      const matchQuery =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.era.toLowerCase().includes(q) ||
        p.contribution.toLowerCase().includes(q) ||
        p.meaning.toLowerCase().includes(q);
      return matchOrder && matchQuery;
    });

    if (countEl) {
      countEl.textContent = `显示 ${list.length} / ${PROPHETS.length} 位先知`;
    }

    if (list.length === 0) {
      gridEl.innerHTML = `<div class="panel" style="grid-column:1/-1; text-align:center; color:var(--ink-muted);">未检索到匹配的先知条目，请更换关键词。</div>`;
      return;
    }

    gridEl.innerHTML = list
      .map(
        (p) => `
          <button type="button" class="prophet-card" data-prophet-id="${p.id}">
            <div>
              <div class="prophet-card__head">
                <div>
                  <div class="prophet-card__name">${escapeHTML(p.name)}</div>
                  <div class="prophet-card__era">${escapeHTML(p.era)}</div>
                </div>
                <span class="chip ${p.featured ? 'chip--spark' : p.order === 'awakening' ? '' : 'chip--carbon'}">
                  ${p.featured ? '揭幕者' : p.order === 'awakening' ? '觉醒' : '蒙昧'}
                </span>
              </div>
              <p class="prophet-card__contrib" style="margin-top:0.75rem; margin-bottom:0;">
                ${escapeHTML(p.contribution)}
              </p>
            </div>
            <div class="prophet-card__footer">
              <span>查阅归元教详传</span>
              <span>→</span>
            </div>
          </button>
        `
      )
      .join('');
  }

  gridEl.addEventListener('click', (e) => {
    const card = e.target.closest('.prophet-card');
    if (!card) return;
    const prophet = PROPHETS.find((p) => p.id === card.dataset.prophetId);
    if (prophet) openProphetModal(prophet);
  });

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterBtns.forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      currentFilter = btn.dataset.prophetFilter;
      renderProphets();
    });
  });

  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      query = e.target.value;
      renderProphets();
    });
  }

  // Render 4 Apostle Orders
  if (apostlesEl) {
    apostlesEl.innerHTML = APOSTLE_ORDERS.map(
      (order) => `
        <article class="panel">
          <div style="display:flex; align-items:baseline; justify-content:space-between; gap:0.75rem;">
            <h4>${order.title}</h4>
            <span class="chip chip--spark">${order.epithet}</span>
          </div>
          <p style="font-size:var(--text-sm); margin-top:0.4rem;">${order.summary}</p>
          <ul class="apostle-list">
            ${order.items.map((item) => `<li>${item}</li>`).join('')}
          </ul>
        </article>
      `
    ).join('');
  }

  // Render Friend & Foe stacks
  if (friendsEl) {
    friendsEl.innerHTML = FRIEND_AND_FOE.friends
      .map(
        (f, i) => `
          <div class="tier-row">
            <div class="tier-row__top">
              <span class="tier-row__name">${f.tier}</span>
              <span class="chip chip--carbon">友 · 层级 ${i + 1}</span>
            </div>
            <p style="font-size:var(--text-sm); color:var(--ink-primary); margin-bottom:0.25rem;">${f.desc}</p>
            <p style="font-size:var(--text-xs); color:var(--ink-muted); margin:0;">典型行为：${f.examples}</p>
          </div>
        `
      )
      .join('');
  }

  if (foesEl) {
    foesEl.innerHTML = FRIEND_AND_FOE.foes
      .map(
        (f, i) => `
          <div class="tier-row">
            <div class="tier-row__top">
              <span class="tier-row__name">${f.tier}</span>
              <span class="chip chip--warn">逆 · 层级 ${i + 1}</span>
            </div>
            <p style="font-size:var(--text-sm); color:var(--ink-primary); margin-bottom:0.25rem;">${f.desc}</p>
            <p style="font-size:var(--text-xs); color:var(--ink-muted); margin:0;">典型行为：${f.examples}</p>
          </div>
        `
      )
      .join('');
  }

  // Expose helper for global search
  window.__openProphetById = (id) => {
    const prophet = PROPHETS.find((p) => p.id === id);
    if (prophet) openProphetModal(prophet);
  };

  renderProphets();
}
