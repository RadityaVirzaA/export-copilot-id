# Export Copilot ID

An interactive web trade-desk for Indonesian exporters, traders, and SMEs to simulate **Incoterms 2020 (EXW / FOB / CFR / CIF)** landed costs, monitor **live FX rates**, look up **Indonesian HS Codes & mandatory export documents**, and screen **B2B buyer red flags**.

**Live Demo:** https://radityavirzaa.github.io/export-copilot-id/

## Features
- **Live FX Reference Strip:** Pulls real-time USD, EUR, AED, SGD, and JPY rates against IDR via `open.er-api.com` (with offline fallback).
- **Incoterms 2020 Margin Simulator:** Calculates COGS, inland trucking, PEB/customs/COO/fumigation, ocean freight, marine insurance (0.5% of 110% CIF), bank/LC fees, net profit (USD & IDR), net margin %, and break-even price per kg.
- **FX Shock Sensitivity Matrix:** Instantly tests how -3% to +3% USD/IDR movements impact net IDR profit.
- **1-Click English Buyer Quotation:** Generates a clean, Incoterms-compliant quotation ready to copy-paste into WhatsApp or email.
- **HS Code & Mandatory Export Docs Lookup:** Quick reference for key Indonesian export commodities (charcoal briquettes, coffee, cloves, vanilla, SVLK furniture, palm oil derivatives, apparel, cocoa).
- **Buyer Red-Flag Risk Screener:** Interactive 0–100 trust score checklist to flag advance-fee scams and risky payment terms before shipping.

## Tech Stack
- Vanilla HTML5, CSS3, ES6 JavaScript (zero build step, instant load on GitHub Pages)
- Live FX API (`open.er-api.com`)
