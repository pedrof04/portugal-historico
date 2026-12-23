import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { SNAPSHOTS } from '../src/data/snapshots.js';
import { SNAPSHOTS_EN, TERRITORIES_EN } from '../src/data/en.js';
import { TERRITORIES, territoriesAt } from '../src/data/territories.js';

const read = (path) => JSON.parse(readFileSync(new URL(`../public/data/${path}`, import.meta.url)));
const names = (year, previous, status) =>
  territoriesAt(year, previous).filter((t) => t.status === status).map((t) => t.id);

test('os momentos estão por ordem e têm geometria', () => {
  SNAPSHOTS.forEach((s, i) => {
    if (i) assert.ok(s.year > SNAPSHOTS[i - 1].year, `ordem em ${s.year}`);
    const [feature] = read(`continente/${s.continente}.geojson`).features;
    assert.match(feature.geometry.type, /Polygon$/);
  });
});

test('os territórios são coerentes', () => {
  const shapes = new Set(read('ultramar.geojson').features.map((f) => f.properties.id));
  const ids = new Set(TERRITORIES.map((t) => t.id));
  assert.equal(ids.size, TERRITORIES.length, 'ids repetidos');
  for (const t of TERRITORIES) {
    assert.ok(t.at || t.shape, `${t.id} sem localização`);
    if (t.shape) assert.ok(shapes.has(t.shape), `${t.id} sem geometria`);
    if (t.within) assert.ok(ids.has(t.within), `${t.id}: within inválido`);
    let end = -Infinity;
    for (const [from, to = Infinity] of t.periods) {
      assert.ok(from >= end && from < to, `${t.id}: período ${from}–${to}`);
      end = to;
    }
  }
});

test('as áreas assinaladas têm geometria', () => {
  const ids = read('couto-misto.geojson').features.map((f) => f.properties.id);
  assert.deepEqual(SNAPSHOTS.flatMap((s) => s.areas ?? []).map((a) => a.id), ids);
});

test('ganhos e perdas em momentos conhecidos', () => {
  assert.deepEqual(names(1415, 1297, 'novo'), ['ceuta']);
  assert.ok(names(1630, 1580, 'perdido').includes('brasil-pernambuco'));
  assert.ok(names(1640, 1630, 'perdido').includes('brasil-nordeste'));
  assert.deepEqual(names(1822, 1821, 'perdido'), ['brasil', 'cisplatina']);
  assert.deepEqual(names(1999, 1975, 'perdido'), ['macau']);
  assert.deepEqual(names(2026, 1999, 'mantido'), ['madeira', 'acores']);
});

test('integrar um posto num território maior não conta como perda', () => {
  assert.ok(!names(1891, 1822, 'perdido').some((id) => ['luanda', 'sofala', 'bissau'].includes(id)));
  assert.ok(!names(1750, 1668, 'perdido').some((id) => id.startsWith('brasil')));
  assert.ok(!names(1975, 1961, 'perdido').includes('quionga'));
});

test('tudo tem tradução inglesa', () => {
  assert.deepEqual(Object.keys(SNAPSHOTS_EN).map(Number), SNAPSHOTS.map((s) => s.year));
  assert.deepEqual(Object.keys(TERRITORIES_EN).sort(), TERRITORIES.map((t) => t.id).sort());
  for (const [year, [label, text]] of Object.entries(SNAPSHOTS_EN)) assert.ok(label && text, year);
  for (const t of TERRITORIES) assert.equal(Boolean(TERRITORIES_EN[t.id][1]), Boolean(t.note), `nota de ${t.id}`);
  for (const a of SNAPSHOTS.flatMap((s) => s.areas ?? [])) assert.ok(a.nameEn && a.noteEn, a.id);
  for (const l of SNAPSHOTS.flatMap((s) => s.lugares ?? [])) assert.equal(Boolean(l.noteEn), Boolean(l.note), l.name);
});
