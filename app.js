const labs = [
  {
    id: "0025", region: "桃園", org: "財團法人台灣商品檢測驗證中心", lab: "校正實驗室", en: "Taiwan Testing and Certification Center · Calibration Laboratory",
    address: "桃園市龜山區文明路29巷8號", effective: "2025/07/10 – 2028/07/09", onsite: false,
    url: "https://accreditation.taftw.org.tw/taf/public/basic/viewApplyItems.action?language=ZH_TW&unitNo=0025",
    scopes: [{ code: "KB2004", name: "噪音計", en: "Sound Level Meter", aliases: "聲壓位準", range: "94–114 dB，31.5 Hz–16 kHz", method: "B00-CD-175" }, { code: "KB2003", name: "聲音校正器", en: "Sound Level Calibrator", aliases: "聲校器", range: "94 / 114 dB @ 1 kHz", method: "B00-CD-440" }]
  },
  {
    id: "0143", region: "北部", org: "台灣檢驗科技股份有限公司", lab: "校正暨量測實驗室－台北", en: "SGS Taiwan Ltd. · Calibration & Measurement Laboratory-Taipei",
    address: "新北市五股區五工路136-1號", effective: "請以官方頁面為準", onsite: false,
    url: "https://accreditation.taftw.org.tw/taf/public/basic/viewApplyItems.action?unitNo=0143",
    scopes: [{ code: "KB2004", name: "噪音計", en: "Sound Level Meter", aliases: "聲音校正器", range: "94 / 114 dB @ 1 kHz", method: "CALP-EC-S001" }, { code: "KC1001", name: "法碼", en: "Weights", aliases: "砝碼、標準質量", range: "10–20 kg", method: "CALP-EC-M001" }]
  },
  {
    id: "0150", region: "桃園", org: "國家中山科學研究院系統維護中心", lab: "儀具校正組校正實驗室", en: "Systems Sustainment Center, NCSIST · Calibration Laboratory",
    address: "桃園市龍潭區佳安西路481號", effective: "2026/07/08 – 2029/07/07", onsite: false,
    url: "https://accreditation.taftw.org.tw/taf/public/basic/viewApplyItems.action?unitNo=0150",
    scopes: [{ code: "KB2004", name: "噪音計", en: "Sound Level Meter", aliases: "聲音校正器、聲壓計", range: "94 / 110 / 114 dB @ 1 kHz", method: "CP-SL-0001" }, { code: "KB1002", name: "振動計", en: "Vibration Meter", aliases: "加速度計", range: "10 Hz–5 kHz", method: "CP-VB-0005" }]
  },
  {
    id: "3162", region: "北部", org: "泰仕電子工業股份有限公司", lab: "校正實驗室", en: "TENMARS Electronics Co., Ltd. · Calibration Laboratory",
    address: "台北市內湖區瑞光路513巷31號7樓", effective: "請以官方頁面為準", onsite: false,
    url: "https://accreditation.taftw.org.tw/taf/public/basic/viewApplyItems.action?unitNo=3162",
    scopes: [{ code: "KB2004", name: "噪音計", en: "Sound Level Meter", aliases: "聲音校正器、聲壓計", range: "25 Hz–20 kHz", method: "MCL-SOP-003" }, { code: "KB1002", name: "振動計", en: "Vibration Meter", aliases: "振動量", range: "50–1000 Hz", method: "MCL-SOP-002" }]
  },
  {
    id: "3519", region: "北部", org: "世駿電子股份有限公司", lab: "校正實驗室", en: "TENMARS Electronics Co., Ltd. · Calibration Laboratory",
    address: "台北市內湖區瑞光路258巷2號", effective: "2025/01/17 – 2028/01/16", onsite: false,
    url: "https://accreditation.taftw.org.tw/taf/public/basic/viewApplyItems.action?language=ZH_TW&unitNo=3519",
    scopes: [{ code: "KB2004", name: "噪音計", en: "Sound Level Meter", aliases: "聲壓位準、聲音校正", range: "80–94 dB，25 Hz–20 kHz", method: "LP40" }, { code: "KG3001", name: "照度計", en: "Illuminance Meter", aliases: "光度計", range: "50–1500 lx", method: "LP41" }]
  },
  {
    id: "N1001", region: "新竹", org: "國家度量衡標準實驗室", lab: "振動／聲量校正實驗室", en: "National Measurement Laboratory · Vibration & Acoustics",
    address: "新竹市光復路二段321號", effective: "請以官方頁面為準", onsite: false,
    url: "https://accreditation.taftw.org.tw/taf/public/basic/viewApplyItems.action?unitNo=N1001",
    scopes: [{ code: "KB2004", name: "噪音計", en: "Sound Level Meter", aliases: "噪音計音壓位準", range: "94–124 dB，31.5 Hz–16 kHz", method: "07-3-97-0083" }, { code: "KB2003", name: "聲音校正器", en: "Sound Level Calibrator", aliases: "音位校正器", range: "90–120 dB @ 1 kHz", method: "07-3-80-0027" }]
  }
];

const synonymMap = {
  "噪聲計": "噪音計", "聲級計": "噪音計", "分貝計": "噪音計", "聲壓計": "噪音計", "sound level meter": "噪音計", "decibel meter": "噪音計",
  "聲校器": "聲音校正器", "音位校正器": "聲音校正器", "sound calibrator": "聲音校正器", "sound level calibrator": "聲音校正器",
  "光度計": "照度計", "illuminance meter": "照度計", "加速度計": "振動計", "vibration meter": "振動計"
};
const state = { query: "", region: "all", onsite: false };
const input = document.querySelector("#searchInput");
const grid = document.querySelector("#resultsGrid");
const count = document.querySelector("#resultCount");
const dataCount = document.querySelector("#dataCount");
const empty = document.querySelector("#emptyState");
const dialog = document.querySelector("#detailDialog");
const detailContent = document.querySelector("#detailContent");

function normalize(value) {
  return String(value || "").toLowerCase().replace(/[\s　·/／,，、。()（）_-]/g, "");
}
function editDistance(a, b) {
  if (!a || !b) return Math.max(a.length, b.length);
  const row = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    let prev = row[0]; row[0] = i;
    for (let j = 1; j <= b.length; j++) {
      const old = row[j];
      row[j] = a[i - 1] === b[j - 1] ? prev : Math.min(row[j - 1] + 1, row[j] + 1, prev + 1);
      prev = old;
    }
  }
  return row[b.length];
}
function scoreLab(lab, query) {
  if (!query) return 1;
  const q = normalize(synonymMap[query.toLowerCase()] || query);
  const fields = [lab.id, lab.org, lab.lab, lab.address, lab.en, ...lab.scopes.flatMap(s => [s.code, s.name, s.en, s.aliases, s.range, s.method])];
  let best = 0;
  for (const field of fields) {
    const v = normalize(field);
    if (!v) continue;
    if (v === q) best = Math.max(best, 100);
    else if (v.includes(q)) best = Math.max(best, 84 + Math.min(q.length, 10));
    else if (q.includes(v) && v.length > 1) best = Math.max(best, 69);
    else if (q.length >= 2 && v.length >= 2) {
      const distance = editDistance(q, v.length > q.length + 6 ? v.slice(0, q.length + 6) : v);
      const threshold = q.length <= 3 ? 0 : q.length <= 5 ? 1 : 2;
      if (distance <= threshold) best = Math.max(best, 52 - distance * 8);
    }
  }
  return best;
}
function getResults() {
  return labs.map(lab => ({ lab, score: scoreLab(lab, state.query) }))
    .filter(({ lab, score }) => (!state.query || score > 0) && (state.region === "all" || lab.region === state.region) && (!state.onsite || lab.onsite))
    .sort((a, b) => b.score - a.score || a.lab.id.localeCompare(b.lab.id));
}
function highlight(text, query) {
  if (!query) return text;
  const escaped = query.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return text.replace(new RegExp(`(${escaped})`, "ig"), "<mark>$1</mark>");
}
function render() {
  const results = getResults();
  count.textContent = results.length;
  dataCount.textContent = labs.reduce((sum, lab) => sum + lab.scopes.length, 0);
  empty.hidden = results.length > 0;
  grid.innerHTML = results.map(({ lab }) => {
    const scope = lab.scopes.find(item => scoreLab({ ...lab, scopes: [item] }, state.query) > 0) || lab.scopes[0];
    return `<article class="lab-card">
      <div class="card-top"><span class="card-number">TAF · ${lab.id}</span><span class="card-status">認證資料</span></div>
      <h3>${highlight(lab.org, state.query)}</h3><p class="lab-name-en">${lab.en}</p>
      <div class="item-row"><span class="item-code">${scope.code}</span><div><span class="item-name">${highlight(scope.name, state.query)}</span><span class="item-alias">${scope.en} · ${scope.range}</span></div></div>
      <div class="card-bottom"><span class="location">${lab.region} · ${lab.address}</span><button class="detail-button" type="button" data-detail="${lab.id}">查看認證範圍 →</button></div>
    </article>`;
  }).join("");
  grid.querySelectorAll("[data-detail]").forEach(button => button.addEventListener("click", () => openDetail(button.dataset.detail)));
}
function openDetail(id) {
  const lab = labs.find(item => item.id === id); if (!lab) return;
  detailContent.innerHTML = `<div class="detail-inner"><span class="card-status">ISO/IEC 17025 · 校正實驗室</span><h2>${lab.org}</h2><p class="lab-name-en">${lab.en}</p><dl class="detail-grid"><div class="detail-field"><dt>TAF 認證編號</dt><dd>${lab.id}</dd></div><div class="detail-field"><dt>實驗室</dt><dd>${lab.lab}</dd></div><div class="detail-field"><dt>地址</dt><dd>${lab.address}</dd></div><div class="detail-field"><dt>認證有效期間</dt><dd>${lab.effective}</dd></div></dl><ul class="scope-list">${lab.scopes.map(s => `<li><strong>${s.code}　${s.name}</strong><span>${s.en} · ${s.range}<br />校正方法：${s.method}</span></li>`).join("")}</ul><a class="official-button" href="${lab.url}" target="_blank" rel="noreferrer">開啟 TAF 官方認證頁 ↗</a></div>`;
  if (typeof dialog.showModal === "function") dialog.showModal();
}
input.addEventListener("input", () => { state.query = input.value.trim(); render(); });
document.querySelectorAll(".chip").forEach(button => button.addEventListener("click", () => { input.value = button.dataset.query; state.query = button.dataset.query; render(); input.focus(); }));
document.querySelectorAll(".filter").forEach(button => button.addEventListener("click", () => { state.region = button.dataset.region; document.querySelectorAll(".filter").forEach(item => item.classList.toggle("active", item === button)); render(); }));
document.querySelector("#onsiteOnly").addEventListener("change", event => { state.onsite = event.target.checked; render(); });
document.querySelector(".dialog-close").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", event => { if (event.target === dialog) dialog.close(); });

const voiceButton = document.querySelector("#voiceButton");
const voiceStatus = document.querySelector("#voiceStatus");
const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
if (!SpeechRecognition) {
  voiceButton.disabled = true; voiceButton.title = "此瀏覽器不支援語音輸入"; voiceStatus.textContent = "目前瀏覽器不支援語音輸入，請改用文字搜尋。";
} else {
  const recognition = new SpeechRecognition();
  recognition.lang = "zh-TW"; recognition.interimResults = true; recognition.continuous = false;
  voiceButton.addEventListener("click", () => { try { recognition.start(); } catch (_) {} });
  recognition.onstart = () => { voiceButton.classList.add("listening"); voiceStatus.classList.add("live"); voiceStatus.textContent = "正在聆聽，請說出儀器名稱…"; };
  recognition.onresult = event => { const text = Array.from(event.results).map(result => result[0].transcript).join(""); input.value = text; state.query = text.trim(); render(); voiceStatus.textContent = `已辨識：「${text}」`; };
  recognition.onerror = event => { voiceStatus.textContent = event.error === "not-allowed" ? "瀏覽器未允許麥克風，請改用文字搜尋。" : "沒有聽清楚，請再試一次。"; };
  recognition.onend = () => { voiceButton.classList.remove("listening"); voiceStatus.classList.remove("live"); };
}
render();
