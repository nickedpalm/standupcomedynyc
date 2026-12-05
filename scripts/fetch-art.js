#!/usr/bin/env node
// Fetch official show artwork into web/assets/posters and print a POSTER-SOURCES
// record for each file, ready to paste. Run with `npm run fetch-art`.
//
//   node scripts/fetch-art.js <id> <url> <outfile.ext> [credit] [alt] [kind]
//
// The url is the canonical image (a club's own flyer, an Eventbrite CDN original
// or the Eventbrite _next/image proxy of it). The script downloads it, measures
// the file and prints the record with sha256 and byte count, so the provenance
// in POSTER-SOURCES.json can never drift from the file on disk.
'use strict';
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const { execFileSync } = require('child_process');

const root = path.join(__dirname, '..');
const [id, url, outName, credit, alt, kind] = process.argv.slice(2);
if (!id || !url || !outName) {
  console.error('usage: node scripts/fetch-art.js <id> <url> <outfile.ext> [credit] [alt] [kind]');
  process.exit(2);
}

const dir = path.join(root, 'web', 'assets', 'posters');
fs.mkdirSync(dir, { recursive: true });
const dest = path.join(dir, outName);

const UA = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0 Safari/537.36';
execFileSync('curl', ['-sSL', '--max-time', '60', '-A', UA, '-o', dest, url], { stdio: ['ignore', 'inherit', 'inherit'] });

const buf = fs.readFileSync(dest);
if (buf.length < 2000) {
  console.error(`fetch-art: ${url} returned only ${buf.length} bytes; not saving`);
  fs.unlinkSync(dest);
  process.exit(1);
}
const sha = crypto.createHash('sha256').update(buf).digest('hex');

// Dimensions from the file header, so we do not have to trust a number we typed.
const dims = (() => {
  if (buf.slice(0, 3).toString('latin1') === 'GIF') return { width: buf.readUInt16LE(6), height: buf.readUInt16LE(8) };
  if (buf[0] === 0xff && buf[1] === 0xd8) {
    let i = 2;
    while (i < buf.length - 9) {
      if (buf[i] !== 0xff) { i++; continue; }
      const marker = buf[i + 1];
      if (marker >= 0xc0 && marker <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(marker)) {
        return { height: buf.readUInt16BE(i + 5), width: buf.readUInt16BE(i + 7) };
      }
      i += 2 + buf.readUInt16BE(i + 2);
    }
  }
  if (buf.slice(0, 4).toString('latin1') === 'RIFF' && buf.slice(8, 12).toString('latin1') === 'WEBP') {
    const fmt = buf.slice(12, 16).toString('latin1');
    if (fmt === 'VP8 ') return { width: buf.readUInt16LE(26) & 0x3fff, height: buf.readUInt16LE(28) & 0x3fff };
    if (fmt === 'VP8L') {
      const b = buf.readUInt32LE(21);
      return { width: (b & 0x3fff) + 1, height: ((b >> 14) & 0x3fff) + 1 };
    }
    if (fmt === 'VP8X') return { width: (buf.readUIntLE(24, 3) & 0xffffff) + 1, height: (buf.readUIntLE(27, 3) & 0xffffff) + 1 };
  }
  if (buf.slice(0, 8).toString('hex') === '89504e470d0a1a0a') {
    return { width: buf.readUInt32BE(16), height: buf.readUInt32BE(20) };
  }
  return { width: null, height: null };
})();

const record = {
  event_id: id,
  src: '/assets/posters/' + outName,
  width: dims.width,
  height: dims.height,
  source_url: url,
  credit: credit || 'Artwork: the show’s own listing',
  alt: alt || `Promotional artwork for ${id}.`,
  kind: kind || 'dated event flyer',
  retrieved_at: new Date().toISOString().slice(0, 10),
  bytes: buf.length,
  sha256: sha,
  reuse_status: 'Official promotional artwork; no separate reuse license identified. Local review draft only.'
};
console.log(JSON.stringify(record, null, 1));
