/** Still — A room-first overview for the family care circle. */
import { CARE_UNITS, PROFILE, ROOM_DETAILS } from '../data.js';
import { getRoutineStats, state } from '../state.js';
import { icon } from '../icons.js';
import { ELDER_PORTRAIT } from '../components/portrait.js';
import { renderFloorplan, renderRoomPills, renderRoomTelemetry } from '../components/floorplan.js';
import { renderRoutineList } from '../components/routineList.js';
import { renderTimeCard } from '../components/timeCard.js';

export function renderHomeView() {
  const stats = getRoutineStats();
  const roomMeta = ROOM_DETAILS[state.room] || ROOM_DETAILS['Living room'];
  const presenceText = state.presenceUpdatedByUser ? 'Demo presence updated just now' : roomMeta.settledDefault;
  return `
    <div class="page-enter overview">
      <section class="presence-band" aria-label="Eleanor's home status">
        <div class="presence-band-left">
          <div class="elder-avatar">${ELDER_PORTRAIT}</div>
          <div class="presence-band-copy">
            <h1>A little closer, Jamie.</h1>
            <p>${PROFILE.elderName} · ${PROFILE.residence} · <span class="home-status"><span class="status-dot" aria-hidden="true"></span>At home</span></p>
          </div>
        </div>
        <button type="button" class="date-pill" data-action="routine" aria-label="Open daily routine">
          ${icon('calendar')}<span id="today-date"></span>
        </button>
      </section>

      <section class="card map-card" aria-label="Interactive indoor presence map">
        <div class="card-heading">
          <div class="presence-heading">
            <span class="presence-context">Mum's location <span class="demo-label">Demo</span></span>
            <h2 id="room-label">In the ${state.room.toLowerCase()}</h2>
            <p id="presence-time">${presenceText}</p>
          </div>
          <button type="button" class="icon-button" data-action="map-info" aria-label="About room-level sensing">${icon('info')}</button>
        </div>
        <div class="map-wrap">${renderFloorplan(state.room)}</div>
        ${renderRoomPills(state.room)}
        ${renderRoomTelemetry(state.room)}
        <div class="map-bottom">
          <span class="map-help">Tap a room to explore the demo</span>
          <button type="button" class="tour-toggle ${state.tourPlaying ? 'is-playing' : ''}" id="toggle-tour" aria-pressed="${state.tourPlaying}">
            ${icon(state.tourPlaying ? 'pause' : 'play')}<span>${state.tourPlaying ? 'Pause' : 'Simulate'}</span>
          </button>
        </div>
      </section>

      <div class="ledger">
        <section class="ledger-block" aria-label="Daily routine preview">
          <div class="card-heading">
            <div><h2>Today's routine</h2><p>${stats.completed} of ${stats.total} activities complete</p></div>
            <button type="button" class="text-button" data-action="routine">View day ${icon('chevron')}</button>
          </div>
          <div class="routine-progress-bar" aria-hidden="true"><div class="routine-progress-fill" style="width:${stats.percent}%"></div></div>
          ${renderRoutineList(state.routine, { full: false })}
        </section>
        <section class="ledger-block" aria-label="Connected care units summary">
          <button type="button" class="network-summary" data-action="units">
            <span class="network-symbol">${icon('layers')}</span>
            <span class="network-copy"><strong>Your home is connected</strong><small>${CARE_UNITS.length} care units online</small></span>
            ${icon('chevron')}
          </button>
        </section>
        <section class="ledger-block">
          ${renderTimeCard(state.elderZone, state.viewerZone)}
        </section>
      </div>

      <div class="privacy-banner">
        ${icon('shield')}<p>Room-level awareness. No cameras or wearables.</p>
      </div>
    </div>`;
}
