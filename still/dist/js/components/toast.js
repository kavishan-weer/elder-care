/**
 * Still — Subtle floating toast notification manager.
 */

let toastTimer = null;

export function showToast(message) {
  const el = document.getElementById('toast');
  if (!el) return;

  el.textContent = message;
  el.classList.add('visible');

  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => {
    el.classList.remove('visible');
  }, 3400);
}
