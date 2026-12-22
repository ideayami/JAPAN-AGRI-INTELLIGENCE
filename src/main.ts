import './style.css';

const app = document.querySelector<HTMLDivElement>('#app');
if (!app) throw new Error('#app が見つかりません');

const PREFECTURES = ['北海道','青森県','岩手県','宮城県','秋田県','山形県','福島県','茨城県','栃木県','群馬県','埼玉県','千葉県','東京都','神奈川県','新潟県','富山県','石川県','福井県','山梨県','長野県','岐阜県','静岡県','愛知県','三重県','滋賀県','京都府','大阪府','兵庫県','奈良県','和歌山県','鳥取県','島根県','岡山県','広島県','山口県','徳島県','香川県','愛媛県','高知県','福岡県','佐賀県','長崎県','熊本県','大分県','宮崎県','鹿児島県','沖縄県'];

const CROPS = [
  { name: '米（水稲）', category: '穀類', note: '農林水産省「作物統計調査」作況調査の対象で、10a当たり収量の前年比見込み・予想収穫量・作付面積・収穫量が全国・都道府県別に公表されます。農研機構の技術カタログには高温耐性に優れた多収の極良食味品種「にじのきらめき」などが掲載されています。' },
  { name: 'トマト', category: '野菜', note: '農林水産省「作物統計調査」作況調査（野菜41品目）の対象で、作付面積・収穫量・出荷量が全国・主産県別に公表されます。農研機構の技術カタログには転炉スラグによる土壌pH矯正を基本技術とした病害被害軽減技術が掲載されています。' },
  { name: 'キャベツ', category: '野菜', note: '農林水産省「作物統計調査」作況調査（野菜41品目）の対象です。農研機構の技術カタログには根こぶ病抵抗性品種「YCRふゆいろ」や高能率キャベツ収穫機が掲載されています。' },
  { name: 'りんご', category: '果物', note: '農林水産省「作物統計調査」作況調査（果樹14品目）の対象で、結果樹面積・収穫量・出荷量が公表されます。農研機構の技術カタログには温暖な産地でも着色の良い品種「紅みのり」「錦秋」が掲載されています。' },
  { name: 'みかん', category: '果物', note: '農林水産省「作物統計調査」作況調査（果樹14品目）の対象です。農研機構の技術カタログにはAIによる温州みかん糖度予測手法や浮皮軽減技術が掲載されています。' },
  { name: '大豆', category: '豆類', note: '農林水産省「作物統計調査」作況調査の対象で、作付面積・収穫量が全国・都道府県別に公表されます。農研機構の技術カタログには淡色味噌に好適で晩播栽培において多収の品種「あきまろ」が掲載されています。' },
  { name: 'だいこん', category: '野菜', note: '農林水産省「作物統計調査」作況調査（野菜41品目）の対象で、作付面積・収穫量・出荷量が全国・主産県別に公表されます。' },
  { name: 'たまねぎ', category: '野菜', note: '農林水産省「作物統計調査」作況調査（野菜41品目）の対象で、作付面積・収穫量・出荷量が全国・主産県別に公表されます。' },
  { name: 'にんじん', category: '野菜', note: '農林水産省「作物統計調査」作況調査（野菜41品目）の対象で、作付面積・収穫量・出荷量が全国・主産県別に公表されます。' },
  { name: 'きゅうり', category: '野菜', note: '農林水産省「作物統計調査」作況調査（野菜41品目）の対象で、作付面積・収穫量・出荷量が全国・主産県別に公表されます。' },
  { name: 'なす', category: '野菜', note: '農林水産省「作物統計調査」作況調査（野菜41品目）の対象で、作付面積・収穫量・出荷量が全国・主産県別に公表されます。' },
  { name: 'はくさい', category: '野菜', note: '農林水産省「作物統計調査」作況調査（野菜41品目）の対象で、作付面積・収穫量・出荷量が全国・主産県別に公表されます。' },
  { name: 'ばれいしょ（じゃがいも）', category: '野菜', note: '農林水産省「作物統計調査」作況調査（野菜41品目）の対象で、作付面積・収穫量・出荷量が全国・主産県別に公表されます。' },
  { name: 'いちご', category: '野菜', note: '農林水産省「作物統計調査」作況調査（野菜41品目）の対象で、作付面積・収穫量・出荷量が全国・主産県別に公表されます。統計上の分類は野菜です。' },
  { name: 'ブロッコリー', category: '野菜', note: '農林水産省「作物統計調査」作況調査（野菜41品目）の対象で、作付面積・収穫量・出荷量が全国・主産県別に公表されます。' },
  { name: 'レタス', category: '野菜', note: '農林水産省「作物統計調査」作況調査（野菜41品目）の対象で、作付面積・収穫量・出荷量が全国・主産県別に公表されます。' },
  { name: 'ぶどう', category: '果物', note: '農林水産省「作物統計調査」作況調査（果樹）の対象で、結果樹面積・収穫量・出荷量が公表されます。' },
  { name: 'もも', category: '果物', note: '農林水産省「作物統計調査」作況調査（果樹）の対象で、結果樹面積・収穫量・出荷量が公表されます。' },
  { name: 'かき', category: '果物', note: '農林水産省「作物統計調査」作況調査（果樹）の対象で、結果樹面積・収穫量・出荷量が公表されます。' },
  { name: '茶', category: '工芸農作物', note: '農林水産省「作物統計調査」の対象で、栽培面積・収穫量などが公表されます。' },
  { name: 'ねぎ', category: '野菜', note: '農林水産省「作物統計調査」作況調査（野菜41品目）の対象で、作付面積・収穫量・出荷量が全国・主産県別に公表されます。' },
  { name: 'メロン', category: '野菜', note: '農林水産省「作物統計調査」作況調査（野菜41品目）の対象で、作付面積・収穫量・出荷量が全国・主産県別に公表されます。統計上の分類は野菜です。' },
  { name: 'ほうれんそう', category: '野菜', note: '農林水産省「作物統計調査」作況調査（野菜41品目）の対象で、指定野菜14品目のひとつです。作付面積・収穫量・出荷量が全国・主産県別に公表されます。' },
  { name: 'ピーマン', category: '野菜', note: '農林水産省「作物統計調査」作況調査（野菜41品目）の対象で、指定野菜14品目のひとつです。本調査ではピーマンにししとうを含めて調査しています。作付面積・収穫量・出荷量が全国・主産県別に公表されます。' },
  { name: 'さといも', category: '野菜', note: '農林水産省「作物統計調査」作況調査（野菜41品目）の対象で、指定野菜14品目のひとつです。作付面積・収穫量・出荷量が全国・主産県別に公表されます。' },
  { name: 'かぼちゃ', category: '野菜', note: '農林水産省「作物統計調査」作況調査（野菜41品目）の対象で、指定野菜に準ずる野菜です。作付面積・収穫量・出荷量が全国・主産県別に公表されます。' },
  { name: 'すいか', category: '野菜', note: '農林水産省「作物統計調査」作況調査（野菜41品目）の対象で、果実的野菜に分類されます。作付面積・収穫量・出荷量が全国・主産県別に公表されます。統計上の分類は野菜です。' },
  { name: 'えだまめ', category: '野菜', note: '農林水産省「作物統計調査」作況調査（野菜41品目）の対象で、指定野菜に準ずる野菜です。作付面積・収穫量・出荷量が全国・主産県別に公表されます。' },
  { name: 'かぶ', category: '野菜', note: '農林水産省「作物統計調査」作況調査（野菜41品目）の対象で、指定野菜に準ずる野菜（根菜類）です。作付面積・収穫量・出荷量が全国・主産県別に公表されます。' },
  { name: 'ごぼう', category: '野菜', note: '農林水産省「作物統計調査」作況調査（野菜41品目）の対象で、指定野菜に準ずる野菜（根菜類）です。作付面積・収穫量・出荷量が全国・主産県別に公表されます。' },
  { name: 'こまつな', category: '野菜', note: '農林水産省「作物統計調査」作況調査（野菜41品目）の対象で、指定野菜に準ずる野菜（葉茎菜類）です。作付面積・収穫量・出荷量が全国・主産県別に公表されます。' },
  { name: 'アスパラガス', category: '野菜', note: '農林水産省「作物統計調査」作況調査（野菜41品目）の対象で、指定野菜に準ずる野菜（葉茎菜類）です。作付面積・収穫量・出荷量が全国・主産県別に公表されます。' },
  { name: 'にんにく', category: '野菜', note: '農林水産省「作物統計調査」作況調査（野菜41品目）の対象で、指定野菜に準ずる野菜（葉茎菜類）です。作付面積・収穫量・出荷量が全国・主産県別に公表されます。' },
  { name: 'スイートコーン', category: '野菜', note: '農林水産省「作物統計調査」作況調査（野菜41品目）の対象で、指定野菜に準ずる野菜（果菜類）です。作付面積・収穫量・出荷量が全国・主産県別に公表されます。' },
];

const SOURCES = [
  { name: '農林水産省', url: 'https://www.maff.go.jp/', note: '農業政策・統計・支援制度の公式情報' },
  { name: 'e-Stat（政府統計）', url: 'https://www.e-stat.go.jp/', note: '農業統計などの公式統計' },
  { name: '気象庁 防災情報', url: 'https://www.jma.go.jp/bosai/', note: '気象警報・注意報などの公式発表。出典：気象庁ホームページ' },
  { name: '農研機構', url: 'https://www.naro.go.jp/', note: '農業技術・研究情報' },
];

function el<K extends keyof HTMLElementTagNameMap>(tag: K, className = '', text = ''): HTMLElementTagNameMap[K] {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
}

app.innerHTML = `
  <header class="site-header">
    <div class="site-header-inner">
      <a class="site-logo" href="#/">JAPAN AGRI INTELLIGENCE</a>
      <nav class="site-nav" aria-label="メインナビゲーション">
        <a href="#/">トップ</a>
        <a href="#/regions">地域別農業</a>
        <a href="#/crops">作物データベース</a>
        <a href="#/calendar">栽培カレンダー</a>
        <a href="#/weather">気象情報</a>
        <a href="#/prices">農産物価格</a>
        <a href="#/statistics">農業統計</a>
        <a href="#/plan">生産計画メモ</a>
        <a href="#/matching">マッチング</a>
        <a href="#/support">補助・支援制度</a>
        <a href="#/data">実データ</a>
        <a href="#/sources">データソース</a>
        <a href="#/about">運用方針</a>
      </nav>
    </div>
  </header>
  <main id="page-root" class="site-main"></main>
  <footer class="site-footer">
    <p>JAPAN AGRI INTELLIGENCE — 日本の農業情報をつなぎ、農業の生産性と収益性を高める。</p>
    <p>開発・運用は完全無料です。取得できない情報は未対応と明記し、架空データで公開しません。</p>
  </footer>`;
const rootElement = app.querySelector<HTMLElement>('#page-root');
if (!rootElement) throw new Error('#page-root が見つかりません');
const root: HTMLElement = rootElement;

function notice(): HTMLElement {
  return el('p', 'lead', '価格・気象・栽培条件は情報源と取得日時を確認してください。予測と実績、卸売価格と小売価格などの取引段階を区別して表示します。');
}

function sourceCards(): HTMLElement {
  const grid = el('div', 'card-grid');
  for (const source of SOURCES) {
    const card = el('article', 'card');
    const link = el('a', 'button secondary', '公式ページを開く');
    link.href = source.url; link.target = '_blank'; link.rel = 'noopener noreferrer';
    card.append(el('h3', '', source.name), el('p', '', source.note), el('p', 'meta', '確認日：2026-12-20／確認状態：公式情報で確認（公式ページの内容を確認済み）'), link);
    grid.append(card);
  }
  return grid;
}

function renderHome(): void {
  const page = el('section', '');
  page.append(el('h1', '', '日本全国の農業情報'), notice());
  const grid = el('div', 'card-grid');
  const cards: Array<[string, string, string]> = [
    ['地域別農業', '47都道府県から農業情報を確認', '#/regions'],
    ['作物データベース', '作物の基本情報と注意点', '#/crops'],
    ['栽培カレンダー', '播種・収穫時期の考え方', '#/calendar'],
    ['気象情報', '気象庁の公式発表へ', '#/weather'],
    ['農産物価格', '価格の種類と取得元の区別', '#/prices'],
    ['生産計画メモ', '作物・面積・時期の計画メモ（このブラウザ内・非公開）', '#/plan'],
    ['マッチング', '生産者と購入希望の登録（このブラウザ内）', '#/matching'],
    ['補助・支援制度', '補助金・融資・就農支援の公式検索先', '#/support'],
    ['実データ', '公式統計69指標・18,095件と施設1,302件。前回公表値との比較とCSV出力', '#/data'],
    ['農業統計', '収録指標の概要と公式統計への案内', '#/statistics'],
  ];
  for (const [title, text, href] of cards) {
    const card = el('article', 'card');
    const link = el('a', 'button secondary', '開く');
    link.href = href;
    card.append(el('h3', '', title), el('p', '', text), link);
    grid.append(card);
  }
  page.append(grid);
  root.replaceChildren(page);
}

async function renderRegions(): Promise<void> {
  const page = el('section', '');
  page.append(el('h1', '', '地域別農業情報'), notice(),
    el('p', '', '都道府県ごとの農業産出額・基幹的農業従事者数・耕地面積・販売農家数・食料自給率の最新公表値を表示します（指標ごとに最新年が異なります）。並び替えもできます。出典：総務省統計局 統計ダッシュボード（公共データ利用規約PDL1.0）／取得日：2026-12-23／確認状態：公式情報で確認。詳しい推移は「実データ」ページで確認できます。'));
  const search = el('input', 'input');
  search.placeholder = '都道府県名で検索';
  search.setAttribute('aria-label', '都道府県名で検索');
  const sortSel = el('select', 'input');
  sortSel.setAttribute('aria-label', '並び順');
  for (const [v, t] of ([['pref', '並び順：都道府県順'], ['農業産出額', '並び順：農業産出額の大きい順'], ['耕地面積', '並び順：耕地面積の大きい順'], ['食料自給率（カロリーベース）（年度）', '並び順：食料自給率の高い順'], ['耕地面積比率（年度）', '並び順：耕地面積比率の高い順']] as Array<[string, string]>)) {
    const o = el('option', '', t); o.value = v; sortSel.append(o);
  }
  const list = el('div', 'card-grid');
  list.append(el('p', '', '公式統計を読み込んでいます…'));
  page.append(search, sortSel, list);
  root.replaceChildren(page);
  let rows: Array<[string,string,number,number,string]> = [];
  try {
    const res = await fetch('data/statistics.json');
    const data = (await res.json()) as StatsFile;
    if (!data.rows && data.parts) { data.rows = []; for (const part of data.parts) { const pr = await fetch(`data/${part}`); const pj = (await pr.json()) as {rows: Array<[string,string,number,number,string]>}; data.rows.push(...pj.rows); } }
    rows = data.rows ?? [];
  } catch { rows = []; }
  const latestRow = (pref: string, indicator: string) =>
    rows.filter(x => x[0] === pref && x[1] === indicator).sort((a,b)=>b[2]-a[2])[0];
  const latest = (pref: string, indicator: string) => {
    const r = latestRow(pref, indicator);
    return r ? `${r[2]}年 ${r[3].toLocaleString('ja-JP')} ${r[4]}` : '公表値なし（この指標の都道府県別公表がないため）';
  };
  const draw = () => {
    list.replaceChildren();
    let prefs = PREFECTURES.filter((p) => p.includes(search.value.trim()));
    if (sortSel.value !== 'pref') {
      prefs = [...prefs].sort((a, b) => (latestRow(b, sortSel.value)?.[3] ?? -Infinity) - (latestRow(a, sortSel.value)?.[3] ?? -Infinity));
    }
    for (const pref of prefs) {
      const card = el('article', 'card');
      card.append(el('h3', '', pref),
        el('p', '', `農業産出額：${latest(pref, '農業産出額')}`),
        el('p', '', `基幹的農業従事者数（個人経営体）：${latest(pref, '基幹的農業従事者数（個人経営体）')}`),
        el('p', '', `耕地面積：${latest(pref, '耕地面積')}`),
        el('p', '', `農家数（販売農家）：${latest(pref, '農家数（販売農家）')}`),
        el('p', '', `食料自給率（カロリーベース）：${latest(pref, '食料自給率（カロリーベース）（年度）')}`),
        el('p', '', `耕地面積比率：${latest(pref, '耕地面積比率（年度）')}`),
        el('p', 'meta', '出典：総務省統計局 統計ダッシュボード／取得日：2026-12-23／確認状態：公式情報で確認。指標ごとに最新公表年が異なります。'));
      list.append(card);
    }
    if (!list.children.length) list.append(el('p', '', '該当する都道府県がありません。'));
  };
  search.addEventListener('input', draw);
  sortSel.addEventListener('change', draw);
  draw();
}

function renderCrops(): void {
  const page = el('section', '');
  page.append(el('h1', '', '作物データベース'), notice(),
    el('p', '', '栽培条件は地域・品種・栽培方法によって異なります。農薬の使用方法や病害虫の診断は、登録情報や公的資料、専門機関に確認してください。収穫量・価格・収益は断定しません。'));
  const search = el('input', 'input');
  search.placeholder = '作物名で検索（例：トマト）';
  search.setAttribute('aria-label', '作物名で検索');
  const catSel = el('select', 'input');
  catSel.setAttribute('aria-label', '分類で絞り込み');
  const all = el('option', '', 'すべての分類'); all.value = ''; catSel.append(all);
  for (const c of [...new Set(CROPS.map((x) => x.category))]) { const o = el('option', '', c); o.value = c; catSel.append(o); }
  const count = el('p', 'meta', '');
  const grid = el('div', 'card-grid');
  const draw = () => {
    const q = search.value.trim();
    const items = CROPS.filter((x) => (!catSel.value || x.category === catSel.value) && (!q || x.name.includes(q) || x.note.includes(q)));
    count.textContent = `${items.length}件を表示（全${CROPS.length}件）`;
    grid.replaceChildren(...items.map((crop) => {
      const card = el('article', 'card');
      card.append(el('h3', '', crop.name), el('p', '', `分類：${crop.category}`), el('p', '', crop.note), el('p', 'meta', '出典：農林水産省「作物統計」https://www.maff.go.jp/j/tokei/kouhyou/sakumotu/ ／農林水産省「作況調査（野菜）の概要」https://www.maff.go.jp/j/tokei/kouhyou/sakumotu/sakkyou_yasai/gaiyou/index.html ／農林水産省告示（作物統計調査の対象作物）https://www.maff.go.jp/j/kokuji_tuti/kokuji/k0000898.html ／農研機構「みどりの食料システム戦略技術カタログ」https://www.naro.go.jp/smart-nogyo/midori/catalog202409.html ／確認日：2026-12-23／確認状態：公式情報で確認'));
      return card;
    }));
    if (!items.length) grid.append(el('p', '', '該当する作物がありません。'));
  };
  search.addEventListener('input', draw);
  catSel.addEventListener('change', draw);
  draw();
  page.append(search, catSel, count, grid);
  root.replaceChildren(page);
}

function renderCalendar(): void {
  const page = el('section', '');
  page.append(el('h1', '', '栽培カレンダー'), notice(),
    el('p', '', '播種・定植・収穫時期は作物・品種・地域・作型で異なります。季節の出回り状況は、農林水産省「青果物卸売市場調査（旬別結果）」で10日単位（上旬・中旬・下旬）の卸売数量・卸売価格として公表されており、旬の目安として確認できます。出典：農林水産省統計部 https://www.maff.go.jp/j/tokei/syohi/shunbetu/2026/pdf/26103h_syuyo.pdf ／確認日：2026-12-20／確認状態：公式情報で確認。地域ごとの栽培暦は都道府県・JA等の公式資料で確認してください（全国一律の栽培暦は公的機関から公表されていないため、ここでは断定しません）。'),
    sourceCards());
  root.replaceChildren(page);
}

function renderWeather(): void {
  const page = el('section', '');
  page.append(el('h1', '', '気象・農業環境情報'), notice(),
    el('p', '', '気温・降水量・警報などの気象情報は気象庁の公式発表を確認してください。AIによる農作業の提案は参考情報とし、気象警報や公式発表を優先します。'),
    sourceCards());
  root.replaceChildren(page);
}

function renderPrices(): void {
  const page = el('section', '');
  page.append(el('h1', '', '農産物価格情報'), notice(),
    el('p', '', '卸売価格・小売価格・産地価格・販売希望価格は区別します。卸売価格の公式統計として、農林水産省「青果物卸売市場調査（旬別結果）」が主要卸売市場計・市場別の卸売数量（t）・卸売価額（千円）・卸売価格（円/kg）と対前年同旬比・対前旬比を10日単位で公表しています。出典：農林水産省統計部 https://www.maff.go.jp/j/tokei/syohi/shunbetu/2026/pdf/26103h_syuyo.pdf ／確認日：2026-12-20／確認状態：公式情報で確認。古い価格を最新として扱わず、対象期間を確認して利用してください。小売段階の価格変動については、「実データ」ページに消費者物価指数（食料）前年比2000〜2025年（全国、2020年基準、単位％。出典：総務省統計局 統計ダッシュボード、PDL1.0、取得日2026-12-20）を収録しています。これは卸売価格や個別品目の小売価格そのものではありません。'),
    sourceCards());
  root.replaceChildren(page);
}

function renderStatistics(): void {
  const page = el('section', '');
  page.append(el('h1', '', '農業統計ダッシュボード'), notice(),
    el('p', '', 'このサイトの「実データ」ページに、総務省統計局 統計ダッシュボードの公式統計69指標・18,095件を収録しています。農業産出額・土地生産性、基幹的農業従事者数・農業就業人口（男女別含む）、農家数（販売・専業・兼業・自給的）、耕地面積（田・畑別）・耕地面積比率・耕地放棄面積、作付面積（水稲・大豆・だいこん・キャベツ・レタス・ねぎ・たまねぎ・トマト・メロン、全国値）・収穫量（水稲・大豆・だいこん・キャベツ・レタス・ねぎ・たまねぎ・トマト・メロン・みかん・りんご・茶、全国値）、国内生産量（米）、6次産業（農産物直売所・農産加工）の事業体数と年間販売金額、食料自給率（カロリーベース・米・小麦・魚介類・肉類・野菜・果実）、就業者数・従業者数・純付加価値額、農家総所得・農業所得、消費者物価指数（食料）前年比、就業者数（農業）男女別、事業所数・従業者数（農業，林業）、県内総生産額（農業）、農家収入・農家支出などです。指標により公表年・公表地域が異なり、古い公表年の指標は最新値ではありません。追加指標は2000年以降（年度表記の指標は年度、全国値を含む）を収録しています。出典・取得日2026-12-23・利用条件（PDL1.0）を明記し、確認状態：公式情報で確認。施設データはWikidata（CC0）の農場・農業協同組合・ワイナリー・道の駅1,302件です。作付面積・収穫量は農林水産省「作物統計」https://www.maff.go.jp/j/tokei/kouhyou/sakumotu/ で公表されています。'),
    sourceCards());
  root.replaceChildren(page);
}

interface Listing { kind: string; item: string; region: string; quantity: string; timing: string }
function renderMatching(): void {
  const page = el('section', '');
  page.append(el('h1', '', '生産者・販売先マッチング'), notice(),
    el('p', '', '農産物の販売希望と購入希望を登録できます。初期版では直接決済を行わず、当事者間の問い合わせ・商談から開始します。登録内容はこのブラウザ内に保存され、公開されません。'));
  const key = 'japan-agri-intelligence:listings';
  let items: Listing[] = [];
  try { items = JSON.parse(localStorage.getItem(key) ?? '[]') as Listing[]; } catch { items = []; }
  const card = el('div', 'card');
  const draw = () => {
    card.replaceChildren();
    if (!items.length) card.append(el('p', '', '登録はまだありません。'));
    for (const item of items) {
      const row = el('div', 'row task-row');
      const del = el('button', 'button secondary', '削除');
      del.type = 'button';
      del.addEventListener('click', () => {
        if (!window.confirm(`「${item.item}」を削除しますか？`)) return;
        items = items.filter((x) => x !== item);
        localStorage.setItem(key, JSON.stringify(items));
        draw();
      });
      row.append(el('span', '', `${item.kind}／${item.item}／地域：${item.region || '未入力'}／数量：${item.quantity || '未入力'}／時期：${item.timing || '未入力'}`), del);
      card.append(row);
    }
  };
  draw();
  const form = el('form', 'row');
  const kind = el('select', 'input inline-input');
  for (const k of ['販売希望', '購入希望']) { const opt = el('option', '', k); opt.value = k; kind.append(opt); }
  const item = el('input', 'input'); item.required = true; item.placeholder = '品目（例：トマト）';
  const region = el('input', 'input'); region.placeholder = '地域';
  const quantity = el('input', 'input'); quantity.placeholder = '数量';
  const timing = el('input', 'input'); timing.placeholder = '出荷・希望時期';
  const add = el('button', 'button secondary', '登録'); add.type = 'submit';
  form.append(kind, item, region, quantity, timing, add);
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    items.push({ kind: kind.value, item: item.value.trim(), region: region.value.trim(), quantity: quantity.value.trim(), timing: timing.value.trim() });
    localStorage.setItem(key, JSON.stringify(items));
    draw();
    form.reset();
  });
  page.append(card, form);
  root.replaceChildren(page);
}


interface PlanItem { crop: string; area: string; sowing: string; harvest: string; memo: string }
function renderPlan(): void {
  const page = el('section', '');
  page.append(el('h1', '', '生産計画メモ'), notice(),
    el('p', '', '作物・作付面積・播種／定植の目安時期・収穫の目安時期を記録するメモです。記録はこのブラウザ内に保存され、公開されません。農地の正確な位置や取引情報は入力しないでください。時期は地域・品種・作型・気象で変わるため、都道府県・JA等の公式栽培暦と気象庁の公式発表で確認してください。収穫量・価格・収益の予測や保証は行いません。'));
  const key = 'japan-agri-intelligence:plans';
  let items: PlanItem[] = [];
  try { items = JSON.parse(localStorage.getItem(key) ?? '[]') as PlanItem[]; } catch { items = []; }
  const card = el('div', 'card');
  const draw = () => {
    card.replaceChildren();
    if (!items.length) card.append(el('p', '', '計画メモはまだありません。'));
    for (const item of items) {
      const row = el('div', 'row task-row');
      const del = el('button', 'button secondary', '削除');
      del.type = 'button';
      del.addEventListener('click', () => {
        if (!window.confirm(`「${item.crop}」の計画メモを削除しますか？`)) return;
        items = items.filter((x) => x !== item);
        localStorage.setItem(key, JSON.stringify(items));
        draw();
      });
      row.append(el('span', '', `${item.crop}／面積：${item.area || '未入力'}／播種・定植：${item.sowing || '未入力'}／収穫目安：${item.harvest || '未入力'}／メモ：${item.memo || '未入力'}`), del);
      card.append(row);
    }
  };
  draw();
  const form = el('form', 'row');
  const crop = el('input', 'input'); crop.required = true; crop.placeholder = '作物（例：トマト）';
  const area = el('input', 'input'); area.placeholder = '作付面積（例：10a）';
  const sowing = el('input', 'input'); sowing.placeholder = '播種・定植の目安（例：4月下旬）';
  const harvest = el('input', 'input'); harvest.placeholder = '収穫の目安（例：7月）';
  const memo = el('input', 'input'); memo.placeholder = 'メモ（資材・作業など）';
  const add = el('button', 'button secondary', '登録'); add.type = 'submit';
  form.append(crop, area, sowing, harvest, memo, add);
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    items.push({ crop: crop.value.trim(), area: area.value.trim(), sowing: sowing.value.trim(), harvest: harvest.value.trim(), memo: memo.value.trim() });
    localStorage.setItem(key, JSON.stringify(items));
    draw();
    form.reset();
  });
  page.append(card, form);
  root.replaceChildren(page);
}

const SUPPORT_LINKS = [
  { name: '農林水産省 逆引き事典（農業編）', url: 'https://www.gyakubiki.maff.go.jp/appmaff/input/index.html?domain=maff', note: '補助金・融資・出資・税制・優良事例を、対象者・目的・品目・事業年度などの条件で検索・比較できる農林水産省の公式検索サイトです。公募時期・要件は事業ごとに異なるため、必ず各事業ページで最新情報を確認してください。' },
  { name: '農業経営支援策 活用カタログ（農林水産省）', url: 'https://www.maff.go.jp/j/kobetu_ninaite/n_pamph/180529.html', note: '農業経営の発展に役立つ主な支援策を課題テーマ別に紹介するカタログの掲載ページです。対象者・支援方法（補助金等・出融資・税制）で探せます。掲載内容は予算年度により変わるため、募集状況は各施策の問い合わせ先で確認してください。' },
  { name: '農業をはじめる.JP（新規就農ポータル）', url: 'https://www.be-farmer.jp/', note: '就農希望者向けに、研修・相談会・求人・自治体の支援情報などを集約したポータルサイトです。就農準備資金・経営開始資金などの支援策の情報も確認できます。要件・交付額は変更される場合があるため、申請前に公式案内で確認してください。' },
  { name: '農業参入ポータル 支援情報（農林水産省）', url: 'https://sannyu-portal.maff.go.jp/support/', note: '国の支援策を補助金等・融資・出資・税制特例・人材・研修などのカテゴリで整理し、都道府県・市町村の支援策への案内もある農林水産省の公式ページです。' },
];

function renderSupport(): void {
  const page = el('section', '');
  page.append(el('h1', '', '補助・支援制度'), notice(),
    el('p', '', '補助金・融資・税制・就農支援は、対象者・品目・地域・事業年度で要件と公募時期が異なります。このページでは金額や採択を断定せず、農林水産省などの公式検索先へ案内します。申請前に必ず各事業の公式案内と問い合わせ先で、最新の公募状況・要件を確認してください。'));
  const grid = el('div', 'card-grid');
  for (const item of SUPPORT_LINKS) {
    const card = el('article', 'card');
    const link = el('a', 'button secondary', '公式ページを開く');
    link.href = item.url; link.target = '_blank'; link.rel = 'noopener noreferrer';
    card.append(el('h3', '', item.name), el('p', '', item.note),
      el('p', 'meta', '確認日：2026-12-22／確認状態：公式情報で確認（リンク先の到達を確認済み）'), link);
    grid.append(card);
  }
  page.append(grid);
  root.replaceChildren(page);
}

function renderSources(): void {
  const page = el('section', '');
  page.append(el('h1', '', 'データソース・更新状況'), notice(),
    el('p', '', '農林水産省、e-Stat、気象庁、国土交通省、国土地理院、農研機構、自治体、卸売市場などを調査対象とします。許可されていないスクレイピングは行いません。取得できない情報は架空データで補いません。'),
    sourceCards());
  root.replaceChildren(page);
}

function renderAbout(): void {
  const page = el('section', '');
  page.append(el('h1', '', '運用方針'),
    el('p', 'lead', '開発・運用は完全無料です。有料API・従量課金・自動アップグレード・自動チャージは採用しません。無料枠を超えた場合は処理を停止・制限します。'),
    el('p', '', 'AIは根拠となる資料や情報源を提示し、収穫量・販売価格・収益・病害虫の診断を断定しません。収益試算には前提条件を表示し、将来の収益を保証しません。'),
    el('p', '', '農地の正確な位置や取引情報は、利用者の許可なく公開しません。'));
  root.replaceChildren(page);
}


// ===== 実データ表示（公式統計・公開データ） =====
interface StatsFile { source: string; sourceUrl: string; license: string; retrievedAt: string; note: string; indicators: Array<{indicator:string;code:string;unit:string;years:[number,number]|null}>; rows?: Array<[string,string,number,number,string]>; parts?: string[] }
interface FacilitiesFile { source: string; sourceUrl: string; license: string; retrievedAt: string; note: string; items?: Array<{name:string;category:string;address:string;lat:number;lon:number;website:string}>; parts?: string[] }

async function renderData(): Promise<void> {
  const page = el('section', '');
  page.append(el('h1', '', '実データ'), el('p', 'lead', '公式統計と公開データの実データを表示します。出典・取得日・利用条件を明記し、未取得の値は掲載しません。'));
  const statsBox = el('div', 'card');
  const facBox = el('div', 'card');
  statsBox.append(el('p', '', '公式統計を読み込んでいます…'));
  facBox.append(el('p', '', '施設データを読み込んでいます…'));
  page.append(el('h2', '', '都道府県別 公式統計'), statsBox, el('h2', '', '施設・事業所データ（公開データ）'), facBox);
  root.replaceChildren(page);

  try {
    const res = await fetch('data/statistics.json');
    if (!res.ok) throw new Error(String(res.status));
    const data = (await res.json()) as StatsFile;
    if (!data.rows && data.parts) { data.rows = []; for (const part of data.parts) { const pr = await fetch(`data/${part}`); const pj = (await pr.json()) as {rows: Array<[string,string,number,number,string]>}; data.rows.push(...pj.rows); } }
    const statsRows = data.rows ?? [];
    const indSel = el('select', 'input');
    for (const i of data.indicators) { const o = el('option', '', `${i.indicator}（${i.unit}）`); o.value = i.indicator; indSel.append(o); }
    const yearSel = el('select', 'input');
    const search = el('input', 'input'); search.placeholder = '都道府県名で絞り込み';
    const tableBox = el('div', '');
    const drawYears = () => {
      const years = [...new Set(statsRows.filter(r => r[1] === indSel.value).map(r => r[2]))].sort((a,b)=>b-a);
      yearSel.replaceChildren(...years.map(y => { const o = el('option','',`${y}年`); o.value = String(y); return o; }));
    };
    const prevRow = (region: string, indicator: string, year: number) =>
      statsRows.filter(r => r[0] === region && r[1] === indicator && r[2] < year).sort((a,b)=>b[2]-a[2])[0];
    let currentRows: Array<[string,string,number,number,string]> = [];
    const draw = () => {
      const q = search.value.trim();
      const rows = statsRows.filter(r => r[1] === indSel.value && r[2] === Number(yearSel.value) && (!q || r[0].includes(q)))
        .sort((a,b)=>b[3]-a[3]);
      currentRows = rows;
      const unit = rows[0]?.[4] ?? '';
      const prefRows = rows.filter(r => r[0] !== '全国');
      const national = rows.find(r => r[0] === '全国');
      const fmt = (n: number) => n.toLocaleString('ja-JP', { maximumFractionDigits: 2 });
      const summary = rows.length
        ? `${indSel.value}（${yearSel.value}年）：${rows.length}件を表示（全${statsRows.length.toLocaleString('ja-JP')}件）`
          + (national ? `／全国 ${fmt(national[3])} ${unit}` : '／全国値の公表なし')
          + (prefRows.length ? `／都道府県の最大 ${prefRows[0]![0]} ${fmt(prefRows[0]![3])} ${unit}、最小 ${prefRows[prefRows.length-1]![0]} ${fmt(prefRows[prefRows.length-1]![3])} ${unit}、平均 ${fmt(prefRows.reduce((a,r)=>a+r[3],0)/prefRows.length)} ${unit}` : '')
          + '。前回比較は同じ地域・指標の直前の公表値との比較で、公表間隔は指標により異なります（毎年公表でない指標は前年比較ではありません）。'
        : '該当するデータがありません。';
      const table = el('table', 'data-table');
      const head = el('tr','');
      for (const h of ['順位','都道府県','指標','年','値','前回公表値','差','増減率']) head.append(el('th','',h));
      table.append(head);
      rows.forEach((r, idx) => {
        const prev = prevRow(r[0], r[1], r[2]);
        const diff = prev ? r[3] - prev[3] : null;
        const rate = prev && prev[3] !== 0 ? (diff! / Math.abs(prev[3])) * 100 : null;
        const tr = el('tr','');
        tr.append(el('td','',String(idx+1)), el('td','',r[0]), el('td','',r[1]), el('td','',String(r[2])),
          el('td','',`${fmt(r[3])} ${r[4]}`),
          el('td','',prev ? `${prev[2]}年 ${fmt(prev[3])} ${prev[4]}` : '—'),
          el('td','',diff === null ? '—' : `${diff > 0 ? '+' : ''}${fmt(diff)} ${r[4]}`),
          el('td','',rate === null ? '—' : `${rate > 0 ? '+' : ''}${rate.toFixed(1)}%`));
        table.append(tr);
      });
      const wrap = el('div', 'table-wrap');
      wrap.append(table);
      tableBox.replaceChildren(el('p','meta',summary), wrap);
    };
    const csvBtn = el('button', 'button secondary', '表示中データをCSVでダウンロード（出典付き）');
    csvBtn.type = 'button';
    csvBtn.addEventListener('click', () => {
      const esc = (v: string | number) => `"${String(v).replaceAll('"', '""')}"`;
      const lines = [
        `# 出典：${data.source}（${data.sourceUrl}）／取得日：${data.retrievedAt}／利用条件：${data.license}`,
        '# 前回公表値は同じ地域・指標の直前の公表値です。公表間隔は指標により異なります。',
        ['都道府県','指標','年','値','単位','前回年','前回値','差','増減率(%)'].map(esc).join(','),
        ...currentRows.map(r => {
          const prev = prevRow(r[0], r[1], r[2]);
          const diff = prev ? r[3] - prev[3] : '';
          const rate = prev && prev[3] !== 0 ? (((r[3]-prev[3]) / Math.abs(prev[3])) * 100).toFixed(2) : '';
          return [r[0], r[1], r[2], r[3], r[4], prev?.[2] ?? '', prev?.[3] ?? '', diff, rate].map(esc).join(',');
        }),
      ];
      const blob = new Blob(['\uFEFF' + lines.join('\r\n')], { type: 'text/csv;charset=utf-8' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = `agri-statistics-${yearSel.value}.csv`;
      a.click();
      URL.revokeObjectURL(a.href);
    });
    indSel.addEventListener('change', () => { drawYears(); draw(); });
    yearSel.addEventListener('change', draw);
    search.addEventListener('input', draw);
    drawYears(); draw();
    const src = el('a','button secondary','出典を開く'); src.href = data.sourceUrl; src.target='_blank'; src.rel='noopener noreferrer';
    statsBox.replaceChildren(
      el('p','meta',`出典：${data.source}／取得日：${data.retrievedAt}／利用条件：${data.license}`),
      el('p','meta', data.note), indSel, yearSel, search, csvBtn, tableBox, src);
  } catch {
    statsBox.replaceChildren(el('p','','公式統計データは未取得です。'));
  }

  try {
    const res = await fetch('data/facilities.json');
    if (!res.ok) throw new Error(String(res.status));
    const data = (await res.json()) as FacilitiesFile;
    if (!data.items && data.parts) { data.items = []; for (const part of data.parts) { const pr = await fetch(`data/${part}`); const pj = (await pr.json()) as {items: NonNullable<FacilitiesFile['items']>}; data.items.push(...pj.items); } }
    const facItems = data.items ?? [];
    const cats = [...new Set(facItems.map(i => i.category))].sort();
    const catSel = el('select','input');
    const all = el('option','',`すべての分類（${facItems.length.toLocaleString('ja-JP')}件）`); all.value=''; catSel.append(all);
    for (const c of cats) { const n = facItems.filter(i => i.category === c).length; const o = el('option','',`${c}（${n.toLocaleString('ja-JP')}件）`); o.value=c; catSel.append(o); }
    const search = el('input','input'); search.placeholder='名称・住所で検索';
    const list = el('div','card-grid');
    const count = el('p','meta','');
    const moreBtn = el('button', 'button secondary', 'さらに100件表示');
    moreBtn.type = 'button';
    let shown = 100;
    const draw = () => {
      const q = search.value.trim();
      const items = facItems.filter(i => (!catSel.value || i.category===catSel.value) && (!q || i.name.includes(q) || i.address.includes(q)));
      count.textContent = `${items.length.toLocaleString('ja-JP')}件が該当（全${facItems.length.toLocaleString('ja-JP')}件、${Math.min(shown, items.length).toLocaleString('ja-JP')}件を表示）`;
      moreBtn.style.display = items.length > shown ? '' : 'none';
      list.replaceChildren(...items.slice(0,shown).map(i => {
        const card = el('article','card');
        card.append(el('h3','',i.name), el('p','',`分類：${i.category}`),
          el('p','',`住所：${i.address || '未確認'}`),
          el('p','meta',`位置：${i.lat.toFixed(5)}, ${i.lon.toFixed(5)}`));
        const map = el('a','button secondary','地図で見る'); map.href=`https://www.openstreetmap.org/?mlat=${i.lat}&mlon=${i.lon}#map=15/${i.lat}/${i.lon}`; map.target='_blank'; map.rel='noopener noreferrer'; card.append(map);
        if (i.website) { const a = el('a','button secondary','公式サイト'); a.href=i.website; a.target='_blank'; a.rel='noopener noreferrer'; card.append(a); }
        return card;
      }));
      if (!items.length) list.append(el('p','','該当するデータがありません。'));
    };
    catSel.addEventListener('change', () => { shown = 100; draw(); });
    search.addEventListener('input', () => { shown = 100; draw(); });
    moreBtn.addEventListener('click', () => { shown += 100; draw(); });
    draw();
    const src = el('a','button secondary','出典を開く'); src.href=data.sourceUrl; src.target='_blank'; src.rel='noopener noreferrer';
    facBox.replaceChildren(
      el('p','meta',`出典：${data.source}／取得日：${data.retrievedAt}／利用条件：${data.license}`),
      el('p','meta', data.note), catSel, search, count, list, moreBtn, src);
  } catch {
    facBox.replaceChildren(el('p','','施設データは未取得です。'));
  }
}

function route(): void {
  const hash = location.hash;
  if (hash.startsWith('#/regions')) void renderRegions();
  else if (hash.startsWith('#/crops')) renderCrops();
  else if (hash.startsWith('#/calendar')) renderCalendar();
  else if (hash.startsWith('#/weather')) renderWeather();
  else if (hash.startsWith('#/prices')) renderPrices();
  else if (hash.startsWith('#/statistics')) renderStatistics();
  else if (hash.startsWith('#/plan')) renderPlan();
  else if (hash.startsWith('#/matching')) renderMatching();
  else if (hash.startsWith('#/support')) renderSupport();
  else if (hash.startsWith('#/sources')) renderSources();
  else if (hash.startsWith('#/about')) renderAbout();
  else if (hash.startsWith('#/data')) void renderData();
  else renderHome();
  window.scrollTo(0, 0);
}

window.addEventListener('hashchange', route);
route();
