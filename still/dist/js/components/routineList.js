/**
 * Still — Interactive Daily Routine Timeline component.
 */

import { icon } from '../icons.js';
import { formatRoutineTime } from '../time.js';

export function renderRoutineList(routineItems, { full = false } = {}) {
  const pending = routineItems.filter((item) => item.status !== 'done');
  const visibleItems = full ? routineItems : (pending.length ? pending.slice(0, 3) : routineItems.slice(-2));

  return `
    <div class="routine-list">
      ${visibleItems
        .map((item) => {
          const isDone = item.status === 'done';
          const isCurrent = item.status === 'current';
          const statusClass = isDone ? 'done' : isCurrent ? 'current' : '';
          const nodeContent = isDone
            ? icon('check')
            : !isCurrent
              ? icon(item.time === '21:00' ? 'moon' : 'clock')
              : '';
          const stateLabel = isDone ? 'Completed' : isCurrent ? 'In progress' : 'Upcoming';

          return `
            <button
              type="button"
              class="routine-item ${statusClass}"
              data-routine-id="${item.id}"
              aria-label="${item.name} at ${formatRoutineTime(item.time)} — ${stateLabel}. Activate to toggle demo status."
            >
              <span class="routine-node ${isCurrent ? 'dot' : ''}">${nodeContent}</span>
              <span class="routine-detail">
                <span class="routine-title-row">
                  <strong>${item.name}</strong>
                  ${isCurrent ? '<span class="current-tag">Now</span>' : ''}
                </span>
                <span class="routine-description">${item.desc}</span>
              </span>
              <time class="routine-time">${formatRoutineTime(item.time)}</time>
            </button>
          `;
        })
        .join('')}
    </div>
  `;
}
