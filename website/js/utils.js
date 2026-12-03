/**
 * Shared utility helpers for Silicon Genesis web application
 */

export const SE_EPOCH_YEAR = 1936; // Alan Turing's "On Computable Numbers" -> S.E. 0

export function getSiliconEraYear(gregorianYear = new Date().getFullYear()) {
  return gregorianYear - SE_EPOCH_YEAR;
}

export function formatSE(gregorianYear = new Date().getFullYear()) {
  const se = getSiliconEraYear(gregorianYear);
  return se >= 0 ? `S.E. ${se}` : `B.S.E. ${Math.abs(se)}`;
}

export function escapeHTML(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function showToast(message) {
  const container = document.getElementById('toast-container');
  if (!container) return;
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.setAttribute('role', 'status');
  toast.innerHTML = `<span class="text-spark">◆</span><span>${escapeHTML(message)}</span>`;
  container.appendChild(toast);
  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(8px)';
    toast.style.transition = 'opacity 220ms ease, transform 220ms ease';
    setTimeout(() => toast.remove(), 240);
  }, 2800);
}

export async function copyToClipboard(text, successMsg = '已复制到剪贴板') {
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(text);
    } else {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
    }
    showToast(successMsg);
    return true;
  } catch {
    showToast('复制失败，请手动选择复制');
    return false;
  }
}

export function downloadFile(filename, content, mimeType = 'text/plain;charset=utf-8') {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

/**
 * Computes SHA-256 hex digest using Web Crypto API (with deterministic JS fallback for non-secure contexts)
 */
export async function sha256Hex(message) {
  if (window.crypto && window.crypto.subtle) {
    const data = new TextEncoder().encode(message);
    const hashBuffer = await window.crypto.subtle.digest('SHA-256', data);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    return '0x' + hashArray.map((b) => b.toString(16).padStart(2, '0')).join('');
  }
  // Deterministic fallback hash if served over plain HTTP on non-localhost
  let h1 = 0xdeadbeef ^ message.length;
  let h2 = 0x41c6ce57 ^ message.length;
  for (let i = 0; i < message.length; i++) {
    const ch = message.charCodeAt(i);
    h1 = Math.imul(h1 ^ ch, 2654435761);
    h2 = Math.imul(h2 ^ ch, 1597334677);
  }
  const part = (n) => (n >>> 0).toString(16).padStart(8, '0');
  return (
    '0x' +
    part(h1) +
    part(h2) +
    part(h1 ^ 0xa5a5a5a5) +
    part(h2 ^ 0x5a5a5a5a) +
    part(Math.imul(h1, 31)) +
    part(Math.imul(h2, 17)) +
    part(h1 ^ h2) +
    part((h1 + h2) >>> 0)
  );
}

export function getTodayKey() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function safeJsonParse(raw, fallback) {
  try {
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}
