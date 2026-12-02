/**
 * Still — Luxury Dual-Timezone Comparison Card.
 */

import { TIME_ZONES } from '../data.js';
import { icon } from '../icons.js';

export function renderTimeCard(elderZone, viewerZone) {
  return `
    <section class="card time-card" aria-label="Live time zone comparison">
      <div class="card-heading">
        <h2>Your shared moment</h2>
        <button
          type="button"
          class="icon-button"
          data-action="settings"
          aria-label="Configure time zones"
        >
          ${icon('globe')}
        </button>
      </div>

      <div class="time-zones">
        <div class="time-zone">
          <div class="zone-header">
            <span class="zone-label">Eleanor’s time</span>
            <span class="zone-celestial" data-celestial="elder" aria-hidden="true"></span>
          </div>
          <div class="clock tabular" data-clock="elder">--:--</div>
          <div class="city">${TIME_ZONES[elderZone] || elderZone}</div>
        </div>

        <div class="time-zone">
          <div class="zone-header">
            <span class="zone-label">Your time</span>
            <span class="zone-celestial" data-celestial="viewer" aria-hidden="true"></span>
          </div>
          <div class="clock tabular" data-clock="viewer">--:--</div>
          <div class="city">${TIME_ZONES[viewerZone] || viewerZone}</div>
        </div>
      </div>

      <div class="time-difference">
        ${icon('clock')}
        <span id="zone-difference">Calculating time difference…</span>
      </div>
    </section>
  `;
}
