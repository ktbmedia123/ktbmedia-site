// Merge the original package rows into one configurable line per channel.
// Keep the original receipt, bonus rules and other services from the export.
const $ = id => document.getElementById(id);
const money = [0,2].map(digits => new Intl.NumberFormat('pl-PL', {
  useGrouping:true, minimumFractionDigits:digits, maximumFractionDigits:digits
}));
const zl = value => money[Number.isInteger(value) ? 0 : 1].format(value) + '\u00a0zł';
const forms = (n, few, many, singular) => n === 1 ? singular :
  n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 12 || n % 100 > 14) ? few : many;
const volume = [
  {id:'soc', label:'Social media', noun:'publikacji', sizes:[4,8,12], standard:8, max:24, active:true},
  {id:'ga', label:'Google Ads', noun:'kampanii', sizes:[2,6], standard:4, max:6, active:false, description:'Kampanie w wyszukiwarce Google.'},
  {id:'ma', label:'Meta Ads', noun:'kampanii', sizes:[2,4], standard:3, max:4, active:false, description:'Kampanie na Facebooku i Instagramie.'}
];
for (const item of volume) {
  const section = S.find(s => s.i.some(x => x.g === item.id));
  const options = section.i.filter(x => x.g === item.id);
  item.tiers = options.map((x, i) => ({count:item.sizes[i], price:x.c}));
  item.u = 'm';
  const first = section.i.indexOf(options[0]);
  section.i.splice(first - 1, options.length + 1, item);
}
const I = S.flatMap(s => s.i.filter(x => x.id));
const cena = x => (x.od ? 'od\u00a0' : '') + zl(x.c) + (x.u === 'm' ? ' <small>/ mies.</small>' : '');

function controlRow(item) {
  const {id, label, standard, sizes, max, noun, active} = item;
  const presets = [['Lite',sizes[0]],['Standard',standard],['Pro',sizes.at(-1)]];
  const buttons = presets.map(([name, count]) =>
    `<button type="button" data-value="${count}" aria-label="${label} ${name}, liczba ${noun} – ${count}"><span>${name} <b>${count}</b></span></button>`
  ).join('');
  return `<li class="qty" id="${id}-row">
    <label class="it" for="${id}">
      <input type="checkbox" id="${id}" ${active ? 'checked' : ''} aria-label="${label} w rachunku">
      <h3>${label}</h3>
      <span class="c"><span id="${id}-amount"></span> <small>/ mies.</small></span>
    </label>
    <div class="qty-controls">
      <div class="qty-meta"><strong id="${id}-value"></strong><span class="mo" id="${id}-state"></span></div>
      <div class="qty-slider">
        <button type="button" data-step="-1" aria-label="${label} – zmniejsz liczbę ${noun}">−</button>
        <input type="range" id="${id}-count" min="${sizes[0]}" step="1" max="${max}" value="${standard}"
          aria-label="${label} – liczba ${noun} w miesiącu" aria-describedby="${id}-desc ${id}-stats">
        <button type="button" data-step="1" aria-label="${label} – zwiększ liczbę ${noun}">+</button>
      </div>
      <div class="qty-presets" role="group" aria-label="${label} – gotowe warianty">${buttons}</div>
      <p class="qty-description" id="${id}-desc"></p>
      <div class="qty-stats" id="${id}-stats"><span id="${id}-unit"></span><span class="qty-saving" id="${id}-saving"></span></div>
      ${id === 'soc' ? '<p class="qty-note" id="soc-note"></p>' : ''}
    </div>
  </li>`;
}

function renderItem(x) {
  if (x.h) return `<li class="gr mo">${x.h}</li>`;
  if (x.tiers) return controlRow(x);
  return `<li><label class="it"><input type="checkbox" id="${x.id}"><h3>${x.n}</h3><span class="c">${cena(x)}</span><p>${x.d}</p></label></li>`;
}
$('karta').innerHTML = S.map((s,k) => {
  const period = s.i.some(x=>x.u==='j') ? (s.i.some(x=>x.u==='m') ? 'Jednorazowo i miesięcznie' : 'Jednorazowo') : 'Miesięcznie';
  return `<section><p class="mo">0${k+1} / ${period}</p><h2><span class="bl">${s.t[0]}</span> <span class="se">${s.t[1]}</span><span class="dt">.</span></h2>
    <p class="sub">${s.s}</p><ul class="poz">${s.i.map(renderItem).join('')}</ul>
    ${s.x ? `<div class="box"><b>${s.x[0]}</b><p>${s.x[1]}</p></div>` : ''}
    ${s.z ? `<p class="nt">${s.z}</p>` : ''}</section>`;
}).join('');

for (const item of volume) {
  const {id, label, tiers, standard} = item;
  const row = $(id+'-row'), box = $(id), range = $(id+'-count');
  const lite = tiers[0].count, pro = tiers.at(-1).count;
  const refresh = () => {
    const n = range.valueAsNumber;
    const mode = n === lite ? 'Lite' : n === standard ? 'Standard' : n === pro ? 'Pro' : '';
    const words = id === 'soc' ? forms(n,'publikacje','publikacji') : forms(n,'kampanie','kampanii');
    const count = n + ' ' + words;
    item.c = volumeQuote(tiers, n);
    item.n = (id === 'soc' ? 'Social' : label) + (mode ? ' ' + mode : '') + ' · ' + count;
    $(id+'-value').textContent = count;
    $(id+'-amount').textContent = zl(item.c);
    $(id+'-state').textContent = box.checked ? 'W rachunku' : 'Poza rachunkiem';
    range.setAttribute('aria-valuetext', count + ', ' + zl(item.c) + ' miesięcznie');
    range.style.setProperty('--progress', (n-lite) / (item.max-lite) * 100 + '%');
    row.querySelector('[data-step="-1"]').disabled = n <= lite;
    row.querySelector('[data-step="1"]').disabled = n >= item.max;
    for (const button of row.querySelectorAll('[data-value]')) {
      button.setAttribute('aria-pressed', Number(button.dataset.value) === n);
    }
    const unitPrice = n >= pro ? tiers.at(-1).price / pro : item.c / n;
    $(id+'-unit').textContent = zl(unitPrice) + (id === 'soc' ? ' za publikację' : ' za kampanię');
    if (id === 'soc') {
      const {posts,reels,stories} = socialBreakdown(n);
      const postText = posts + ' ' + forms(posts,'posty','postów','post');
      const reelText = reels + ' ' + forms(reels,'rolki','rolek','rolka');
      const storyText = stories + ' ' + forms(stories,'plansze','plansz') + ' relacji';
      $(id+'-desc').textContent = postText + ' + ' + reelText + ' oraz ' + storyText + '.';
      item.n += ' (' + postText + ' + ' + reelText + ') + ' + storyText;
      const base = volumeQuote(tiers, standard) / standard;
      const savings = base*n - item.c;
      $('soc-saving').textContent = savings > 0 ? 'Oszczędzasz ' + zl(savings) + ' / mies.' : '';
      const pct = ((1 - tiers.at(-1).price / pro / base) * 100).toLocaleString('pl-PL',{maximumFractionDigits:1});
      $('soc-note').textContent = n >= pro
        ? 'Stały rabat Pro · ok. ' + pct + '% względem stawki za publikację w Standardzie. Kwotę miesięczną zaokrąglamy do pełnych złotych.'
        : 'Powyżej ' + standard + ' publikacji średnia cena za sztukę spada. Od ' + pro + ' obowiązuje stała stawka Pro, ok. ' + pct + '% niższa niż w Standardzie.';
    } else {
      $(id+'-desc').textContent = item.description;
    }
  };
  const select = () => {
    box.checked = true;
    refresh();
    licz();
  };
  range.addEventListener('input', select);
  box.addEventListener('change', refresh);
  row.addEventListener('click', event => {
    const button = event.target.closest('button');
    if (!button) return;
    range.value = button.dataset.value ?? range.valueAsNumber + Number(button.dataset.step);
    select();
  });
  refresh();
}
