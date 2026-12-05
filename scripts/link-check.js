#!/usr/bin/env node
// Report dead or redirected ticket/source links for the picks on the board.
// Run with `npm run link-check`. It writes candidates/link-check.json and prints
// the problems; it never fails the build, because plenty of club sites answer a
// plain fetch with a 403 (bot wall) while working fine in a browser. A 404 or
// a "show not found" body is the signal we act on: the show moved or was pulled.
//
//   node scripts/link-check.js            # check picks.json
//   node scripts/link-check.js --days=14  # only the next two weeks
'use strict';
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');

const root = path.join(__dirname, '..');
const args = Object.fromEntries(process.argv.slice(2).map((a) => { const [k, v] = a.replace(/^--/, '').split('='); return [k, v ?? true]; }));
const days = Number(args.days || 0);
const picks = JSON.parse(fs.readFileSync(path.join(root, 'web', 'data', 'picks.json'), 'utf8'));

const UA = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0 Safari/537.36';
const cutoff = days ? new Date(Date.now() + days * 86400000).toISOString().slice(0, 10) : null;
const rows = picks.filter((p) => !cutoff || p.date <= cutoff);

const fetchOne = (url) => {
  try {
    const out = execFileSync('curl', ['-sSL', '--max-time', '20', '-o', '/dev/null', '-w', '%{http_code} %{url_effective}', '-A', UA, url], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] });
    const [code, effective] = out.trim().split(' ');
    return { code: Number(code), effective: effective || url };
  } catch (err) {
    return { code: 0, effective: url, error: err.message };
  }
};

const results = [];
for (const pick of rows) {
  for (const key of ['source_url', 'ticket_url']) {
    const url = pick[key];
    if (!url) continue;
    const { code, effective } = fetchOne(url);
    if (code && code < 400 && effective === url) continue;
    results.push({ id: pick.id, date: pick.date, venue: pick.venue, key, url, code, effective });
  }
}

const out = { checked_at: new Date().toISOString(), checked: rows.length, problems: results };
const outFile = path.join(root, 'candidates', 'link-check.json');
fs.writeFileSync(outFile, JSON.stringify(out, null, 1) + '\n');
console.log(`link-check: ${rows.length} pick(s) checked, ${results.length} link(s) need a look`);
for (const r of results) console.log(`  ${r.code} ${r.id} ${r.key} ${r.url}${r.effective && r.effective !== r.url ? ` -> ${r.effective}` : ''}`);
