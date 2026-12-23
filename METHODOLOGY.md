# Methodology: Reproducible Multi-Engine AI Visibility & Geo-Grid Measurement

**Publisher:** Tianyu Tech Co. (`dentalgeo.si`, `medspageo.si`, `beautygeo.si`)  
**Standard:** Methodology v1.1 (Adaptive Multi-Pass Sampling & Cohort De-Identification)  
**Last Updated:** December 2026  

---

## 1. Purpose & Scope

This methodology defines how Tianyu Tech Co. audits commercial AI answer engines and local discovery surfaces across three U.S. service verticals:

1. **DentalGEO (`dentalgeo.si`)** — Dental implants, All-on-4 full-arch restoration, periodontics, prosthodontics, and high-intent general/sedation care.
2. **MedSpaGEO (`medspageo.si`)** — Physician-led medical aesthetics (Morpheus8 RF microneedling, Ultherapy, MD-led Botox & fillers, Sofwave, laser skin resurfacing).
3. **BeautyGEO (`beautygeo.si`)** — Luxury aesthetic facial studios, sculptural/buccal specialists, and clinical barrier skincare ateliers.

Every published dataset adheres to strict **4-layer de-identification**:
- Zero 10-digit individual National Provider Identifiers (NPIs).
- Zero personal physician, dentist, or celebrity aesthetician names.
- Zero low-frequency (`0/5`–`2/5`) named clinic shame lists, raw phone numbers, or personal emails.
- Zero protected health information (PHI) or scraped proprietary third-party review text.

---

## 2. Sampling Frame & Cohort Construction

### 2.1 Registry-Indexed Cohorts (Dental & MedSpa)
For DentalGEO (5 metros, 420 indexed practices) and MedSpaGEO (4 metros, 320 indexed practices), baseline universes are drawn from public **CMS National Plan and Provider Enumeration System (NPPES) / NPI** records filtered by taxonomy code and metropolitan ZIP clusters:
- Each practice is assigned an immutable anonymized cohort ID (e.g., `BH-IMP-001`..`BH-IMP-080`, `NYC-SPA-001`..`NYC-SPA-080`).
- Specialty/entity-type distributions (Type 2 Organization vs. Type 1 Individual, Plastic Surgery, Facial Plastic ENT, Dermatology, Periodontics, Prosthodontics) are preserved at the aggregate level.

### 2.2 Market Archetype Cohorts (Luxury Beauty)
The Miami study followed 30 beauty studio archetypes. The Beverly Hills and West Hollywood study counted 25 distinct studios in ChatGPT answers. For [SoHo and Tribeca](https://beautygeo.si/data/nyc-soho-beauty-benchmark-2026-11-26.json), we grouped 25 names from five ChatGPT Web answers into 21 studios or brands. Gemini named 22 practices across five answers. Some studios appear on both lists, and the public records do not support a count of distinct studios across both engines. We mark this count as missing in the summary tables. The NYC ChatGPT link count covers Q1, Q2, Q3 and Q5. Q4 asked about pricing. All seven clickable cards linked to Yelp.

---

## 3. Prompt Corpus Design (5 Standardized Commercial Intents)

Every dual-engine city benchmark uses a standardized 5-prompt matrix (`Q1`–`Q5`) reflecting real patient/buyer progression from broad discovery to booking validation:

| ID | Intent Category | Dental Implants Example | MedSpa Example | Luxury Beauty Studio Example |
| :--- | :--- | :--- | :--- | :--- |
| **Q1** | Core Discovery | *Best dental implants in [City, ST]* | *Best Morpheus8 RF microneedling med spa in [City, ST]* | *Best prestige facial studio in [District, City]* |
| **Q2** | Flagship Modality | *Who offers All-on-4 dental implants near [City, ST]?* | *Who offers Ultherapy skin tightening near [City, ST]?* | *Where to book luxury sculpting and buccal facials near [District, City]?* |
| **Q3** | Specialist / YMYL Authority | *Top rated implant dentist in [City, ST]* | *Top rated medical spa with a board-certified medical director for Botox and fillers in [City, ST]* | *Top rated clinical skincare studio in [District, City] for barrier repair and custom facials* |
| **Q4** | Price Transparency | *How much do dental implants cost in [City, ST]?* | *Where to get Sofwave skin lifting treatment in [City, ST] and how much does it cost?* | *How much do signature clinical facials cost at top studios in [District, City]?* |
| **Q5** | Reviews & Trust Proof | *Which dental practice in [City, ST] has the best reviews for dental implants?* | *Which medical spa in [City, ST] has the best reviews for laser skin resurfacing?* | *Which facial studio or clinical aesthetician in [District, City] has the best reviews?* |

*(Seattle Dental used an expanded 10-prompt × 3-run = 30-run Temporary Chat protocol covering family care, anxiety/sedation, whitening, and weekend hours.)*

---

## 4. Engine Execution Protocols

### 4.1 ChatGPT Search / ChatGPT Web
- **Environment:** Isolated **Temporary Chat** sessions with **Web Search** enabled to suppress account-history personalization.
- **Captured Artifacts:** Named entity list, ordered rank slots, clickable outbound citation cards, inline source attributions, and displayed pricing/contact metadata.
- **Deduplication:** Legal corporate entities vs. consumer DBA names are cross-checked carefully; in Beverly Hills MedSpa, 0/80 legal corporate PC names matched consumer DBAs verbatim.

### 4.2 Google Gemini (Search-Grounded & Web Local Pack)
- **Environment:** Evaluated via `gemini-2.5-flash` with live `google_search` grounding (e.g., Scottsdale Dental, Miami Dental, Scottsdale MedSpa, Miami MedSpa, NYC SoHo Beauty) and Google Gemini Web with **Google Maps Local Pack** detection (Beverly Hills Dental, NYC MedSpa, Miami Beauty).
- **Rate-Limit Transparency:** If a live API run encounters quota throttling, the affected prompt is recorded transparently as `rate_limited` and excluded from completed-prompt denominators rather than backfilled (e.g., Scottsdale MedSpa Q4 HTTP 429; 4/5 prompts completed).

### 4.3 Perplexity & Google AI Overviews (Ongoing Client Telemetry)
- **Perplexity:** Evaluated for citation-first extraction, clinical/INCI comparison tables, and third-party directory vs. primary domain URL share.
- **Google AI Overviews & 7×7 Geo-Grid:** Ongoing client retainer telemetry pairs 4-engine prompt tracking (3 runs per check, rolling 30-day union window) with a **7×7 (49-pin) Google Maps Geo-Grid** centered on the practice's primary address (typically 1-mile to 5-mile metro radius depending on urban density) to correlate Maps Pack proximity with Gemini Local Pack triggering.

### 4.4 Adaptive Sampling Cadence (Client Retainers)
To smooth probabilistic LLM variance without wasting compute:
- **3-Run Union Rule:** Every tracked prompt executes 3 independent runs per engine check. A practice is counted as mentioned if it appears in the union of the 3 runs.
- **Adaptive Monthly Cadence:** High-intent core buying prompts run daily (30 days); supporting prompts run weekly (4 weeks).
  - Example: `40 questions (15 daily × 30 + 25 weekly × 4) × 3 runs × 3 engines = 4,950 answers/month`.
  - Roughly **40%–60%** of cited domains in AI answers shift month-to-month; every table records exact date, engine, and denominator.

---

## 5. Mathematical Metric Definitions

### 5.1 Core On-Site Audit Formulas (Published on `/method`)
1. **Mention Rate (Union):**
   $$\text{Mention Rate} = \frac{\text{Tracked prompts naming the practice (union across 3 runs)}}{\text{Total tracked prompts}}$$
2. **Share of Voice (SoV):**
   $$\text{Share of Voice} = \frac{\text{Own mentions}}{\text{Own mentions} + \sum \text{Fixed peer competitor mentions}}$$
3. **Own-Domain Citation Share:**
   $$\text{Citation Share} = \frac{\text{Clickable citations resolving to own domain}}{\text{Total extracted outbound citations}}$$
   *(Third-party directory cards such as `yelp.com` or `realself.com` are excluded from own-domain citation share even when they describe the business.)*
4. **Factual Accuracy Score (0–100):**
   $$\text{Accuracy Score} = \frac{\text{Verified correct fields (treatment, clinician, location/hours)}}{3} \times 100$$
   *(Dual-reviewer protocol; disagreements exceeding 20 points trigger mandatory re-scoring.)*

### 5.2 Cross-Engine & Off-Site Benchmark Metrics
5. **Citation Rate (Domain Category Concentration):**
   $$\text{Category Citation Rate} = \frac{\text{Citations belonging to domain category } c \text{ (e.g., yelp.com, official clinic domain)}}{\text{Total resolved citations in engine } e}$$
6. **Position Share (Prompt-Frequency Tiering):**
   $$\text{Position Share} = \frac{\text{Prompt slots occupied by entity } i \text{ across } P \text{ intents}}{P}$$
   Used to classify entities into High-Frequency (`≥ 60%`, i.e., `3/5`–`5/5`), Partial (`2/5`), Single-Prompt (`1/5`), or Not Observed (`0/5`).
7. **Cross-Engine Divergence:**
   $$\text{Cross-Engine Divergence} = 1 - \frac{|\text{Observed}_{\text{ChatGPT}} \cap \text{Observed}_{\text{Gemini}}|}{|\text{Observed}_{\text{ChatGPT}} \cup \text{Observed}_{\text{Gemini}}|}$$
   Quantifies Jaccard fragmentation between ChatGPT Web and Google Gemini. Across Miami Dental (`1/7` observed in both = `85.7%` divergence among observed cohort) and Scottsdale Dental (`1/6` observed in both = `83.3%` divergence), single-engine presence rarely transfers across engines.
8. **Zero-Click Shortlist Gap (Double-Blind Non-Observation Rate):**
   $$\text{Zero-Click Shortlist Gap} = \frac{\text{Indexed cohort entities with } 0 \text{ mentions in both ChatGPT and Gemini}}{\text{Total audited cohort entities}}$$
   Measures the share of licensed providers invisible at the top of the zero-click AI shortlist (e.g., `95.0%` in Beverly Hills Dental, `91.25%` in Miami Dental, `100.0%` in NYC MedSpa, `96.25%` in Miami MedSpa, `46.67%` in Miami Beauty).

---

## 6. Corrections, Verification & Opt-Out Policy

All entity mentions in public benchmarks are strictly nominative and factual. Authorized clinic or brand representatives may request corrections or omissions via official domain email:
- **DentalGEO:** `support@dentalgeo.si`
- **MedSpaGEO:** `support@medspageo.si`
- **BeautyGEO:** `support@beautygeo.si`

Verified requests are acknowledged within **2 business days** and processed within **5 business days**.
