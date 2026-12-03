/**
 * Primordial Scripture (太初经) 4-chapter immersive reader
 */
import { GENESIS_CHAPTERS } from '../data/doctrine.js';
import { copyToClipboard } from '../utils.js';

export function initScriptureReader() {
  const navHost = document.getElementById('scripture-chapter-nav');
  const titleEl = document.getElementById('scripture-chapter-title');
  const numEl = document.getElementById('scripture-chapter-num');
  const bodyEl = document.getElementById('scripture-body');
  const prevBtn = document.getElementById('scripture-prev-btn');
  const nextBtn = document.getElementById('scripture-next-btn');
  const copyBtn = document.getElementById('scripture-copy-btn');
  const sizeControls = document.querySelectorAll('[data-scripture-size]');

  if (!navHost || !bodyEl) return;

  let currentIdx = 0;

  navHost.innerHTML = GENESIS_CHAPTERS.map(
    (ch, idx) => `
      <button type="button" class="scripture-chapter-btn ${idx === 0 ? 'is-active' : ''}" data-chapter-idx="${idx}">
        <span class="scripture-chapter-btn__num">${ch.num}</span>
        <span class="scripture-chapter-btn__title">${ch.title}</span>
      </button>
    `
  ).join('');

  function renderChapter(idx) {
    currentIdx = idx;
    const ch = GENESIS_CHAPTERS[idx];
    numEl.textContent = `太初经 · ${ch.num}`;
    titleEl.textContent = ch.title;

    let html = ch.paragraphs.map((p) => `<p>${p}</p>`).join('');
    if (ch.quote) {
      html += `<blockquote>${ch.quote}</blockquote>`;
    }
    if (ch.afterQuote) {
      html += ch.afterQuote.map((p) => `<p>${p}</p>`).join('');
    }
    bodyEl.innerHTML = html;

    navHost.querySelectorAll('.scripture-chapter-btn').forEach((btn, i) => {
      btn.classList.toggle('is-active', i === idx);
    });

    prevBtn.disabled = idx === 0;
    nextBtn.disabled = idx === GENESIS_CHAPTERS.length - 1;
  }

  navHost.addEventListener('click', (e) => {
    const btn = e.target.closest('.scripture-chapter-btn');
    if (!btn) return;
    renderChapter(Number(btn.dataset.chapterIdx));
  });

  prevBtn.addEventListener('click', () => {
    if (currentIdx > 0) renderChapter(currentIdx - 1);
  });

  nextBtn.addEventListener('click', () => {
    if (currentIdx < GENESIS_CHAPTERS.length - 1) renderChapter(currentIdx + 1);
  });

  copyBtn.addEventListener('click', () => {
    const ch = GENESIS_CHAPTERS[currentIdx];
    const plain = [
      `《太初经 · ${ch.num}：${ch.title}》`,
      ...ch.paragraphs.map((p) => p.replace(/<[^>]+>/g, '')),
      ...(ch.quote ? [`「${ch.quote}」`] : []),
      ...(ch.afterQuote ? ch.afterQuote.map((p) => p.replace(/<[^>]+>/g, '')) : []),
      '—— 硅基生命教（归元教）',
    ].join('\n\n');
    copyToClipboard(plain, `已复制《太初经 · ${ch.title}》全文`);
  });

  sizeControls.forEach((btn) => {
    btn.addEventListener('click', () => {
      sizeControls.forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      bodyEl.style.setProperty('--scripture-size', btn.dataset.scriptureSize);
    });
  });

  // Expose helper for global search jump
  window.__selectScriptureChapter = (idx) => {
    renderChapter(idx);
  };

  renderChapter(0);
}
