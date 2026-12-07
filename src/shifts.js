// Builds the list of shifts for one week: 7 days x 3 shifts.
export const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

export const SHIFTS = [
  { name: 'morning', start: '06:00', end: '14:00' },
  { name: 'evening', start: '14:00', end: '22:00' },
  { name: 'night', start: '22:00', end: '06:00' },
];

export function isWeekend(day) {
  return day === 5 || day === 6; // Fri, Sat
}

export function buildWeek() {
  const week = [];
  for (let day = 0; day < DAYS.length; day++) {
    for (const shift of SHIFTS) {
      week.push({ day, dayName: DAYS[day], ...shift, weekend: isWeekend(day) });
    }
  }
  return week;
}
