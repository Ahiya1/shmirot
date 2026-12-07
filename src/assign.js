// Assigns a soldier to every shift.
// Rule: each shift goes to the soldier with the fewest shifts so far
// (ties go to whoever is first in the list).
import { buildWeek } from './shifts.js';

export function assignWeek(soldiers) {
  const load = {};
  for (const s of soldiers) load[s.id] = 0;

  const roster = [];
  for (const shift of buildWeek()) {
    const soldier = pickLeastLoaded(soldiers, load);
    roster.push({ ...shift, soldier: soldier.name, soldierId: soldier.id });
    countShift(load, soldier, shift);
  }
  return roster;
}

function pickLeastLoaded(soldiers, load) {
  let best = soldiers[0];
  for (const s of soldiers) {
    if (load[s.id] < load[best.id]) best = s;
  }
  return best;
}

function countShift(load, soldier, shift) {
  if (shift.weekend) {
    load[soldier.name] = (load[soldier.name] || 0) + 1;
  } else {
    load[soldier.id] += 1;
  }
}

export function shiftsPerSoldier(roster) {
  const totals = {};
  for (const r of roster) totals[r.soldier] = (totals[r.soldier] || 0) + 1;
  return totals;
}
