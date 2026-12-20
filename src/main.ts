import './style.css';

const app = document.querySelector<HTMLDivElement>('#app');
if (!app) throw new Error('#app が見つかりません');

const PREFECTURES = ['北海道','青森県','岩手県','宮城県','秋田県','山形県','福島県','茨城県','栃木県','群馬県','埼玉県','千葉県','東京都','神奈川県','新潟県','富山県','石川県','福井県','山梨県','長野県','岐阜県','静岡県','愛知県','三重県','滋賀県','京都府','大阪府','兵庫県','奈良県','和歌山県','鳥取県','島根県','岡山県','広島県','山口県','徳島県','香川県','愛媛県','高知県','福岡県','佐賀県','長崎県','熊本県','大分県','宮崎県','鹿児島県','沖縄県'];

const CROPS = [
  { name: '米（水稲）', category: '穀類', note: '播種・田植え・収穫時期は地域と品種で異なります。公的な栽培資料を確認してください。' },
  { name: 'トマト', category: '野菜', note: '施設・露地で時期が異なります。病害虫対策は公的資料と専門機関に確認してください。' },
  { name: 'キャベツ', category: '野菜', note: '作型により播種・収穫時期が異なります。' },
  { name: 'りんご', category: '果物', note: '品種と産地で収穫時期が異なります。' },
  { name: 'みかん', category: '果物', note: '品種と産地で収穫時期が異なります。' },
  { name: '大豆', category: '豆類', note: '地域と品種で播種・収穫時期が異なります。' },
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
        <a href="#/matching">マッチング</a>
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
    card.append(el('h3', '', source.name), el('p', '', source.note), el('p', 'meta', '取得状況：公式ページへのリンク（自動取得は段階実装）'), link);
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
    ['マッチング', '生産者と購入希望の登録（このブラウザ内）', '#/matching'],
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

function renderRegions(): void {
  const page = el('section', '');
  page.append(el('h1', '', '地域別農業情報'), notice());
  const search = el('input', 'input');
  search.placeholder = '都道府県名で検索';
  search.setAttribute('aria-label', '都道府県名で検索');
  const list = el('div', 'card-grid');
  const draw = () => {
    list.replaceChildren();
    for (const pref of PREFECTURES.filter((p) => p.includes(search.value.trim()))) {
      const card = el('article', 'card');
      card.append(el('h3', '', pref), el('p', '', '農業統計・生産地域情報：未取得（公式統計の連携を段階実装）'));
      list.append(card);
    }
    if (!list.children.length) list.append(el('p', '', '該当する都道府県がありません。'));
  };
  search.addEventListener('input', draw);
  draw();
  page.append(search, list);
  root.replaceChildren(page);
}

function renderCrops(): void {
  const page = el('section', '');
  page.append(el('h1', '', '作物データベース'), notice(),
    el('p', '', '栽培条件は地域・品種・栽培方法によって異なります。農薬の使用方法や病害虫の診断は、登録情報や公的資料、専門機関に確認してください。'));
  const grid = el('div', 'card-grid');
  for (const crop of CROPS) {
    const card = el('article', 'card');
    card.append(el('h3', '', crop.name), el('p', '', `分類：${crop.category}`), el('p', '', crop.note), el('p', 'meta', '情報提供元：未登録（公的資料の登録を段階実装）'));
    grid.append(card);
  }
  page.append(grid);
  root.replaceChildren(page);
}

function renderCalendar(): void {
  const page = el('section', '');
  page.append(el('h1', '', '栽培カレンダー'), notice(),
    el('p', '', '播種・定植・収穫時期は作物・品種・地域・作型で異なります。予測値と実際の収穫記録は区別します。地域別の旬情報は未取得です。'),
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
    el('p', '', '卸売価格・小売価格・産地価格・販売希望価格は区別します。価格データは未取得です。古い価格を最新として扱いません。取得元と最終更新日時が確認できるデータから段階的に連携します。'),
    sourceCards());
  root.replaceChildren(page);
}

function renderStatistics(): void {
  const page = el('section', '');
  page.append(el('h1', '', '農業統計ダッシュボード'), notice(),
    el('p', '', '農業人口・農地面積・生産量・作付面積・農業産出額などの公式統計は、出典と年次を明記して段階的に連携します。現在は未取得です。'),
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

function route(): void {
  const hash = location.hash;
  if (hash.startsWith('#/regions')) renderRegions();
  else if (hash.startsWith('#/crops')) renderCrops();
  else if (hash.startsWith('#/calendar')) renderCalendar();
  else if (hash.startsWith('#/weather')) renderWeather();
  else if (hash.startsWith('#/prices')) renderPrices();
  else if (hash.startsWith('#/statistics')) renderStatistics();
  else if (hash.startsWith('#/matching')) renderMatching();
  else if (hash.startsWith('#/sources')) renderSources();
  else if (hash.startsWith('#/about')) renderAbout();
  else renderHome();
  window.scrollTo(0, 0);
}

window.addEventListener('hashchange', route);
route();
