/**
 * Still — Luxury Circular Rhythm / Harmony Progress Ring.
 */

const RADIUS = 20;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

export function renderHarmonyRing({ completed, total, percent, label = 'Daily rhythm', action = 'routine' }) {
  const offset = CIRCUMFERENCE * (1 - percent / 100);

  return `
    <${action ? 'button type="button"' : 'div role="group"'}
      class="harmony-ring-btn"
      ${action ? `data-action="${action}"` : ''}
      aria-label="${label}: ${completed} of ${total} activities complete (${percent}%)"
    >
      <span class="ring-wrap" aria-hidden="true">
        <svg class="ring-svg" viewBox="0 0 48 48">
          <defs>
            <linearGradient id="ring-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#21453a" />
              <stop offset="100%" stop-color="#b49a67" />
            </linearGradient>
          </defs>
          <circle class="ring-track" cx="24" cy="24" r="${RADIUS}" />
          <circle
            class="ring-fill"
            cx="24"
            cy="24"
            r="${RADIUS}"
            stroke-dasharray="${CIRCUMFERENCE.toFixed(1)}"
            stroke-dashoffset="${offset.toFixed(1)}"
          />
        </svg>
        <span class="ring-value">${percent}%</span>
      </span>
      <span class="harmony-ring-meta">
        <strong>${label}</strong>
        <small class="tabular">${completed} of ${total} moments</small>
      </span>
    </${action ? 'button' : 'div'}>
  `;
}
