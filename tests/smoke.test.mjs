import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const main = readFileSync(new URL('../src/main.ts', import.meta.url), 'utf8');
test('価格の区別と未取得表示がある', () => {
  assert.match(main, /卸売価格/);
  assert.match(main, /未取得/);
});
test('公式情報源リンクがある', () => {
  assert.match(main, /maff\.go\.jp/);
  assert.match(main, /e-stat\.go\.jp/);
});
test('公開サイトにGit情報がない', () => {
  assert.doesNotMatch(main, /github/i);
});
test('実データ件数が一致する', () => {
  const read = (p) => JSON.parse(readFileSync(new URL(p, import.meta.url), 'utf8'));
  const stats = read('../public/data/statistics.json');
  const rows = stats.parts.reduce((n, p) => n + read(`../public/data/${p}`).rows.length, 0);
  assert.equal(rows, stats.total);
  assert.ok(stats.indicators.length >= 21);
  const fac = read('../public/data/facilities.json');
  const items = fac.parts.reduce((n, p) => n + read(`../public/data/${p}`).items.length, 0);
  assert.equal(items, fac.total);
});
