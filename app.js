// Export Copilot ID — Incoterms 2020 Simulator, Live FX, HS 2022 (5,613 codes) & Printable Proforma Quote

const PRESETS = [
  {
    name: "Charcoal 20ft",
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
    name: "Coffee 1T",
    product: "Arabica Green Coffee Beans (HS 0901.11)",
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
    name: "Cloves 5T",
    product: "Indonesian Whole Cloves (HS 0907.10)",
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
    name: "Teak Furniture",
    product: "Solid Teak Furniture — SVLK (HS 9403.60)",
    incoterm: "FOB",
    qtyKg: 4500,
    buyPriceIdr: 72000,
    sellPriceUsd: 6.4,
    inlandIdr: 7500000,
    customsDocsIdr: 6800000,
    freightUsd: 2900,
    bankFeePct: 0.75,
    portName: "Tanjung Emas, ID → Rotterdam, NL",
  },
  {
    name: "Apparel Air",
    product: "Custom Cotton Apparel (HS 6109.10)",
    incoterm: "CIF",
    qtyKg: 120,
    buyPriceIdr: 240000,
    sellPriceUsd: 28.0,
    inlandIdr: 850000,
    customsDocsIdr: 1600000,
    freightUsd: 540,
    bankFeePct: 1.2,
    portName: "CGK Air Cargo → Tokyo, JP",
  },
];

const HS_CURATED = [
  { code: "4402.20", name: "Coconut Shell Charcoal Briquettes", notes: "DG cargo — shipping lines require MSDS & Self-Heating Test.", docs: ["Invoice", "Packing List", "PEB/NPE", "B/L", "COO", "MSDS & SHT"] },
  { code: "0901.11", name: "Green Coffee Beans (Not Roasted)", notes: "EU destinations require EUDR farm geolocation polygons.", docs: ["Invoice", "Packing List", "PEB/NPE", "Phytosanitary", "ICO COO", "Fumigation", "EUDR (EU)"] },
  { code: "0907.10", name: "Cloves (Whole Fruit & Stems)", notes: "Check moisture (<12%) and cleanliness grade prior to stuffing.", docs: ["Invoice", "Packing List", "PEB/NPE", "Phytosanitary", "Fumigation", "COO"] },
  { code: "0905.10", name: "Vanilla Beans (Planifolia / Tahitensis)", notes: "High value-to-weight; commonly shipped by Air Waybill.", docs: ["Invoice", "Packing List", "PEB/NPE", "AWB", "Phytosanitary", "COA"] },
  { code: "9403.60", name: "Wooden Furniture (Teak / Rattan)", notes: "Mandatory Indonesian legal timber verification (SVLK / V-Legal).", docs: ["Invoice", "Packing List", "PEB/NPE", "V-Legal / SVLK", "FLEGT (EU)", "ISPM-15"] },
  { code: "1511.90", name: "Refined Palm Oil & Derivatives", notes: "Subject to Export Duty (BK), Levy (PE), and Kemendag PE rules.", docs: ["Invoice", "Packing List", "PEB/NPE", "Surveyor (LS)", "PE Kemendag", "COA"] },
  { code: "6109.10", name: "Knitted Cotton T-Shirts & Apparel", notes: "No export LARTAS; attach FTA COO if buyer claims tariff cut.", docs: ["Invoice", "Packing List", "PEB/CN23", "AWB/B/L", "FTA COO"] },
  { code: "1801.00", name: "Cocoa Beans (Whole or Broken)", notes: "Export duty follows monthly Kemendag reference price (HPE).", docs: ["Invoice", "Packing List", "PEB/NPE", "Phytosanitary", "Fumigation", "EUDR (EU)"] },
];

const ID_ALIASES = {
  kopi: "coffee", udang: "shrimp", ikan: "fish", cumi: "squid", kepiting: "crab",
  "rumput laut": "seaweed", rumput: "seaweed", arang: "charcoal", briket: "charcoal",
  "batu bara": "coal", batubara: "coal", nikel: "nickel", timah: "tin", tembaga: "copper",
  emas: "gold", karet: "rubber", sawit: "palm", cpo: "palm oil", kelapa: "coconut",
  kopra: "copra", kayu: "wood", furnitur: "furniture", mebel: "furniture", rotan: "rattan",
  bambu: "bamboo", cengkeh: "cloves", lada: "pepper", pala: "nutmeg", "kayu manis": "cinnamon",
  jahe: "ginger", kunyit: "turmeric", vanila: "vanilla", kakao: "cocoa", coklat: "chocolate",
  teh: "tea", madu: "honey", gula: "sugar", rempah: "spices", "minyak atsiri": "essential oil",
  nilam: "essential oil", baju: "t-shirt", kaos: "t-shirt", pakaian: "apparel", tekstil: "textile",
  sepatu: "footwear", tas: "bags", kulit: "leather", keramik: "ceramic", kertas: "paper",
  plastik: "plastic", besi: "iron", baja: "steel", tembakau: "tobacco", buah: "fruit",
  mangga: "mango", pisang: "banana", nanas: "pineapple", beras: "rice",
};

const RISK_ITEMS = [
  { weight: 30, title: "Asks you to wire upfront 'vendor registration' or 'notary' fees", desc: "Advance-fee scam. Real buyers never charge suppliers to issue a PO." },
  { weight: 25, title: "Refuses T/T deposit or Irrevocable L/C at sight on first order", desc: "100% Open Account or D/P on an unverified buyer risks total loss." },
  { weight: 15, title: "Free webmail only — no company domain or trade registry match", desc: "Cross-check business license, office address, and LinkedIn history." },
  { weight: 15, title: "Massive first order without requesting samples or lab specs", desc: "Serious buyers test moisture, grade, and packing before FCL orders." },
  { weight: 15, title: "Extreme rush to ship before bank verification clears", desc: "Artificial urgency is used to bypass L/C and KYC checks." },
];

const $ = (id) => document.getElementById(id);
const fmtUsd = (n) => "$" + n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const fmtIdr = (n) => "Rp " + Math.round(n).toLocaleString("id-ID");

let activePresetIdx = 0;
let FULL_HS_DATA = [];

async function loadLiveFx() {
  const fallback = { IDR: 16200, EUR: 0.92, AED: 3.6725, SGD: 1.34, JPY: 155.0 };
  let rates = fallback;
  let status = "Reference FX (editable)";
  try {
    const res = await fetch("https://open.er-api.com/v6/latest/USD");
    if (res.ok) {
      const data = await res.json();
      if (data?.rates?.IDR) {
        rates = data.rates;
        status = `Live FX · ${data.time_last_update_utc?.slice(5, 16) || "Today"} UTC`;
      }
    }
  } catch (_) {}

  const idr = rates.IDR;
  $("fxUSD").textContent = fmtIdr(idr);
  $("fxEUR").textContent = fmtIdr(idr / rates.EUR);
  $("fxAED").textContent = fmtIdr(idr / rates.AED);
  $("fxSGD").textContent = fmtIdr(idr / rates.SGD);
  $("fxJPY").textContent = fmtIdr(idr / rates.JPY);
  $("fxTimestamp").textContent = status;
  $("fxRate").value = Math.round(idr);
  recalculate();
}

function renderPresets() {
  const box = $("presetChips");
  box.innerHTML = "";
  PRESETS.forEach((p, i) => {
    const b = document.createElement("button");
    b.className = "preset-chip" + (i === activePresetIdx ? " active" : "");
    b.textContent = p.name;
    b.onclick = () => applyPreset(i);
    box.appendChild(b);
  });
}

function applyPreset(i) {
  activePresetIdx = i;
  const p = PRESETS[i];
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
  const freightIn = Math.max(0, parseFloat($("freightUsd").value) || 0);
  const bankPct = Math.max(0, parseFloat($("bankFeePct").value) || 0);

  const revenueUsd = qty * sellUsd;
  const cogsUsd = (qty * buyIdr) / fx;
  const inlandUsd = incoterm === "EXW" ? 0 : inlandIdr / fx;
  const customsUsd = incoterm === "EXW" ? 0 : customsIdr / fx;
  const freightUsd = incoterm === "CFR" || incoterm === "CIF" ? freightIn : 0;
  const insuranceUsd = incoterm === "CIF" ? revenueUsd * 1.1 * 0.005 : 0;
  const bankUsd = revenueUsd * (bankPct / 100);

  const totalCostUsd = cogsUsd + inlandUsd + customsUsd + freightUsd + insuranceUsd + bankUsd;
  const profitUsd = revenueUsd - totalCostUsd;
  const profitIdr = profitUsd * fx;
  const marginPct = revenueUsd > 0 ? (profitUsd / revenueUsd) * 100 : 0;
  const breakevenUsd = totalCostUsd / qty;

  return {
    incoterm, fx, qty, sellUsd, revenueUsd, cogsUsd, inlandUsd, customsUsd,
    freightUsd, insuranceUsd, bankUsd, totalCostUsd, profitUsd, profitIdr,
    marginPct, breakevenUsd,
  };
}

function recalculate() {
  const d = computeDeal();
  $("incotermSummary").textContent = `Net Profit · ${d.incoterm} (${d.qty.toLocaleString("en-US")} kg)`;
  $("outProfitUsd").textContent = fmtUsd(d.profitUsd);
  $("outProfitUsd").style.color = d.profitUsd >= 0 ? "var(--ink-deep)" : "var(--neg)";
  $("outProfitIdr").textContent = fmtIdr(d.profitIdr);

  const mEl = $("outMarginPct");
  mEl.textContent = `${d.marginPct.toFixed(1)}% margin`;
  mEl.className = "margin-badge " + (d.marginPct >= 12 ? "pos-badge" : d.marginPct >= 5 ? "warn-badge" : "neg-badge");

  $("outRevenueUsd").textContent = fmtUsd(d.revenueUsd);
  $("outTotalCostUsd").textContent = fmtUsd(d.totalCostUsd);
  $("outBreakeven").textContent = `${fmtUsd(d.breakevenUsd)}/kg`;

  const base = Math.max(d.revenueUsd, d.totalCostUsd, 1);
  const segs = [
    { label: "COGS", val: d.cogsUsd, color: "#163300" },
    { label: "Inland+Docs", val: d.inlandUsd + d.customsUsd, color: "#4d7c0f" },
    { label: "Freight+Ins", val: d.freightUsd + d.insuranceUsd, color: "#ca8a04" },
    { label: "Bank", val: d.bankUsd, color: "#b91c1c" },
    { label: "Profit", val: Math.max(0, d.profitUsd), color: "#9fe870" },
  ];
  $("costBar").innerHTML = segs
    .map((s) => `<div class="bar-seg" style="width:${(s.val / base) * 100}%;background:${s.color};"></div>`)
    .join("");
  $("costLegend").innerHTML = segs
    .filter((s) => s.val > 0)
    .map((s) => `<span><span class="dot" style="background:${s.color};"></span>${s.label} ${fmtUsd(s.val)}</span>`)
    .join("");

  $("fxSensitivityBody").innerHTML = [-0.03, -0.015, 0, 0.015, 0.03]
    .map((pct) => {
      const simFx = Math.round(d.fx * (1 + pct));
      const sim = computeDeal(simFx);
      const label = pct === 0 ? "Spot" : `${pct > 0 ? "+" : ""}${(pct * 100).toFixed(1)}%`;
      const cls = sim.profitIdr >= 0 ? "pos" : "neg";
      return `<tr><td>${label}</td><td>${fmtIdr(simFx)}</td><td class="${cls}">${fmtIdr(sim.profitIdr)}</td><td class="${cls}">${sim.marginPct.toFixed(1)}%</td></tr>`;
    })
    .join("");

  const quote = [
    `PROFORMA QUOTATION — ${$("productName").value}`,
    `From   : ${$("sellerName").value}`,
    `To     : ${$("buyerName").value}`,
    `Terms  : ${d.incoterm} (Incoterms 2020) · ${$("portName").value}`,
    `Volume : ${d.qty.toLocaleString("en-US")} kg @ ${fmtUsd(d.sellUsd)}/kg`,
    `Total  : ${fmtUsd(d.revenueUsd)}`,
    `Payment: 30% T/T deposit, 70% against B/L copy (or Irrevocable L/C at sight)`,
  ].join("\n");
  $("quotePreview").textContent = quote;

  const today = new Date().toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" });
  const refNo = `PQ-${new Date().getFullYear()}-${String(Math.floor(1000 + (d.qty % 8999)))}`;
  $("printSheet").innerHTML = `
    <div class="pf-head">
      <div>
        <div class="pf-title">PROFORMA QUOTATION</div>
        <div style="font-size:0.9rem;margin-top:4px;font-weight:700;">${$("sellerName").value}</div>
      </div>
      <div class="pf-meta">
        <div><strong>Ref:</strong> ${refNo}</div>
        <div><strong>Date:</strong> ${today}</div>
        <div><strong>Validity:</strong> 7 Days</div>
      </div>
    </div>
    <div class="pf-grid">
      <div><strong>Consignee / Buyer:</strong><br>${$("buyerName").value}</div>
      <div><strong>Trade Terms (Incoterms 2020):</strong><br>${d.incoterm} — ${$("portName").value}</div>
    </div>
    <table class="pf-table">
      <thead>
        <tr>
          <th>Description &amp; HS Code</th>
          <th>Quantity</th>
          <th>Unit Price (USD)</th>
          <th>Amount (USD)</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>${$("productName").value}</td>
          <td>${d.qty.toLocaleString("en-US")} kg</td>
          <td>${fmtUsd(d.sellUsd)}</td>
          <td><strong>${fmtUsd(d.revenueUsd)}</strong></td>
        </tr>
      </tbody>
    </table>
    <div class="pf-total" style="text-align:right;">TOTAL (${d.incoterm}): ${fmtUsd(d.revenueUsd)}</div>
    <div class="pf-terms">
      <strong>Terms &amp; Conditions:</strong><br>
      1. Payment: 30% T/T deposit upon order confirmation, 70% balance against copy of Bill of Lading / Air Waybill (or Irrevocable L/C at sight).<br>
      2. Export Documentation: Commercial Invoice, Packing List, PEB/NPE, Certificate of Origin (SKA), and applicable commodity certificates.<br>
      3. Generated via Export Copilot ID.
    </div>
  `;
}

function getIndonesianDocsForHs(code, desc) {
  const ch = parseInt(code.slice(0, 2), 10);
  const base = ["Invoice", "Packing List", "PEB/NPE", "B/L or AWB", "COO"];
  const d = desc.toLowerCase();
  if (code.startsWith("4402")) return { notes: "DG cargo — shipping lines require MSDS & Self-Heating Test.", docs: [...base, "MSDS & SHT"] };
  if (ch === 3 || ch === 16) return { notes: "Fishery export — requires Quarantine Health Cert (BKIPM).", docs: [...base, "BKIPM Health Cert", "HACCP"] };
  if ((ch >= 6 && ch <= 14) || ch === 18) {
    const eu = d.includes("coffee") || d.includes("cocoa") ? ["EUDR (EU)"] : [];
    return { notes: "Agricultural/plant commodity — quarantine & fumigation apply.", docs: [...base, "Phytosanitary", "Fumigation", "COA", ...eu] };
  }
  if (ch === 15 && d.includes("palm")) return { notes: "Palm derivatives — check BK, PE levy & Kemendag PE.", docs: [...base, "Surveyor (LS)", "PE Kemendag"] };
  if (ch === 26 || ch === 27) return { notes: "Mining/energy — subject to ESDM/Kemendag export approval & LS.", docs: [...base, "Surveyor (LS)", "Export Approval (PE)"] };
  if (ch === 44 || (ch === 94 && (d.includes("wood") || d.includes("rattan") || d.includes("bamboo")))) {
    return { notes: "Timber/furniture — mandatory SVLK / V-Legal verification.", docs: [...base, "V-Legal / SVLK", "ISPM-15"] };
  }
  if (ch === 33) return { notes: "Essential oils/cosmetics — MSDS & GC-MS COA required.", docs: [...base, "COA (GC-MS)", "MSDS"] };
  if (ch >= 61 && ch <= 64) return { notes: "Apparel/footwear — generally LARTAS-free; check FTA COO.", docs: [...base, "FTA COO"] };
  return { notes: "Verify 8-digit Indonesian BTKI & LARTAS on INSW.", docs: base };
}

window.useHsInCalculator = function (code, name) {
  $("productName").value = `${name.slice(0, 52)} (HS ${code})`;
  recalculate();
  document.querySelector('.tab-btn[data-tab="calc"]').click();
  window.scrollTo({ top: 0, behavior: "smooth" });
};

async function loadFullHsDatabase() {
  try {
    const res = await fetch("data/hs2022.json");
    if (res.ok) {
      FULL_HS_DATA = await res.json();
      $("hsCountSub").textContent = `${FULL_HS_DATA.length.toLocaleString("en-US")} HS 2022 codes ready`;
      renderHsList($("hsSearch").value);
    }
  } catch (_) {
    $("hsCountSub").textContent = "Curated Indonesian commodities";
  }
}

function renderHsList(query = "") {
  const rawQ = query.trim().toLowerCase();
  let rows = [];
  if (!rawQ) {
    rows = HS_CURATED;
  } else {
    const terms = [rawQ];
    Object.entries(ID_ALIASES).forEach(([id, en]) => {
      if (rawQ === id || rawQ.includes(id)) terms.push(en);
    });
    const numQ = rawQ.replace(/\./g, "");
    const curated = HS_CURATED.filter((it) => {
      const h = `${it.code} ${it.code.replace(".", "")} ${it.name}`.toLowerCase();
      return terms.some((t) => h.includes(t)) || h.includes(numQ);
    });
    const seen = new Set(curated.map((c) => c.code));
    const extra = [];
    for (let i = 0; i < FULL_HS_DATA.length && extra.length < 40; i++) {
      const [code, desc] = FULL_HS_DATA[i];
      if (seen.has(code)) continue;
      const dLow = desc.toLowerCase();
      if (code.startsWith(rawQ) || code.replace(".", "").startsWith(numQ) || terms.some((t) => dLow.includes(t))) {
        const info = getIndonesianDocsForHs(code, desc);
        extra.push({ code, name: desc, notes: info.notes, docs: info.docs });
      }
    }
    rows = [...curated, ...extra];
  }

  if (!rows.length) {
    $("hsList").innerHTML = `<div style="padding:18px 4px;color:var(--muted);font-size:0.86rem;">No HS codes found for "${query}".</div>`;
    return;
  }

  $("hsList").innerHTML = rows
    .map(
      (it) => `
      <div class="hs-row">
        <span class="hs-code">${it.code}</span>
        <div>
          <div class="hs-name">${it.name}</div>
          <div class="hs-note">${it.notes}</div>
          <div class="doc-tags">${it.docs.map((d) => `<span class="doc-tag">${d}</span>`).join("")}</div>
        </div>
        <button class="preset-chip" onclick="useHsInCalculator('${it.code}', \`${it.name.replace(/[`']/g, "")}\`)">Use in Calc</button>
      </div>`
    )
    .join("");
}

function renderRiskChecklist() {
  $("riskChecklist").innerHTML = RISK_ITEMS.map(
    (it) => `
    <label class="risk-item">
      <input type="checkbox" class="risk-check" data-weight="${it.weight}" />
      <div>
        <div class="risk-title">${it.title}</div>
        <div class="risk-desc">${it.desc}</div>
      </div>
    </label>`
  ).join("");
  document.querySelectorAll(".risk-check").forEach((el) => el.addEventListener("change", updateRiskScore));
}

function updateRiskScore() {
  let pen = 0;
  document.querySelectorAll(".risk-check:checked").forEach((el) => (pen += parseInt(el.dataset.weight, 10) || 0));
  const score = Math.max(0, 100 - pen);
  const box = $("riskVerdict");
  if (score >= 80) {
    box.className = "risk-banner risk-safe";
    $("riskScoreLabel").textContent = `Trust Score: ${score} / 100`;
    $("riskAdvice").textContent = "Low risk. Keep standard 30–50% T/T deposit or Irrevocable L/C.";
  } else if (score >= 55) {
    box.className = "risk-banner risk-warn";
    $("riskScoreLabel").textContent = `Trust Score: ${score} / 100 — Caution`;
    $("riskAdvice").textContent = "Verify company license & video call before shipping.";
  } else {
    box.className = "risk-banner risk-high";
    $("riskScoreLabel").textContent = `Trust Score: ${score} / 100 — High Fraud Risk`;
    $("riskAdvice").textContent = "Do not proceed or wire upfront fees.";
  }
}

document.querySelectorAll(".tab-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".tab-btn").forEach((b) => b.classList.remove("active"));
    document.querySelectorAll(".tab-panel").forEach((p) => p.classList.remove("active"));
    btn.classList.add("active");
    $(`tab-${btn.dataset.tab}`).classList.add("active");
  });
});

["productName", "sellerName", "buyerName", "incoterm", "fxRate", "qtyKg", "buyPriceIdr", "sellPriceUsd", "inlandIdr", "customsDocsIdr", "freightUsd", "bankFeePct", "portName"].forEach((id) => {
  $(id).addEventListener("input", recalculate);
  $(id).addEventListener("change", recalculate);
});

$("printPdfBtn").addEventListener("click", () => window.print());
$("copyQuoteBtn").addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText($("quotePreview").textContent);
    $("copyQuoteBtn").textContent = "Copied";
    setTimeout(() => ($("copyQuoteBtn").textContent = "Copy Text Quote"), 1600);
  } catch (_) {}
});
$("resetBtn").addEventListener("click", () => applyPreset(0));
$("hsSearch").addEventListener("input", (e) => renderHsList(e.target.value));

renderPresets();
renderHsList();
renderRiskChecklist();
recalculate();
loadLiveFx();
loadFullHsDatabase();
