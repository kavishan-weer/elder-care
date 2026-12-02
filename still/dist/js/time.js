/**
 * Still — Safe, locale-aware time zone formatting and offset utilities.
 */

import { icon } from './icons.js';

export function formatRoutineTime(time24) {
  const [hours, minutes] = time24.split(':').map(Number);
  const hour12 = hours % 12 || 12;
  const period = hours < 12 ? 'AM' : 'PM';
  return `${hour12}:${String(minutes).padStart(2, '0')} ${period}`;
}

export function getClockDisplay(timeZone, now = new Date()) {
  try {
    const parts = new Intl.DateTimeFormat('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
      timeZone,
    }).formatToParts(now);

    const hourPart = parts.find((p) => p.type === 'hour')?.value ?? '12';
    const minutePart = parts.find((p) => p.type === 'minute')?.value ?? '00';
    const dayPeriod = parts.find((p) => p.type === 'dayPeriod')?.value ?? '';

    const hour24 = Number(
      new Intl.DateTimeFormat('en-GB', {
        hour: '2-digit',
        hour12: false,
        timeZone,
      }).format(now)
    );

    const isDaytime = hour24 >= 6 && hour24 < 19;

    return {
      html: `${hourPart}<span class="clock-colon">:</span>${minutePart}<small>${dayPeriod}</small>`,
      isDaytime,
    };
  } catch {
    return { html: '--:--', isDaytime: true };
  }
}

export function getZoneOffsetMinutes(timeZone, now = new Date()) {
  try {
    const parts = new Intl.DateTimeFormat('en-US', {
      timeZone,
      timeZoneName: 'shortOffset',
    }).formatToParts(now);

    const tzName = parts.find((p) => p.type === 'timeZoneName')?.value || 'GMT';
    const match = tzName.match(/(?:GMT|UTC)([+-])(\d+)(?::(\d+))?/);
    if (!match) return 0;

    const sign = match[1] === '-' ? -1 : 1;
    const hours = Number(match[2]);
    const minutes = Number(match[3] || 0);
    return sign * (hours * 60 + minutes);
  } catch {
    return 0;
  }
}

export function formatZoneDifference(elderZone, viewerZone, now = new Date()) {
  const diff = getZoneOffsetMinutes(elderZone, now) - getZoneOffsetMinutes(viewerZone, now);
  if (diff === 0) return 'You’re sharing the same local time';

  const abs = Math.abs(diff);
  const hours = Math.floor(abs / 60);
  const minutes = abs % 60;
  const chunks = [];
  if (hours) chunks.push(`${hours}h`);
  if (minutes) chunks.push(`${minutes}m`);

  return `Eleanor is ${chunks.join(' ')} ${diff > 0 ? 'ahead of' : 'behind'} you`;
}

export function formatTodayDate(timeZone, now = new Date()) {
  try {
    return new Intl.DateTimeFormat('en-GB', {
      weekday: 'short',
      day: 'numeric',
      month: 'short',
      timeZone,
    }).format(now);
  } catch {
    return '';
  }
}

export function syncLiveClocks(elderZone, viewerZone) {
  const now = new Date();

  document.querySelectorAll('[data-clock]').forEach((el) => {
    const isElder = el.dataset.clock === 'elder';
    const zone = isElder ? elderZone : viewerZone;
    const { html, isDaytime } = getClockDisplay(zone, now);
    el.innerHTML = html;

    const celestialEl = document.querySelector(`[data-celestial="${el.dataset.clock}"]`);
    if (celestialEl) {
      celestialEl.innerHTML = icon(isDaytime ? 'sun' : 'moon');
      celestialEl.setAttribute('title', isDaytime ? 'Daytime' : 'Evening / Night');
    }
  });

  const diffEl = document.getElementById('zone-difference');
  if (diffEl) {
    diffEl.textContent = formatZoneDifference(elderZone, viewerZone, now);
  }

  const dateEl = document.getElementById('today-date');
  if (dateEl) {
    dateEl.textContent = formatTodayDate(elderZone, now);
  }
}
