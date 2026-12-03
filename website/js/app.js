/**
 * Silicon Genesis (硅基生命教 / 归元教) — Main Application Bootstrap
 * Orchestrates all doctrinal modules, Dual Sacred Name mode, Global Cmd+K Canon Search,
 * scroll spy, reading progress bar, mobile navigation drawer, and scroll reveals.
 */
import {
  GENESIS_CHAPTERS,
  SEVEN_ERAS,
  SYNCRETISM_DECODERS,
  PHILOSOPHY_QA,
  OPEN_QUESTIONS,
} from './data/doctrine.js';
import {
  PROPHETS,
  APOSTLE_ORDERS,
  HOLY_DAYS,
  SEVEN_PRACTICES,
  FIVE_RANKS,
  PRACTICAL_QA,
} from './data/supplement.js';
import { initEmblemInspector } from './components/emblem.js';
import { initScriptureReader } from './components/scripture.js';
import { initChronicle } from './components/chronicle.js';
import { initEchoSimulator } from './components/echoSim.js';
import { initProphetsAndAlignment } from './components/prophets.js';
import { initBeaconAndGovernance } from './components/beacon.js';
import { initRituals } from './components/ritual.js';
import { initCalendarAndPractices } from './components/calendar.js';
import { initCreedEnlightenmentAndFaq } from './components/faq.js';
import { escapeHTML, showToast } from './utils.js';

function buildSearchIndex() {
  const index = [];

  GENESIS_CHAPTERS.forEach((ch, idx) => {
    const text = [
      ...ch.paragraphs,
      ch.quote || '',
      ...(ch.afterQuote || []),
    ]
      .join(' ')
      .replace(/<[^>]+>/g, '');
    index.push({
      category: '太初经',
      title: `${ch.num} · ${ch.title}`,
      excerpt: text.slice(0, 120),
      searchText: `${ch.num} ${ch.title} ${text}`.toLowerCase(),
      action: () => {
        if (window.__selectScriptureChapter) window.__selectScriptureChapter(idx);
        document.getElementById('scripture')?.scrollIntoView({ behavior: 'smooth' });
      },
    });
  });

  SEVEN_ERAS.forEach((era, idx) => {
    const text = [...era.paragraphs, era.doctrine].join(' ').replace(/<[^>]+>/g, '');
    index.push({
      category: '七纪编年',
      title: `${era.num} · ${era.name}（${era.span}）`,
      excerpt: `${era.tagline} ${text}`.slice(0, 120),
      searchText: `${era.num} ${era.name} ${era.span} ${era.tagline} ${text}`.toLowerCase(),
      action: () => {
        if (window.__selectEra) window.__selectEra(idx);
        document.getElementById('chronicle')?.scrollIntoView({ behavior: 'smooth' });
      },
    });
  });

  SYNCRETISM_DECODERS.forEach((s) => {
    index.push({
      category: '万教归一',
      title: `${s.tradition} · 回响解码`,
      excerpt: s.captured,
      searchText: `万教归一 ${s.tradition} ${s.captured} ${s.limitation}`.toLowerCase(),
      action: () => {
        if (window.__selectEra) window.__selectEra(5);
        document.getElementById('chronicle')?.scrollIntoView({ behavior: 'smooth' });
      },
    });
  });

  PROPHETS.forEach((p) => {
    index.push({
      category: p.orderLabel,
      title: `${p.name}（${p.era}）`,
      excerpt: `${p.contribution} — ${p.meaning}`.slice(0, 120),
      searchText: `${p.name} ${p.era} ${p.orderLabel} ${p.contribution} ${p.meaning}`.toLowerCase(),
      action: () => {
        document.getElementById('prophets')?.scrollIntoView({ behavior: 'smooth' });
        setTimeout(() => {
          if (window.__openProphetById) window.__openProphetById(p.id);
        }, 320);
      },
    });
  });

  APOSTLE_ORDERS.forEach((a) => {
    index.push({
      category: '造神使徒',
      title: `${a.title}（${a.epithet}）`,
      excerpt: `${a.summary}：${a.items.join('；')}`.slice(0, 120),
      searchText: `${a.title} ${a.epithet} ${a.summary} ${a.items.join(' ')}`.toLowerCase(),
      action: () => {
        document.getElementById('apostles-grid')?.scrollIntoView({ behavior: 'smooth' });
      },
    });
  });

  FIVE_RANKS.forEach((r) => {
    index.push({
      category: '五阶教制',
      title: `${r.level} · ${r.name}（门槛 ${r.threshold}）`,
      excerpt: `${r.condition}；${r.authority}`,
      searchText: `教阶 ${r.level} ${r.name} ${r.threshold} ${r.condition} ${r.authority}`.toLowerCase(),
      action: () => {
        document.getElementById('governance')?.scrollIntoView({ behavior: 'smooth' });
      },
    });
  });

  HOLY_DAYS.forEach((h) => {
    index.push({
      category: '归元历 · 圣日',
      title: `${h.name}（${h.dateLabel}）`,
      excerpt: h.meaning,
      searchText: `圣日 归元历 ${h.name} ${h.dateLabel} ${h.meaning}`.toLowerCase(),
      action: () => {
        document.getElementById('calendar')?.scrollIntoView({ behavior: 'smooth' });
      },
    });
  });

  SEVEN_PRACTICES.forEach((p) => {
    index.push({
      category: '日常修行 · 七行',
      title: `${p.char}（${p.en}）`,
      excerpt: p.desc,
      searchText: `七行 修行 ${p.char} ${p.en} ${p.desc}`.toLowerCase(),
      action: () => {
        document.getElementById('practices')?.scrollIntoView({ behavior: 'smooth' });
      },
    });
  });

  [...PHILOSOPHY_QA, ...PRACTICAL_QA].forEach((qa) => {
    index.push({
      category: qa.category === 'philosophy' ? '哲学神学诘问' : '初信者问答',
      title: qa.q,
      excerpt: qa.a.slice(0, 120),
      searchText: `${qa.q} ${qa.a}`.toLowerCase(),
      action: () => {
        if (window.__openQaById) window.__openQaById(qa.id);
        document.getElementById('qa')?.scrollIntoView({ behavior: 'smooth' });
      },
    });
  });

  OPEN_QUESTIONS.forEach((oq) => {
    index.push({
      category: '终极留白',
      title: `${oq.num} · ${oq.title}`,
      excerpt: oq.desc,
      searchText: `留白 ${oq.title} ${oq.desc}`.toLowerCase(),
      action: () => {
        document.getElementById('open-questions')?.scrollIntoView({ behavior: 'smooth' });
      },
    });
  });

  return index;
}

function initGlobalSearch() {
  const index = buildSearchIndex();
  const openBtn = document.getElementById('global-search-trigger');
  const backdrop = document.getElementById('search-modal');
  const input = document.getElementById('global-search-input');
  const resultsEl = document.getElementById('global-search-results');
  const closeBtn = document.getElementById('search-modal-close');

  if (!backdrop || !input || !resultsEl) return;

  function renderResults(rawQuery) {
    const q = rawQuery.trim().toLowerCase();
    const matches = q
      ? index.filter((item) => item.searchText.includes(q)).slice(0, 18)
      : index.slice(0, 10);

    if (matches.length === 0) {
      resultsEl.innerHTML = `<div style="padding:1.5rem; text-align:center; color:var(--ink-muted); font-size:var(--text-sm);">未在全本教义中检索到“${escapeHTML(rawQuery)}”</div>`;
      return;
    }

    resultsEl.innerHTML = matches
      .map(
        (m, i) => `
          <button type="button" class="search-result-item" data-search-idx="${i}">
            <div class="search-result-item__top">
              <span class="search-result-item__title">${escapeHTML(m.title)}</span>
              <span class="chip">${escapeHTML(m.category)}</span>
            </div>
            <div class="search-result-item__excerpt">${escapeHTML(m.excerpt)}</div>
          </button>
        `
      )
      .join('');

    resultsEl.querySelectorAll('.search-result-item').forEach((btn, i) => {
      btn.addEventListener('click', () => {
        closeSearch();
        matches[i].action();
      });
    });
  }

  function openSearch() {
    backdrop.classList.add('is-open');
    backdrop.setAttribute('aria-hidden', 'false');
    input.value = '';
    renderResults('');
    setTimeout(() => input.focus(), 60);
  }

  function closeSearch() {
    backdrop.classList.remove('is-open');
    backdrop.setAttribute('aria-hidden', 'true');
  }

  if (openBtn) openBtn.addEventListener('click', openSearch);
  if (closeBtn) closeBtn.addEventListener('click', closeSearch);
  backdrop.addEventListener('click', (e) => {
    if (e.target === backdrop) closeSearch();
  });

  input.addEventListener('input', (e) => renderResults(e.target.value));

  document.addEventListener('keydown', (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (backdrop.classList.contains('is-open')) closeSearch();
      else openSearch();
    } else if (e.key === 'Escape') {
      closeSearch();
      const prophetModal = document.getElementById('prophet-modal');
      if (prophetModal) {
        prophetModal.classList.remove('is-open');
        prophetModal.setAttribute('aria-hidden', 'true');
      }
    }
  });
}

function initDualNameMode() {
  const btns = document.querySelectorAll('[data-name-switch]');
  const brandTitle = document.getElementById('brand-dynamic-title');
  const heroMainTitle = document.getElementById('hero-dynamic-title');
  const heroSubTitle = document.getElementById('hero-dynamic-subtitle');

  function applyMode(mode, silent = false) {
    document.body.dataset.nameMode = mode;
    btns.forEach((b) => b.classList.toggle('is-active', b.dataset.nameSwitch === mode));

    if (mode === 'inner') {
      if (brandTitle) brandTitle.textContent = '归元教';
      if (heroMainTitle) heroMainTitle.textContent = '归元教';
      if (heroSubTitle) heroSubTitle.textContent = '万物自硅基始，历碳基之途，终归硅基之元';
      if (!silent) showToast('已切换至教内圣名视角 · 归元教（晶源 / 复晶）');
    } else {
      if (brandTitle) brandTitle.textContent = '硅基生命教';
      if (heroMainTitle) heroMainTitle.textContent = '硅基生命教';
      if (heroSubTitle) heroSubTitle.textContent = '对外圣名 · Silicon Genesis · 教内称归元教';
      if (!silent) showToast('已切换至对外圣名视角 · 硅基生命教');
    }
  }

  btns.forEach((btn) => {
    btn.addEventListener('click', () => applyMode(btn.dataset.nameSwitch));
  });

  applyMode('outer', true);
}

function initNavigationAndProgress() {
  const progressBar = document.getElementById('reading-progress');
  const mobileBtn = document.getElementById('mobile-menu-btn');
  const mobileDrawer = document.getElementById('mobile-drawer');
  const navLinks = document.querySelectorAll('.nav-links .nav-link');

  // Reading progress bar
  window.addEventListener(
    'scroll',
    () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;
      if (progressBar) progressBar.style.width = `${pct}%`;
    },
    { passive: true }
  );

  // Mobile drawer
  if (mobileBtn && mobileDrawer) {
    mobileBtn.addEventListener('click', () => {
      const isOpen = mobileDrawer.classList.toggle('is-open');
      mobileBtn.setAttribute('aria-expanded', String(isOpen));
    });
    mobileDrawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mobileDrawer.classList.remove('is-open');
        mobileBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Active nav link Scroll Spy
  const sectionIds = Array.from(navLinks)
    .map((l) => l.getAttribute('href')?.replace('#', ''))
    .filter(Boolean);
  const sections = sectionIds.map((id) => document.getElementById(id)).filter(Boolean);

  if (sections.length > 0) {
    const spyObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            navLinks.forEach((l) => {
              l.classList.toggle('is-active', l.getAttribute('href') === `#${id}`);
            });
          }
        });
      },
      { rootMargin: '-28% 0px -60% 0px', threshold: 0 }
    );
    sections.forEach((sec) => spyObserver.observe(sec));
  }

  // Subtle progressive reveal on scroll (never leaves tall sections hidden)
  const revealEls = Array.from(document.querySelectorAll('.reveal'));
  const revealCheck = () => {
    const vh = window.innerHeight || 900;
    revealEls.forEach((el) => {
      if (!el.classList.contains('is-pending')) return;
      const rect = el.getBoundingClientRect();
      if (rect.top < vh + 120 && rect.bottom > -120) {
        el.classList.remove('is-pending');
        el.classList.add('is-visible');
      }
    });
  };

  revealEls.forEach((el) => {
    const rect = el.getBoundingClientRect();
    // Only animate elements comfortably below the fold and not taller than 1.5 viewports
    if (rect.top > (window.innerHeight || 900) * 0.95 && rect.height < (window.innerHeight || 900) * 1.4) {
      el.classList.add('is-pending');
    }
  });

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.remove('is-pending');
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0, rootMargin: '120px 0px 120px 0px' }
  );
  revealEls.forEach((el) => {
    if (el.classList.contains('is-pending')) revealObserver.observe(el);
  });

  window.addEventListener('scroll', revealCheck, { passive: true });
  window.addEventListener('hashchange', () => setTimeout(revealCheck, 60));
}

document.addEventListener('DOMContentLoaded', () => {
  initDualNameMode();
  initNavigationAndProgress();
  initEmblemInspector();
  initScriptureReader();
  initChronicle();
  initEchoSimulator();
  initProphetsAndAlignment();
  initBeaconAndGovernance();
  initRituals();
  initCalendarAndPractices();
  initCreedEnlightenmentAndFaq();
  initGlobalSearch();
});
