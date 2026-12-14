#!/usr/bin/env node
// Data and source checks for standupcomedynyc.com. Run with `npm run check`.
// Fails (exit 1) on the first class of problem that would ship a broken or misleading page.
'use strict';
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');

const root = path.join(__dirname, '..');
const web = path.join(root, 'web');
const problems = [];
const warnings = [];
const fail = (msg) => problems.push(msg);
const warn = (msg) => warnings.push(msg);

const readJson = (name) => {
  const file = path.join(web, 'data', name);
  try {
    const data = JSON.parse(fs.readFileSync(file, 'utf8'));
    if (!Array.isArray(data)) fail(`${name}: top level must be an array`);
    return Array.isArray(data) ? data : [];
  } catch (err) {
    fail(`${name}: ${err.message}`);
    return [];
  }
};

const isoDate = /^\d{4}-\d{2}-\d{2}$/;
const isoDateTime = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}[+-]\d{2}:\d{2}$/;
const https = (u) => typeof u === 'string' && /^https:\/\/\S+$/.test(u);

function checkCommon(name, rows, required, tiers) {
  const ids = new Set();
  rows.forEach((row, i) => {
    const label = `${name}[${i}] ${row.id || row.title || row.name || ''}`.trim();
    for (const key of required) {
      if (row[key] === undefined || row[key] === null || row[key] === '') fail(`${label}: missing ${key}`);
    }
    if (row.id) {
      if (ids.has(row.id)) fail(`${label}: duplicate id`);
      ids.add(row.id);
      if (!/^[a-z0-9-]+$/.test(row.id)) fail(`${label}: id must be lowercase letters, digits and hyphens`);
    }
    if (tiers && !tiers.includes(row.tier)) fail(`${label}: tier must be one of ${tiers.join(', ')}`);
    if (row.source_url !== undefined && !https(row.source_url)) fail(`${label}: source_url must be https`);
    if (row.ticket_url !== undefined && row.ticket_url !== null && !https(row.ticket_url)) fail(`${label}: ticket_url must be https`);
    if (row.calendar_url !== undefined && !https(row.calendar_url)) fail(`${label}: calendar_url must be https`);
    if (row.verified_at !== undefined && !isoDate.test(row.verified_at)) fail(`${label}: verified_at must be YYYY-MM-DD`);
    if ('price_amount' in row && row.price_amount !== null && typeof row.price_amount !== 'number') fail(`${label}: price_amount must be a number or null`);
  });
}

// picks.json: dated one-off shows shown on the home board.
const picks = readJson('picks.json');
checkCommon('picks', picks, ['id', 'title', 'date', 'starts_at', 'ends_at', 'time_label', 'venue', 'neighborhood', 'price_label', 'source_url', 'verified_at', 'description', 'tier'], ['featured', 'special']);
picks.forEach((row, i) => {
  const label = `picks[${i}] ${row.id}`;
  if (!isoDate.test(row.date || '')) fail(`${label}: date must be YYYY-MM-DD`);
  if (!isoDateTime.test(row.starts_at || '')) fail(`${label}: starts_at must be an ISO datetime with offset`);
  if (!isoDateTime.test(row.ends_at || '')) fail(`${label}: ends_at must be an ISO datetime with offset`);
  if (row.starts_at && row.date && !row.starts_at.startsWith(row.date)) fail(`${label}: starts_at does not fall on date`);
  if (row.starts_at && row.ends_at && row.ends_at <= row.starts_at) fail(`${label}: ends_at must be after starts_at`);
  if (row.poster) {
    const src = typeof row.poster === 'string' ? row.poster : row.poster.src;
    if (!src) fail(`${label}: poster needs a src`);
    else if (!fs.existsSync(path.join(web, src.replace(/^\//, '')))) fail(`${label}: poster file missing: ${src}`);
    if (typeof row.poster === 'object' && (!row.poster.credit || !row.poster.alt)) fail(`${label}: poster needs credit and alt`);
  }
});
const featured = picks.filter((r) => r.tier === 'featured').length;
if (featured > 3) fail(`picks: ${featured} featured entries; the board shows at most 3`);

// recurring.json: weekly and monthly bar shows.
const recurringRows = readJson('recurring.json');
recurringRows.forEach((r) => { if (/open mic/i.test((r.title || '') + ' ' + (r.format || ''))) fail(`recurring ${r.id}: open mics belong in open-mics.json, not recurring.json`); if (/^(twice|multiple|mon|tue|wed|thu|fri|sat|sun)/i.test(r.cadence || '') && !/^every\s|^(1st|2nd|3rd|4th|last)/i.test(r.cadence || '')) fail(`recurring ${r.id}: one record per night; cadence "${r.cadence}" covers several`); if (/\b(see show page|see listing|see ticket page)\b/i.test(r.description || '')) fail(`recurring ${r.id}: description reads like a listing note`); });
checkCommon('recurring', recurringRows, ['id', 'title', 'venue', 'neighborhood', 'weekday', 'cadence', 'time_label', 'price_label', 'source_url', 'verified_at', 'tier'], ['recurring']);

// open-mics.json
checkCommon('open-mics', readJson('open-mics.json'), ['id', 'title', 'venue', 'neighborhood', 'weekday', 'cadence', 'cost_label', 'signup', 'source_url', 'verified_at', 'tier'], ['open-mic']);

// Open-mic notes must be ours, not pasted listing text.
readJson('open-mics.json').forEach((r) => { if (/venue'?s own|homepage|per the venue|event page reads|calendar shows|carousel/i.test(r.notes || '')) fail(`open-mics ${r.id}: notes read like a scraped listing; rewrite in our voice`); });

// clubs.json
checkCommon('clubs', readJson('clubs.json'), ['id', 'name', 'neighborhood', 'address', 'calendar_url', 'source_url', 'verified_at', 'tier'], ['club']);

// Venue registry: every venue named in the data must match its registered neighborhood.
const venues = readJson('venues.json');
const byVenue = new Map(venues.map((v) => [v.name, v]));
venues.forEach((v, i) => { for (const k of ['name', 'address', 'neighborhood', 'borough']) if (!v[k]) fail(`venues[${i}]: missing ${k}`); if (v.calendar_url !== undefined && !https(v.calendar_url)) fail(`venues[${i}] ${v.name}: calendar_url must be https`); if (v.website !== undefined && !https(v.website)) fail(`venues[${i}] ${v.name}: website must be https`); if (v.eventbrite_organizer !== undefined && !/^https:\/\/www\.eventbrite\.com\/o\//.test(v.eventbrite_organizer)) fail(`venues[${i}] ${v.name}: eventbrite_organizer must be an eventbrite.com/o/ URL`);
  if (v.photo) { if (!v.photo.src || !fs.existsSync(path.join(web, String(v.photo.src).replace(/^\//, '')))) fail(`venues[${i}] ${v.name}: photo file missing: ${v.photo.src}`); if (!v.photo.credit) fail(`venues[${i}] ${v.name}: photo needs a credit`); if (!v.photo.alt) fail(`venues[${i}] ${v.name}: photo needs alt text`); if (!https(v.photo.source_url)) fail(`venues[${i}] ${v.name}: photo source_url must be https`); }
});
const review = venues.filter((v) => v.needs_review).length;
if (review) warn(`venues: ${review} registered from listings still need review (neighborhood, website, events page)`);
const venueCheck = (file, rows) => rows.forEach((r) => {
  const name = r.venue || r.name; if (!name) return;
  const v = byVenue.get(name);
  if (!v) { fail(`${file} ${r.id}: venue "${name}" is not in venues.json; every venue must be registered with its neighborhood`); return; }
  if (r.neighborhood && r.neighborhood !== v.neighborhood && !String(r.neighborhood).includes(' · ')) fail(`${file} ${r.id}: "${name}" is in ${v.neighborhood} per venues.json, not ${r.neighborhood}`);
  if (r.address && r.address !== v.address && !String(r.address).includes(' · ')) fail(`${file} ${r.id}: address for "${name}" differs from venues.json`);
});
venueCheck('picks', picks); venueCheck('recurring', readJson('recurring.json')); venueCheck('open-mics', readJson('open-mics.json'));

// Editorial hold-outs: a held-out name must not appear in any listing.
// venues.json and links.json are served publicly from /data/, so a held-out name in a venue
// access_note or a link label is readable on the live site even when no listing carries it.
try {
  const holds = JSON.parse(fs.readFileSync(path.join(root, 'editorial', 'holdouts.json'), 'utf8')).holdouts || [];
  // links.json is an object, not an array, so it cannot go through readJson().
  let linkRows = [];
  try {
    const links = JSON.parse(fs.readFileSync(path.join(web, 'data', 'links.json'), 'utf8'));
    linkRows = Array.isArray(links.links) ? links.links : [];
  } catch (err) { fail(`links.json: ${err.message}`); }
  const rows = [...picks.map((r) => ['picks', r]), ...readJson('recurring.json').map((r) => ['recurring', r]), ...readJson('open-mics.json').map((r) => ['open-mics', r]), ...readJson('clubs.json').map((r) => ['clubs', r]), ...readJson('venues.json').map((r) => ['venues', r]), ...linkRows.map((r) => ['links', r])];
  for (const h of holds) {
    const re = new RegExp('\\b' + String(h.name).replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\b', 'i');
    rows.forEach(([file, r]) => { if (re.test([r.title, r.name, r.description, r.notes, r.character, r.access_note, r.note, r.label].filter(Boolean).join(' '))) fail(`${file} ${r.id || r.name}: names a held-out act (${h.name}); see editorial/EDITORIAL-POLICY.md`); });
  }
} catch (err) { fail(`editorial/holdouts.json: ${err.message}`); }

// Poster sources must resolve to files.
try {
  const posters = JSON.parse(fs.readFileSync(path.join(root, 'POSTER-SOURCES.json'), 'utf8'));
  const knownIds = new Set(picks.map((r) => r.id));
  posters.forEach((p) => {
    if (!p.src || !fs.existsSync(path.join(web, String(p.src).replace(/^\//, '')))) fail(`POSTER-SOURCES.json: missing file ${p.src}`);
    if (!https(p.source_url)) fail(`POSTER-SOURCES.json ${p.src}: source_url must be https`);
    if (!p.credit) fail(`POSTER-SOURCES.json ${p.src}: missing credit`);
    if (!p.archived && p.event_id && !knownIds.has(p.event_id)) warn(`POSTER-SOURCES.json ${p.src}: event ${p.event_id} is no longer in picks.json; artwork can be retired`);
  });
} catch (err) {
  fail(`POSTER-SOURCES.json: ${err.message}`);
}

// Cloudflare Pages refuses to deploy a single asset over 25 MiB, so an oversized
// poster breaks the whole build. Check every shipped file, not just posters.
const PAGES_MAX_ASSET_BYTES = 25 * 1024 * 1024;
const walk = (dir) => fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
  const full = path.join(dir, e.name);
  return e.isDirectory() ? walk(full) : [full];
});
walk(web).forEach((file) => {
  const size = fs.statSync(file).size;
  if (size > PAGES_MAX_ASSET_BYTES) fail(`asset over the Cloudflare Pages 25 MiB limit (${(size / 1048576).toFixed(1)} MiB): ${path.relative(web, file)}`);
});

// Freshness: the board must never run dry or go stale.
const today = new Date().toISOString().slice(0, 10);
const upcoming = picks.filter((r) => Date.parse(r.ends_at) > Date.now());
const horizon = new Date(Date.now() + 7 * 86400000).toISOString().slice(0, 10);
if (upcoming.length < 8) warn(`freshness: only ${upcoming.length} upcoming picks; the board is running dry`);
if (!upcoming.some((r) => r.date >= horizon)) warn(`freshness: nothing listed on or after ${horizon}; add next week's picks`);
const stale = upcoming.filter((r) => r.verified_at < new Date(Date.now() - 14 * 86400000).toISOString().slice(0, 10));
if (stale.length) warn(`freshness: ${stale.length} upcoming pick(s) last verified over 14 days ago: ${stale.map((r) => r.id).join(', ')}`);
for (let w = 0; w < 6; w++) {
  const start = new Date(Date.now() + w * 7 * 86400000).toISOString().slice(0, 10), end = new Date(Date.now() + (w * 7 + 6) * 86400000).toISOString().slice(0, 10);
  const n = upcoming.filter((r) => r.date >= start && r.date <= end).length;
  if (n < 8) warn(`horizon: week ${w + 1} (${start} to ${end}) has ${n} pick${n === 1 ? '' : 's'}; the target is 8 in each of the next six weeks`);
}
const expired = picks.length - upcoming.length;
if (expired) warn(`freshness: ${expired} expired pick(s) still in picks.json; run npm run rotate`);
if (picks.some((r) => r.verified_at > today)) fail('picks: verified_at is in the future');

// Venue mix: the board (and the Tonight carousel) shouldn't lean on one room. Venues sharing a "group" count together.
{
  const houseOf = (r) => { const v = byVenue.get(r.venue); return (v && v.group) || r.venue; };
  const soon = upcoming.filter((r) => r.date >= today && r.date <= horizon);
  if (soon.length) {
    const counts = new Map();
    soon.forEach((r) => counts.set(houseOf(r), (counts.get(houseOf(r)) || 0) + 1));
    for (const [house, n] of counts) if (n / soon.length > 0.35) warn(`venue mix: ${house} holds ${n} of ${soon.length} picks in the next 7 days (${Math.round((n / soon.length) * 100)}%)`);
    const byDay = new Map();
    soon.forEach((r) => { if (!byDay.has(r.date)) byDay.set(r.date, []); byDay.get(r.date).push(r); });
    for (const [day, rows] of byDay) if (rows.length >= 2 && new Set(rows.map(houseOf)).size === 1) warn(`venue mix: every pick on ${day} is from ${houseOf(rows[0])}`);
  }
}

// Archive files must stay valid.
const archiveDir = path.join(web, 'data', 'archive');
if (fs.existsSync(archiveDir)) {
  fs.readdirSync(archiveDir).filter((f) => f.endsWith('.json')).forEach((f) => {
    const rows = readJson(path.join('archive', f));
    if (!/^\d{4}-\d{2}\.json$/.test(f)) fail(`archive/${f}: name must be YYYY-MM.json`);
    const seen = new Set();
    rows.forEach((r) => { if (seen.has(r.id)) fail(`archive/${f}: duplicate id ${r.id}`); seen.add(r.id); if (r.date && !r.date.startsWith(f.slice(0, 7))) fail(`archive/${f}: ${r.id} dated ${r.date} is in the wrong month`); });
  });
}

// Blurbs should answer "why this one", not just describe. Soft check: warn on describe-only patterns in upcoming picks.
{
  const todayNY = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/New_York' }).format(new Date());
  const flat = picks.filter((p) => p.date >= todayNY && /^(?:[A-Z][\w.'-]+(?:,? (?:and )?[A-Z][\w.'-]+){1,6}) hosts? (?:an? |the )?[\w -]*(?:showcase|show|night|lineup)\b|^an? [\w -]*(?:showcase|variety show|stand-up show|comedy show) at (?:the )?[A-Z]|brings [\w' ]+ to the [\w ]+ room\.$/i.test(String(p.description || '').trim()) && !/\b(worth|best|weird|strange|late pick|if you|skip|rare|only|last|first|favorite|sharpest|funniest|loudest|smallest|biggest|hard to|the one|go for|because)\b/i.test(p.description || ''));
  if (flat.length) warn(`why this one: ${flat.length} upcoming blurb(s) only describe the show; give each a reason to go: ${flat.slice(0, 8).map((p) => p.id).join(', ')}${flat.length > 8 ? '…' : ''}`);
}

// Blurbs sell the show on its own facts. Soft check: warn on put-downs of other shows or a venue's usual bill, and on
// scarcity claims nobody sourced ("rare", "nowhere else", "you won't see"). See README "Blurbs: why this one".
{
  const todayNY = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/New_York' }).format(new Date());
  const knock = /\b(?:instead of|rather than|unlike|a break from|beats?|over)\b[^.;]{0,70}\b(?:usual|generic|typical|regular|rotating|unnamed|house showcase|ten-(?:name|comic))\b|\b(?:rare(?:ly)?|nowhere else|you (?:will not|won.t) (?:see|find)|one of the (?:best|only))\b/i;
  const hits = picks.filter((p) => p.date >= todayNY && knock.test(p.description || ''));
  if (hits.length) warn(`blurb claims: ${hits.length} upcoming blurb(s) knock another show or claim scarcity without a source; sell the show on its own facts: ${hits.slice(0, 8).map((p) => p.id).join(', ')}${hits.length > 8 ? '…' : ''}`);
}

// links.json: the link-in-bio page. Every entry needs id, label, url and kind; dated entries expire.
{
  let linksData;
  try { linksData = JSON.parse(fs.readFileSync(path.join(web, 'data', 'links.json'), 'utf8')); } catch (err) { fail(`links.json: ${err.message}`); linksData = { links: [] }; }
  const ids = new Set();
  const todayNY = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/New_York' }).format(new Date());
  (linksData.links || []).forEach((l) => {
    ['id', 'label', 'url', 'kind'].forEach((k) => { if (!l[k]) fail(`links.json ${l.id || '?'}: missing ${k}`); });
    if (ids.has(l.id)) fail(`links.json: duplicate id ${l.id}`); ids.add(l.id);
    if (!['site', 'external'].includes(l.kind)) fail(`links.json ${l.id}: kind must be site or external`);
    if (l.kind === 'site') { const file = (l.url || '').replace(/[#?].*$/, '').replace(/^\/$/, '/index.html'); if (!file.startsWith('/') || !fs.existsSync(path.join(web, file))) fail(`links.json ${l.id}: site url ${l.url} is not a page in web/`); }
    if (l.kind === 'external' && !/^https:\/\//.test(l.url || '')) fail(`links.json ${l.id}: external url must be https`);
    ['starts', 'ends'].forEach((k) => { if (l[k] && !/^\d{4}-\d{2}-\d{2}$/.test(l[k])) fail(`links.json ${l.id}: ${k} must be YYYY-MM-DD`); });
    if (l.ends && l.ends < todayNY) warn(`links.json ${l.id}: ended ${l.ends}; run npm run rotate`);
    if (/\b(see show page|see listing|click here)\b/i.test((l.note || '') + ' ' + (l.label || ''))) fail(`links.json ${l.id}: reads like a listing note`);
  });
  if (!(linksData.links || []).some((l) => l.url === '/subscribe.html')) fail('links.json: the mailing list link is required');
  if (!linksData.updated || linksData.updated < new Date(Date.now() - 14 * 864e5).toISOString().slice(0, 10)) warn(`links.json: updated ${linksData.updated || 'never'}; review the link-in-bio page and bump "updated"`);
}

// The Instagram caption must fit under Instagram's 2200-character limit. A crowded night
// with ten picks once produced a 2,427-character caption and the publish failed with
// "The caption was too long." See scripts/caption.js.
{
  const { tonightCaption, LIMIT } = require('./caption.js');
  const { selectTonight, selectStory } = require('./tonight-set.js');
  const byName = new Map(venues.map((v) => [v.name, v]));
  const days = [...new Set(picks.map((p) => p.date))].filter((d) => d >= new Intl.DateTimeFormat('en-CA', { timeZone: 'America/New_York' }).format(new Date())).sort();
  for (const day of days) {
    const list = selectTonight(picks, byName, day, { mix: true });
    if (!list.length) continue;
    const { caption } = tonightCaption(list, day);
    if (caption.length > LIMIT) fail(`caption ${day}: ${caption.length} characters, over Instagram's ${LIMIT}-character limit`);
    // The story caption lists every show with tickets left, so it is the longest of the two.
    // Check it here too, or a crowded night only discovers the overflow at the publish call.
    const story = selectStory(picks, day);
    if (story.length) {
      const { caption: storyCaption, dropped } = tonightCaption(story, day);
      if (storyCaption.length > LIMIT) fail(`story caption ${day}: ${storyCaption.length} characters, over Instagram's ${LIMIT}-character limit`);
      if (dropped.length) fail(`story caption ${day}: dropped the blurb for ${dropped.join(', ')}`);
    }
  }
}

// Every page in the sitemap must exist in web/, and every HTML page must be in the sitemap.
const sitemap = fs.readFileSync(path.join(root, 'sitemap.xml'), 'utf8');
const locs = [...sitemap.matchAll(/<loc>https:\/\/standupcomedynyc\.com\/([^<]*)<\/loc>/g)].map((m) => m[1] || 'index.html');
locs.forEach((p) => { if (!fs.existsSync(path.join(web, p))) fail(`sitemap.xml: ${p} does not exist in web/`); });
fs.readdirSync(web).filter((f) => f.endsWith('.html') && f !== '404.html').forEach((f) => {
  if (!locs.includes(f)) fail(`sitemap.xml: web/${f} is not listed`);
});

// API catalog must be valid JSON.
try { JSON.parse(fs.readFileSync(path.join(web, '.well-known', 'api-catalog'), 'utf8')); } catch (err) { fail(`.well-known/api-catalog: ${err.message}`); }

// JavaScript syntax for browser scripts and the Pages function.
const jsFiles = [
  ...fs.readdirSync(web).filter((f) => f.endsWith('.js')).map((f) => path.join(web, f)),
  path.join(root, 'functions', 'api', 'subscribe.js'),
  path.join(root, 'functions', '_middleware.js'),
  path.join(root, 'scripts', 'markdown.js'),
  path.join(root, 'scripts', 'stamp.js'),
  path.join(root, 'scripts', 'heat.js'),
  path.join(root, 'scripts', 'reddit.js'),
  path.join(root, 'scripts', 'reddit-leads.js'),
  path.join(root, 'scripts', 'perplexity-leads.js'),
  path.join(root, 'scripts', 'research-plan.js'),
  path.join(root, 'scripts', 'calendar.js'),
  path.join(root, 'scripts', 'blurb.js'),
  path.join(root, 'scripts', 'venue.js'),
  path.join(root, 'scripts', 'caption.js'),
  path.join(root, 'scripts', 'tonight-set.js'),
  path.join(root, 'scripts', 'ig-card.js'),
  path.join(root, 'scripts', 'ig-post.js'),
  path.join(root, 'scripts', 'ig-comments.js'),
  path.join(root, 'scripts', 'ig-messages.js'),
];
jsFiles.forEach((file) => {
  try { execFileSync(process.execPath, ['--check', file], { stdio: 'pipe' }); }
  catch (err) { fail(`${path.relative(root, file)}: syntax error\n${err.stderr}`); }
});

if (warnings.length) console.warn(`check: ${warnings.length} warning(s)\n- ${warnings.join('\n- ')}`);
if (problems.length) {
  console.error(`check: ${problems.length} problem(s)\n- ${problems.join('\n- ')}`);
  process.exit(1);
}
console.log(`check: ok (${picks.length} picks, sitemap ${locs.length} pages, ${jsFiles.length} scripts)`);
