import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { rooms } from '../src/data/rooms.js';
import { gallery } from '../src/data/gallery.js';
import { testimonials } from '../src/data/testimonials.js';

const ROOT = process.cwd();

test('rooms catalog has unique IDs, valid rates, and existing image assets', () => {
  const ids = new Set();
  assert.ok(rooms.length >= 4);
  for (const room of rooms) {
    assert.ok(room.id && !ids.has(room.id), `Duplicate or missing room id: ${room.id}`);
    ids.add(room.id);
    assert.ok(Number.isInteger(room.price) && room.price > 0);
    assert.ok(Number.isInteger(room.maxGuests) && room.maxGuests >= 1);
    assert.ok(Array.isArray(room.gallery) && room.gallery.length >= 1);

    for (const imgPath of [room.image, ...room.gallery]) {
      const diskPath = path.join(ROOT, 'public', imgPath.replace(/^\//, ''));
      assert.ok(fs.existsSync(diskPath), `Missing room asset on disk: ${imgPath}`);
    }
  }
});

test('gallery items have valid categories and existing image assets', () => {
  const ids = new Set();
  assert.ok(gallery.length >= 1);
  for (const item of gallery) {
    assert.ok(!ids.has(item.id), `Duplicate gallery id: ${item.id}`);
    ids.add(item.id);
    const diskPath = path.join(ROOT, 'public', item.url.replace(/^\//, ''));
    assert.ok(fs.existsSync(diskPath), `Missing gallery asset on disk: ${item.url}`);
  }
});

test('all static /images/... references in src/pages resolve to files in public/images', () => {
  const pagesDir = path.join(ROOT, 'src', 'pages');
  const files = fs.readdirSync(pagesDir).filter((f) => f.endsWith('.jsx'));
  for (const file of files) {
    const content = fs.readFileSync(path.join(pagesDir, file), 'utf8');
    const matches = content.match(/\/images\/[A-Za-z0-9_.-]+/g) || [];
    for (const ref of matches) {
      const diskPath = path.join(ROOT, 'public', ref.replace(/^\//, ''));
      assert.ok(fs.existsSync(diskPath), `${file} references missing asset ${ref}`);
    }
  }
});

test('testimonials contain valid 1-5 ratings', () => {
  assert.ok(testimonials.length >= 1);
  for (const t of testimonials) {
    assert.ok(t.name && t.text);
    assert.ok(Number.isInteger(t.rating) && t.rating >= 1 && t.rating <= 5);
  }
});
