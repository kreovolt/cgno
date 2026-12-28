// Поиск программы внутри раздела (templates/14.html): «курсы сварщика», «программа «Б»», «сварка в защитных газах».
// Карточки списка остаются на месте, лишние прячутся; порядок меняет общий код сортировки (chunks/scripts.html).
const END = /(?:иями|ями|ами|ыми|ими|ого|его|ому|ему|ую|юю|ая|яя|ой|ей|ый|ий|ое|ее|ые|ие|ых|их|ым|им|ом|ем|ам|ям|ах|ях|ов|ев|а|я|ы|и|у|ю|о|е|ь|й)$/;
const LETTER = {а: 'а', б: 'б', в: 'в', a: 'а', b: 'в'}; // латинские A и B выглядят как русские А и В
const STOP = ('обучение обучения обучению обучиться научиться выучиться учиться курс курсы курса курсов курсам профессия профессии профессию профессиям '
  + 'рабочий рабочая рабочие рабочих рабочим специальность программа программы программу программе программ цена цены стоимость сколько стоит '
  + 'удостоверение корочка корочки свидетельство документ получить пройти стать найти где как для на по во со из или от до об за при час часа часов '
  + 'разряд разряда группа группы пермь перми пермский центр центре учебный').split(' ');

const base = s => String(s).toLowerCase().replace(/ё/g, 'е');
const words = s => base(s).replace(/[^a-zа-я0-9]+/g, ' ').trim().split(' ').filter(Boolean);
export const stem = w => { const s = w.replace(END, ''); return s.length >= 3 ? s : w; };

/** Карточка для поиска: слова названия, подписи и запасные слова; буква программы А, Б, В берётся из названия. */
export function card(text, extra = '') {
  const m = /программа\s*["«]?\s*([абв])(?![а-я])/.exec(base(text));
  return {w: words(text + ' ' + extra), key: m ? m[1] : ''};
}

const hit = (c, t) => c.w.some(w => w.startsWith(t));
/** Одна лишняя, пропущенная или другая буква; сравнивается с началом слова. */
function near(a, b) {
  for (const n of [a.length, a.length - 1, a.length + 1]) {
    const x = b.slice(0, n); let i = 0, j = a.length, k = x.length;
    if (k < n) continue;
    while (i < j && i < k && a[i] === x[i]) i++;
    while (j > i && k > i && a[j - 1] === x[k - 1]) { j--; k--; }
    if (Math.max(j - i, k - i) <= 1) return true;
  }
  return false;
}

/** Запрос → буквы программ и основы слов. «в» и «а» посреди фразы — предлог и союз, а не программа. */
export function parse(q, {letters = false, stop = []} = {}) {
  let s = base(q);
  if (letters) s = s.replace(/["«'“”„‘]\s*([абвab])\s*["»'“”’]/g, (m, x) => ' #' + LETTER[x] + ' ');
  const ws = s.replace(/[^a-zа-я0-9#]+/g, ' ').trim().split(' ').filter(Boolean), keys = [], terms = [];
  const skip = new Set([...STOP, ...stop].map(stem));
  ws.forEach((w, i) => {
    const prev = ws[i - 1] || '', next = ws[i + 1] || '';
    if (w[0] === '#') return void (w[1] && keys.push(w[1]));
    if (/^[абвab]$/.test(w)) {
      const listed = /^прог/.test(prev) || /^#?[абвиab]$/.test(prev) && keys.length > 0 || /^#?[абвиab]$/.test(next);
      if (letters && !/^перм/.test(next) && (LETTER[w] === 'б' || i === ws.length - 1 || listed)) keys.push(LETTER[w]);
      return;
    }
    if (w.length < 2 || /^\d+$/.test(w) || skip.has(stem(w))) return;
    terms.push({t: stem(w), last: i === ws.length - 1 && /\S$/.test(q), raw: w});
  });
  return {keys, terms};
}

/** @returns {{on: boolean[], exact: boolean}} какие карточки показать; exact: false — подошли не все слова запроса */
export function search(cards, q, {stop = []} = {}) {
  const letters = cards.some(c => c.key), {keys, terms} = parse(q, {letters, stop});
  const tests = []; let exact = true, lost = 0;
  for (const {t, last, raw} of terms) {
    if (cards.some(c => hit(c, t))) tests.push(c => hit(c, t));
    else if (last && [...STOP, ...stop].some(s => s.startsWith(raw))) continue; // слово ещё печатают: «кур…»
    else if (t.length >= 5 && cards.some(c => c.w.some(w => near(t, w)))) tests.push(c => c.w.some(w => near(t, w)));
    else { exact = false; lost++; }
  }
  if (lost && !tests.length && !keys.length) return {on: cards.map(() => false), exact: true};
  const byKey = c => !keys.length || keys.includes(c.key);
  let on = cards.map(c => byKey(c) && tests.every(f => f(c)));
  if (!on.includes(true) && tests.length) { // все слова сразу не встретились: самые близкие
    const n = cards.map(c => tests.filter(f => f(c)).length + (keys.length && byKey(c) ? 1 : 0)), top = Math.max(...n);
    on = n.map(x => x === top); exact = false;
  }
  return {on, exact};
}

const plural = (n, a, b, c) => (n % 10 === 1 && n % 100 !== 11 ? a : n % 10 > 1 && n % 10 < 5 && (n % 100 < 12 || n % 100 > 14) ? b : c);

function start(form) {
  const d = document, list = d.querySelector(form.dataset.find), inp = form.querySelector('input[type=search]'), reset = form.querySelector('[data-find-reset]');
  if (!list || !inp) return;
  const items = [...list.querySelectorAll('.kurs')], text = (it, s) => it.querySelector(s)?.textContent || '';
  const cards = items.map(it => card(text(it, '.kurstitle') + ' ' + text(it, '.kursshort'), it.dataset.slova)), stop = words(form.dataset.stop || '');
  const count = d.querySelector('[data-find-count]'), close = d.querySelector('[data-find-near]'), empty = d.querySelector(form.dataset.find + '-empty');
  const site = d.querySelector('[data-find-site]'), sort = d.querySelector(`[data-sort="${form.dataset.find}"]`), siteUrl = site?.getAttribute('href');
  const picks = [...d.querySelectorAll('.cg-picks .pick')];
  const shown = () => [...list.querySelectorAll('.kurs')].filter(it => !it.hidden);
  function apply() {
    const q = inp.value.trim(), {on, exact} = search(cards, q, {stop}), n = on.filter(Boolean).length;
    items.forEach((it, i) => { it.hidden = !on[i]; });
    count.textContent = n === items.length ? `${n} ${plural(n, 'программа', 'программы', 'программ')}` : `${n} из ${items.length}`;
    reset.hidden = !inp.value; close.hidden = exact || !n;
    if (empty) empty.hidden = n > 0;
    if (site) site.setAttribute('href', q ? siteUrl + '?advsearch=allwords&search=' + encodeURIComponent(q) : siteUrl);
    if (sort) sort.classList.toggle('is-off', n < 2);
    // при поиске остаются подборки с найденными программами: «сварщик» → сравнение двух курсов сварки
    const urls = new Set(items.filter((it, i) => on[i]).map(it => it.href));
    picks.forEach(p => { p.hidden = n < items.length && ![...p.querySelectorAll('a')].some(a => urls.has(a.href)); });
    return n;
  }
  /** Первая найденная карточка ниже экрана или под клавиатурой телефона: подтянуть поле к шапке. */
  function reveal() {
    const el = shown()[0] || empty; if (!el || !inp.value.trim()) return;
    const v = window.visualViewport, h = v ? v.height + v.offsetTop : innerHeight, bar = d.querySelector('.cg-mbar');
    const floor = Math.min(h, bar && bar.offsetHeight ? innerHeight - bar.offsetHeight : h);
    if (el.getBoundingClientRect().bottom > floor) form.scrollIntoView({block: 'start', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'});
  }
  let timer = 0;
  inp.addEventListener('input', () => { apply(); clearTimeout(timer); timer = setTimeout(reveal, 350); });
  inp.addEventListener('keydown', e => { if (e.key === 'Escape' && inp.value) { e.preventDefault(); inp.value = ''; apply(); } });
  reset.addEventListener('click', () => { inp.value = ''; apply(); inp.focus(); });
  form.addEventListener('submit', e => { e.preventDefault(); clearTimeout(timer); const el = shown()[0]; if (el && inp.value.trim()) el.focus(); });
  apply();
}
if (typeof document !== 'undefined') document.querySelectorAll('form[data-find]').forEach(start);
