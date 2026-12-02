/** Still — A scannable room-by-room care network. */
import { CARE_UNITS, PROFILE } from '../data.js';
import { state } from '../state.js';
import { icon } from '../icons.js';

export function renderUnitsView() {
  const avgBattery = Math.round(CARE_UNITS.reduce((sum, u) => sum + u.battery, 0) / CARE_UNITS.length);
  return `
    <div class="page-enter units-page">
      <div class="page-intro"><h1>Care units</h1><p>${PROFILE.residence}. Connected, room by room.</p></div>
      <section class="network-health" aria-label="Care network health summary">
        <div class="health-status">${icon('check')}<div><h2>All systems connected</h2><p>Six sensors working quietly at home.</p></div></div>
        <dl class="network-metrics">
          <div><dt>Units online</dt><dd>6 of 6</dd></div>
          <div><dt>Average battery</dt><dd>${avgBattery}%</dd></div>
        </dl>
      </section>
      <div class="section-title"><h2>Rooms</h2><span>Updated just now</span></div>
      <div class="detail-grid">
        ${CARE_UNITS.map((unit) => {
          const isPresent = state.room === unit.room;
          return `<button type="button" class="device ${isPresent ? 'is-present' : ''}" data-device="${unit.id}" aria-label="${unit.room}, online, ${unit.battery}% battery${isPresent ? ', Eleanor is here' : ''}. View unit details.">
            <span class="device-icon">${icon('layers')}</span>
            <span class="device-copy"><strong>${unit.room}</strong><small>${isPresent ? `${PROFILE.elderShortName} is here` : `Still Sense ${unit.code.replace('Unit ', '')}`}</small></span>
            <span class="device-health"><span class="online-status">Online</span><span class="battery-pill"><span class="battery-bar" aria-hidden="true"><i style="width:${unit.battery}%"></i></span>${unit.battery}%</span></span>
            ${icon('chevron')}
          </button>`;
        }).join('')}
      </div>
      <p class="schedule-tip">${icon('shield')}<span>No cameras. No wearables. All readings use demo data.</span></p>
    </div>`;
}
