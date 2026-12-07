import { test } from 'node:test';
import assert from 'node:assert/strict';
import { assignWeek } from '../src/assign.js';
import { buildWeek } from '../src/shifts.js';
import { loadSoldiers } from '../src/roster.js';

const soldiers = loadSoldiers();

test('a week has 21 shifts', () => {
  assert.equal(buildWeek().length, 21);
});

test('every shift gets a soldier', () => {
  for (const r of assignWeek(soldiers)) {
    assert.ok(r.soldier, `${r.dayName} ${r.name} has no soldier`);
  }
});

test('only soldiers from the list are assigned', () => {
  const names = new Set(soldiers.map(s => s.name));
  for (const r of assignWeek(soldiers)) assert.ok(names.has(r.soldier));
});

test('Friday and Saturday are weekend', () => {
  const weekend = buildWeek().filter(s => s.weekend).map(s => s.dayName);
  assert.deepEqual([...new Set(weekend)], ['Fri', 'Sat']);
});
