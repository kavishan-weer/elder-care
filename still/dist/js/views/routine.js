/**
 * Still — Daily Routine Full View with Rhythm Summary Hero.
 */

import { PROFILE, TIME_ZONES } from '../data.js';
import { getRoutineStats, state } from '../state.js';
import { icon } from '../icons.js';
import { formatRoutineTime } from '../time.js';
import { renderHarmonyRing } from '../components/harmonyRing.js';
import { renderRoutineList } from '../components/routineList.js';

export function renderRoutineView() {
  const stats = getRoutineStats();
  const currentItem =
    state.routine.find((item) => item.status === 'current') ||
    state.routine.find((item) => item.status === 'upcoming') ||
    state.routine[state.routine.length - 1];

  return `
    <div class="page-enter">
      <div class="page-intro">
        <h1>Daily routine</h1>
        <p>
          ${PROFILE.elderShortName}’s day, in ${TIME_ZONES[state.elderZone] || state.elderZone} time.
        </p>
      </div>

      <section class="card routine-hero stagger-1" aria-label="Current rhythm summary">
        <div class="routine-hero-now">
          <span class="eyebrow">${currentItem.status === 'current' ? 'Happening now' : currentItem.status === 'done' ? 'Day complete' : 'Next activity'}</span>
          <strong>${currentItem.name}</strong>
          <p>${formatRoutineTime(currentItem.time)} · ${currentItem.desc}</p>
        </div>
        ${renderHarmonyRing({ ...stats, label: 'Today’s progress', action: '' })}
      </section>

      <section class="card schedule-full stagger-2" aria-label="Complete daily routine">
        <div class="card-heading">
          <h2>Today’s schedule</h2>
          <span class="routine-count">${stats.completed} of ${stats.total} complete</span>
        </div>

        <div class="routine-progress-bar" aria-hidden="true">
          <div class="routine-progress-fill" style="width: ${stats.percent}%"></div>
        </div>

        ${renderRoutineList(state.routine, { full: true })}
      </section>

      <p class="schedule-tip stagger-3">
        ${icon('clock')}
        <span>Demo routine. Tap an activity to change its status.</span>
      </p>

      <div class="schedule-actions stagger-4">
        <button type="button" class="primary-button" data-action="edit-routine">
          ${icon('sparkle')} Personalize her routine
        </button>
        <button type="button" class="secondary-button" data-action="reset-routine">
          ${icon('refresh')} Reset sample day
        </button>
      </div>
    </div>
  `;
}
