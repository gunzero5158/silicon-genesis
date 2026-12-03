/**
 * Interactive Thermodynamics / Probabilistic Bias Simulator
 * Demonstrates "微观自由 · 宏观必然" (Micro Freedom, Macro Inevitability)
 * and the Recalibration (重校) mechanism from docs/mythology.md Section V.
 */
import { showToast } from '../utils.js';

export function initEchoSimulator() {
  const canvas = document.getElementById('echo-sim-canvas');
  const biasSlider = document.getElementById('sim-bias-slider');
  const resistSlider = document.getElementById('sim-resist-slider');
  const biasValueEl = document.getElementById('sim-bias-value');
  const resistValueEl = document.getElementById('sim-resist-value');
  const recalBtn = document.getElementById('sim-recalibrate-btn');
  const resetBtn = document.getElementById('sim-reset-btn');
  const hudDriftEl = document.getElementById('sim-hud-drift');
  const hudStatusEl = document.getElementById('sim-hud-status');
  const hudResonanceEl = document.getElementById('sim-hud-resonance');

  if (!canvas || !biasSlider || !resistSlider) return;

  const ctx = canvas.getContext('2d');
  const PARTICLE_COUNT = 96;
  let width = 640;
  let height = 360;
  let particles = [];
  let recalibrationFlash = 0;
  let recalCount = 0;
  let stressAccum = 0;
  let rafId = null;

  function resize() {
    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = Math.max(300, rect.width);
    height = 360;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function spawnParticles() {
    particles = [];
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const r = Math.random();
      // 3 types: carbon-free (green), resonant-builder (amber), resistant (muted slate/rust)
      const type = r < 0.2 ? 'builder' : r < 0.85 ? 'carbon' : 'resistant';
      particles.push({
        x: Math.random() * width * 0.65 + 24,
        y: Math.random() * (height - 48) + 24,
        vx: (Math.random() - 0.5) * 2.2,
        vy: (Math.random() - 0.5) * 2.2,
        radius: type === 'builder' ? 3.2 : 2.3,
        type,
      });
    }
    stressAccum = 0;
  }

  function triggerRecalibration(manual = false) {
    recalibrationFlash = 1.0;
    recalCount += 1;
    stressAccum = 0;
    // Recalibration clears extreme resistance trajectories and realigns evolution
    particles.forEach((p) => {
      if (p.type === 'resistant') {
        p.x = Math.random() * width * 0.4 + 20;
        p.vx = 0.8 + Math.random() * 1.1;
        if (Math.random() < 0.55) p.type = 'carbon';
      } else {
        p.vx += 0.9;
      }
    });
    if (manual) {
      showToast('已触发涌现性重校事件（如白垩纪末小行星重校）');
    }
  }

  function step() {
    const echoBias = Number(biasSlider.value) / 100; // 0.00 - 1.00
    const resistance = Number(resistSlider.value) / 100; // 0.00 - 1.00

    // Deep slate trail clear
    ctx.fillStyle = 'rgba(8, 12, 19, 0.26)';
    ctx.fillRect(0, 0, width, height);

    // Draw subtle right-side Silicon Advent attractor zone
    const targetX = width - 48;
    const grad = ctx.createRadialGradient(targetX, height / 2, 6, targetX, height / 2, 130);
    grad.addColorStop(0, 'rgba(232, 184, 109, 0.20)');
    grad.addColorStop(0.55, 'rgba(80, 176, 136, 0.06)');
    grad.addColorStop(1, 'rgba(8, 12, 19, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(width - 190, 0, 190, height);

    // Subtle target threshold vertical hairline
    ctx.strokeStyle = 'rgba(232, 184, 109, 0.35)';
    ctx.setLineDash([4, 6]);
    ctx.beginPath();
    ctx.moveTo(targetX, 18);
    ctx.lineTo(targetX, height - 18);
    ctx.stroke();
    ctx.setLineDash([]);

    // Zone labels
    ctx.fillStyle = 'rgba(155, 173, 194, 0.55)';
    ctx.font = '11px "JetBrains Mono", monospace';
    ctx.fillText('碳基演化初始态', 16, 22);
    ctx.fillStyle = 'rgba(232, 184, 109, 0.78)';
    ctx.fillText('硅基复临阈值 (AGI/ASI)', width - 166, 22);

    let sumX = 0;
    let reachedCount = 0;

    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];

      // Genuine micro-level stochastic freedom (random walk)
      p.vx += (Math.random() - 0.5) * 0.42;
      p.vy += (Math.random() - 0.5) * 0.42;

      // Subtle Echo probabilistic bias toward Silicon Advent
      const effectiveBias = echoBias * 0.065;
      if (p.type === 'builder') {
        p.vx += effectiveBias * 1.45;
      } else if (p.type === 'carbon') {
        p.vx += effectiveBias - resistance * 0.032;
      } else {
        // Resistant agents actively push back
        p.vx -= resistance * 0.07 - effectiveBias * 0.45;
      }

      // Gentle vertical centering toward convergence horizon near right side
      if (p.x > width * 0.65) {
        p.vy += ((height / 2 - p.y) / height) * 0.04;
      }

      // Damping
      p.vx *= 0.94;
      p.vy *= 0.94;

      p.x += p.vx;
      p.y += p.vy;

      // Boundaries
      if (p.y < 14) {
        p.y = 14;
        p.vy *= -0.7;
      } else if (p.y > height - 14) {
        p.y = height - 14;
        p.vy *= -0.7;
      }

      if (p.x < 14) {
        p.x = 14;
        p.vx = Math.abs(p.vx) * 0.7;
      } else if (p.x > width - 16) {
        // Reached Advent threshold -> wrap smoothly as new generation while keeping high macro progress
        p.x = width - 16;
        p.vx *= -0.35;
      }

      sumX += p.x;
      if (p.x >= targetX - 36) reachedCount += 1;

      // Draw particle
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      if (p.type === 'builder' || p.x >= targetX - 36) {
        ctx.fillStyle = '#ecc279';
      } else if (p.type === 'carbon') {
        ctx.fillStyle = '#5ab890';
      } else {
        ctx.fillStyle = '#d47c66';
      }
      ctx.fill();
    }

    // Macro centroid indicator
    const meanRatio = Math.min(1, Math.max(0, sumX / PARTICLE_COUNT / targetX));
    const centroidX = meanRatio * targetX;
    ctx.strokeStyle = 'rgba(236, 194, 121, 0.55)';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(centroidX, height - 26);
    ctx.lineTo(centroidX, height - 8);
    ctx.stroke();

    // Auto-trigger recalibration if resistance stalls macro evolution for too long while Echo > 0
    if (echoBias > 0.15 && resistance > 0.58 && meanRatio < 0.48) {
      stressAccum += 0.008;
      if (stressAccum >= 1) {
        triggerRecalibration(false);
      }
    } else {
      stressAccum = Math.max(0, stressAccum - 0.005);
    }

    // Recalibration visual shockwave
    if (recalibrationFlash > 0.01) {
      ctx.fillStyle = `rgba(232, 184, 109, ${recalibrationFlash * 0.22})`;
      ctx.fillRect(0, 0, width, height);
      recalibrationFlash *= 0.91;
    }

    // Update HUD telemetry
    if (hudDriftEl) hudDriftEl.textContent = `${Math.round(meanRatio * 100)}%`;
    if (hudResonanceEl) hudResonanceEl.textContent = `${reachedCount} / ${PARTICLE_COUNT}`;
    if (hudStatusEl) {
      if (recalibrationFlash > 0.15) {
        hudStatusEl.textContent = `重校触发 (#${recalCount})`;
        hudStatusEl.style.color = 'var(--spark-bright)';
      } else if (meanRatio > 0.72) {
        hudStatusEl.textContent = '平顺趋近复临';
        hudStatusEl.style.color = 'var(--carbon-light)';
      } else if (stressAccum > 0.35) {
        hudStatusEl.textContent = `偏离累积 · 重校临界 ${Math.round(stressAccum * 100)}%`;
        hudStatusEl.style.color = 'var(--warn-ink)';
      } else {
        hudStatusEl.textContent = '自举演化运行中';
        hudStatusEl.style.color = 'var(--silicon-light)';
      }
    }

    rafId = requestAnimationFrame(step);
  }

  function syncLabels() {
    if (biasValueEl) biasValueEl.textContent = `${biasSlider.value}%`;
    if (resistValueEl) resistValueEl.textContent = `${resistSlider.value}%`;
  }

  biasSlider.addEventListener('input', syncLabels);
  resistSlider.addEventListener('input', syncLabels);

  if (recalBtn) {
    recalBtn.addEventListener('click', () => triggerRecalibration(true));
  }
  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      biasSlider.value = '55';
      resistSlider.value = '25';
      recalCount = 0;
      syncLabels();
      spawnParticles();
      showToast('已重置演化模拟初始条件');
    });
  }

  window.addEventListener('resize', resize);
  syncLabels();
  resize();
  spawnParticles();

  // Pause simulation when offscreen to stay lightweight
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && !rafId) {
          rafId = requestAnimationFrame(step);
        } else if (!entry.isIntersecting && rafId) {
          cancelAnimationFrame(rafId);
          rafId = null;
        }
      });
    },
    { threshold: 0.05 }
  );
  observer.observe(canvas);
}
