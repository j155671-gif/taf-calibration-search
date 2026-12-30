const catalog = window.TAF_CATALOG || [];
const officialLabs = (window.TAF_LABS || []).map(lab => ({ ...lab, region: inferRegion(lab.address), scopes: [] }));
const officialSearchUrl = 'https://www.taftw.org.tw/directory/scheme/calLab/search/';
const knownItemLabs = { '電表': ['0061', '0150', 'N0688'] };
const state = { query: '', region: 'all' };

const input = document.querySelector('#searchInput');
const grid = document.querySelector('#resultsGrid');
const count = document.querySelector('#resultCount');
const dataCount = document.querySelector('#dataCount');
const instrumentCount = document.querySelector('#instrumentCount');
const empty = document.querySelector('#emptyState');

function inferRegion(address = '') {
  if (/臺北|台北|基隆|新北|桃園|新竹|宜蘭/.test(address)) return '北部';
  if (/臺中|台中|苗栗|彰化|南投|雲林/.test(address)) return '中部';
  if (/嘉義|臺南|台南|高雄|屏東|澎湖/.test(address)) return '南部';
  if (/花蓮|臺東|台東/.test(address)) return '東部';
  return '其他';
}

function normalize(value) {
  return String(value || '').normalize('NFKC').toLowerCase().replace(/[\s\-_/.,／・()（）]/g, '');
}

function termsFor(query) {
  const raw = normalize(query);
  if (!raw) return [];
  const terms = new Set([raw]);
  for (const item of catalog) {
    const fields = [item.name, item.en, ...(item.aliases || [])].map(normalize).filter(Boolean);
    if (fields.some(field => field === raw || field.includes(raw) || raw.includes(field))) fields.forEach(field => field && terms.add(field));
  }
  return [...terms].filter(Boolean);
}

function scoreFields(fields, query) {
  const terms = termsFor(query);
  const normalizedFields = fields.flatMap(value => [normalize(value)]).filter(Boolean);
  let best = 0;
  for (const term of terms) for (const field of normalizedFields) {
    if (field === term) best = Math.max(best, 100);
    else if (field.includes(term)) best = Math.max(best, 86 + Math.min(term.length, 12));
  }
  return best;
}

function canonicalKnownItem(query) {
  const q = normalize(query);
  if (['電表', '電錶', '萬用電表', '萬用電錶', '數位萬用電表', 'multimeter', 'dmm'].some(v => q.includes(normalize(v)))) return '電表';
  return '';
}

function matchingCatalog() {
  if (!state.query) return catalog.slice(0, 30);
  return catalog.map(item => ({ item, score: scoreFields([item.code, item.name, item.en, item.category, item.group, ...(item.aliases || [])], state.query) })).filter(x => x.score > 0).sort((a, b) => b.score - a.score || a.item.code.localeCompare(b.item.code)).map(x => x.item);
}

function matchingLabs() {
  const q = normalize(state.query);
  if (!q) return officialLabs.slice(0, 24);
  const knownIds = new Set(knownItemLabs[canonicalKnownItem(state.query)] || []);
  return officialLabs.map(lab => ({ lab, score: knownIds.has(lab.id) ? 110 : scoreFields([lab.id, lab.org, lab.lab, lab.address], state.query) })).filter(x => x.score > 0 && (state.region === 'all' || x.lab.region === state.region)).sort((a, b) => b.score - a.score || a.lab.id.localeCompare(b.lab.id)).map(x => x.lab).slice(0, 60);
}

function escapeHtml(value) { return String(value || '').replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char])); }
function highlight(value, query) { const text = escapeHtml(value); if (!query) return text; const escaped = normalize(query).replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); return text.replace(new RegExp(`(${escaped})`, 'ig'), '<mark>$1</mark>'); }

function catalogCard(item) {
  const aliasText = (item.aliases || []).slice(0, 4).join('、');
  return `<article class="lab-card catalog-card"><div class="card-top"><span class="card-number">TAF 項目 ${escapeHtml(item.code)}</span><span class="card-status">官方分類</span></div><h3>${highlight(item.name, state.query)}</h3><p class="lab-name-en">${escapeHtml(item.en)}</p><div class="scope-list-preview"><div class="item-row"><span class="item-code">${escapeHtml(item.categoryCode)}-${escapeHtml(item.groupCode)}</span><div><span class="item-name">${escapeHtml(item.category)}／${escapeHtml(item.group)}</span><span class="item-alias">常用別名：${escapeHtml(aliasText || '—')}</span></div></div></div><div class="card-bottom"><span class="location">TAF-CNLA-D01 · 2025/10/31</span><a class="detail-button" href="${officialSearchUrl}" target="_blank" rel="noreferrer">到官方名錄查實驗室 ↗</a></div></article>`;
}

function scopeMarkup(lab) {
  const scopes = (Array.isArray(lab.scopes) ? lab.scopes : []).map(scope => {
    if (typeof scope === 'string') return scope;
    return [scope.code, scope.item || scope.name].filter(Boolean).join('　');
  }).filter(Boolean).slice(0, 24);
  if (!scopes.length) return '<div class="scope-panel"><div class="scope-title">認證校正項目</div><div class="scope-empty">完整項目、校正方法與量測範圍，請開啟下方 TAF 官方認可範圍確認。</div></div>';
  return `<div class="scope-panel"><div class="scope-title">認證校正項目</div><div class="scope-chips">${scopes.map(scope => `<span class="scope-chip${state.query && normalize(scope).includes(normalize(state.query)) ? ' match' : ''}">${highlight(scope, state.query)}</span>`).join('')}</div></div>`;
}

function labCard(lab) {
  return `<article class="lab-card"><div class="card-top"><span class="card-number">認證編號 ${escapeHtml(lab.id)}</span><span class="card-status">認可</span></div><h3>${highlight(lab.lab, state.query)}</h3><p class="lab-name-en">認證單位：${highlight(lab.org, state.query)}</p><div class="lab-details"><div class="lab-detail"><span>地區</span><strong>${escapeHtml(lab.region)}</strong></div><div class="lab-detail"><span>聯絡電話</span><strong>${escapeHtml(lab.phone || '未提供')}</strong></div><div class="lab-detail lab-detail-wide"><span>聯絡人</span><strong>${escapeHtml(lab.contact || '未提供')}</strong></div><div class="lab-detail lab-detail-wide"><span>地址</span><strong>${escapeHtml(lab.address || '未提供')}</strong></div></div>${scopeMarkup(lab)}<div class="card-bottom"><span class="location">TAF 官方認證實驗室</span><a class="detail-button" href="${escapeHtml(lab.url)}" target="_blank" rel="noreferrer">查看官方認可範圍 ↗</a></div></article>`;
}

function render() {
  const items = matchingCatalog();
  const labs = matchingLabs();
  const cards = [...items.map(catalogCard), ...labs.map(labCard)];
  count.textContent = state.query ? items.length + labs.length : catalog.length + officialLabs.length;
  dataCount.textContent = items.length;
  instrumentCount.textContent = catalog.length;
  empty.hidden = cards.length > 0;
  grid.innerHTML = cards.join('');
}

input.addEventListener('input', () => { state.query = input.value.trim(); render(); });
document.querySelectorAll('.chip').forEach(button => button.addEventListener('click', () => { input.value = button.dataset.query; state.query = button.dataset.query; render(); input.focus(); }));
document.querySelectorAll('.filter').forEach(button => button.addEventListener('click', () => { state.region = button.dataset.region; document.querySelectorAll('.filter').forEach(item => item.classList.toggle('active', item === button)); render(); }));

const voiceButton = document.querySelector('#voiceButton');
const voiceStatus = document.querySelector('#voiceStatus');
const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
if (!SpeechRecognition) { voiceButton.disabled = true; voiceStatus.textContent = '此瀏覽器不支援語音辨識，仍可使用文字搜尋'; }
else {
  const recognition = new SpeechRecognition(); recognition.lang = 'zh-TW'; recognition.interimResults = true; recognition.continuous = false;
  voiceButton.addEventListener('click', () => { try { recognition.start(); } catch (_) {} });
  recognition.onstart = () => { voiceButton.classList.add('listening'); voiceStatus.classList.add('live'); voiceStatus.textContent = '請說出儀器名稱…'; };
  recognition.onresult = event => { const text = Array.from(event.results).map(result => result[0].transcript).join(''); input.value = text; state.query = text.trim(); render(); voiceStatus.textContent = `已辨識：「${text}」`; };
  recognition.onerror = event => { voiceStatus.textContent = event.error === 'not-allowed' ? '請允許麥克風權限後再試' : '語音辨識失敗，請改用文字搜尋'; };
  recognition.onend = () => { voiceButton.classList.remove('listening'); voiceStatus.classList.remove('live'); };
}

render();
