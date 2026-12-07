// Prints the week's roster and the shift count per soldier.
import { makeRoster } from './roster.js';
import { shiftsPerSoldier } from './assign.js';

const roster = makeRoster();
for (const r of roster) {
  console.log(`${r.dayName}  ${r.name.padEnd(8)} ${r.start}-${r.end}  ${r.soldier}`);
}
console.log('\nShifts per soldier:');
for (const [name, n] of Object.entries(shiftsPerSoldier(roster))) {
  console.log(`  ${name.padEnd(6)} ${n}`);
}
