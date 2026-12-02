/**
 * Still — Application Bootstrap, Router, Live Simulation Tour & Event Delegation.
 */

import { CARE_UNITS, ROOM_DETAILS, ROOMS, TIME_ZONES, VIEW_TITLES } from './data.js';
import { cycleRoutineItem, resetRoutine, setRoom, setZones, state } from './state.js';
import { hydrateIcons, icon } from './icons.js';
import { syncLiveClocks } from './time.js';
import { getMarkerTransform } from './components/floorplan.js';
import {
  closeModal,
  initModalBackdropDismiss,
  showAccountModal,
  showEditRoutineModal,
  showInstallModal,
  showMapInfoModal,
  showNotificationsModal,
  showUnitModal,
} from './components/modal.js';
import { showToast } from './components/toast.js';
import { renderHomeView } from './views/home.js';
import { renderRoutineView } from './views/routine.js';
import { renderUnitsView } from './views/units.js';
import { renderSettingsView } from './views/settings.js';

const VIEW_RENDERERS = Object.freeze({
  home: renderHomeView,
  routine: renderRoutineView,
  units: renderUnitsView,
  settings: renderSettingsView,
});

const TOUR_SEQUENCE = Object.freeze([
  'Living room',
  'Hallway',
  'Kitchen',
  'Dining room',
  'Bedroom',
  'Bathroom',
]);

let tourIntervalId = null;

function stopTour({ silent = false } = {}) {
  if (tourIntervalId !== null) {
    window.clearInterval(tourIntervalId);
    tourIntervalId = null;
  }
  if (!state.tourPlaying) return;
  state.tourPlaying = false;
  syncTourButton();
  if (!silent) showToast('Simulation paused.');
}

function startTour() {
  stopTour({ silent: true });
  state.tourPlaying = true;
  syncTourButton();
  showToast('Simulating Eleanor’s gentle movement…');

  const step = () => {
    const idx = TOUR_SEQUENCE.indexOf(state.room);
    const nextRoom = TOUR_SEQUENCE[(idx + 1) % TOUR_SEQUENCE.length];
    updateActiveRoomInPlace(nextRoom, { fromTour: true });
  };

  step();
  tourIntervalId = window.setInterval(step, 2800);
}

function syncTourButton() {
  const btn = document.getElementById('toggle-tour');
  if (!btn) return;
  btn.classList.toggle('is-playing', state.tourPlaying);
  btn.setAttribute('aria-pressed', String(state.tourPlaying));
  btn.innerHTML = `${icon(state.tourPlaying ? 'pause' : 'play')}<span>${state.tourPlaying ? 'Pause' : 'Simulate'}</span>`;
}

function render(view = state.view, { updateHash = true, scrollTop = true } = {}) {
  const safeView = VIEW_RENDERERS[view] ? view : 'home';
  if (safeView !== 'home') {
    stopTour({ silent: true });
  }
  state.view = safeView;

  const mainEl = document.getElementById('main');
  if (mainEl) {
    mainEl.innerHTML = VIEW_RENDERERS[safeView]();
  }

  const pageTitleEl = document.getElementById('page-title');
  if (pageTitleEl) {
    pageTitleEl.textContent = VIEW_TITLES[safeView];
  }

  document.querySelectorAll('[data-view]').forEach((btn) => {
    const isActive = btn.dataset.view === safeView;
    btn.classList.toggle('active', isActive);
    if (isActive) {
      btn.setAttribute('aria-current', 'page');
    } else {
      btn.removeAttribute('aria-current');
    }
  });

  if (updateHash && window.location.hash !== `#${safeView}`) {
    window.history.replaceState(null, '', `#${safeView}`);
  }

  hydrateIcons();
  syncLiveClocks(state.elderZone, state.viewerZone);

  if (scrollTop) {
    window.scrollTo({ top: 0, behavior: 'instant' });
    mainEl?.focus({ preventScroll: true });
  }
}

function updateActiveRoomInPlace(roomName, { fromTour = false } = {}) {
  if (!ROOMS.includes(roomName)) return;
  if (!fromTour && state.tourPlaying) {
    stopTour({ silent: true });
  }
  setRoom(roomName);

  document.querySelectorAll('.room').forEach((roomEl) => {
    const active = roomEl.dataset.room === state.room;
    roomEl.classList.toggle('active', active);
    roomEl.setAttribute('aria-pressed', String(active));
  });

  document.querySelectorAll('.room-pill').forEach((pillEl) => {
    const active = pillEl.dataset.room === state.room;
    pillEl.classList.toggle('active', active);
    pillEl.setAttribute('aria-pressed', String(active));
  });

  const markerEl = document.getElementById('room-marker');
  if (markerEl) {
    markerEl.setAttribute('transform', getMarkerTransform(state.room));
  }

  const labelEl = document.getElementById('room-label');
  if (labelEl) {
    labelEl.textContent = `In the ${state.room.toLowerCase()}`;
  }

  const heroChip = document.getElementById('hero-room-chip');
  if (heroChip) {
    heroChip.textContent = state.room;
  }

  const roomMeta = ROOM_DETAILS[state.room];
  if (roomMeta) {
    const presenceEl = document.getElementById('presence-time');
    if (presenceEl) presenceEl.textContent = 'Demo presence updated just now';

    const telRoom = document.getElementById('telemetry-room');
    const telEnv = document.getElementById('telemetry-env');
    const telUnit = document.getElementById('telemetry-unit');
    if (telRoom) telRoom.textContent = state.room;
    if (telEnv) telEnv.textContent = roomMeta.environment;
    if (telUnit) telUnit.textContent = `${roomMeta.unitCode} · ${roomMeta.battery}`;
  }
}

function handleDocumentClick(event) {
  const navBtn = event.target.closest('[data-view]');
  if (navBtn) {
    render(navBtn.dataset.view);
    return;
  }

  const brandLink = event.target.closest('a[href="#home"]');
  if (brandLink) {
    event.preventDefault();
    render('home');
    return;
  }

  if (event.target.closest('#toggle-tour')) {
    if (state.tourPlaying) {
      stopTour();
    } else {
      startTour();
    }
    return;
  }

  const roomTarget = event.target.closest('[data-room]');
  if (roomTarget) {
    updateActiveRoomInPlace(roomTarget.dataset.room);
    return;
  }

  const locateBtn = event.target.closest('[data-locate-room]');
  if (locateBtn) {
    const targetRoom = locateBtn.dataset.locateRoom;
    closeModal();
    setRoom(targetRoom);
    render('home');
    showToast(`Focused on ${targetRoom.toLowerCase()}.`);
    return;
  }

  const routineBtn = event.target.closest('[data-routine-id]');
  if (routineBtn) {
    const updated = cycleRoutineItem(routineBtn.dataset.routineId);
    if (updated) {
      render(state.view, { updateHash: false, scrollTop: false });
      const nextFocus = document.querySelector(`[data-routine-id="${updated.id}"]`) || document.querySelector('.routine-item');
      nextFocus?.focus({ preventScroll: true });
      const statusText =
        updated.status === 'done'
          ? 'marked complete'
          : updated.status === 'current'
            ? 'set as current'
            : 'set as upcoming';
      showToast(`“${updated.name}” ${statusText}.`);
    }
    return;
  }

  const deviceBtn = event.target.closest('[data-device]');
  if (deviceBtn) {
    const unitId = Number(deviceBtn.dataset.device);
    const unit = CARE_UNITS.find((u) => u.id === unitId);
    if (unit) showUnitModal(unit, state.room === unit.room);
    return;
  }

  const actionEl = event.target.closest('[data-action]');
  if (actionEl) {
    const { action } = actionEl.dataset;
    if (action === 'routine' || action === 'units' || action === 'settings') {
      render(action);
      return;
    }
    if (action === 'map-info') return showMapInfoModal();
    if (action === 'edit-routine') return showEditRoutineModal();
    if (action === 'install') return showInstallModal();
    if (action === 'reset-routine') {
      resetRoutine();
      render(state.view, { updateHash: false, scrollTop: false });
      showToast('Sample daily routine restored.');
      return;
    }
  }

}

function handleSettingsSubmit(event) {
  if (event.target.id !== 'zone-settings') return;
  event.preventDefault();
  const elderSelect = document.getElementById('elder-zone');
  const viewerSelect = document.getElementById('viewer-zone');
  if (elderSelect && viewerSelect) {
    setZones(elderSelect.value, viewerSelect.value);
    render('settings', { updateHash: false, scrollTop: false });
    document.getElementById('save-zones')?.focus({ preventScroll: true });
    showToast('Time zones saved.');
  }
}

function handleHeaderClick(event) {
  if (event.target.closest('#notifications')) {
    showNotificationsModal();
    return;
  }

  if (event.target.closest('#account') || event.target.closest('#top-account')) {
    showAccountModal();
    return;
  }

  if (event.target.closest('#close-dialog')) {
    closeModal();
  }
}

function handleDocumentChange(event) {
  if (event.target.id === 'elder-zone' || event.target.id === 'viewer-zone') {
    const elderSelect = document.getElementById('elder-zone');
    const viewerSelect = document.getElementById('viewer-zone');
    if (!elderSelect || !viewerSelect) return;

    const previewElder = elderSelect.value;
    const previewViewer = viewerSelect.value;
    syncLiveClocks(previewElder, previewViewer);

    const cities = document.querySelectorAll('.time-zone .city');
    if (cities[0]) cities[0].textContent = TIME_ZONES[previewElder] || previewElder;
    if (cities[1]) cities[1].textContent = TIME_ZONES[previewViewer] || previewViewer;
  }
}

function handleDocumentKeydown(event) {
  if ((event.key === 'Enter' || event.key === ' ') && event.target.matches('g[data-room]')) {
    event.preventDefault();
    updateActiveRoomInPlace(event.target.dataset.room);
  }
}

function handleHashChange() {
  const hash = window.location.hash.replace(/^#/, '');
  if (VIEW_RENDERERS[hash] && hash !== state.view) {
    render(hash, { updateHash: false });
  }
}

function bootstrap() {
  initModalBackdropDismiss();
  document.addEventListener('click', handleDocumentClick);
  document.addEventListener('click', handleHeaderClick);
  document.addEventListener('submit', handleSettingsSubmit);
  document.addEventListener('change', handleDocumentChange);
  document.addEventListener('keydown', handleDocumentKeydown);
  window.addEventListener('hashchange', handleHashChange);

  render(state.view, { updateHash: false });
  window.setInterval(() => syncLiveClocks(state.elderZone, state.viewerZone), 10000);

  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  }
}

bootstrap();
