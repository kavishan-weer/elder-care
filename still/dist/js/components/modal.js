/**
 * Still — Accessible native <dialog> modal manager & domain dialogs.
 */

import { PROFILE, ROOM_DETAILS } from '../data.js';
import { getRoutineStats } from '../state.js';

let lockedScrollY = null;

function lockPageScroll() {
  if (lockedScrollY !== null) return;
  lockedScrollY = window.scrollY;
  document.body.style.position = 'fixed';
  document.body.style.top = `-${lockedScrollY}px`;
  document.body.style.width = '100%';
}

function unlockPageScroll() {
  if (lockedScrollY === null) return;
  const scrollY = lockedScrollY;
  lockedScrollY = null;
  document.body.style.removeProperty('position');
  document.body.style.removeProperty('top');
  document.body.style.removeProperty('width');
  window.scrollTo({ top: scrollY, behavior: 'instant' });
}

export function openModal({ title, body, eyebrow = 'Still care' }) {
  const dialog = document.getElementById('dialog');
  const eyebrowEl = document.getElementById('dialog-eyebrow');
  const contentEl = document.getElementById('dialog-content');
  if (!dialog || !eyebrowEl || !contentEl) return;

  eyebrowEl.textContent = eyebrow.charAt(0) + eyebrow.slice(1).toLowerCase();
  contentEl.innerHTML = `<h2 id="dialog-title">${title}</h2>${body}`;
  if (!dialog.open) {
    lockPageScroll();
    dialog.scrollTop = 0;
    dialog.showModal();
  }
}

export function closeModal() {
  const dialog = document.getElementById('dialog');
  if (dialog?.open) {
    dialog.close();
    unlockPageScroll();
  }
}

export function initModalBackdropDismiss() {
  const dialog = document.getElementById('dialog');
  if (!dialog) return;

  dialog.addEventListener('close', () => {
    if (!dialog.open) unlockPageScroll();
  });

  dialog.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      event.preventDefault();
      closeModal();
    }
  });

  dialog.addEventListener('click', (event) => {
    if (event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    const clickedOutside =
      event.clientX < rect.left ||
      event.clientX > rect.right ||
      event.clientY < rect.top ||
      event.clientY > rect.bottom;
    if (clickedOutside) closeModal();
  });
}

export function showUnitModal(unit, isActiveRoom) {
  const roomMeta = ROOM_DETAILS[unit.room];
  openModal({
    eyebrow: 'YOUR CONNECTED HOME',
    title: `${unit.room} unit`,
    body: `
      <div class="dialog-notice">
        <strong>Still Sense · ${unit.code} (${unit.firmware})</strong>
        <p>Online · ${unit.signal} signal · ${unit.battery}% battery</p>
      </div>
      <p>
        This care unit gently senses presence in the ${unit.room.toLowerCase()} without cameras or wearables.
        ${roomMeta ? `Current ambient note: <strong>${roomMeta.ambientNote}</strong>.` : ''}
      </p>
      <p>
        ${
          isActiveRoom
            ? `${PROFILE.elderShortName}’s simulated presence is currently in this room.`
            : 'All status readings in this presentation are simulated.'
        }
      </p>
      <div class="dialog-actions">
        <button type="button" class="secondary-button" data-locate-room="${unit.room}">
          Locate on floor plan
        </button>
      </div>
    `,
  });
}

export function showMapInfoModal() {
  openModal({
    eyebrow: 'ROOM-LEVEL AWARENESS',
    title: 'A familiar kind of connection.',
    body: `
      <p>
        Still uses quiet indoor care units to understand which room ${PROFILE.elderShortName} is in,
        rather than GPS, cameras, or wearable trackers.
      </p>
      <div class="dialog-notice">
        <strong>Try it for yourself</strong>
        <p>
          Select any of the six rooms on the floor plan — or use the room selector bar — to move
          ${PROFILE.elderShortName}’s simulated presence.
        </p>
      </div>
      <p>The illustrated layout represents a sample home. No live sensors are connected.</p>
    `,
  });
}

export function showEditRoutineModal() {
  openModal({
    eyebrow: 'PERSONAL CARE',
    title: 'Made around her.',
    body: `
      <p>
        In a connected home, your care circle can tailor meal times, medication reminders,
        gentle movement, and rest to ${PROFILE.elderShortName}’s natural rhythm.
      </p>
      <div class="dialog-notice">
        <strong>Interactive demo tip</strong>
        <p>
          You can tap any activity on the timeline to cycle its demo state between upcoming,
          in progress, and completed.
        </p>
      </div>
    `,
  });
}

export function showInstallModal() {
  openModal({
    eyebrow: 'DESIGNED FOR YOUR PHONE',
    title: 'Keep Still a little closer.',
    body: `
      <p>
        On <strong>Android Chrome</strong>, open the browser menu and choose
        <strong>Add to Home screen</strong> or <strong>Install app</strong>.
      </p>
      <p>
        On <strong>iPhone Safari or Chrome</strong>, open the Share menu and choose
        <strong>Add to Home Screen</strong>. Still will open in its own focused, full-screen view.
      </p>
    `,
  });
}

export function showNotificationsModal() {
  const { completed, total } = getRoutineStats();
  openModal({
    eyebrow: 'YOUR CARE UPDATES',
    title: 'Nothing needs your attention.',
    body: `
      <div class="dialog-notice">
        <strong>All six care units are online</strong>
        <p>${PROFILE.residence} is connected and working quietly in the background.</p>
      </div>
      <div class="dialog-notice">
        <strong>A gentle day, on track</strong>
        <p>${PROFILE.elderShortName} has completed ${completed} of ${total} activities in her demo routine.</p>
      </div>
      <p>Updates shown here are calm demonstration examples.</p>
    `,
  });
}

export function showAccountModal() {
  openModal({
    eyebrow: 'YOUR CARE CIRCLE',
    title: PROFILE.caregiverName,
    body: `
      <p>
        <strong>${PROFILE.caregiverRole}</strong> caring for ${PROFILE.elderName} at ${PROFILE.residence}.
      </p>
      <div class="dialog-notice">
        <strong>Connected across the miles</strong>
        <p>Privacy-first, room-level care demonstration profile.</p>
      </div>
    `,
  });
}
