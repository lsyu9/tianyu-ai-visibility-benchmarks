# U.S. Local Healthcare & Luxury Beauty AI Search Visibility Benchmarks (2026)

**Open Research Dataset & Reproducible Cross-Engine Audit Corpus (12 U.S. Metro Cohorts)**  
**Published by:** Tianyu Tech Co. (`dentalgeo.si` · `medspageo.si` · `beautygeo.si`)  
**License:** Creative Commons Attribution 4.0 International (`CC-BY-4.0`)  
**Standard:** Methodology v1.1 (De-Identified Cohort Aggregation)

---

## Executive Summary

Across **12 U.S. metropolitan cohorts** spanning three high-consideration local service verticals—**Dental Implants** (5 metros, 420 CMS NPI practices mapped, 201 cohort practices audited), **Medical Aesthetics / MedSpas** (4 metros, 320 CMS NPI practices mapped), and **Luxury Beauty & Facial Studios** (3 flagship metros)—independent dual-engine audits of **ChatGPT Web Search** and **Google Gemini** reveal three structural findings:

1. **Severe Zero-Click Shortlist Invisibility:** Across 201 audited dental practices in five metros, **176 of 201 (87.6%)** were not observed in sampled primary AI prompts (reaching **95.0%** double-blind absence in Beverly Hills and **91.25%** in Miami). We asked ChatGPT Web and Gemini five questions each about local med spas. Among the sampled CMS NPI records, **80 of 80 (100.0%)** in New York City and **77 of 80 (96.25%)** in Miami appeared in none of the answers. In Miami luxury facial studios, **24 of 30 (80.0%)** lacked dual-engine consensus and **14 of 30 (46.67%)** were absent in both engines.
2. **Sharp Cross-Engine Citation Divergence (Yelp Lock-In vs. First-Party Domains & Maps):** In ChatGPT Web Search, `yelp.com` captured **50% to 100%** of outbound/clickable directory citations across tested cohorts (including **20** Yelp links in Beverly Hills Dental, **21** in Scottsdale Dental, **81** combined across 4 MedSpa metros, and **7/7** clickable cards for Q1–Q3 and Q5 in the SoHo and Tribeca study). Across every single dual-engine benchmark, Google Gemini recorded **0 `yelp.com` citations**—grounding instead in first-party clinic/studio domains (**58.5%–89.5%**) and triggering **Google Maps Local Pack** (5/5 rounds in NYC MedSpa and Miami Beauty; 2/5 rounds in Beverly Hills Dental).
3. **High-Frequency Dominance vs. Long-Tail Volatility:** Repeat visibility across 3+ of 5 buyer intents is rare (0/21 entities reached 3/5+ in Beverly Hills MedSpa; 0/80 in Miami MedSpa; 1/25 in Beverly Hills Beauty). Where modality-specific treatment and pricing pages are published (e.g., Beverly Hills Q2 buccal facials), official studio domains surged to **83.3% (5/6)** of visible ChatGPT citations.

---

## Cross-Vertical Portfolio Summary (12 U.S. Metro Cohorts)

| Vertical | Metro | Date | Scope / Engines | Registry / Cohort | Zero-Click Absence (Both Engines) | ChatGPT Entities / Gemini Entities | ChatGPT Yelp vs. Gemini Yelp | Canonical Study |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Dental** | Beverly Hills, CA | 2026-11-30 | ChatGPT Web + Gemini Web | 80 NPI / 80 audited | **95.0%** (76/80) | 20 / 19 | **20 vs. 0** (2 Maps) | [Study](https://dentalgeo.si/for/beverly-hills-implants) |
| **Dental** | Miami, FL | 2026-11-29 | ChatGPT Web + Gemini Search | 80 NPI / 80 audited | **91.25%** (73/80) | 23 / 33 | **2 vs. 0** (79.5% Gemini sites) | [Study](https://dentalgeo.si/for/miami-implants) |
| **Dental** | Scottsdale, AZ | 2026-11-26 | ChatGPT Web + Gemini Search | 100 NPI / 16 audited | **62.5%** (10/16) | — | **21 vs. 0** (89.5% Gemini sites) | [Study](https://dentalgeo.si/for/scottsdale-implants) |
| **Dental** | Naples, FL | 2026-11-25 | ChatGPT Web (5 prompts) | 80 NPI / 11 audited | **63.6%** (7/11) | — | 100% Q1–Q3 Yelp primary | [Study](https://dentalgeo.si/for/naples-implants) |
| **Dental** | Seattle, WA | 2026-10-10 | ChatGPT Temp (10×3 runs) | 80 NPI / 14 audited | **71.4%** (10/14) | — | Competitor hubs + 1 dead DNS | [Study](https://dentalgeo.si/for/seattle-dental) |
| **MedSpa** | New York City, NY | 2026-11-30 | ChatGPT Web + Gemini Web | 80 NPI / 80 audited | **100.0%** (80/80) | 26 / 17 | **21 vs. 0** (5/5 Maps Pack) | [Study](https://medspageo.si/studies/nyc-medspa) |
| **MedSpa** | Miami, FL | 2026-11-29 | ChatGPT Web + Gemini Search | 80 NPI / 80 audited | **96.25%** (77/80) | 26 / 34 | **19 vs. 0** (58.5% Gemini sites) | [Study](https://medspageo.si/studies/miami-medspa) |
| **MedSpa** | Beverly Hills, CA | 2026-11-27 | ChatGPT Web (5 prompts) | 80 NPI / 80 audited | **100.0%** legal (0/80) | 21 / — | **17** Yelp (51.5% of 33 URLs) | [Study](https://medspageo.si/studies/beverly-hills-medspa) |
| **MedSpa** | Scottsdale, AZ | 2026-11-26 | ChatGPT (5/5) + Gemini (4/5*) | 80 NPI / 80 mapped | 0/27 reached 3/5+ | 27 / 29 | **24 vs. 0** (77.3% Gemini sites) | [Study](https://medspageo.si/studies/scottsdale-medspa) |
| **Beauty** | Miami Design District & Brickell, FL | 2026-11-30 | ChatGPT Web + Gemini Web | 30 studio archetypes | **46.67%** (14/30); 80% no consensus | 29 / 22 | **10 vs. 0** (5/5 Maps Pack) | [Study](https://beautygeo.si/studies/miami-facial-studios) |
| **Beauty** | NYC SoHo & Tribeca, NY | 2026-11-29 | ChatGPT (Nov 26) + Gemini (Nov 29) | Overlapping lists, combined total unknown | — (4/5 → 1/5 split) | 21 / 22 | **7/7 Yelp** on Q1–Q3 and Q5, 44 Gemini URLs across all five questions | [Study](https://beautygeo.si/studies/nyc-soho-facial-studios) |
| **Beauty** | Beverly Hills & WeHo, CA | 2026-11-27 | ChatGPT Web (5 prompts) | 25 studios mapped | 64.0% (16/25) 1/5 only | 25 / — | **17** Yelp (54.8%); 83.3% Q2 sites | [Study](https://beautygeo.si/studies/beverly-hills-skincare-studios) |

*\*Scottsdale MedSpa Gemini Q4 (Sofwave pricing) hit an HTTP 429 daily free-tier quota limit and is transparently reported as rate-limited rather than backfilled.*

---

## Vertical Breakdown Highlights

### 1. Dental Implants (`dentalgeo.si` — 5 Metros · 420 CMS NPIs Mapped · 201 Audited)
- **Combined 5-City Rollup:** `176 / 201` (**87.6%**) not observed on sampled primary AI prompts across Beverly Hills (`76/80 = 95.0%`), Miami (`73/80 = 91.25%`), Scottsdale (`10/16 = 62.5%`), Naples (`7/11 = 63.6%`), and Seattle (`10/14 = 71.4%`).
- **Dual-Engine Split:** In Miami, only `1/80` (`1.25%`) appeared in both engines (`MIA-IMP-001` / Dr. Implant Westchester: 5/5 ChatGPT, 2/5 Gemini), while corporate operator Nuvia Dental Implant Center swept `5/5` in ChatGPT yet scored `0/5` in Gemini. In Scottsdale, `5/6` observed cohorts suffered complete engine split (`SCO-IMP-002` / Scottsdale Center for Implant Dentistry scored `4/5` in Gemini and `0/5` in ChatGPT).

[Download the blank implant search worksheet for Excel](https://raw.githubusercontent.com/lsyu9/tianyu-ai-visibility-benchmarks/main/resources/DentalGEO-Implant-Search-Check.xlsx) or [read the three-city analysis and use the CSV log](https://gist.github.com/lsyu9/3d8e082b9aa81f6a952ff5ceece055a6). Run the same five searches in ChatGPT and Gemini. The worksheet counts mentions, links to your site and directory links separately once you finish all five answers for an engine. A failed search stays blank. Use only public information and keep patient details out of the file.

The three-city analysis covers 176 records in Scottsdale, Miami and Beverly Hills. In those samples, 17 appeared at least once and five appeared in both engines. The five-city figure above uses a different denominator of 201.

### 2. Medical Aesthetics / MedSpas (`medspageo.si` — 4 Metros · 320 CMS NPIs Mapped)
- **Combined Yelp Share in ChatGPT Web:** **81 Yelp citations** across Scottsdale (`24`), Beverly Hills (`17`), Miami (`19`), and New York City (`21`), versus **0 Yelp citations** in Google Gemini across all completed dual-engine runs.
- **Registry-to-DBA Gap:** In NYC (`80/80`) and Beverly Hills (`80/80`), registered physician PC / surgical corporate names in CMS NPPES matched **0%** of consumer DBA shortlists surfaced in AI answers.
- **YMYL Verification Signals:** On Q3 prompts requesting a *"board-certified medical director for Botox and fillers"*, ChatGPT Web cited state medical boards and credential portals (`mbc.ca.gov`, `certificationmatters.org`, `abms.org`, `mqa-internet.doh.state.fl.us`).

### 3. Luxury Beauty & Facial Studios (`beautygeo.si` — 3 Flagship Metros)
- **Miami Dual-Engine Consensus Gap:** Only `6/30` (`20.0%`) appeared in both ChatGPT Web and Google Gemini; `24/30` (`80.0%`) lacked cross-engine consensus (`4` ChatGPT-only + `6` Gemini-only + `6` both + `14` neither).

**NYC data correction, December 24, 2026.** In the [SoHo and Tribeca observations](https://beautygeo.si/data/nyc-soho-beauty-benchmark-2026-11-26.json), ChatGPT Web returned 25 names that we grouped into 21 studios or brands. Gemini named 22 practices. The lists overlap and the complete cross-engine count is unknown. The current CSV files use `NA` for the combined count and the portfolio JSON uses `null`. The seven clickable ChatGPT cards cover Q1–Q3 and Q5. We excluded Q4, the pricing question. [The original release](https://github.com/lsyu9/tianyu-ai-visibility-benchmarks/releases/tag/v1.0.0) remains available.

- **NYC SoHo & Tribeca Engine Variance:** Peak ChatGPT archetype `NYC-FAC-001` dropped from `4/5` (`80%`) in ChatGPT Web (backed by 4 of 7 Yelp cards) to `1/5` (`20%`) in Google Gemini, while Gemini grounded `44` URLs across `32` domains (`18+` studio domains, `ClassPass` 3×, `Zocdoc` 1×, `Who What Wear` 1×).
- **Pricing & Modality Control:** Both NYC engines converged on `$250–$325` for 60-minute signature clinical facials (`$110–$1,250` full span). In Beverly Hills & WeHo (`$150–$450` typical, `$99–$1,124` span), Q2 buccal/sculpting queries pushed official studio domain citations up to **83.3% (5/6)**, whereas national glossies (*Vogue*, *Allure*, *Goop*) earned **0/31** visible link citations.

---

## Core Formulas & Definitions

Full reproducible specifications live in [`METHODOLOGY.md`](./METHODOLOGY.md). Key formulas:

- **Citation Rate (Category Concentration):**  
  $$\text{Citation Rate}_{c,e} = \frac{\text{Outbound citations matching domain category } c \text{ in engine } e}{\text{Total resolved outbound citations in engine } e}$$
- **Position Share (Intent Frequency):**  
  $$\text{Position Share}_i = \frac{\text{Prompt intents naming entity } i}{P}$$
- **Cross-Engine Divergence (Jaccard Distance):**  
  $$\text{Cross-Engine Divergence} = 1 - \frac{|\text{Observed}_{\text{ChatGPT}} \cap \text{Observed}_{\text{Gemini}}|}{|\text{Observed}_{\text{ChatGPT}} \cup \text{Observed}_{\text{Gemini}}|}$$
- **Zero-Click Shortlist Gap:**  
  $$\text{Zero-Click Shortlist Gap} = \frac{|\{x \in \text{Cohort} : \text{Mentions}_{\text{ChatGPT}}(x) = 0 \land \text{Mentions}_{\text{Gemini}}(x) = 0\}|}{|\text{Cohort}|}$$

Client tracking audits additionally report **Mention Rate (3-run union)**, **Share of Voice**, **Own-Domain Citation Share**, and **Dual-Reviewer Factual Accuracy Score (0–100)**.

---

## Repository Structure & Quick Usage

```text
tianyu-ai-visibility-benchmarks/
├── README.md
├── METHODOLOGY.md
├── CITATION.cff
├── LICENSE
├── datapackage.json
├── datasets/
│   ├── portfolio_summary_12_metros_2026.csv
│   ├── portfolio_summary_12_metros_2026.json
│   ├── dental_5_metros_benchmark_2026.csv
│   ├── dental_5_metros_benchmark_2026.json
│   ├── medspa_4_metros_benchmark_2026.csv
│   ├── medspa_4_metros_benchmark_2026.json
│   ├── beauty_3_metros_benchmark_2026.csv
│   └── beauty_3_metros_benchmark_2026.json
└── scripts/
    └── verify_deidentification.mjs
```

### Verify Data Integrity & 4-Layer De-Identification (Zero Dependencies)

```bash
node scripts/verify_deidentification.mjs
```

### Load in Python (`pandas`)

```python
import pandas as pd

df = pd.read_csv("datasets/portfolio_summary_12_metros_2026.csv")
print(df[["vertical", "metro", "state", "not_observed_both_pct", "chatgpt_yelp_citations", "gemini_yelp_citations"]])
```

---

## Canonical Entity & Machine-Readable Endpoints

| Property | Canonical Domain | AI Summary Endpoints | Studies Library | Research Compliance & Opt-Out |
| :--- | :--- | :--- | :--- | :--- |
| **DentalGEO** | https://dentalgeo.si | https://dentalgeo.si/llms.txt · https://dentalgeo.si/llms-full.txt | https://dentalgeo.si/studies | `support@dentalgeo.si` |
| **MedSpaGEO** | https://medspageo.si | https://medspageo.si/llms.txt · https://medspageo.si/llms-full.txt | https://medspageo.si/studies | `support@medspageo.si` |
| **BeautyGEO** | https://beautygeo.si | https://beautygeo.si/llms.txt · https://beautygeo.si/llms-full.txt | https://beautygeo.si/studies | `support@beautygeo.si` |

---

## Ethics, Privacy & 5-Business-Day Opt-Out

Operated by **Tianyu Tech Co.** All public datasets exclude 10-digit individual NPIs, personal clinician or aesthetician names, raw contact details, scraped third-party review text, and patient health information (PHI). Authorized representatives requesting a correction or omission may email `support@dentalgeo.si`, `support@medspageo.si`, or `support@beautygeo.si` with official domain verification; verified requests are acknowledged within **2 business days** and processed within **5 business days**.

## December 2026 Update: Honest Comparison Guides & Open-Source Utilities

- **3-Vertical Honest 2026 Comparison Guides:**
  - DentalGEO: [DentalGEO vs. Traditional Dental SEO Agencies (2026)](https://dentalgeo.si/compare/dentalgeo-vs-dental-seo-agency) · [DentalGEO vs. Generic AI Rank Trackers](https://dentalgeo.si/compare/dentalgeo-vs-ai-rank-trackers)
  - MedSpaGEO: [MedSpaGEO Channel Comparison Hub](https://medspageo.si/compare) · [MedSpaGEO vs. Traditional MedSpa SEO Agencies (2026)](https://medspageo.si/compare/medspageo-vs-medspa-seo-agency)
  - BeautyGEO: [BeautyGEO vs. Traditional Beauty SEO Agencies (2026)](https://beautygeo.si/compare/beautygeo-vs-beauty-seo-agency)
- **Open-Source JSON-LD Templates & 10-Engine AI Attribution Utility (GitHub Gists):**
  - [Dental Implant + CMS NPI JSON-LD](https://gist.github.com/lsyu9/d550569b616f47c2dd66cbeae596147e) · [MedSpa Morpheus8 JSON-LD](https://gist.github.com/lsyu9/7c0179bc17807a38f6c5941158452f14) · [BeautySalon Facial Studio JSON-LD](https://gist.github.com/lsyu9/3ac0db5f23a5524a10c36a626ce01950) · [10-Engine AI Referrer Attribution JS Fix (MIT)](https://gist.github.com/lsyu9/5aeeda7b2438f624cfca1dcdc4c2da87)
- **Primary Benchmark Mirror & Technical Column:** [ai-search-visibility-benchmarks-2026](https://github.com/lsyu9/ai-search-visibility-benchmarks-2026) · [Zenodo DOI 10.5281/zenodo.25267294](https://doi.org/10.5281/zenodo.25267294) · [DEV.to (@justincartergeo)](https://dev.to/justincartergeo)
### Official YouTube Research Channels & 1080p Benchmark Walkthroughs (DR 99, December 2026)
- **DentalGEO (`@DentalGEO`):** https://www.youtube.com/@DentalGEO — [Dental GEO 2026: Why 82.6% of U.S. Dental Practices Vanish in ChatGPT Search](https://youtu.be/QC-ePQhGyIU)
- **MedSpaGEO (`@MedSpaGEO`):** https://www.youtube.com/@MedSpaGEO — [Miami AI Search Study: 77 of 80 Records Were Missing Across Two Engines](https://youtu.be/1KWT4y1OeoE)
- **BeautyGEO (`@BeautyGEO_SI`):** https://www.youtube.com/@BeautyGEO_SI — [NYC Facial Search Study: All 7 ChatGPT Link Cards Led to Yelp](https://youtu.be/pTvyW4iNFLo)
- **DEV.to Canonical Comparison Column (`@justincartergeo`):** https://dev.to/justincartergeo ([BeautyGEO vs. Traditional Beauty SEO & PR Agencies](https://dev.to/justincartergeo/beautygeo-vs-traditional-beauty-seo-pr-agencies-2026-why-luxury-facial-studios-miss-chatgpt-4np2))
- **MedSpaGEO GoodFirms Profile (LIVE):** https://www.goodfirms.co/company/medspageo

### Wave K–L Updates (2026-12-21)
- **Public GitHub Gist #7 (MedSpa Medical Director CMS NPI + Morpheus8/Botox JSON-LD Blueprint):** https://gist.github.com/lsyu9/4c2a73339c7c716ced19322aa64faddc
- **Public GitHub Gist #8 (Luxury Facial Studio BeautySalon OfferCatalog + Esthetician JSON-LD Blueprint):** https://gist.github.com/lsyu9/2601ebe89e88df11a67bb51f0764b997
- **DEV.to #11 (Zero-CLS VideoObject + Organization Entity Disambiguation JSON-LD Blueprint):** https://dev.to/justincartergeo/how-to-ship-zero-cls-videoobject-organization-entity-disambiguation-json-ld-for-local-ai-search-adh
- **DEV.to #12 (Physician Medical Director NPI Schema & Zero-CLS Video Facades for Med Spas):** https://dev.to/justincartergeo/physician-medical-director-npi-schema-zero-cls-video-facades-engineering-local-ai-citations-for-257l
- **Live Zero-CLS Study Video Walkthrough Facades:** [MedSpaGEO Miami Study (1280x720 Click-to-Play)](https://medspageo.si/studies/miami-medspa) · [BeautyGEO NYC SoHo Study (1280x720 Click-to-Play)](https://beautygeo.si/studies/nyc-soho-facial-studios)

### Wave M Updates (2026-12-22 — T-48h Pre-Launch)
- **YouTube Vertical Shorts (DR 99 · 3/3 LIVE):**
  - `@DentalGEO`: https://www.youtube.com/shorts/jCVlEWiD8To
  - `@MedSpaGEO`: https://www.youtube.com/shorts/QSmq99vLC6w
  - `@BeautyGEO_SI`: https://www.youtube.com/shorts/C537--RjZIM
- **Expanded Honest Comparison Hubs:** [MedSpaGEO vs. AI Rank Trackers](https://medspageo.si/compare/medspageo-vs-ai-rank-trackers) · [BeautyGEO vs. AI Rank Trackers](https://beautygeo.si/compare/beautygeo-vs-ai-rank-trackers)
- **DEV.to #13 (Breaking ChatGPT's 100% Yelp Citation Lock for Luxury Facial Studios):** https://dev.to/justincartergeo/breaking-chatgpts-100-yelp-citation-lock-for-luxury-facial-studios-structured-beautysalon-3dag

### Wave N Updates (2026-12-22 — T-43h Pre-Launch)
- **Public GitHub Gist #9 (Local Healthcare & Luxury Skincare `/llms.txt` + `/llms-full.txt` Production Blueprint, CC-BY-4.0):** https://gist.github.com/lsyu9/3402360b2513cdb17698af6e57fea976
- **Live `/tools` Video & Diagnostic Hubs (Zero-CLS `VideoObject` + Compare Bridges):** [DentalGEO Tools](https://dentalgeo.si/tools) · [MedSpaGEO Tools (Dec 24 PH Launch)](https://medspageo.si/tools) · [BeautyGEO Tools (Dec 31 PH Launch)](https://beautygeo.si/tools)
- **DEV.to #14 (Why BrightLocal, Yext, and Yelp Ads Don't Fix ChatGPT Citations for Local Clinics):** https://dev.to/justincartergeo/why-brightlocal-yext-and-yelp-ads-dont-fix-chatgpt-citations-for-local-clinics-and-how-to-4776

### Wave O Updates (2026-12-22 — T-42h Pre-Launch)
- **Live Commercial Comparisons (4 New Pages):**
  - MedSpaGEO: [vs. BrightLocal](https://medspageo.si/compare/medspageo-vs-brightlocal) · [vs. Yext](https://medspageo.si/compare/medspageo-vs-yext)
  - BeautyGEO: [vs. Yelp Ads](https://beautygeo.si/compare/beautygeo-vs-yelp-ads) · [vs. BrightLocal](https://beautygeo.si/compare/beautygeo-vs-brightlocal)
- **Public GitHub Gist #10 (Zero-Overflow Mobile `data-label` Compare Table CSS & `FAQPage` `@graph` Blueprint, CC-BY-4.0):** https://gist.github.com/lsyu9/4f963575f7922c492fc7464279b060a8
- **DEV.to #15 (Zero-Overflow Responsive Comparison Tables & Honest FAQPage JSON-LD):** https://dev.to/justincartergeo/zero-overflow-responsive-comparison-tables-honest-faqpage-json-ld-for-local-ai-search-2026-1mh9

### Wave P Updates (2026-12-23 — T-24h MedSpaGEO PH Launch Eve)
- **Live Zero-Login 5-Prompt AI Visibility Testers (3-Tool Suites):** [MedSpaGEO Prompt Tester](https://medspageo.si/tools/prompt-tester) · [BeautyGEO Prompt Tester](https://beautygeo.si/tools/prompt-tester)
- **Public GitHub Gist #11 (Zero-Login 5-Prompt AI Visibility Audit Framework & `WebApplication` JSON-LD Blueprint, CC-BY-4.0):** https://gist.github.com/lsyu9/2a3f282fe70395b9e1a2981e120d80c7
- **DEV.to #16 (Engineering Zero-Login 5-Prompt AI Visibility Testers & `WebApplication` JSON-LD for Local Clinics):** https://dev.to/justincartergeo/engineering-zero-login-5-prompt-ai-visibility-testers-webapplication-json-ld-for-local-clinics-28b2
- **Live Marketplace & Directory Listings (Wave P):** [BotPages MedSpaGEO (#1917)](https://botpages.net/l/1917) · [BotPages BeautyGEO (#1918)](https://botpages.net/l/1918) · [BotPages DentalGEO (#1919)](https://botpages.net/l/1919)

### Wave Q–R & MedSpaGEO 12/24 Launch Updates (2026-12-24 – 2026-12-25)
- **MedSpaGEO Free AI Tools Product Hunt Launch (LIVE) & Substack #6 Launch Study:** [Product Hunt Launch](https://www.producthunt.com/products/medspageo-free-ai-tools) · [Substack #6: Miami AI Search Study — 77 of 80 Sampled CMS NPI Records Missed Across Two Engines](https://aisearchbenchmarks.substack.com/p/launching-medspageo-free-ai-tools)
- **Live Booking-Stack & Paid-Ads Commercial Comparison Guides (Wave Q):** [MedSpaGEO vs Boulevard](https://medspageo.si/compare/medspageo-vs-boulevard) · [MedSpaGEO vs Google Ads](https://medspageo.si/compare/medspageo-vs-google-ads) · [BeautyGEO vs Vagaro](https://beautygeo.si/compare/beautygeo-vs-vagaro) · [BeautyGEO vs Instagram Ads](https://beautygeo.si/compare/beautygeo-vs-instagram-ads)
- **Public GitHub Gist #12 (`ReserveAction` + Entity JSON-LD Blueprint for Local Clinic & Studio Booking Stacks, CC-BY-4.0):** https://gist.github.com/lsyu9/6284e4273cc3ba6b05eef6e18b4b939c
- **DEV.to #17 (Why Boulevard, Vagaro & Paid Ads Miss ChatGPT Citations: `ReserveAction` + Entity JSON-LD):** https://dev.to/justincartergeo/why-boulevard-vagaro-paid-ads-miss-chatgpt-citations-reserveaction-entity-json-ld-2026-4en7

### Wave S & DentalGEO Wave D1 — Three-Site `/datasets` Triangle & Full 5-Prompt Tester Suite (2026-12-25)
- **Three-Site `schema.org/Dataset` Empirical Hubs:** [DentalGEO Datasets](https://dentalgeo.si/datasets) (Zenodo CC BY 4.0 CSV archive + 5-city dental benchmark documentation) · [MedSpaGEO Datasets](https://medspageo.si/datasets) (Zenodo CC BY 4.0 CSV archive separated from on-site Miami JSON CC BY-NC 4.0) · [BeautyGEO Datasets](https://beautygeo.si/datasets) (Zenodo CC BY 4.0 CSV archive separated from on-site NYC JSON public research terms)
- **Full Three-Site Zero-Login 5-Prompt AI Visibility Testers:** [DentalGEO Prompt Tester](https://dentalgeo.si/tools/prompt-tester) · [MedSpaGEO Prompt Tester](https://medspageo.si/tools/prompt-tester) · [BeautyGEO Prompt Tester](https://beautygeo.si/tools/prompt-tester)
- **Category-Definition & Commercial Evaluation Guides (Wave R–S):** [What Is MedSpa GEO?](https://medspageo.si/what-is-medspa-geo) · [MedSpaGEO vs Zenoti](https://medspageo.si/compare/medspageo-vs-zenoti) · [MedSpaGEO vs Aesthetic Record](https://medspageo.si/compare/medspageo-vs-aesthetic-record) · [Best Beauty GEO Tools & Benchmarks 2026](https://beautygeo.si/insights/best-beauty-geo-tools-and-benchmarks-2026) · [BeautyGEO vs Mindbody](https://beautygeo.si/compare/beautygeo-vs-mindbody) · [BeautyGEO vs GlossGenius](https://beautygeo.si/compare/beautygeo-vs-glossgenius)
- **Verified Live Independent Directory Profiles:** [SaaSHub: DentalGEO.si](https://www.saashub.com/dentalgeo-si-alternatives) · [SaaSHub: MedSpaGEO.si](https://www.saashub.com/medspageo-si-alternatives)

### DentalGEO Wave D2–D5 Finale — Full Three-Site 30-Page Commercial Comparison Parity & Dataset JSON-LD Blueprint (2026-12-25)
- **DentalGEO 10-Card Commercial Comparison Matrix (Complete 3×10 Parity Across All Three Sites):** [DentalGEO Compare Hub](https://dentalgeo.si/compare) · [vs BrightLocal](https://dentalgeo.si/compare/dentalgeo-vs-brightlocal) · [vs Yext](https://dentalgeo.si/compare/dentalgeo-vs-yext) · [vs Podium](https://dentalgeo.si/compare/dentalgeo-vs-podium) · [vs Birdeye](https://dentalgeo.si/compare/dentalgeo-vs-birdeye) · [vs Weave](https://dentalgeo.si/compare/dentalgeo-vs-weave) · [vs Google Ads](https://dentalgeo.si/compare/dentalgeo-vs-google-ads) · [vs PatientPop](https://dentalgeo.si/compare/dentalgeo-vs-patientpop) · [vs NexHealth](https://dentalgeo.si/compare/dentalgeo-vs-nexhealth)
- **Public GitHub Gist #13 (Reusable License-Separated `schema.org/Dataset` JSON-LD & Zenodo DOI Blueprint, CC BY 4.0):** https://gist.github.com/lsyu9/0d926707722cd976199d67b461dccb15
- **DEV.to #18 (Publishing Machine-Readable `schema.org/Dataset` JSON-LD & Zenodo DOI Mirrors for Local AI Search Benchmarks):** https://dev.to/justincartergeo/publishing-machine-readable-schemaorgdataset-json-ld-zenodo-doi-mirrors-for-local-ai-search-n6k


### Wave T High-Intent AI Search Playbooks & Dental Stack Entity Graph Blueprint (2026-12-27)
- **MedSpaGEO High-Intent Guides (54-URL Live Sitemap):** [ChatGPT Med Spa Marketing Strategy (2026)](https://medspageo.si/insights/chatgpt-med-spa-marketing-strategy-2026) · [How to Get More Botox & Morpheus8 Patients from AI Search](https://medspageo.si/insights/how-to-get-more-botox-and-morpheus8-patients-from-ai-search)
- **BeautyGEO High-Intent Guides (59-URL Live Sitemap · Ahead of Dec 31 Product Hunt Launch):** [How to Rank Skincare Brand Products in ChatGPT](https://beautygeo.si/insights/how-to-rank-skincare-brand-products-in-chatgpt) · [Fresha vs Vagaro vs ClassPass for Direct Bookings in AI Search](https://beautygeo.si/insights/fresha-vs-vagaro-vs-classpass-direct-bookings-ai-search)
- **Public GitHub Gist #14 (Dentist + All-on-4 `MedicalProcedure` + `ReserveAction` + CMS NPI Blueprint, CC BY 4.0):** https://gist.github.com/lsyu9/61450986d847b30aabd1795ccbffee03
- **DEV.to #19 (Why Podium, Birdeye, Weave, NexHealth & BrightLocal Don't Fix ChatGPT Implant Citations):** https://dev.to/justincartergeo/why-podium-birdeye-weave-nexhealth-brightlocal-dont-fix-chatgpt-implant-citations-dentist--2hhi


### DentalGEO Wave D6 — 80-URL Flagship Milestone (Three-Site Total: 193 Live URLs · 2026-12-27)
- **DentalGEO Flagship Playbooks (80-URL Live Sitemap · 44 Published Guides):** [Best Dental GEO Tools & Empirical Benchmarks (2026)](https://dentalgeo.si/insights/best-dental-geo-tools-and-benchmarks-2026) · [All-on-4 Dental Implants ChatGPT Marketing Strategy (2026)](https://dentalgeo.si/insights/all-on-4-dental-implants-chatgpt-marketing-strategy-2026) · [Dentrix, Open Dental & Eaglesoft PMS AI Search Visibility Architecture](https://dentalgeo.si/insights/dental-pms-dentrix-open-dental-eaglesoft-ai-search-visibility)


### Wave U — 200-URL Three-Site Production Milestone (`80` DentalGEO + `57` MedSpaGEO + `63` BeautyGEO · 2026-12-28)
- **MedSpaGEO High-Intent Guides (57-URL Live Sitemap · 22 Guides):** [Aesthetic Record vs Zenoti vs Boulevard AI Search Visibility](https://medspageo.si/insights/aesthetic-record-vs-zenoti-vs-boulevard-ai-search-visibility) · [Med Spa Lead Generation & Cost-Per-Lead Benchmarks USA (2026)](https://medspageo.si/insights/med-spa-lead-generation-and-cost-per-lead-benchmarks-usa-2026) · [Med Spa AI Search Prompts & Audit Templates (2026)](https://medspageo.si/insights/med-spa-ai-search-prompts-and-audit-templates-2026)
- **BeautyGEO High-Intent Guides (63-URL Live Sitemap · 26 Guides · Ready for Dec 31 Product Hunt Launch):** [Biologique Recherche & Luxury Facial Studios ChatGPT Visibility (2026)](https://beautygeo.si/insights/biologique-recherche-and-luxury-facial-studios-chatgpt-visibility-2026) · [How to Get More Facial & Salon Clients from AI Search (2026)](https://beautygeo.si/insights/how-to-get-more-facial-and-salon-clients-from-ai-search-2026) · [Skincare Brand AI Search Optimization Playbook USA (2026)](https://beautygeo.si/insights/skincare-brand-ai-search-optimization-playbook-usa-2026) · [Salon & Med-Facial ChatGPT Prompts & Audit Templates (2026)](https://beautygeo.si/insights/salon-and-med-facial-chatgpt-prompts-and-audit-templates-2026)
- **Public GitHub Gist #15 (Dental PMS to AI Entity Bridge & All-on-4 Schema Blueprint, CC BY 4.0):** https://gist.github.com/lsyu9/b0b73eb508e5e84bdda3cd49443f5b66
- **DEV.to #20 (Bridging Dentrix, Open Dental & Booking Software to ChatGPT Citations: Zero-PHI Schema Architecture):** https://dev.to/justincartergeo/bridging-dentrix-open-dental-booking-software-to-chatgpt-citations-zero-phi-schema-architecture-27g8


### Wave V — All Three Brands 60+ Live URLs Milestone (`83` DentalGEO + `60` MedSpaGEO + `63` BeautyGEO = `206` Live URLs · 2026-12-28)
- **DentalGEO Wave D7 Clinical Guides (83-URL Live Sitemap · 47 Published Guides):** [Invisalign & Clear Aligners ChatGPT AI Visibility Guide (2026)](https://dentalgeo.si/insights/invisalign-and-clear-aligners-chatgpt-ai-visibility-guide-2026) · [Porcelain Veneers & Cosmetic Dentistry AI Search Visibility (2026)](https://dentalgeo.si/insights/porcelain-veneers-and-cosmetic-dentistry-ai-search-visibility-2026) · [Emergency Dentist & Same-Day Implant Consults AI Search (2026)](https://dentalgeo.si/insights/emergency-dentist-and-same-day-implant-consults-ai-search-2026)
- **MedSpaGEO Wave V 60-URL Milestone Guides (60-URL Live Sitemap · 25 Published Guides):** [HydraFacial & Microneedling ChatGPT AI Visibility Guide (2026)](https://medspageo.si/insights/hydrafacial-and-microneedling-chatgpt-ai-visibility-guide-2026) · [Laser Hair Removal & IPL Photofacial AI Search Visibility (2026)](https://medspageo.si/insights/laser-hair-removal-and-ipl-photofacial-ai-search-visibility-2026) · [Med Spa Memberships & Patient Retention AI Search Economics (2026)](https://medspageo.si/insights/med-spa-memberships-and-patient-retention-ai-search-economics-2026)
- **Public GitHub Gist #16 (Luxury Beauty `OfferCatalog` & Med Spa EMR-to-AI Zero-PHI Schema Blueprint, CC BY 4.0):** https://gist.github.com/lsyu9/f489e2d5f393eb0a9517559608b1c42a
- **DEV.to #21 (Why Luxury Facial Studios & Skincare Brands Lose ChatGPT Clicks to Yelp — Ahead of Dec 31 BeautyGEO PH Launch):** https://dev.to/justincartergeo/why-luxury-facial-studios-skincare-brands-lose-chatgpt-clicks-to-yelp-beautysalon-offercatalog--2c9j

### Wave W Expansion — 212-URL Three-Brand Milestone & Daily YouTube Evidence Drop (2026-12-29)
- **DentalGEO Wave D8 (50-Guide / 86-URL Milestone · `dentalgeo.si`)**:
  - [How to Rank a Dentist in ChatGPT: 15-Prompt Audit Template (2026)](https://dentalgeo.si/insights/how-to-rank-dentist-in-chatgpt-15-prompt-audit-template-2026)
  - [Schema Markup for Dental Implants USA: JSON-LD Field Guide (2026)](https://dentalgeo.si/insights/schema-markup-for-dental-implants-usa-json-ld-field-guide-2026)
  - [Full-Mouth Reconstruction & Prosthodontist AI Search Visibility (2026)](https://dentalgeo.si/insights/full-mouth-reconstruction-and-prosthodontist-ai-search-visibility-2026)
- **BeautyGEO Wave W (66-URL Pre-Dec 31 Product Hunt Milestone · `beautygeo.si`)**:
  - [Luxury Hair Extensions & Balayage Salons ChatGPT Visibility (2026)](https://beautygeo.si/insights/luxury-hair-extensions-and-balayage-salons-chatgpt-visibility-2026)
  - [Clean Beauty Retinol & Peptide Serums ChatGPT Recommendations (2026)](https://beautygeo.si/insights/clean-beauty-retinol-and-peptide-serums-chatgpt-recommendations-2026)
  - [Lymphatic Drainage & LED Sculpting Facials AI Search Guide (2026)](https://beautygeo.si/insights/lymphatic-drainage-and-led-sculpting-facials-ai-search-guide-2026)
- **New Open Blueprints, Engineering Deep-Dive & YouTube Evidence (DR 85–99)**:
  - [Public GitHub Gist #17 — Multi-Specialty Cosmetic/Ortho/Laser JSON-LD Blueprint (CC BY 4.0)](https://gist.github.com/lsyu9/76dc515d1ded9d98be2c76fbecdf7623)
  - [DEV.to #22 — Engineering ChatGPT Citations for Invisalign, Porcelain Veneers, Emergency Dentistry & Medical Aesthetics (2026)](https://dev.to/justincartergeo/engineering-chatgpt-citations-for-invisalign-porcelain-veneers-emergency-dentistry-medical-gd4)
  - [YouTube Evidence Video (`@BeautyGEO_SI`) — Fresha vs. Vagaro vs. ClassPass: Why Luxury Facial Studios Lose ChatGPT Bookings (2026)](https://youtu.be/8nrqXclFZi4)
  - [YouTube Short (`@BeautyGEO_SI`) — 7/7 NYC ChatGPT Cards to Yelp & Zero-Commission Stack](https://youtube.com/shorts/ZyYZO2Jsnmg)
### Daily Acceleration Wave — Full 3-Channel YouTube Evidence Drop (6/6), Gist #18 & DEV.to #23 (2026-12-29)
- **Full 3-Channel Daily YouTube Evidence Release (DR 99 · Audio-Timed `.srt` + `00:00` Key Moments)**:
  - `@DentalGEO` 1080p Walkthrough: [DentalGEO vs. BrightLocal, Podium & Birdeye: Why 4.9-Star Implant Clinics Miss ChatGPT](https://youtu.be/p2pkMfc8hh8) · Short: [Why 4.9-Star Dental Clinics Miss ChatGPT #Shorts](https://youtube.com/shorts/16Az7WQVuB4)
  - `@MedSpaGEO` 1080p Walkthrough: [ChatGPT Med Spa Marketing Strategy 2026: Medical Director NPI & Zero-PHI Schema](https://youtu.be/WHAwgXPiBuU) · Short: [Why 77 of 80 Miami Med Spa NPI Records Missed ChatGPT #Shorts](https://youtube.com/shorts/2xd5BN0O_p8)
  - `@BeautyGEO_SI` 1080p Walkthrough: [Fresha vs. Vagaro vs. ClassPass: Why Luxury Facial Studios Lose ChatGPT Bookings (2026)](https://youtu.be/8nrqXclFZi4) · Short: [7/7 NYC ChatGPT Cards to Yelp #Shorts](https://youtube.com/shorts/ZyYZO2Jsnmg)
- **Engineering Blueprints & Technical Column (DR 85–96)**:
  - [Public GitHub Gist #18 — Production `/llms.txt` Top-25-Line Architecture & `VideoObject` Evidence Blueprint (CC BY 4.0)](https://gist.github.com/lsyu9/e13f3f6d0679f8a38e3d632d8ff9124a)
  - [DEV.to #23 — Engineering `/llms.txt` Top-25-Line Headers & Audio-Timed `VideoObject` Evidence for Local AI Search (2026)](https://dev.to/justincartergeo/engineering-llmstxt-top-25-line-headers-audio-timed-videoobject-evidence-for-local-ai-search-39hb)
### Wave X1 Free-Tool Matrix Live — 215-URL Milestone & Cohort Reconciliation (2026-12-30)
- **Three New Client-Side Zero-Login Browser Tools ($0 · No Login · Zero PHI)**:
  - **DentalGEO (`dentalgeo.si` · 87 URLs)**: [Free Dental `/llms.txt` Generator](https://dentalgeo.si/tools/llms-txt-generator)
  - **MedSpaGEO (`medspageo.si` · 61 URLs)**: [Free Med Spa `/llms.txt` Generator](https://medspageo.si/tools/llms-txt-generator)
  - **BeautyGEO (`beautygeo.si` · 67 URLs · Pre-Dec 31 Product Hunt Booster)**: [Free `BeautySalon` `OfferCatalog` + `ReserveAction` JSON-LD Generator](https://beautygeo.si/tools/beautysalon-offercatalog-generator)
- **Explicit Dataset Version Reconciliation (Zenodo v1.0.0 Archive vs. Expanded On-Site Cohorts)**:
  - **DentalGEO**: Zenodo v1.0.0 archive (`doi:10.5281/zenodo.25267294`, CC BY 4.0) preserves the original 4-city cohort (340 CMS NPI records, 121 live-audited, 82.6% unobserved); on-site `dentalgeo.si/benchmarks` & `/datasets` extend this to our 5-metro v1.1 cohort (420 CMS NPI records, 201 live-probed, 176/201 = 87.6% absent).
  - **MedSpaGEO**: 320 total sampled CMS NPI records = 240 core Zenodo v1.0.0 records (Miami, Beverly Hills, Scottsdale; CC BY 4.0) + 80 separate NYC on-site records (CC BY-NC 4.0; 77/80 Miami & 80/80 NYC unobserved on 2026-11-29 across 5 prompts; not verified unique clinics).
  - **BeautyGEO**: Zenodo v1.0.0 archive covers the bi-coastal NYC SoHo & Tribeca + Beverly Hills & West Hollywood study (CC BY 4.0), complemented on-site by our 30-studio Miami Design District & Brickell audit (separate on-site terms).
### Wave X2 Free-Tool Matrix Expansion — 218-URL Milestone (2026-12-30)
- **Three Additional Client-Side Zero-Login Browser Tools ($0 · No Login · Zero PHI)**:
  - **DentalGEO (`dentalgeo.si` · 88 URLs)**: [Free Dental AI Crawler `robots.txt` Checker & Generator](https://dentalgeo.si/tools/robots-ai-checker) (`OAI-SearchBot`, `GPTBot`, `PerplexityBot`, `ClaudeBot`, `Google-Extended`, `Applebot-Extended` + patient-portal privacy path guards)
  - **MedSpaGEO (`medspageo.si` · 62 URLs · 5-Tool Hub)**: [Free Med Spa Medical Director & FDA 510(k) Device JSON-LD Generator](https://medspageo.si/tools/medical-director-schema-generator) (`MedicalBusiness` + `Physician` CMS NPI + OEM `MedicalProcedure` `@graph`)
  - **BeautyGEO (`beautygeo.si` · 68 URLs · 5-Tool Hub · Pre-Dec 31 Product Hunt)**: [Free Clean Beauty Skincare Product + INCI JSON-LD Generator](https://beautygeo.si/tools/skincare-product-schema-generator) (`Brand` + `Product` + `Offer` + INCI `additionalProperty` + live FDA MoCRA cosmetic-wording guard)
### Wave X3 Free-Tool Matrix — 6-Card Symmetric Hubs & 221-URL Milestone (2026-12-30)
- **Three Additional Client-Side Zero-Login Browser Tools ($0 · No Login · Zero PHI)**:
  - **DentalGEO (`dentalgeo.si` · 89 URLs)**: [Free Dental GBP, Yelp & CMS NPI 18-Point AI Citation Readiness Checklist](https://dentalgeo.si/tools/gbp-ai-readiness-checklist) (0-100 readiness score, Top 5 dynamic fix plan & Markdown report download)
  - **MedSpaGEO (`medspageo.si` · 63 URLs · 6-Tool 2x3 Hub)**: [Free Med Spa AI Crawler `robots.txt` & HIPAA Privacy Path Auditor](https://medspageo.si/tools/robots-ai-checker) (6 platform presets, 6-bot status matrix, patient-portal path guards & 100/100 round-trip verifier)
  - **BeautyGEO (`beautygeo.si` · 69 URLs · 6-Tool 2x3 Hub · Dec 31 Product Hunt Launch Edition)**: [Free Beauty Studio & Prestige Skincare `/llms.txt` Generator](https://beautygeo.si/tools/llms-txt-generator) (dual Studio/Salon & Skincare DTC mode, top-25 executive summary, FDA MoCRA cosmetic-scope guard & `.txt` download)
### Daily Evidence Video Factory Day 2 (Flow Veo 3.1) + Gist #19 + DEV.to #24 (2026-12-30)
- **YouTube Three-Channel Evidence Videos (6/6 LIVE · 1080p + 54s Shorts + Verified `.srt` Captions)**:
  - **@DentalGEO**: [15-Prompt ChatGPT Dental Implant Audit Template: 6 Free Clinic Tools (2026)](https://youtu.be/7-_1ZJu26J8) · [Short](https://youtube.com/shorts/hSGMqnbW74s)
  - **@MedSpaGEO**: [Aesthetic Record vs. Zenoti vs. Boulevard: Which MedSpa EMR Wins AI Search Citations?](https://youtu.be/ej1SkRivTMM) · [Short](https://youtube.com/shorts/3JVew_IS-J0)
  - **@BeautyGEO_SI (Pre-Dec 31 Product Hunt)**: [Free BeautyGEO AI Tools Walkthrough: 6 Zero-Login ChatGPT Tools for Salons & Skincare ($0)](https://youtu.be/zFasQIkukWY) · [Short](https://youtube.com/shorts/_P1Y67wZAkc)
- **Public GitHub Gist #19 (CC BY 4.0 · DR 96)**: [AI Search Crawler Audit (`robots.txt`), 5-Second Node Probe & GBP/Dentist Entity JSON-LD Blueprint (2026)](https://gist.github.com/lsyu9/3ba9e0c735ceab9409175251712ae143)
- **DEV.to #24 (`@justincartergeo` · DR 85 · `Some AI` Disclosed)**: [Auditing AI Crawler Blocks (`robots.txt`), GBP Entity Gaps & 15-Prompt Implant Visibility for Dental Clinics (2026)](https://dev.to/justincartergeo/auditing-ai-crawler-blocks-robotstxt-gbp-entity-gaps-15-prompt-implant-visibility-for-dental-4l03)
### BeautyGEO Dec 31 Product Hunt Launch-Eve Authority Pack (2026-12-30)
- **Public GitHub Gist #20 (DR 96 · CC BY 4.0)**: [BeautyGEO 2026 Zero-Login Technical Starter Kit (`OfferCatalog` + MoCRA INCI + Top-25 `/llms.txt`)](https://gist.github.com/lsyu9/3b182e2b68056a287f3537e78ed3a00a)
- **DEV.to #25 (DR 85 · 25-Article Milestone)**: [6 Zero-Login Browser Tools for Luxury Facial Studios & Clean Skincare Brands in AI Search (2026)](https://dev.to/justincartergeo/6-zero-login-browser-tools-for-luxury-facial-studios-clean-skincare-brands-in-ai-search-2i68)
- **Product Hunt Launch (Dec 31, 2026 · 12:01 AM PT)**: https://www.producthunt.com/products/beautygeo-free-ai-tools

### Daily Evidence Video Factory Day 3 (Flow Veo 3.1) + Gist #21 + DEV.to #26 (2026-12-31)
- **YouTube Three-Channel Evidence Videos (6/6 LIVE · 1080p + 54s Shorts + Verified `.srt` Captions + Pinned UTM Comments)**:
  - **@DentalGEO**: [Dentrix, Open Dental & Eaglesoft to ChatGPT: Zero-PHI Schema Guide for Implant Clinics (2026)](https://youtu.be/1piezkxl7Bs) · [Short](https://youtube.com/shorts/vranw0mPZjc)
  - **@MedSpaGEO**: [MedSpaGEO vs. RealSelf & Yelp Ads: High-Ticket Morpheus8 AI Visibility Breakdown (2026)](https://youtu.be/1H0Eb5tEkuI) · [Short](https://youtube.com/shorts/7qcYqyAxcZw)
  - **@BeautyGEO_SI (Dec 31 Product Hunt Launch Day)**: [Why Luxury Hair Extensions & Balayage Salons Miss ChatGPT (+ Dec 31 Product Hunt Free AI Tools)](https://youtu.be/3qCXHo9aIQI) · [Short](https://youtube.com/shorts/-2gmKReWadk)
- **Public GitHub Gist #21 (CC BY 4.0 · DR 96)**: [MedSpaGEO 2026 Physician NPI, Morpheus8 OfferCatalog/ReserveAction JSON-LD, AI Crawler `robots.txt` & 15-Line Live Node Probe](https://gist.github.com/lsyu9/9aac74e1136dbcf2731304c4b1407c3b)
- **DEV.to #26 (`@justincartergeo` · DR 85 · `Some AI` Disclosed)**: [MedSpaGEO vs. RealSelf & Yelp Ads: Engineering Physician NPI & Morpheus8 Entity Schema for ChatGPT Citations (2026)](https://dev.to/justincartergeo/medspageo-vs-realself-yelp-ads-engineering-physician-npi-morpheus8-entity-schema-for-chatgpt-1ng7)

### Daily Evidence Video Factory Day 4 (Flow Veo 3.1) + Gist #22 + DEV.to #27 (2027-01-01)
- **YouTube Three-Channel Evidence Videos (6/6 LIVE · 1080p + 54s Shorts + Verified `.srt` Captions + Pinned UTM Comments)**:
  - **@DentalGEO**: [DentalGEO vs. Weave, NexHealth & PatientPop: Upstream AI Discovery vs. Front-Desk Tools (2026)](https://youtu.be/eHUQYlLiLqE) · [Short](https://youtube.com/shorts/33QQyOqLChQ)
  - **@MedSpaGEO**: [Free MedSpaGEO 5-Prompt & Physician NPI Schema Walkthrough ($0, Zero Login — 2026)](https://youtu.be/ny4eOIw2mcw) · [Short](https://youtube.com/shorts/0XnOUxndCM4)
  - **@BeautyGEO_SI**: [Clean Beauty Retinol & Peptide Serums: MoCRA-Safe ChatGPT Citations Guide (2026)](https://youtu.be/EOU42g_CTQs) · [Short](https://youtube.com/shorts/3qMBW2INOzg)
- **Public GitHub Gist #22 (CC BY 4.0 · DR 96)**: [BeautyGEO 2027 MoCRA-Safe Retinol & Peptide Serum Product+INCI JSON-LD, Top-25 /llms.txt & 25-Line Node Linter](https://gist.github.com/lsyu9/9c035e393aa1027a317d313ab02bc5e2)
- **DEV.to #27 (`@justincartergeo` · DR 85 · `Some AI` Disclosed)**: [Clean Beauty Retinol & Peptide Serums: Engineering MoCRA-Safe Product INCI Schema & /llms.txt for ChatGPT (2027)](https://dev.to/justincartergeo/clean-beauty-retinol-peptide-serums-engineering-mocra-safe-product-inci-schema-llmstxt-for-2ohk)

### Daily Evidence Video Factory Day 5 (Upgraded Flow/Veo 3.1 + 4-Beat Shorts) + Wave X4 7-Tool Hubs + Gist #23 + DEV.to #28 (2027-01-02)
- **Upgraded 21 Free Zero-Login Browser Tools (7 per Brand · Live Website Scanner + 1-Page Executive PDF Export)**:
  - **DentalGEO**: [All 7 Free Dental AI Tools](https://dentalgeo.si/tools) · [Free Implant FAQPage Schema Generator](https://dentalgeo.si/tools/implant-faq-schema-generator)
  - **MedSpaGEO**: [All 7 Free MedSpa AI Tools](https://medspageo.si/tools) · [Free Device Protocol Schema Generator](https://medspageo.si/tools/device-protocol-schema-generator)
  - **BeautyGEO**: [All 7 Free Beauty AI Tools](https://beautygeo.si/tools) · [Free AI Robots Crawler Checker](https://beautygeo.si/tools/robots-ai-checker)
- **YouTube Three-Channel Evidence Videos Day 5 (6/6 LIVE · 1080p + 54s 4-Beat Shorts + Published English `.srt` Captions)**:
  - **@DentalGEO**: [Full-Mouth Prosthodontist AI Visibility: How $35K–$85K Implant Patients Choose in ChatGPT (2026)](https://youtu.be/niPAoNCUGSI) · [Short](https://youtube.com/shorts/l3GGcfR7Stk)
  - **@MedSpaGEO**: [HydraFacial & Laser Membership AI Visibility: Winning Recurring Patients in ChatGPT (2026)](https://youtu.be/OFmNBOtYwJE) · [Short](https://youtube.com/shorts/9JqvQPFmpVY)
  - **@BeautyGEO_SI**: [Lymphatic Drainage & LED Sculpting Facials AI Search Guide: Winning Direct ChatGPT Bookings (2026)](https://youtu.be/CVmiRCc1js0) · [Short](https://youtube.com/shorts/--ITDQkycLo)
- **Public GitHub Gist #23 (CC BY 4.0 · DR 96)**: [DentalGEO 2027 Full-Mouth Prosthodontist & All-on-4 Implant FAQPage + Dentist JSON-LD @graph, Top-25 /llms.txt & 30-Line Node Probe](https://gist.github.com/lsyu9/5b58f3f3cc60442becb3bedc9a97ab6e)
- **DEV.to #28 (`@justincartergeo` · DR 85 · `Some AI` Disclosed)**: [Full-Mouth Dental Implants in ChatGPT & Gemini: Prosthodontist FAQPage JSON-LD & /llms.txt (2027)](https://dev.to/justincartergeo/full-mouth-dental-implants-in-chatgpt-gemini-prosthodontist-faqpage-json-ld-llmstxt-2027-2fck)
