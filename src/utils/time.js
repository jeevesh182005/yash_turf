// Time helper utilities. All internal times are represented as "minutes since midnight"
// for easy arithmetic. Display uses 12-hour format with AM/PM.

export function timeStrToMinutes(str) {
  // "06:00" -> 360
  const [h, m] = str.split(':').map(Number);
  return h * 60 + m;
}

export function minutesToTimeStr(mins) {
  const h = Math.floor(mins / 60) % 24;
  const m = mins % 60;
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
}

export function minutesToDisplay(mins) {
  let total = mins;
  // Support "24:00" (midnight end-of-day) display
  const isMidnight = total === 24 * 60;
  const h24 = isMidnight ? 0 : Math.floor(total / 60) % 24;
  const m = isMidnight ? 0 : total % 60;
  const period = isMidnight ? 'AM' : h24 >= 12 ? 'PM' : 'AM';
  let h12 = isMidnight ? 12 : h24 % 12;
  if (h12 === 0) h12 = 12;
  return `${h12}:${String(m).padStart(2, '0')} ${period}`;
}

// Generates 30-minute interval boundaries between operating hours (inclusive of end).
export function generateTimeOptions(openStr = '05:00', closeStr = '24:00', intervalMins = 30) {
  const open = timeStrToMinutes(openStr);
  const close = closeStr === '24:00' ? 24 * 60 : timeStrToMinutes(closeStr);
  const options = [];
  for (let t = open; t <= close; t += intervalMins) {
    options.push({ value: t, label: minutesToDisplay(t) });
  }
  return options;
}

export function isWeekend(date) {
  const day = date.getDay(); // 0 Sun, 6 Sat
  return day === 0 || day === 6;
}

export function formatDateKey(date) {
  // YYYY-MM-DD in local time
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function formatDateDisplay(date) {
  return date.toLocaleDateString('en-IN', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

export function isSameDay(a, b) {
  return formatDateKey(a) === formatDateKey(b);
}

export function isPastDay(date) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const d = new Date(date);
  d.setHours(0, 0, 0, 0);
  return d.getTime() < today.getTime();
}

export function formatDuration(mins) {
  const h = Math.floor(mins / 60);
  const m = mins % 60;
  if (h === 0) return `${m} min`;
  if (m === 0) return `${h} Hour${h > 1 ? 's' : ''}`;
  return `${h}.${m === 30 ? 5 : m} Hour${h >= 1 ? 's' : ''}`;
}
