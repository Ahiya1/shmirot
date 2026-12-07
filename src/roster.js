import { readFileSync } from 'node:fs';
import { assignWeek } from './assign.js';

export function loadSoldiers() {
  const url = new URL('../data/soldiers.json', import.meta.url);
  return JSON.parse(readFileSync(url, 'utf8'));
}

export function makeRoster() {
  return assignWeek(loadSoldiers());
}
