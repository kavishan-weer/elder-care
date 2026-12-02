/**
 * Still — Architectural 6-room interactive indoor floor plan with sunlight shafts,
 * subtle sensor micro-dots, and live room telemetry strip.
 */

import { MARKER_POSITIONS, ROOM_DETAILS, ROOMS } from '../data.js';

export function getMarkerTransform(roomName) {
  const [x, y] = MARKER_POSITIONS[roomName] || MARKER_POSITIONS['Living room'];
  return `translate(${x} ${y})`;
}

export function renderFloorplan(activeRoom) {
  const is = (name) => (activeRoom === name ? 'active' : '');

  return `
    <svg
      class="floorplan"
      viewBox="0 0 540 338"
      role="group"
      aria-label="Interactive room-level home map. Select any of the six rooms to simulate indoor presence."
    >
      <defs>
        <pattern id="wood" width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M0 0h20M0 20h20M10 0v20" fill="none" stroke="#9e9577" stroke-opacity="0.13" stroke-width="0.6" />
        </pattern>
        <pattern id="tile" width="14" height="14" patternUnits="userSpaceOnUse">
          <rect width="14" height="14" fill="#eef1ea" />
          <path d="M0 0h14v14" fill="none" stroke="#d5dcd0" stroke-width="0.6" />
        </pattern>
        <filter id="plan-shadow" x="-6%" y="-6%" width="112%" height="118%">
          <feDropShadow dx="0" dy="8" stdDeviation="8" flood-color="#1c3a31" flood-opacity="0.08" />
        </filter>
        <linearGradient id="marker-grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#2e604f" />
          <stop offset="100%" stop-color="#17332a" />
        </linearGradient>
        <linearGradient id="sun-shaft-top" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#fff8e3" stop-opacity="0.46" />
          <stop offset="100%" stop-color="#fff8e3" stop-opacity="0" />
        </linearGradient>
        <linearGradient id="sun-shaft-bottom" x1="0%" y1="100%" x2="0%" y2="0%">
          <stop offset="0%" stop-color="#fff8e3" stop-opacity="0.42" />
          <stop offset="100%" stop-color="#fff8e3" stop-opacity="0" />
        </linearGradient>
      </defs>

      <!-- Architectural Outer Frame -->
      <g filter="url(#plan-shadow)">
        <rect x="36" y="16" width="468" height="288" rx="9" fill="#f2f0e7" stroke="#d4d2c4" stroke-width="7" />
      </g>

      <!-- BEDROOM -->
      <g
        class="room ${is('Bedroom')}"
        data-room="Bedroom"
        role="button"
        tabindex="0"
        aria-label="Simulate presence in bedroom"
        aria-pressed="${activeRoom === 'Bedroom'}"
      >
        <path class="room-floor" d="M40 20h190v144H40Z" fill="#f1efe6" />
        <path d="M40 20h190v144H40Z" fill="url(#wood)" pointer-events="none" />
        <polygon points="84,20 162,20 174,64 72,64" fill="url(#sun-shaft-top)" pointer-events="none" />
        <rect x="76" y="44" width="104" height="88" rx="5" fill="#c7c4b0" />
        <rect x="79" y="47" width="98" height="82" rx="4" fill="#eceade" />
        <rect x="82" y="47" width="92" height="31" rx="3" fill="#e1dece" />
        <rect x="87" y="52" width="37" height="20" rx="4" fill="#faf8f0" />
        <rect x="131" y="52" width="37" height="20" rx="4" fill="#faf8f0" />
        <path d="M80 84h96v44H80Z" fill="#bfc6b1" />
        <path d="M82 90h92" stroke="#d9decd" stroke-width="2" />
        <rect x="56" y="46" width="15" height="22" rx="2.5" fill="#b7ac8e" />
        <rect x="185" y="46" width="15" height="22" rx="2.5" fill="#b7ac8e" />
        <circle cx="63.5" cy="56" r="4" fill="#ece4c9" />
        <circle cx="192.5" cy="56" r="4" fill="#ece4c9" />
        <circle cx="52" cy="32" r="2.3" fill="#739469" opacity="0.7" pointer-events="none" />
        <text x="128" y="152" text-anchor="middle">BEDROOM</text>
      </g>

      <!-- BATHROOM -->
      <g
        class="room ${is('Bathroom')}"
        data-room="Bathroom"
        role="button"
        tabindex="0"
        aria-label="Simulate presence in bathroom"
        aria-pressed="${activeRoom === 'Bathroom'}"
      >
        <path class="room-floor" d="M236 20h98v144h-98Z" fill="#eef1ea" />
        <path d="M236 20h98v144h-98Z" fill="url(#tile)" pointer-events="none" />
        <rect x="250" y="32" width="68" height="31" rx="12" fill="#d4d9ce" />
        <rect x="254" y="36" width="60" height="23" rx="10" fill="#fbfcf8" />
        <circle cx="306" cy="47.5" r="2.2" fill="#b2b8a8" />
        <rect x="254" y="84" width="20" height="28" rx="9" fill="#fdfdf9" stroke="#d2d8ca" />
        <rect x="299" y="82" width="22" height="31" rx="3" fill="#d3d8c9" />
        <ellipse cx="310" cy="94" rx="7" ry="8" fill="#fbfcf7" />
        <circle cx="324" cy="30" r="2.3" fill="#739469" opacity="0.7" pointer-events="none" />
        <text x="285" y="151" text-anchor="middle" style="font-size: 8px">BATHROOM</text>
      </g>

      <!-- KITCHEN -->
      <g
        class="room ${is('Kitchen')}"
        data-room="Kitchen"
        role="button"
        tabindex="0"
        aria-label="Simulate presence in kitchen"
        aria-pressed="${activeRoom === 'Kitchen'}"
      >
        <path class="room-floor" d="M340 20h160v144H340Z" fill="#f1efe6" />
        <rect x="340" y="20" width="160" height="144" fill="url(#wood)" pointer-events="none" />
        <polygon points="392,20 458,20 468,62 382,62" fill="url(#sun-shaft-top)" pointer-events="none" />
        <path d="M353 31h133v109h-27V59H353Z" fill="#d3cfbc" stroke="#bebaa1" />
        <path d="M353 31h133v25H353Z" fill="#e6e2d3" />
        <rect x="367" y="36" width="36" height="15" rx="3" fill="#aeb5a4" />
        <rect x="371" y="38" width="27" height="11" rx="2" fill="#dfe3d7" />
        <path d="M384 36v-6" stroke="#9ea48e" stroke-width="2" />
        <rect x="464" y="72" width="18" height="28" rx="2" fill="#6f7a68" />
        <g fill="none" stroke="#c5cab9" stroke-width="1">
          <circle cx="469" cy="79" r="3" />
          <circle cx="477" cy="79" r="3" />
          <circle cx="469" cy="91" r="3" />
          <circle cx="477" cy="91" r="3" />
        </g>
        <rect x="358" y="78" width="64" height="32" rx="4" fill="#baa986" />
        <path d="M361 81h58v26h-58Z" fill="#d6c7a8" />
        <circle cx="488" cy="152" r="2.3" fill="#739469" opacity="0.7" pointer-events="none" />
        <text x="412" y="151" text-anchor="middle">KITCHEN</text>
      </g>

      <!-- LIVING ROOM -->
      <g
        class="room ${is('Living room')}"
        data-room="Living room"
        role="button"
        tabindex="0"
        aria-label="Simulate presence in living room"
        aria-pressed="${activeRoom === 'Living room'}"
      >
        <path class="room-floor" d="M40 170h230v130H40Z" fill="#ecebe2" />
        <path d="M40 170h230v130H40Z" fill="url(#wood)" pointer-events="none" />
        <polygon points="99,300 185,300 198,252 86,252" fill="url(#sun-shaft-bottom)" pointer-events="none" />
        <rect x="78" y="185" width="144" height="90" rx="24" fill="#d2d9bf" opacity="0.65" />
        <rect x="52" y="184" width="46" height="88" rx="8" fill="#9ba787" />
        <rect x="53" y="185" width="12" height="86" rx="5" fill="#899874" />
        <rect x="67" y="187" width="28" height="37" rx="5" fill="#b4bda0" />
        <rect x="67" y="229" width="28" height="37" rx="5" fill="#b4bda0" />
        <rect x="69" y="194" width="21" height="20" rx="4" fill="#e1e4ce" transform="rotate(7 79 204)" />
        <rect x="118" y="210" width="56" height="36" rx="16" fill="#b8ac8a" />
        <rect x="121" y="210" width="50" height="32" rx="14" fill="#e9dfc7" />
        <rect x="133" y="218" width="14" height="16" rx="1.5" fill="#9ca789" transform="rotate(-12 140 226)" />
        <circle cx="157" cy="225" r="4" fill="#f9f6ea" />
        <rect x="228" y="196" width="18" height="64" rx="2.5" fill="#cac4ad" />
        <rect x="232" y="203" width="5" height="48" rx="1" fill="#77846c" />
        <circle cx="258" cy="288" r="2.3" fill="#739469" opacity="0.7" pointer-events="none" />
        <text x="152" y="288" text-anchor="middle">LIVING ROOM</text>
        <g transform="translate(56 286)">
          <circle r="11" fill="#c7cead" />
          <path d="M0 8V-7m0 6c-7 0-8-6-3.5-6 3.5 0 3.5 6 3.5 6m0 5c7 0 9-7 4.5-8-3.5 0-4.5 7-4.5 8" stroke="#7d9069" fill="none" stroke-width="1.8" />
        </g>
      </g>

      <!-- DINING ROOM -->
      <g
        class="room ${is('Dining room')}"
        data-room="Dining room"
        role="button"
        tabindex="0"
        aria-label="Simulate presence in dining room"
        aria-pressed="${activeRoom === 'Dining room'}"
      >
        <path class="room-floor" d="M276 170h224v130H276Z" fill="#f0efe5" />
        <path d="M276 170h224v130H276Z" fill="url(#wood)" pointer-events="none" />
        <polygon points="365,300 431,300 442,254 354,254" fill="url(#sun-shaft-bottom)" pointer-events="none" />
        <rect x="351" y="193" width="22" height="20" rx="5" fill="#cac6b2" />
        <rect x="392" y="193" width="22" height="20" rx="5" fill="#cac6b2" />
        <rect x="351" y="257" width="22" height="20" rx="5" fill="#cac6b2" />
        <rect x="392" y="257" width="22" height="20" rx="5" fill="#cac6b2" />
        <rect x="336" y="210" width="96" height="49" rx="16" fill="#c1b390" />
        <rect x="339" y="211" width="90" height="44" rx="14" fill="#e1d4b9" />
        <ellipse cx="384" cy="234" rx="11" ry="7" fill="#f1ede0" />
        <path d="M381 233c-8-13 4-17 4-5 6-12 14-3 1 6" fill="#99a882" />
        <circle cx="488" cy="288" r="2.3" fill="#739469" opacity="0.7" pointer-events="none" />
        <text x="386" y="289" text-anchor="middle">DINING ROOM</text>
        <circle cx="477" cy="190" r="10" fill="#c7cead" />
        <path d="M477 197v-14m0 8c-10-2-8-9-3.5-6.5m3.5 4c7-9 11-1 3 2" stroke="#7d9069" stroke-width="1.8" fill="none" />
      </g>

      <!-- CENTRAL HALLWAY -->
      <g
        class="room ${is('Hallway')}"
        data-room="Hallway"
        role="button"
        tabindex="0"
        aria-label="Simulate presence in hallway"
        aria-pressed="${activeRoom === 'Hallway'}"
      >
        <rect class="room-floor" x="234" y="148" width="76" height="40" rx="10" fill="#eae8dc" stroke="#d5d3c5" stroke-width="1" />
        <circle cx="244" cy="158" r="2" fill="#739469" opacity="0.7" pointer-events="none" />
        <text x="272" y="171" text-anchor="middle" style="font-size: 7.5px">HALLWAY</text>
      </g>

      <!-- Architectural Walls -->
      <g stroke="#cccbba" stroke-width="5.5" fill="none" stroke-linecap="round" pointer-events="none">
        <path d="M233 19v102m0 27v16M337 19v102m0 27v18M40 167h138m33 0h22m78 0h71m35 0h83M273 189v12m0 34v64" />
      </g>

      <!-- Door Swing Arcs -->
      <g fill="none" stroke="#c0c4b3" stroke-width="1" pointer-events="none">
        <path d="M178 167v-31a31 31 0 0 1 31 31m173 0v-31a31 31 0 0 1 31 31m-140 67h-32a32 32 0 0 1 32-32" />
      </g>

      <!-- Architectural Windows -->
      <g stroke="#aebca5" stroke-width="3.2" pointer-events="none">
        <path d="M84 16h78m230 0h66M99 304h86m180 0h66" />
      </g>
      <g stroke="#f4f6ef" stroke-width="1.1" pointer-events="none">
        <path d="M84 16h78m230 0h66M99 304h86m180 0h66" />
      </g>

      <!-- Architectural Blueprint Caption -->
      <text x="270" y="328" text-anchor="middle" class="plan-caption">
        The Willow House · Ground floor
      </text>

      <!-- Eleanor's Live Presence Marker -->
      <g class="room-marker" id="room-marker" transform="${getMarkerTransform(activeRoom)}">
        <circle class="pulse-outer" r="29" fill="#587654" fill-opacity="0.16" />
        <circle class="pulse-inner" r="20" fill="#587654" fill-opacity="0.22" />
        <circle r="15.5" fill="url(#marker-grad)" stroke="#fefdfb" stroke-width="3" />
        <text fill="#f7f6f0" font-size="10.5" font-weight="600" font-family="Manrope, sans-serif" text-anchor="middle" dy="3.5">E</text>
        <circle cx="11.5" cy="-10.5" r="4.2" fill="#b49a67" stroke="#fefdfb" stroke-width="1.6" />
      </g>
    </svg>
  `;
}

export function renderRoomPills(activeRoom) {
  return `
    <div class="room-pills" role="group" aria-label="Quick room presence selector">
      ${ROOMS.map(
        (room) => `
          <button
            type="button"
            class="room-pill ${room === activeRoom ? 'active' : ''}"
            data-room="${room}"
            aria-pressed="${room === activeRoom}"
          >
            ${room}
          </button>
        `
      ).join('')}
    </div>
  `;
}

export function renderRoomTelemetry(activeRoom) {
  const meta = ROOM_DETAILS[activeRoom] || ROOM_DETAILS['Living room'];
  return `
    <div class="room-telemetry" aria-label="Active room telemetry">
      <div class="telemetry-cell sr-only">
        <span>Room</span>
        <strong id="telemetry-room">${activeRoom}</strong>
      </div>
      <div class="telemetry-cell">
        <span>Room conditions</span>
        <strong id="telemetry-env">${meta.environment}</strong>
      </div>
      <div class="telemetry-cell">
        <span>Sensor</span>
        <strong id="telemetry-unit" class="tabular">${meta.unitCode} · ${meta.battery}</strong>
      </div>
    </div>
  `;
}
