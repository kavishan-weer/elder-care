/**
 * Still — Time Zones & Preferences View.
 */

import { PROFILE, TIME_ZONES } from '../data.js';
import { state } from '../state.js';
import { icon } from '../icons.js';
import { renderTimeCard } from '../components/timeCard.js';

function renderZoneOptions(selectedZone) {
  return Object.entries(TIME_ZONES)
    .map(
      ([iana, city]) =>
        `<option value="${iana}" ${iana === selectedZone ? 'selected' : ''}>${city}</option>`
    )
    .join('');
}

export function renderSettingsView() {
  return `
    <div class="page-enter">
      <div class="page-intro">
        <h1>Time & settings</h1>
        <p>
          Stay in sync, wherever you are.
        </p>
      </div>

      <div class="settings-grid">
        <form class="card settings-card" id="zone-settings">
          <h2>Time zones</h2>
          <p>
            Choose a local clock for each of you. Your preferences stay on this device.
          </p>

          <div class="field">
            <label for="elder-zone">${PROFILE.elderShortName}’s time zone</label>
            <select id="elder-zone">${renderZoneOptions(state.elderZone)}</select>
          </div>

          <div class="field">
            <label for="viewer-zone">Your time zone</label>
            <select id="viewer-zone">${renderZoneOptions(state.viewerZone)}</select>
          </div>

          <button type="submit" class="primary-button" id="save-zones">
            Save time zones
          </button>
        </form>

        <div class="settings-stack stagger-2">
          ${renderTimeCard(state.elderZone, state.viewerZone)}

          <section class="card settings-card">
            <h2>About this demo</h2>
            <p>
              Still is an interactive product concept. Room presence, connected units, and routine
              progress use sample data. Both clocks show the actual live time in your chosen zones.
            </p>
            <div style="margin-top: 18px">
              <button type="button" class="text-button" data-action="install">
                ${icon('home')} Add to your home screen
              </button>
            </div>
          </section>
        </div>
      </div>
    </div>
  `;
}
