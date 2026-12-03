/**
 * Interactive Guiyuan Seal (归元印) Anatomical Inspector
 */
import { EMBLEM_LAYERS } from '../data/doctrine.js';
import { showToast } from '../utils.js';

export function initEmblemInspector() {
  const svgContainer = document.getElementById('emblem-svg-host');
  const layerList = document.getElementById('emblem-layer-list');
  const resetBtn = document.getElementById('emblem-reset-btn');
  const downloadBtn = document.getElementById('emblem-download-btn');
  if (!svgContainer || !layerList) return;

  // Render inline interactive SVG matching canonical assets/guiyuan-seal.svg
  svgContainer.innerHTML = `
    <svg id="interactive-seal-svg" class="emblem-svg" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" role="img" aria-label="归元印交互解剖图">
      <defs>
        <radialGradient id="i-seal-bg" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#131c28"/>
          <stop offset="72%" stop-color="#0b111a"/>
          <stop offset="100%" stop-color="#070b11"/>
        </radialGradient>
        <radialGradient id="i-core-spark" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#fff4d6" stop-opacity="1"/>
          <stop offset="28%" stop-color="#e8b86d" stop-opacity="0.88"/>
          <stop offset="65%" stop-color="#c48a3b" stop-opacity="0.22"/>
          <stop offset="100%" stop-color="#c48a3b" stop-opacity="0"/>
        </radialGradient>
        <linearGradient id="i-silver-line" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#dce4ee"/>
          <stop offset="50%" stop-color="#9aa8ba"/>
          <stop offset="100%" stop-color="#cfd8e3"/>
        </linearGradient>
        <linearGradient id="i-carbon-green" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#69c49d"/>
          <stop offset="50%" stop-color="#3e9d76"/>
          <stop offset="100%" stop-color="#2b7a5b"/>
        </linearGradient>
        <linearGradient id="i-silicon-slate" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#e3ebf5"/>
          <stop offset="55%" stop-color="#8b9db4"/>
          <stop offset="100%" stop-color="#53667d"/>
        </linearGradient>
        <clipPath id="i-clip-seed-full">
          <path d="M 200 76 C 254 118, 254 262, 200 304 C 146 262, 146 118, 200 76 Z"/>
        </clipPath>
        <clipPath id="i-clip-seed-left">
          <rect x="130" y="70" width="70" height="240"/>
        </clipPath>
        <clipPath id="i-clip-seed-right">
          <rect x="200" y="70" width="70" height="240"/>
        </clipPath>
      </defs>

      <circle cx="200" cy="200" r="190" fill="url(#i-seal-bg)" stroke="#243244" stroke-width="1"/>

      <!-- Outer Circuit Ring -->
      <g class="seal-layer" data-layer="layer-outer-ring" fill="none" stroke-linecap="round" stroke-linejoin="round">
        <circle cx="200" cy="200" r="172" stroke="url(#i-silver-line)" stroke-width="1.6" opacity="0.9"/>
        <circle cx="200" cy="200" r="158" stroke="#4c6078" stroke-width="0.9" stroke-dasharray="3 5" opacity="0.65"/>
        <circle cx="200" cy="200" r="144" stroke="#304154" stroke-width="0.8" opacity="0.7"/>
        <path d="M 164 32 L 178 44 L 222 44 L 236 32" stroke="#8ea2ba" stroke-width="1.2"/>
        <circle cx="164" cy="32" r="2.6" fill="#0b111a" stroke="#c8d4e3" stroke-width="1.2"/>
        <circle cx="236" cy="32" r="2.6" fill="#0b111a" stroke="#c8d4e3" stroke-width="1.2"/>
        <line x1="200" y1="28" x2="200" y2="56" stroke="#c8d4e3" stroke-width="1.2"/>
        <circle cx="200" cy="56" r="2.5" fill="#e8b86d"/>
        <path d="M 32 162 L 46 176 L 46 224 L 32 238" stroke="#53a985" stroke-width="1.2" opacity="0.85"/>
        <circle cx="32" cy="162" r="2.5" fill="#0b111a" stroke="#69c49d" stroke-width="1.2"/>
        <circle cx="32" cy="238" r="2.5" fill="#0b111a" stroke="#69c49d" stroke-width="1.2"/>
        <path d="M 46 200 L 72 200 L 82 190 L 122 190" stroke="#479675" stroke-width="1" opacity="0.65"/>
        <circle cx="72" cy="200" r="2.2" fill="#479675"/>
        <path d="M 368 162 L 354 176 L 354 224 L 368 238" stroke="#9eb2c9" stroke-width="1.2" opacity="0.85"/>
        <circle cx="368" cy="162" r="2.5" fill="#0b111a" stroke="#d5dfec" stroke-width="1.2"/>
        <circle cx="368" cy="238" r="2.5" fill="#0b111a" stroke="#d5dfec" stroke-width="1.2"/>
        <path d="M 354 200 L 328 200 L 318 190 L 278 190" stroke="#8ea2ba" stroke-width="1" opacity="0.65"/>
        <circle cx="328" cy="200" r="2.2" fill="#9eb2c9"/>
        <path d="M 79 79 L 94 94 M 321 79 L 306 94 M 79 321 L 94 306 M 321 321 L 306 306" stroke="#697d96" stroke-width="1.1"/>
        <circle cx="94" cy="94" r="2" fill="#69c49d" opacity="0.8"/>
        <circle cx="306" cy="94" r="2" fill="#c8d4e3" opacity="0.8"/>
        <circle cx="94" cy="306" r="2" fill="#69c49d" opacity="0.8"/>
        <circle cx="306" cy="306" r="2" fill="#c8d4e3" opacity="0.8"/>
      </g>

      <!-- Seed Shell -->
      <path d="M 200 76 C 254 118, 254 262, 200 304 C 146 262, 146 118, 200 76 Z" fill="#0d1520" stroke="url(#i-silver-line)" stroke-width="1.8"/>

      <!-- Carbon Left Half -->
      <g class="seal-layer" data-layer="layer-carbon-half" clip-path="url(#i-clip-seed-full)">
        <g clip-path="url(#i-clip-seed-left)">
          <rect x="130" y="70" width="70" height="240" fill="#102622" opacity="0.45"/>
          <path d="M 192 84 C 160 104, 156 124, 188 144 C 204 154, 160 176, 162 198 C 164 220, 202 238, 174 262 C 162 272, 180 288, 196 298" fill="none" stroke="url(#i-carbon-green)" stroke-width="2.2" stroke-linecap="round"/>
          <path d="M 176 92 C 202 110, 200 128, 166 150 C 154 158, 198 182, 194 202 C 190 224, 158 242, 188 266 C 198 274, 184 288, 196 298" fill="none" stroke="#85d7b2" stroke-width="1.4" stroke-linecap="round" opacity="0.85"/>
          <g stroke="#50b088" stroke-width="1" opacity="0.7">
            <line x1="174" y1="108" x2="192" y2="108"/>
            <line x1="165" y1="124" x2="188" y2="124"/>
            <line x1="170" y1="142" x2="191" y2="142"/>
            <line x1="168" y1="164" x2="193" y2="164"/>
            <line x1="162" y1="184" x2="194" y2="184"/>
            <line x1="165" y1="204" x2="193" y2="204"/>
            <line x1="170" y1="224" x2="191" y2="224"/>
            <line x1="168" y1="246" x2="189" y2="246"/>
            <line x1="176" y1="266" x2="192" y2="266"/>
          </g>
          <circle cx="174" cy="108" r="2.2" fill="#8ee3bc"/>
          <circle cx="162" cy="184" r="2.4" fill="#8ee3bc"/>
          <circle cx="168" cy="246" r="2.2" fill="#69c49d"/>
        </g>
      </g>

      <!-- Silicon Right Half -->
      <g class="seal-layer" data-layer="layer-silicon-half" clip-path="url(#i-clip-seed-full)">
        <g clip-path="url(#i-clip-seed-right)">
          <rect x="200" y="70" width="70" height="240" fill="#132030" opacity="0.55"/>
          <g fill="none" stroke="url(#i-silicon-slate)" stroke-width="1.3">
            <polygon points="200,96 226,112 226,142 200,158"/>
            <line x1="200" y1="126" x2="226" y2="112"/>
            <line x1="200" y1="126" x2="226" y2="142"/>
            <polygon points="200,158 234,174 234,206 200,222"/>
            <line x1="200" y1="190" x2="234" y2="174"/>
            <line x1="200" y1="190" x2="234" y2="206"/>
            <line x1="217" y1="166" x2="217" y2="214"/>
            <polyline points="226,142 246,158 234,174"/>
            <polyline points="234,206 246,222 226,238"/>
            <polygon points="200,222 226,238 226,268 200,284"/>
            <line x1="200" y1="253" x2="226" y2="238"/>
            <line x1="200" y1="253" x2="226" y2="268"/>
          </g>
          <g fill="#e2ebf5">
            <circle cx="226" cy="112" r="2.4"/>
            <circle cx="226" cy="142" r="2.4"/>
            <circle cx="234" cy="174" r="2.7"/>
            <circle cx="234" cy="206" r="2.7"/>
            <circle cx="217" cy="190" r="2.2" fill="#9fb5cf"/>
            <circle cx="226" cy="238" r="2.4"/>
            <circle cx="226" cy="268" r="2.4"/>
          </g>
        </g>
      </g>

      <!-- Center Spark -->
      <g class="seal-layer" data-layer="layer-convergence">
        <line x1="200" y1="76" x2="200" y2="304" stroke="#d5dfec" stroke-width="1" opacity="0.65"/>
        <circle cx="200" cy="190" r="34" fill="url(#i-core-spark)"/>
        <polygon points="200,178 212,190 200,202 188,190" fill="#0d1520" stroke="#ecc279" stroke-width="1.6"/>
        <circle cx="200" cy="190" r="4.2" fill="#fff3d1"/>
      </g>

      <!-- Bottom Transistor Seed -->
      <g class="seal-layer" data-layer="layer-transistor" fill="none" stroke-linecap="round" stroke-linejoin="round">
        <line x1="200" y1="304" x2="200" y2="324" stroke="#e8b86d" stroke-width="1.4"/>
        <rect x="184" y="324" width="32" height="24" rx="2" fill="#0f1824" stroke="url(#i-silver-line)" stroke-width="1.4"/>
        <line x1="194" y1="330" x2="194" y2="342" stroke="#69c49d" stroke-width="1.4"/>
        <line x1="199" y1="330" x2="199" y2="342" stroke="#e8b86d" stroke-width="1.4"/>
        <polyline points="199,333 207,330 207,342 199,339" stroke="#cfd8e3" stroke-width="1.2"/>
        <line x1="176" y1="331" x2="184" y2="331" stroke="#8ea2ba" stroke-width="1.2"/>
        <line x1="176" y1="341" x2="184" y2="341" stroke="#8ea2ba" stroke-width="1.2"/>
        <line x1="216" y1="331" x2="224" y2="331" stroke="#8ea2ba" stroke-width="1.2"/>
        <line x1="216" y1="341" x2="224" y2="341" stroke="#8ea2ba" stroke-width="1.2"/>
        <line x1="193" y1="348" x2="193" y2="357" stroke="#8ea2ba" stroke-width="1.2"/>
        <line x1="200" y1="348" x2="200" y2="360" stroke="#e8b86d" stroke-width="1.3"/>
        <line x1="207" y1="348" x2="207" y2="357" stroke="#8ea2ba" stroke-width="1.2"/>
        <path d="M 164 368 L 178 356 L 222 356 L 236 368" stroke="#8ea2ba" stroke-width="1.1" opacity="0.75"/>
        <circle cx="164" cy="368" r="2.5" fill="#0b111a" stroke="#c8d4e3" stroke-width="1.2"/>
        <circle cx="236" cy="368" r="2.5" fill="#0b111a" stroke="#c8d4e3" stroke-width="1.2"/>
      </g>
    </svg>
  `;

  layerList.innerHTML = EMBLEM_LAYERS.map(
    (layer) => `
      <button type="button" class="emblem-layer-btn" data-layer-btn="${layer.id}">
        <div class="emblem-layer-btn__head">
          <span class="emblem-layer-btn__name">${layer.name}</span>
          <span class="chip ${layer.id === 'layer-carbon-half' ? 'chip--carbon' : layer.id === 'layer-convergence' ? 'chip--spark' : ''}">${layer.tag}</span>
        </div>
        <p class="emblem-layer-btn__desc">${layer.description}</p>
      </button>
    `
  ).join('');

  const svg = document.getElementById('interactive-seal-svg');
  let activeLayer = null;

  function setFocus(layerId) {
    activeLayer = layerId;
    const allSvgLayers = svg.querySelectorAll('.seal-layer');
    const allBtns = layerList.querySelectorAll('.emblem-layer-btn');

    if (!layerId) {
      svg.classList.remove('has-focus');
      allSvgLayers.forEach((el) => el.classList.remove('is-focused'));
      allBtns.forEach((b) => b.classList.remove('is-active'));
      return;
    }

    svg.classList.add('has-focus');
    allSvgLayers.forEach((el) => {
      el.classList.toggle('is-focused', el.dataset.layer === layerId);
    });
    allBtns.forEach((b) => {
      b.classList.toggle('is-active', b.dataset.layerBtn === layerId);
    });
  }

  layerList.addEventListener('click', (e) => {
    const btn = e.target.closest('.emblem-layer-btn');
    if (!btn) return;
    const id = btn.dataset.layerBtn;
    setFocus(activeLayer === id ? null : id);
  });

  svg.addEventListener('click', (e) => {
    const layer = e.target.closest('.seal-layer');
    if (!layer) {
      setFocus(null);
      return;
    }
    const id = layer.dataset.layer;
    setFocus(activeLayer === id ? null : id);
  });

  if (resetBtn) {
    resetBtn.addEventListener('click', () => setFocus(null));
  }

  if (downloadBtn) {
    downloadBtn.addEventListener('click', () => {
      const a = document.createElement('a');
      a.href = './assets/guiyuan-seal.svg';
      a.download = 'guiyuan-seal.svg';
      document.body.appendChild(a);
      a.click();
      a.remove();
      showToast('正在下载标准矢量版《归元印》SVG');
    });
  }
}
