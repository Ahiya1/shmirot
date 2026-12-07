// Serves the roster page on http://localhost:3000
import { createServer } from 'node:http';
import { readFileSync } from 'node:fs';
import { makeRoster } from './roster.js';

const PORT = process.env.PORT || 3000;
const page = readFileSync(new URL('../public/index.html', import.meta.url));

createServer((req, res) => {
  if (req.url === '/api/roster') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    return res.end(JSON.stringify(makeRoster()));
  }
  res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
  res.end(page);
}).listen(PORT, () => console.log(`Roster on http://localhost:${PORT}`));
