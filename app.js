// Export Copilot ID — Interactive Trade Simulator, Live FX, HS Lookup & Buyer Risk Screener

const PRESETS = [
  {
    name: "Coconut Charcoal (20ft FCL)",
    product: "Coconut Shell Charcoal Briquettes (HS 4402.20)",
    incoterm: "FOB",
    qtyKg: 18000,
    buyPriceIdr: 17500,
    sellPriceUsd: 1.45,
    inlandIdr: 6500000,
    customsDocsIdr: 5200000,
    freightUsd: 2400,
    bankFeePct: 0.5,
    portName: "Tanjung Priok, ID → Jebel Ali, UAE",
  },
  {
    name: "Specialty Coffee (1 Ton LCL)",
    product: "Arabica Green Coffee Beans — Gayo/Java (HS 0901.11)",
    incoterm: "CIF",
    qtyKg: 1000,
    buyPriceIdr: 118000,
    sellPriceUsd: 9.8,
    inlandIdr: 2200000,
    customsDocsIdr: 3500000,
    freightUsd: 650,
    bankFeePct: 0.6,
    portName: "Tanjung Priok, ID → Rotterdam, NL",
  },
  {
    name: "Cloves / Spices (5 Ton)",
    product: "Indonesian Whole Cloves — Lal Pari (HS 0907.10)",
    incoterm: "FOB",
    qtyKg: 5000,
    buyPriceIdr: 122000,
    sellPriceUsd: 9.2,
    inlandIdr: 3800000,
    customsDocsIdr: 4200000,
    freightUsd: 1350,
    bankFeePct: 0.5,
    portName: "Tanjung Perak, ID → Dubai, UAE",
  },
  {
    name: "Teak Furniture (20ft FCL)",
    product: "Solid Teak Indoor Furniture — SVLK Certified (HS 9403.60)",
    incoterm: "FOB",
    qtyKg: 4500,
    buyPriceIdr: 72000,
    sellPriceUsd: 6.4,
    inlandIdr: 7500000,
    customsDocsIdr: 6800000,
    freightUsd: 2900,
    bankFeePct: 0.75,
    portName: "Tanjung Emas, ID → Zurich via Rotterdam",
  },
  {
    name: "Custom Garment (Air LCL)",
    product: "Handcrafted Custom Cotton Apparel (HS 6109.10)",
    incoterm: "CIF",
    qtyKg: 120,
    buyPriceIdr: 240000,
    sellPriceUsd: 28.0,
    inlandIdr: 850000,
    customsDocsIdr: 1600000,
    freightUsd: 540,
    bankFeePct: 1.2,
    portName: "CGK Air Cargo → Tokyo / Los Angeles",
  },
];

const HS_DATABASE = [
  {
    code: "4402.20",
    name: "Coconut Shell Charcoal Briquettes (Shisha / BBQ)",
    notes: "High demand in Middle East & Europe. Strict DG (Dangerous Goods) compliance required.",
    docs: ["Commercial Invoice", "Packing List", "PEB & NPE", "Bill of Lading", "COO (SKA)", "MSDS & SHT (Self-Heating Test)", "Factory Audit / Vanning Report"],
  },
  {
    code: "0901.11",
    name: "Coffee, Not Roasted, Not Decaffeinated (Green Beans)",
    notes: "Major Indonesian export (Gayo, Toraja, Kintamani, Java). Check EUDR traceability for EU.",
    docs: ["Commercial Invoice", "Packing List", "PEB & NPE", "Phytosanitary Certificate", "ICO Certificate of Origin", "Fumigation Certificate", "EUDR Geolocation (EU)"],
  },
  {
    code: "0907.10",
    name: "Cloves (Whole Fruit, Cloves and Stems)",
    notes: "Check moisture level (<12%) and cleanliness specs before stuffing.",
    docs: ["Commercial Invoice", "Packing List", "PEB & NPE", "Phytosanitary Certificate", "Fumigation Certificate", "COO (Form A / D / Non-Pref)"],
  },
  {
    code: "0905.10",
    name: "Vanilla Beans (Planifolia / Tahitensis)",
    notes: "High value-to-weight ratio; often shipped via Air Freight (AWB).",
    docs: ["Commercial Invoice", "Packing List", "PEB & NPE", "Air Waybill (AWB)", "Phytosanitary Certificate", "COA (Vanillin & Moisture)"],
  },
  {
    code: "9403.60",
    name: "Wooden Furniture (Teak / Mahogany / Rattan)",
    notes: "Mandatory Indonesian legal timber verification (SVLK / V-Legal) for export.",
    docs: ["Commercial Invoice", "Packing List", "PEB & NPE", "V-Legal / SVLK Document", "FLEGT License (EU)", "Fumigation / ISPM-15", "COO"],
  },
  {
    code: "1511.90",
    name: "Refined Palm Oil & Derivatives (RBD Palm Olein)",
    notes: "Subject to Indonesian Export Duty (BK), Export Levy (PE), and DMO regulations.",
    docs: ["Commercial Invoice", "Packing List", "PEB & NPE", "Surveyor Report (LS)", "Halal / COA", "COO", "Export Approval (PE Kemendag)"],
  },
  {
    code: "6109.10",
    name: "T-Shirts, Singlets & Knitted Cotton Apparel",
    notes: "No export LARTAS for standard cotton garments; verify destination import duty & labeling.",
    docs: ["Commercial Invoice", "Packing List", "PEB / CN23 (Courier)", "AWB / B/L", "COO (if claiming FTA duty reduction)", "Fabric Composition Label"],
  },
  {
    code: "1801.00",
    name: "Cocoa Beans, Whole or Broken, Raw or Roasted",
    notes: "Subject to export duty (BK) depending on monthly MoT reference price (HPE).",
    docs: ["Commercial Invoice", "Packing List", "PEB & NPE", "Phytosanitary Certificate", "Fumigation Certificate", "COA", "EUDR Geolocation (EU)"],
  },
];

const RISK_ITEMS = [
  { id: "r1", weight: 30, title: "Buyer asks you to pay an upfront 'vendor registration', 'notary', or 'tender' fee", desc: "Classic B2B advance-fee scam. Legitimate importers never ask suppliers to wire money to get a PO." },
  { id: "r2", weight: 25, title: "Refuses standard payment terms (T/T deposit or Irrevocable L/C at sight)", desc: "Insisting on 100% OA (Open Account) or D/P on a first-time order exposes you to total non-payment." },
  { id: "r3", weight: 15, title: "Uses only free email (Gmail/Yahoo) with no verifiable company domain or trade registry", desc: "Always cross-check company registration, LinkedIn presence, and office phone/address." },
  { id: "r4", weight: 15, title: "Unrealistic order volume or zero technical questions on specs/samples", desc: "Real buyers negotiate moisture, grade, packaging, and test samples before ordering multiple containers." },
  { id: "r5", weight: 15, title: "Pushes extreme urgency to ship before verifying bank instruments or buyer KYC", desc: "Artificial urgency is used to bypass due diligence and bank confirmation of L/C authenticity." },
];

const $ = (id) => document.getElementById(id);
const fmtUsd = (n) => "$" + n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const fmtIdr = (n) => "Rp " + Math.round(n).toLocaleString("id-ID");

let activePresetIdx = 0;

// Fetch Live FX Rates (USD base)
async function loadLiveFx() {
  const fallback = { IDR: 16200, EUR: 0.92, AED: 3.6725, SGD: 1.34, JPY: 155.0 };
  let rates = fallback;
  let isLive = false;
  let updatedStr = "Offline reference rates (editable below)";

  try {
    const res = await fetch("https://open.er-api.com/v6/latest/USD");
    if (res.ok) {
      const data = await res.json();
      if (data && data.rates && data.rates.IDR) {
        rates = data.rates;
        isLive = true;
        updatedStr = `Live FX via open.er-api.com • Updated ${data.time_last_update_utc?.slice(0, 16) || "today"} UTC`;
      }
    }
  } catch (_) {}

  const idrPerUsd = rates.IDR;
  $("fxUSD").textContent = fmtIdr(idrPerUsd);
  $("fxEUR").textContent = fmtIdr(idrPerUsd / rates.EUR);
  $("fxAED").textContent = fmtIdr(idrPerUsd / rates.AED);
  $("fxSGD").textContent = fmtIdr(idrPerUsd / rates.SGD);
  $("fxJPY").textContent = fmtIdr(idrPerUsd / rates.JPY);
  $("fxTimestamp").textContent = isLive ? updatedStr : updatedStr;

  $("fxRate").value = Math.round(idrPerUsd);
  recalculate();
}

function renderPresets() {
  const box = $("presetChips");
  box.innerHTML = "";
  PRESETS.forEach((p, idx) => {
    const btn = document.createElement("button");
    btn.className = "preset-chip" + (idx === activePresetIdx ? " active" : "");
    btn.textContent = p.name;
    btn.onclick = () => applyPreset(idx);
    box.appendChild(btn);
  });
}

function applyPreset(idx) {
  activePresetIdx = idx;
  const p = PRESETS[idx];
  $("productName").value = p.product;
  $("incoterm").value = p.incoterm;
  $("qtyKg").value = p.qtyKg;
  $("buyPriceIdr").value = p.buyPriceIdr;
  $("sellPriceUsd").value = p.sellPriceUsd;
  $("inlandIdr").value = p.inlandIdr;
  $("customsDocsIdr").value = p.customsDocsIdr;
  $("freightUsd").value = p.freightUsd;
  $("bankFeePct").value = p.bankFeePct;
  $("portName").value = p.portName;
  renderPresets();
  recalculate();
}

function computeDeal(fxOverride = null) {
  const incoterm = $("incoterm").value;
  const fx = fxOverride || Math.max(1, parseFloat($("fxRate").value) || 16200);
  const qty = Math.max(1, parseFloat($("qtyKg").value) || 1);
  const buyIdr = Math.max(0, parseFloat($("buyPriceIdr").value) || 0);
  const sellUsd = Math.max(0, parseFloat($("sellPriceUsd").value) || 0);
  const inlandIdr = Math.max(0, parseFloat($("inlandIdr").value) || 0);
  const customsIdr = Math.max(0, parseFloat($("customsDocsIdr").value) || 0);
  const freightInputUsd = Math.max(0, parseFloat($("freightUsd").value) || 0);
  const bankFeePct = Math.max(0, parseFloat($("bankFeePct").value) || 0);

  const revenueUsd = qty * sellUsd;
  const cogsUsd = (qty * buyIdr) / fx;
  const inlandUsd = incoterm === "EXW" ? 0 : inlandIdr / fx;
  const customsUsd = incoterm === "EXW" ? 0 : customsIdr / fx;
  const freightUsd = incoterm === "CFR" || incoterm === "CIF" ? freightInputUsd : 0;
  const insuranceUsd = incoterm === "CIF" ? revenueUsd * 1.1 * 0.005 : 0;
  const bankUsd = revenueUsd * (bankFeePct / 100);

  const totalCostUsd = cogsUsd + inlandUsd + customsUsd + freightUsd + insuranceUsd + bankUsd;
  const profitUsd = revenueUsd - totalCostUsd;
  const profitIdr = profitUsd * fx;
  const marginPct = revenueUsd > 0 ? (profitUsd / revenueUsd) * 100 : 0;
  const breakevenUsd = totalCostUsd / qty;

  return {
    incoterm, fx, qty, revenueUsd, cogsUsd, inlandUsd, customsUsd,
    freightUsd, insuranceUsd, bankUsd, totalCostUsd, profitUsd, profitIdr,
    marginPct, breakevenUsd,
  };
}

function recalculate() {
  const d = computeDeal();

  $("incotermSummary").textContent = `${d.incoterm} basis • ${$("portName").value} • ${d.qty.toLocaleString("id-ID")} kg`;
  $("outRevenueUsd").textContent = fmtUsd(d.revenueUsd);
  $("outRevenueIdr").textContent = fmtIdr(d.revenueUsd * d.fx);

  const pEl = $("outProfitUsd");
  pEl.textContent = fmtUsd(d.profitUsd);
  pEl.className = "kpi-num " + (d.profitUsd > 0 ? "pos" : "neg");
  $("outProfitIdr").textContent = fmtIdr(d.profitIdr);

  const mEl = $("outMarginPct");
  mEl.textContent = `${d.marginPct.toFixed(1)}%`;
  mEl.className = "kpi-num " + (d.marginPct >= 12 ? "pos" : d.marginPct >= 5 ? "warn" : "neg");
  $("outMarginVerdict").textContent =
    d.marginPct >= 15 ? "Strong export margin" :
    d.marginPct >= 8 ? "Healthy B2B margin" :
    d.marginPct > 0 ? "Thin — watch FX risk" : "Negative — raise quote";

  $("outBreakeven").textContent = `${fmtUsd(d.breakevenUsd)}/kg`;
  $("outTotalCostUsd").textContent = `Total cost: ${fmtUsd(d.totalCostUsd)}`;

  // Cost Breakdown Bar
  const base = Math.max(d.revenueUsd, d.totalCostUsd, 1);
  const segs = [
    { label: "COGS", val: d.cogsUsd, color: "#38bdf8" },
    { label: "Inland + Docs", val: d.inlandUsd + d.customsUsd, color: "#818cf8" },
    { label: "Freight + Ins.", val: d.freightUsd + d.insuranceUsd, color: "#f59e0b" },
    { label: "Bank Fee", val: d.bankUsd, color: "#f43f5e" },
    { label: "Net Profit", val: Math.max(0, d.profitUsd), color: "#34d399" },
  ];
  $("costBar").innerHTML = segs
    .map((s) => `<div class="bar-seg" style="width:${(s.val / base) * 100}%;background:${s.color};"></div>`)
    .join("");
  $("costLegend").innerHTML = segs
    .filter((s) => s.val > 0)
    .map((s) => `<span><span class="dot" style="background:${s.color};"></span>${s.label}: ${fmtUsd(s.val)}</span>`)
    .join("");

  // FX Sensitivity Table
  const shocks = [-0.03, -0.015, 0, 0.015, 0.03];
  $("fxSensitivityBody").innerHTML = shocks
    .map((pct) => {
      const simFx = Math.round(d.fx * (1 + pct));
      const sim = computeDeal(simFx);
      const label = pct === 0 ? "Current" : `${pct > 0 ? "+" : ""}${(pct * 100).toFixed(1)}%`;
      const cls = sim.profitIdr >= 0 ? "pos" : "neg";
      return `<tr>
        <td>${label}</td>
        <td>${fmtIdr(simFx)}</td>
        <td class="${cls}">${fmtIdr(sim.profitIdr)}</td>
        <td class="${cls}">${sim.marginPct.toFixed(1)}%</td>
      </tr>`;
    })
    .join("");

  // Quotation Preview
  const quote = [
    `EXPORT QUOTATION — ${$("productName").value}`,
    `Terms      : ${d.incoterm} (Incoterms 2020) — ${$("portName").value}`,
    `Volume     : ${d.qty.toLocaleString("en-US")} kg`,
    `Unit Price : ${fmtUsd(parseFloat($("sellPriceUsd").value) || 0)} / kg`,
    `Total Value: ${fmtUsd(d.revenueUsd)}`,
    `Payment    : 30% T/T Deposit, 70% against copy of B/L (or Irrevocable L/C at sight)`,
    `Validity   : 7 days from quotation date`,
  ].join("\n");
  $("quotePreview").textContent = quote;
}

const ID_ALIASES = {
  kopi: "coffee",
  udang: "shrimp",
  ikan: "fish",
  cumi: "squid",
  kepiting: "crab",
  rumput: "seaweed",
  "rumput laut": "seaweed",
  arang: "charcoal",
  briket: "charcoal",
  batubara: "coal",
  "batu bara": "coal",
  nikel: "nickel",
  timah: "tin",
  tembaga: "copper",
  emas: "gold",
  karet: "rubber",
  sawit: "palm",
  cpo: "palm oil",
  kelapa: "coconut",
  kopra: "copra",
  kayu: "wood",
  furnitur: "furniture",
  mebel: "furniture",
  rotan: "rattan",
  bambu: "bamboo",
  cengkeh: "cloves",
  lada: "pepper",
  pala: "nutmeg",
  "kayu manis": "cinnamon",
  jahe: "ginger",
  kunyit: "turmeric",
  vanila: "vanilla",
  kakao: "cocoa",
  coklat: "chocolate",
  teh: "tea",
  madu: "honey",
  gula: "sugar",
  rempah: "spices",
  "minyak atsiri": "essential oil",
  nilam: "essential oil",
  baju: "t-shirt",
  kaos: "t-shirt",
  pakaian: "apparel",
  tekstil: "textile",
  sepatu: "footwear",
  tas: "bags",
  kulit: "leather",
  keramik: "ceramic",
  kertas: "paper",
  plastik: "plastic",
  besi: "iron",
  baja: "steel",
  tembakau: "tobacco",
  buah: "fruit",
  mangga: "mango",
  pisang: "banana",
  nanas: "pineapple",
  beras: "rice",
};

let FULL_HS_DATA = [];

function getIndonesianDocsForHs(code, desc) {
  const ch = parseInt(code.slice(0, 2), 10);
  const base = ["Commercial Invoice", "Packing List", "PEB & NPE", "B/L or AWB", "COO (SKA)"];
  const d = desc.toLowerCase();

  if (code.startsWith("4402")) {
    return {
      notes: "Indonesian charcoal briquettes: strict Dangerous Goods (DG) compliance required by shipping lines.",
      docs: [...base, "MSDS & SHT (Self-Heating Test)", "Vanning / Factory Audit"],
    };
  }
  if (ch === 3 || ch === 16) {
    return {
      notes: "Indonesian seafood/fishery export: requires Quarantine Health Certificate (BKIPM) & cold-chain compliance.",
      docs: [...base, "Health Certificate (BKIPM)", "Catch Certificate (EU)", "HACCP / GMP"],
    };
  }
  if ((ch >= 6 && ch <= 14) || ch === 18) {
    const extra = d.includes("coffee") || d.includes("cocoa") ? ["EUDR Geolocation (EU)"] : [];
    return {
      notes: "Agricultural / spice / plant commodity: verify moisture specs, quarantine rules, and destination MRL limits.",
      docs: [...base, "Phytosanitary Certificate", "Fumigation Certificate", "COA", ...extra],
    };
  }
  if (ch === 15 && d.includes("palm")) {
    return {
      notes: "Palm oil & derivatives: check Indonesian Export Duty (BK), Export Levy (PE), and Kemendag PE/DMO rules.",
      docs: [...base, "Surveyor Report (LS)", "Export Approval (PE Kemendag)", "COA / Halal"],
    };
  }
  if (ch === 26 || ch === 27) {
    return {
      notes: "Mining / mineral / energy commodity: subject to Indonesian ESDM/Kemendag export approval & surveyor verification.",
      docs: [...base, "Surveyor Report (LS)", "Export Approval (PE)", "COA / Lab Assay"],
    };
  }
  if (ch === 44 || (ch === 94 && (d.includes("wood") || d.includes("rattan") || d.includes("bamboo")))) {
    return {
      notes: "Timber / wooden furniture product: mandatory Indonesian timber legality verification (SVLK / V-Legal).",
      docs: [...base, "V-Legal / SVLK Document", "FLEGT License (EU)", "ISPM-15 / Fumigation"],
    };
  }
  if (ch >= 61 && ch <= 64) {
    return {
      notes: "Apparel / textile / footwear: generally LARTAS-free for export; verify FTA COO (Form D/E/AK/IJ) for buyer duty savings.",
      docs: [...base, "Care & Composition Label", "FTA COO (if applicable)"],
    };
  }
  if (ch === 33) {
    return {
      notes: "Essential oils / cosmetics: verify MSDS for air/sea transport and COA (GC-MS profile).",
      docs: [...base, "COA (GC-MS)", "MSDS", "BPOM / Health Cert (if retail cosmetics)"],
    };
  }
  return {
    notes: "Standard HS 2022 6-digit classification. Verify 8-digit Indonesian BTKI & LARTAS status on INSW before shipment.",
    docs: base,
  };
}

function useHsInCalculator(code, name) {
  $("productName").value = `${name.slice(0, 52)} (HS ${code})`;
  recalculate();
  document.querySelector('.tab-btn[data-tab="calc"]').click();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

async function loadFullHsDatabase() {
  try {
    const res = await fetch("data/hs2022.json");
    if (res.ok) {
      FULL_HS_DATA = await res.json();
      $("hsCountSub").textContent = `${FULL_HS_DATA.length.toLocaleString("en-US")} official 6-digit HS 2022 codes loaded — search in Indonesian, English, or HS code`;
      renderHsList($("hsSearch").value);
    }
  } catch (_) {
    $("hsCountSub").textContent = "Showing curated Indonesian export commodities";
  }
}

function renderHsList(query = "") {
  const rawQ = query.trim().toLowerCase();
  if (!rawQ) {
    $("hsList").innerHTML = HS_DATABASE.map(
      (item) => `
      <div class="hs-card">
        <div class="hs-head">
          <strong>${item.name}</strong>
          <div style="display:flex;gap:8px;align-items:center;">
            <span class="hs-code">HS ${item.code}</span>
            <button class="preset-chip" onclick="useHsInCalculator('${item.code}', \`${item.name.replace(/`/g, "")}\`)">Use in Calc →</button>
          </div>
        </div>
        <div style="font-size:0.83rem;color:#94a3b8;">${item.notes}</div>
        <div class="doc-tags">${item.docs.map((d) => `<span class="doc-tag">${d}</span>`).join("")}</div>
      </div>`
    ).join("");
    return;
  }

  // Expand Indonesian aliases into search terms
  const searchTerms = [rawQ];
  Object.entries(ID_ALIASES).forEach(([idWord, enWord]) => {
    if (rawQ === idWord || rawQ.includes(idWord)) {
      searchTerms.push(enWord);
    }
  });
  const numericQ = rawQ.replace(/\./g, "");

  // 1. Curated Indonesian matches first
  const curatedMatches = HS_DATABASE.filter((item) => {
    const hay = `${item.code} ${item.code.replace(".", "")} ${item.name} ${item.notes}`.toLowerCase();
    return searchTerms.some((t) => hay.includes(t)) || hay.includes(numericQ);
  });
  const seenCodes = new Set(curatedMatches.map((m) => m.code));

  // 2. Full 5,613 HS 2022 database matches
  const fullMatches = [];
  for (let i = 0; i < FULL_HS_DATA.length && fullMatches.length < 40; i++) {
    const [code, desc] = FULL_HS_DATA[i];
    if (seenCodes.has(code)) continue;
    const codePlain = code.replace(".", "");
    const descLower = desc.toLowerCase();
    const hit =
      code.startsWith(rawQ) ||
      codePlain.startsWith(numericQ) ||
      searchTerms.some((t) => descLower.includes(t));
    if (hit) {
      const info = getIndonesianDocsForHs(code, desc);
      fullMatches.push({ code, name: desc, notes: info.notes, docs: info.docs });
    }
  }

  const combined = [...curatedMatches, ...fullMatches];
  if (!combined.length) {
    $("hsList").innerHTML = `<div style="color:#94a3b8;font-size:0.86rem;">Tidak ditemukan HS code untuk "${query}". Coba kata kunci lain (misal: kopi, udang, nikel, batu bara, rotan, 0901, 4402).</div>`;
    return;
  }

  const headerNote = `<div style="font-size:0.78rem;color:#94a3b8;margin-bottom:4px;">Menampilkan ${combined.length} hasil teratas${fullMatches.length === 40 ? " (persempit kata kunci untuk hasil lebih spesifik)" : ""}</div>`;
  $("hsList").innerHTML =
    headerNote +
    combined
      .map(
        (item) => `
      <div class="hs-card">
        <div class="hs-head">
          <strong>${item.name}</strong>
          <div style="display:flex;gap:8px;align-items:center;">
            <span class="hs-code">HS ${item.code}</span>
            <button class="preset-chip" onclick="useHsInCalculator('${item.code}', \`${item.name.replace(/`/g, "").replace(/'/g, "")}\`)">Use in Calc →</button>
          </div>
        </div>
        <div style="font-size:0.83rem;color:#94a3b8;">${item.notes}</div>
        <div class="doc-tags">${item.docs.map((d) => `<span class="doc-tag">${d}</span>`).join("")}</div>
      </div>`
      )
      .join("");
}

function renderRiskChecklist() {
  $("riskChecklist").innerHTML = RISK_ITEMS.map(
    (item) => `
    <label class="risk-item">
      <input type="checkbox" class="risk-check" data-weight="${item.weight}" />
      <div>
        <div style="font-weight:600;font-size:0.88rem;color:#f8fafc;">${item.title} <span style="color:#f87171;font-size:0.76rem;">(-${item.weight} pts)</span></div>
        <div style="font-size:0.8rem;color:#94a3b8;margin-top:2px;">${item.desc}</div>
      </div>
    </label>`
  ).join("");

  document.querySelectorAll(".risk-check").forEach((el) => {
    el.addEventListener("change", updateRiskScore);
  });
}

function updateRiskScore() {
  let penalty = 0;
  document.querySelectorAll(".risk-check:checked").forEach((el) => {
    penalty += parseInt(el.dataset.weight, 10) || 0;
  });
  const score = Math.max(0, 100 - penalty);
  const box = $("riskVerdict");
  if (score >= 80) {
    box.className = "risk-verdict verdict-safe";
    $("riskScoreLabel").textContent = `Trust Score: ${score}/100 — Low Risk`;
    $("riskAdvice").textContent = "Standard due diligence applies. Verify company registry and lock in T/T deposit or Irrevocable L/C.";
  } else if (score >= 55) {
    box.className = "risk-verdict verdict-warn";
    $("riskScoreLabel").textContent = `Trust Score: ${score}/100 — Caution (Verify Further)`;
    $("riskAdvice").textContent = "Request verified business license, video call at buyer office, and do not ship without cleared deposit or bank-confirmed L/C.";
  } else {
    box.className = "risk-verdict verdict-high";
    $("riskScoreLabel").textContent = `Trust Score: ${score}/100 — High Fraud Risk (Do Not Proceed)`;
    $("riskAdvice").textContent = "Multiple severe red flags detected. Never pay upfront registration/notary fees or ship on Open Account.";
  }
}

// Tabs
document.querySelectorAll(".tab-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".tab-btn").forEach((b) => b.classList.remove("active"));
    document.querySelectorAll(".tab-panel").forEach((p) => p.classList.remove("active"));
    btn.classList.add("active");
    $(`tab-${btn.dataset.tab}`).classList.add("active");
  });
});

// Input listeners
["productName", "incoterm", "fxRate", "qtyKg", "buyPriceIdr", "sellPriceUsd", "inlandIdr", "customsDocsIdr", "freightUsd", "bankFeePct", "portName"].forEach((id) => {
  $(id).addEventListener("input", recalculate);
  $(id).addEventListener("change", recalculate);
});

$("copyQuoteBtn").addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText($("quotePreview").textContent);
    $("copyQuoteBtn").textContent = "Copied to Clipboard!";
    setTimeout(() => ($("copyQuoteBtn").textContent = "Copy Buyer Quotation (EN)"), 1800);
  } catch (_) {}
});

$("resetBtn").addEventListener("click", () => applyPreset(0));
$("hsSearch").addEventListener("input", (e) => renderHsList(e.target.value));

// Init
renderPresets();
renderHsList();
renderRiskChecklist();
recalculate();
loadLiveFx();
loadFullHsDatabase();
