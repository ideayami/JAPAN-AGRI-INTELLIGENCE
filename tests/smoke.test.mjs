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
test('前回比較・CSV・作物検索・地域並び替えがある', () => {
  assert.match(main, /前回公表値/);
  assert.match(main, /CSVでダウンロード/);
  assert.match(main, /作物名で検索/);
  assert.match(main, /並び順：耕地面積/);
  assert.match(main, /だいこん/);
});
test('追加指標と施設の追加表示・地図リンクがある', () => {
  const read = (p) => JSON.parse(readFileSync(new URL(p, import.meta.url), 'utf8'));
  const stats = read('../public/data/statistics.json');
  assert.equal(stats.indicators.length, 69);
  assert.equal(stats.total, 18095);
  assert.match(main, /耕地面積比率/);
  assert.match(main, /作付面積・収穫量/);
  assert.match(main, /さらに100件表示/);
  assert.match(main, /地図で見る/);
  assert.match(main, /ねぎ/);
});

test('作物28件と補助・支援制度ページがある', () => {
  assert.match(main, /ほうれんそう/);
  assert.match(main, /ピーマン/);
  assert.match(main, /えだまめ/);
  assert.match(main, /補助・支援制度/);
  assert.match(main, /gyakubiki\.maff\.go\.jp/);
  assert.match(main, /be-farmer\.jp/);
  assert.match(main, /小麦・魚介類・肉類/);
});
test('作物34件と生産計画メモ・追加統計がある', () => {
  assert.match(main, /こまつな/);
  assert.match(main, /スイートコーン/);
  assert.match(main, /生産計画メモ/);
  assert.match(main, /県内総生産額（農業）/);
  assert.match(main, /69指標・18,095件/);
});
