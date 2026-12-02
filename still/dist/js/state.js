/**
 * Still — Application state store with safe localStorage persistence.
 */

import { INITIAL_ROUTINE, ROOMS, TIME_ZONES, VIEW_TITLES } from './data.js';

const STORAGE_KEY = 'still-settings';

function loadSavedSettings() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return typeof parsed === 'object' && parsed !== null ? parsed : {};
  } catch {
    return {};
  }
}

function getInitialView() {
  const hash = window.location.hash.replace(/^#/, '');
  return Object.prototype.hasOwnProperty.call(VIEW_TITLES, hash) ? hash : 'home';
}

const saved = loadSavedSettings();

export const state = {
  view: getInitialView(),
  room: 'Living room',
  presenceUpdatedByUser: false,
  tourPlaying: false,
  elderZone: TIME_ZONES[saved.elderZone] ? saved.elderZone : 'Asia/Colombo',
  viewerZone: TIME_ZONES[saved.viewerZone] ? saved.viewerZone : 'Europe/London',
  routine: INITIAL_ROUTINE.map((item) => ({ ...item })),
};

export function setRoom(roomName) {
  if (!ROOMS.includes(roomName)) return false;
  state.room = roomName;
  state.presenceUpdatedByUser = true;
  return true;
}

export function setZones(elderZone, viewerZone) {
  if (TIME_ZONES[elderZone]) state.elderZone = elderZone;
  if (TIME_ZONES[viewerZone]) state.viewerZone = viewerZone;
  try {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        elderZone: state.elderZone,
        viewerZone: state.viewerZone,
      })
    );
  } catch {
    // Ignore storage quota or private-browsing errors
  }
}

/**
 * Cycles a demo routine item's status: upcoming -> current -> done -> upcoming.
 * Ensures at most one item is marked "current" at a time.
 */
export function cycleRoutineItem(id) {
  const target = state.routine.find((item) => item.id === id);
  if (!target) return null;

  if (target.status === 'done') {
    target.status = 'upcoming';
  } else if (target.status === 'current') {
    target.status = 'done';
  } else {
    state.routine.forEach((item) => {
      if (item.status === 'current') item.status = 'done';
    });
    target.status = 'current';
  }

  return target;
}

export function resetRoutine() {
  state.routine = INITIAL_ROUTINE.map((item) => ({ ...item }));
}

export function getRoutineStats() {
  const total = state.routine.length;
  const completed = state.routine.filter((item) => item.status === 'done').length;
  const percent = total > 0 ? Math.round((completed / total) * 100) : 0;
  return { completed, total, percent };
}
