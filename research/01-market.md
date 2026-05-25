# Phase 1 — Market & Competitive Research

**Auto Glass Repair · Anaheim Hills, CA (ZIPs 92807 / 92808) + Yorba Linda · Orange · Villa Park**
Research date: 2026-05-25.

> **Sourcing & honesty notes (read first).** Every numeric claim below is either sourced inline or flagged as an **ESTIMATE** with stated assumptions, per the project guardrails. Three limits I could not work around in this environment, stated up front so nothing is oversold:
> 1. **Keyword volume/difficulty are estimates.** No Ahrefs/SEMrush access. Buckets are derived from commercial intent, geo-modifier specificity, and observed SERP competition. Hard cost figures (chip/replacement prices) are cited.
> 2. **Competitor PageSpeed could not be measured.** The keyless public PageSpeed Insights v5 endpoint returned HTTP 429 (daily quota exhausted for this environment) on every attempt. No scores were invented. Re-runnable with a PSI API key — see §1.2.
> 3. **Google review counts are not reliably exposed in search.** Counts below are mostly from Yelp / Birdeye / Angi and labeled by source; Google-specific counts are marked *unverified*. I also did not (could not) screenshot live Google AI Overview boxes — §1.4 is inference-based from real ranking data, by stated method.

---

## Executive summary — what this phase tells us

- **Demand is real and structurally durable.** ~40,500 vehicles in the two core Anaheim Hills ZIPs (~180,000 across the full east-OC footprint), a near-100% car-dependent, high-income population, long commutes feeding the SR-91 corridor (225k–325k vehicles/day), plus freeway debris + Santa Ana winds + inland heat. Base-case addressable market: **~$1.2M/yr (core ZIPs)** to **~$5.4M/yr (full footprint)**, validated against a national ~$32–34 glass-spend-per-vehicle back-out.
- **The local long-tail is winnable; the head terms are not.** Nationals (Safelite, AutoGlassOnly/Boyd) and a few strong incumbents (911 Auto Glass, OC Windshields, Hanson's) own branded/head terms and review-heavy map-pack positions. But the hyperlocal "**[service] + [Anaheim Hills / ZIP / Yorba Linda / Villa Park]**" queries are held by beatable local sites — the realistic entry point.
- **Weakest page-1 target: Master Glass Anaheim** — ranks for the target geo but has no ADAS content, no blog, no published reviews, thin pages. Displaceable with ZIP-specific pages + ADAS content + review velocity.
- **⚠️ Major correction to the brief's premise:** **California SB 1107 is NOT a zero-deductible windshield law.** It is the "Protect California Drivers Act," which raised auto **liability** minimums (15/30/5 → 30/60/15, effective Jan 1, 2025). California does **not** mandate zero-deductible glass coverage — only Florida, Kentucky, and South Carolina do. Marketing a "free windshield thanks to SB 1107" would be **false advertising**. The honest, still-strong CA angles are (a) optional $0-deductible glass riders (~$10–30/yr), (b) deductible often waived for *repairs*, and (c) California's consumer **right to choose your own shop / anti-steering** protection. Details in §1.3.
- **GEO/AI Overview opportunity is concentrated in CA-specific and ADAS informational content**, where national brands compete least and small shop blogs already rank.

**Bottom line for the go/no-go question:** Phase 1 does not kill the idea. The market exists, the competition has exploitable gaps, and there's a clear SEO wedge (hyperlocal + ADAS + honest CA-insurance content). The open question is *business model fit for a no-experience part-time operator* — that's Phase 2.

---

## 1.1 Local demand signals

### Demographics

| Area | Population | Median HH Income | Households | Avg Vehicles/HH | Source |
|---|---|---|---|---|---|
| **Anaheim Hills** (neighborhood) | ~47,680 | ~$148,602 | ESTIMATE ~16,000–16,600 | ~2 (regional proxy) | [Point2Homes](https://www.point2homes.com/US/Neighborhood/CA/Anaheim/Anaheim-Hills-Demographics.html) |
| **ZIP 92807** | 37,627 | $138,741 | 12,957 | ESTIMATE ~2.0 | [city-data 92807](https://www.city-data.com/zips/92807.html) |
| **ZIP 92808** | 20,056 | $148,697 | 7,465 | ESTIMATE ~2.0–2.1 | [city-data 92808](https://www.city-data.com/zips/92808.html) |
| **Yorba Linda** | ~65,600–67,200 | $157,582 | 22,900 | 2 (modal) | [Data USA](https://datausa.io/profile/geo/yorba-linda-ca/) |
| **Orange** | 137,171 | $117,113 | 45,300 | 2 (modal) | [Data USA](https://datausa.io/profile/geo/orange-ca/) |
| **Villa Park** | 5,748 | $202,245 | 1,924 | 2 (modal) | [Data USA](https://datausa.io/profile/geo/villa-park-ca) |

**Data-quality flags:**
- *Anaheim Hills households (ESTIMATE):* the neighborhood spans 92807 + 92808 (plus slivers of 92806/92805). Both full ZIPs together = **20,422 households**; Point2Homes cites ~16,637 occupied units for the strict neighborhood boundary.
- *Vehicles per household:* aggregators report a rounded "2 cars/HH" for Yorba Linda/Orange/Villa Park; true ACS mean for affluent OC suburbs is typically **1.9–2.2**.
- *Vehicle ownership rate (% HH with ≥1 vehicle):* not separately published; **ESTIMATE ~96–98%** for these car-dependent, high-income areas.
- *Total registered vehicles by ZIP:* **not published** in public aggregators (CA DMV does not expose ZIP-level registration counts here). Counts below are **derived** (HH × ~2.0).

**Derived vehicle counts (ESTIMATE = HH × ~2.0):** 92807 ≈ 25,900 · 92808 ≈ 14,900 · **Anaheim Hills core (both ZIPs) ≈ 40,000–41,000** · Yorba Linda ≈ 45,800 · Orange ≈ 90,600 · Villa Park ≈ 3,850. **Full target footprint ≈ ~180,000 vehicles.**

### Commuter patterns (high freeway exposure = high windshield risk)

- **Near-total car dependence:** Anaheim Hills **98.1% travel by personal vehicle** to work ([city-data](https://www.city-data.com/neighborhood/Anaheim-Hills-Anaheim-CA.html)); drove-alone rates: Yorba Linda **70.5%**, Orange **67.8%** ([Data USA](https://datausa.io/profile/geo/yorba-linda-ca/)).
- **Long commutes (more freeway miles):** Yorba Linda mean **31 min**, Orange **25.8 min**; Anaheim Hills' largest cohort (**32.2%**) commutes **30–45 min** one-way ([city-data](https://www.city-data.com/neighborhood/Anaheim-Hills-Anaheim-CA.html)).
- **Congestion context:** Greater LA/Anaheim ranks #1 in U.S. congestion; a typical freeway commuter loses **~137 hrs/yr** ([Crosstown LA](https://xtown.la/2025/11/19/los-angeles-commute-data/)).
- **The key corridor:** **SR-91** runs through Anaheim Hills/east OC at **225,000–325,000 vehicles/day** ([OCTA SR-91 CMCP](https://www.octa.net/pdf/OCTA_91_CMCP.pdf)); residents also feed onto **CA-241** toll road and **CA-55**.

### Climate / damage drivers (area-specific)

- **Freeway rock-chip exposure (primary driver):** debris kicked up by other vehicles is the most common windshield-damage cause; OC operators specifically name SR-91/SR-55 as chip generators ([Santa Ana Fast Auto Glass](https://www.santaanafastautoglass.com/areas-served/orange-county-ca.html)).
- **Santa Ana winds (debris):** airborne grit creates new chips; Anaheim Hills sits at the canyon mouths where these winds funnel (geographic reasoning, not a measured local stat).
- **Heat / UV → crack propagation:** intense sun drives chip-to-crack spread; in Arizona this lifts glass to **22–28% of comprehensive claims** ([Affordable Auto Glass](https://affordableautoglasswi.com/2025/07/08/will-my-insurance-go-up-for-glass-repair/)). Inland OC shares the mechanism (no Anaheim-specific claim-share figure found — ESTIMATE: between coastal CA and AZ).
- **Why demand is durable:** **50% of rock chips need full replacement within 1 yr, 75% within 2 yrs, ~90% spread within 3 yrs** ([Ultrabond](https://www.ultrabond.com/professional-windshield-crack-repair/decades-of-data-on-windshield-chips-and-cracks-in-the-united-states)). A chip reliably converts to a repair or replacement ticket.

### Addressable market math

| Input | Value | Basis |
|---|---|---|
| A. Vehicles — Anaheim Hills core (92807+92808) | ~40,500 | ESTIMATE: 20,422 HH × 2.0 |
| A′. Vehicles — full footprint (+YL+Orange+VP) | ~180,000 | ESTIMATE: 90,546 HH × 2.0 |
| B. Annual windshield-damage incidence | Low 14% / Base 25% / High 33% | Triangulated (below) |
| C. Conversion to paid service | 60–75% | ESTIMATE (many chips deferred, but 50–90% eventually propagate) |
| D. Blended avg ticket | Low $90 / Base $175 / High $300 | Repair ~$50–99; replacement ~$350; mix-dependent |

**Incidence triangulation (B):** "1 in 3 (≈33%) drivers experience damage yearly" ([Ultrabond](https://www.ultrabond.com/professional-windshield-crack-repair/decades-of-data-on-windshield-chips-and-cracks-in-the-united-states)) = high end; "9–14% of vehicles have repairable damage at any point in time" ([GT Glass](https://www.gtglass.com/pages/windshield-repair-market-potential)) is a point-in-time *stock*, used as a conservative annual floor; ~13–14M replacements/yr ÷ ~263M vehicles ≈ **5% replaced annually**, plus higher-volume repairs ⇒ 15–25% paid events ([IBISWorld](https://www.ibisworld.com/united-states/industry/auto-windshield-repair-services/5629/)).

**Anaheim Hills core (~40,500 vehicles):**
- Low: 40,500 × 14% × 60% × $90 = **~$306k/yr**
- Base: 40,500 × 25% × 68% × $175 = **~$1.20M/yr**
- High: 40,500 × 33% × 75% × $300 = **~$3.01M/yr**

**Full footprint (~180,000 vehicles):**
- Low **~$1.36M** / Base **~$5.36M** / High **~$13.4M** per year.

**Sanity check:** national ~$8.5–8.9B ([IBISWorld](https://www.ibisworld.com/united-states/industry/auto-windshield-repair-services/5629/)) ÷ ~263M vehicles ≈ **$32–34/vehicle/yr** → ×40,500 = ~$1.3M, ×180,000 = ~$5.9M, both landing on/above Base. East OC likely runs *above* national average (higher-value vehicles → more ADAS calibration tickets, heavy SR-91 exposure, higher willingness to pay).

**Biggest uncertainties:** vehicles/HH and conversion rate C are estimates; no single audited "% of vehicles with a paid glass event/yr" exists, so the $/vehicle back-out is the firmest anchor. ADAS calibration is pushing newer-vehicle tickets toward $500–1,000+, which is directionally bullish for this affluent market.

---

## 1.2 Competitive landscape

**Review caveat:** Google Business Profile counts are not reliably exposed in search. Figures are from Yelp/Birdeye/Angi and labeled; Google-specific numbers are *unverified*. "X+ five-star reviews" site claims are marketing claims, not verified counts.

| # | Business | Reviews (source) | Years | Mobile/Shop | Service Area | ADAS | Insurance | SEO weaknesses |
|---|---|---|---|---|---|---|---|---|
| 1 | [Express OC Auto Glass](https://www.expressocautoglass.com/) | Yelp 3.7/6; Google unverified | n/s | Both (Yorba Linda 92886) | AH, YL, Orange, Villa Park, Brea; ZIP-level | **Yes** | None named | Strong ZIP/city pages; **weak reviews** (~6, 3.7★); no blog |
| 2 | [Anaheim Mobile Auto Glass](https://www.anaheimmobileautoglass.com/) | ~4.7/~153 (aggregator, may conflate); unverified | n/s | Mobile | Anaheim + 16 OC cities | **Yes** | None named | Solid (16 area pages, 15+ posts); no review count / insurers published |
| 3 | [Anaheim Express Auto Glass](https://www.anaheimexpressautoglass.com/) | None found | n/s | Both (Anaheim 92802) | Anaheim + ~16 OC cities | **Yes** (static/dynamic) | None named | Good area pages; "wiki" not a real blog; **no reviews surfaced** |
| 4 | [Master Glass Anaheim](https://www.master-glass.com/orange/anaheim/) | Unverified | n/s | Mobile | Anaheim 92801–92808 (incl. AH), YL, Orange, Placentia | **No** | Generic | **No ADAS, no blog, no review count** — thin |
| 5 | [Pronto Car Glass](https://www.prontocarglass.com/) | Yelp 5★ (count n/s); unverified | "15 yrs" | Both (Anaheim 92802) | Anaheim, Fullerton, Irvine, Orange, Santa Ana, Tustin | **Yes** | None named | Strong content; HQ central Anaheim → **weaker AH geo-proximity** |
| 6 | [911 Windshield Repair](https://www.911auto-glass.com/) | "1,500+ 5★" self-reported | "21 yrs" | Both | All OC + San Diego | **Yes** | "Accepted" | **Market leader — hard target** |
| 7 | [OC Windshields](https://ocwindshields.com/) | Yelp 835; "1,125+" claim; Angi 4.9; unverified | "21+ yrs" | **Shop only** (Anaheim 92805) | OC ("off the 5") | **No** | None named | **No ADAS, no blog, no area pages**; shop-only = weak for mobile/AH geo |
| 8 | [Hanson's Auto Glass](https://www.hansonautoglass.com/) | Yelp 474; unverified | est. 1999 | Mobile (Mission Viejo) | OC (Irvine/MV focus) | **Yes** | "All providers" | Strong content/blog; **geo-weak for AH** (south OC) |
| 9 | [Exclusive Auto Glass](https://www.yelp.com/biz/exclusive-auto-glass-yorba-linda-3) | Yelp 156 | "21+ yrs" | Shop (YL 92885) | Yorba Linda | Unverified | Cards, military disc. | **No real website (Facebook only)** → ~zero on-site SEO |
| 10 | [Glass 4 Less](https://www.glass-4-less.com/) | Yelp ~10–12; Birdeye 5★/28; unverified | since 1997 | Both (Orange) | OC | Unverified | Unverified | **Few reviews, dated site, no blog/area pages** |
| 11 | [Abe's Honest Windshield Repair](https://www.abeswindshieldchiprepair.com/) | Yelp 10/5★; Birdeye 363/5★ | n/s | Mobile (Anaheim **92807**) | OC chip repair | **No** (chip only) | Generic | **Niche (chip-only), thin site**; but best literal geo-match (92807) |
| 12 | [Auto Glass Kings SoCal](https://www.socal-autoglasskings.com/) | Unverified | n/s | Service-area | All OC incl. Villa Park | **Yes** | None named | **No ZIP/city specificity**, relies on social |
| 13 | [AutoGlassOnly](https://www.autoglassonly.com/service-areas/ca/anaheim-hills/) (NATIONAL/Boyd) | Unverified | n/s | Mobile network | "All Anaheim Hills" | **No** | None named | **Templated programmatic page** w/ out-of-state testimonials — thin |
| 14 | [Safelite](https://www.safelite.com/) (NATIONAL) | National aggregate | National | Both (7,100+ shops) | "96% of US drivers" | **Yes** | Insurance-network leader | Generic; no AH-specific relevance; wins branded/head terms via authority |

*Also surfaced (lower relevance):* My Pro Auto Glass (programmatic directory), Cerritos Mobile (LA-based), Lokuli (lead-gen directory), Windows OC ($199 Villa Park promo), Mobile Safe Auto Glass, Expert Auto Glass & Upholstery, Blue Star Auto Glass.

**PageSpeed (mobile) — NOT obtained.** Public PSI v5 endpoint returned HTTP 429 quota-exceeded on every attempt (verified via curl). No scores invented. To capture: re-run `https://www.googleapis.com/pagespeedonline/v5/runPagespeed?url=<site>&strategy=mobile&key=<PSI_API_KEY>` with a key, or retry after quota reset.

**National vs. local:**
- **Head/branded + generic mobile terms** are partly held by nationals (Safelite, AutoGlassOnly/Boyd, plus Glass Doctor & Caliber on broad queries) riding domain authority and programmatic city pages.
- **Geo-modified local-pack + ZIP/city queries** are **dominated by local independents** with purpose-built area pages (Express OC, Anaheim Mobile, Anaheim Express, Master Glass, Pronto). Locals out-rank nationals on hyperlocal long-tail because national pages are duplicated boilerplate.
- **Yelp is a heavy intermediary** — review volume is the dominant local ranking lever.
- **Hard incumbents:** 911 Auto Glass, OC Windshields, Hanson's (high review volume).

**Weakest page-1 target → Master Glass Anaheim.** Ranks for "windshield replacement anaheim hills" / "windshield repair yorba linda" and claims the 92801–92808 footprint, but is the most beatable on substance: **no ADAS content, no blog, no published reviews, thin pages, generic insurance line.** A new entrant with (a) dedicated 92807/92808/AH + YL + Villa Park area pages, (b) explicit ADAS content, (c) named insurer/direct-billing messaging, and (d) aggressive Google-review acquisition can realistically displace it. *Softer-but-less-directly-competitive:* Glass 4 Less (thin, ~10 reviews, ranks for "orange ca" not AH) and Exclusive Auto Glass (no website, but a real Yelp/map-pack moat).

---

## 1.3 Keyword research

**Method:** Volume buckets — Very Low <50 · Low 50–200 · Medium 200–1k · High 1k–10k · Very High 10k+. Difficulty (organic, for a local independent) Low/Med/High. Intent: Research / Quote / Book. **All volume/difficulty values are ESTIMATES** (no Ahrefs/SEMrush); hard cost figures cited in the CA section.

### Master list (90 keywords)

**Windshield repair / rock chip (geo)**

| Keyword | Vol | Diff | Intent |
|---|---|---|---|
| windshield repair anaheim hills | Low | Low | Book |
| rock chip repair anaheim hills | Very Low | Low | Book |
| windshield chip repair 92807 | Very Low | Low | Book |
| windshield chip repair 92808 | Very Low | Low | Book |
| windshield repair yorba linda | Low | Low | Book |
| windshield repair orange ca | Medium | Med | Book |
| rock chip repair yorba linda | Very Low | Low | Book |
| windshield crack repair villa park ca | Very Low | Low | Book |
| windshield repair near me | High | High | Book |
| stone chip repair near me | Low | Med | Book |
| windshield crack repair anaheim hills | Very Low | Low | Book |
| same day windshield repair orange county | Low | Med | Book |
| windshield chip repair near me 92807 | Very Low | Low | Book |
| auto glass chip repair yorba linda | Very Low | Low | Book |

**Windshield replacement (geo)**

| Keyword | Vol | Diff | Intent |
|---|---|---|---|
| windshield replacement anaheim hills | Low | Med | Book |
| windshield replacement yorba linda | Low | Med | Book |
| windshield replacement orange ca | Medium | Med | Book |
| windshield replacement villa park ca | Very Low | Low | Book |
| windshield replacement 92807 | Very Low | Low | Book |
| windshield replacement 92808 | Very Low | Low | Book |
| windshield replacement near me | High | High | Book |
| auto glass replacement anaheim hills | Low | Low | Book |
| auto glass shop near me | High | High | Book |
| best windshield replacement orange county | Low | Med | Quote |
| cheap windshield replacement anaheim | Low | Med | Quote |
| OEM windshield replacement orange county | Very Low | Low | Quote |
| windshield replacement quote anaheim hills | Very Low | Low | Quote |
| car window replacement yorba linda | Very Low | Low | Book |

**ADAS calibration**

| Keyword | Vol | Diff | Intent |
|---|---|---|---|
| windshield calibration anaheim hills | Very Low | Low | Book |
| adas calibration orange county | Low | Med | Book |
| adas calibration near me | Medium | High | Book |
| windshield camera calibration cost | Medium | Med | Quote |
| recalibration after windshield replacement | Medium | Med | Research |
| adas calibration after windshield replacement cost | Low | Med | Quote |
| static vs dynamic adas calibration | Low | Med | Research |
| do i need calibration after windshield replacement | Medium | Med | Research |
| windshield calibration yorba linda | Very Low | Low | Book |
| lane departure camera calibration orange ca | Very Low | Low | Book |

**Mobile service**

| Keyword | Vol | Diff | Intent |
|---|---|---|---|
| mobile windshield repair near me | High | High | Book |
| mobile windshield replacement near me | Medium | High | Book |
| mobile auto glass anaheim hills | Very Low | Low | Book |
| mobile windshield repair yorba linda | Very Low | Low | Book |
| mobile windshield replacement 92807 | Very Low | Low | Book |
| mobile windshield replacement 92808 | Very Low | Low | Book |
| mobile auto glass orange ca | Low | Low | Book |
| come to you windshield replacement orange county | Very Low | Low | Book |
| mobile rock chip repair villa park | Very Low | Low | Book |
| at home windshield replacement near me | Low | Med | Book |

**Insurance claims — California angles**

| Keyword | Vol | Diff | Intent |
|---|---|---|---|
| no deductible windshield california | Medium | Med | Research |
| free windshield replacement california insurance | Medium | Med | Research |
| does insurance cover windshield replacement california | Medium | Med | Research |
| is windshield repair covered by insurance in california | Medium | Med | Research |
| california windshield insurance law | Low | Med | Research |
| zero deductible windshield california | Low | Med | Research |
| sb 1107 california windshield | Very Low | Low | Research |
| does filing a glass claim raise my rates california | Low | Low | Research |
| comprehensive coverage windshield california | Low | Med | Research |
| windshield replacement insurance claim anaheim | Very Low | Low | Book |
| can i choose my own auto glass shop california | Low | Low | Research |
| glass coverage add on cost california | Low | Low | Research |

**Vehicle-specific (OC-popular models)**

| Keyword | Vol | Diff | Intent |
|---|---|---|---|
| tesla model 3 windshield replacement cost | Medium | Med | Quote |
| tesla model y windshield replacement cost | Medium | Med | Quote |
| tesla model s windshield replacement | Low | Med | Quote |
| tesla model x windshield replacement | Low | Med | Quote |
| tesla windshield camera calibration | Low | Med | Research |
| tesla windshield replacement orange county | Very Low | Low | Book |
| bmw windshield replacement cost | Medium | Med | Quote |
| bmw windshield calibration orange county | Very Low | Low | Book |
| ford f-150 windshield replacement cost | Medium | Med | Quote |
| f-150 windshield replacement with calibration | Low | Med | Quote |
| toyota tacoma windshield replacement cost | Medium | Med | Quote |
| toyota tacoma windshield replacement near me | Low | Med | Book |
| honda accord windshield replacement cost | Medium | Med | Quote |
| honda crv windshield replacement cost | Low | Med | Quote |
| toyota camry windshield replacement cost | Medium | Med | Quote |
| toyota rav4 windshield replacement cost | Medium | Med | Quote |

**Side / rear / quarter glass / sunroof**

| Keyword | Vol | Diff | Intent |
|---|---|---|---|
| car door glass replacement anaheim hills | Very Low | Low | Book |
| side window replacement near me | Medium | Med | Book |
| rear window replacement orange ca | Low | Low | Book |
| back glass replacement yorba linda | Very Low | Low | Book |
| quarter glass replacement near me | Low | Low | Book |
| broken car window repair anaheim hills | Low | Low | Book |
| sunroof glass replacement orange county | Low | Med | Book |
| vent glass replacement near me | Very Low | Low | Book |
| power window repair vs glass replacement | Low | Med | Research |

**Cost / price queries**

| Keyword | Vol | Diff | Intent |
|---|---|---|---|
| windshield replacement cost | Very High | High | Quote |
| how much to fix a rock chip | Medium | Med | Quote |
| windshield chip repair cost | High | High | Quote |
| how much does windshield replacement cost in california | Medium | Med | Quote |
| windshield replacement cost orange county | Low | Med | Quote |

### Segmentation

**A) MONEY PAGES (transactional → service & service-area pages)**
- *Service-area pages:* windshield repair/replacement + {anaheim hills, yorba linda, orange ca, villa park, 92807, 92808}; auto glass replacement anaheim hills.
- *Core service pages:* windshield repair near me; windshield replacement near me; auto glass shop near me; same day windshield repair OC; OEM windshield replacement OC.
- *ADAS page:* windshield calibration anaheim hills; adas calibration orange county / near me; windshield calibration yorba linda.
- *Mobile page:* mobile windshield repair/replacement near me; mobile auto glass anaheim hills / orange ca; come-to-you OC; per-ZIP mobile.
- *Vehicle pages:* tesla / bmw / tacoma windshield replacement OC.
- *Other glass:* car door, side window, rear/back glass, quarter glass, broken window, sunroof, vent.
- *Quote-intent CTAs:* windshield replacement quote AH; cheap windshield replacement anaheim; insurance claim anaheim; windshield replacement cost OC.

**B) SUPPORTING BLOG (informational, internal-link to money pages)**
- Cost guides (general + per-model Tesla/BMW/F-150/Tacoma/Honda/Toyota + ADAS surcharge).
- ADAS education (recalibration after replacement, static vs dynamic, Tesla camera calibration).
- CA insurance education (windshield insurance law, zero-deductible reality, SB 1107 myth-bust, claim-rate impact, comprehensive coverage, glass rider cost).
- Repair-vs-replace decision content.

**C) AI OVERVIEW / GEO TARGETS (question queries → FAQ blocks + FAQPage schema)**
- do i need calibration after windshield replacement? · does insurance cover windshield replacement in california? · is windshield repair covered by insurance in CA? · is there a no-deductible windshield law in CA? · is windshield replacement free in CA with insurance? · does filing a glass claim raise my rates in CA? · can i choose my own auto glass shop in CA? · can a cracked windshield be repaired? · how long does windshield repair take? · when is a chip too big to repair? · how long after replacement can i drive? · how much to fix a chip? · does a Tesla need calibration after replacement? · how long does ADAS calibration take?

### California legal / marketing angles (FLAGGED)

**1. ⚠️ SB 1107 is NOT a windshield law — correction to the brief.** [California SB 1107](https://leginfo.legislature.ca.gov/faces/billNavClient.xhtml?bill_id=202120220SB1107) (the "Protect California Drivers Act") raises **liability** minimums from 15/30/5 to **30/60/15 effective Jan 1, 2025** (rising to 50/100/25 in 2035). It has **nothing to do with glass or comprehensive deductibles.** Independently verified ([Kohn Law](https://www.kohnlawoffice.com/big-changes-ahead-california-raises-minimum-auto-insurance-coverage-with-sb-1107), [Maison Law](https://maisonlaw.com/2025/01/what-is-sb-1107)). **Do not market "SB 1107 = free windshield"** — it is false. Instead, run an honest myth-busting article (also strong AI-Overview bait).

**2. Accurate CA windshield-insurance position (use this).** California does **not** mandate zero-deductible glass coverage — only **Florida, Kentucky, South Carolina** do ([Policygenius](https://www.policygenius.com/auto-insurance/which-states-have-zero-deductible-for-auto-glass/), [Progressive](https://www.progressive.com/answers/free-windshield-replacement-states/)). In CA, replacement is covered under **comprehensive** subject to deductible, **unless** the customer bought an optional **$0-deductible glass / "full glass" rider** (~$10–30/yr); many carriers also waive the deductible for *repairs* ([WalletHub](https://wallethub.com/edu/ci/windshield-insurance/14098)). **Strongest honest hook:** California's consumer **right to choose any licensed shop / anti-steering** protection ([Windshield Advisor](https://www.windshieldadvisor.org/safety-guides/california-windshield-insurance-coverage-laws-consumer-rights)). Legitimate messaging: "We bill your insurance directly," "With full-glass coverage you may pay $0," "Chip repairs are often deductible-free," "You can choose us regardless of what your insurer recommends."

**3. Prop 65.** Automotive **urethane windshield adhesives carry Prop 65 warnings** (carbon black, toluene, etc.) ([OEHHA list](https://oehha.ca.gov/proposition-65/proposition-65-list), [p65warnings.ca.gov](https://www.p65warnings.ca.gov/)). A brick-and-mortar shop must post a clear/reasonable warning; shops with employees display the workplace warning. This is a **compliance item, not a selling point** — a short factual "is windshield adhesive safe?" FAQ is fine.

**4. ADAS calibration requirements.** No standalone CA statute, but **OEM service docs uniformly require recalibration after windshield replacement on ADAS-equipped vehicles** (glass-mounted forward camera) — OEM procedure is the governing standard of care ([ADAS Depot](https://adasdepot.com/blog/windshield-adas-calibration-guide), [Revv](https://www.revvhq.com/blog/static-vs-dynamic-adas-calibration)). **Static** (shop, OEM targets) vs **dynamic** (on-road scan tool); many vehicles need both ([CarADAS](https://caradas.com/dynamic-vs-static-adas-calibration/)). Advertise OEM-spec adherence and transparent calibration pricing (avoid the "Safelite surprise add-on" pattern). **Tesla note (high OC relevance):** Model 3/Y need recalibration after glass replacement ([Tesla Owners Online](https://www.teslaownersonline.com/threads/is-calibration-needed-for-a-windshield-replacement.36563/), [GlassFixit](https://www.glassfixitauto.com/blog/tesla-windshield-replacement-calibration/)).

**Cited cost benchmarks (for cost-guide content):** chip repair **~$70–150**, ~15–30 min, deductible often waived ([TS Auto Glass](https://tsautoglass.com/windshield-chips-repair-costs-2026/), [GlassAndAuto](https://www.glassandauto.com/cost-guides/windshield-chip-repair-cost)); Tesla Model Y glass ~$236–828, **up to ~$1,178 with calibration** (OC owners report Safelite $650→$1,450) ([Glass.net Tesla](https://www.glass.net/cars/tesla), [TorqueNews](https://www.torquenews.com/18003/i-thought-my-tesla-model-y-windshield-repair-would-be-650-safelite-raised-it-1450-after)); F-150 ~$350–1,400 ([QualityGlassAZ](https://www.qualityglassaz.com/auto-glass-news/ford-f-150-windshield-replacement-cost-guide-repairs-adas-gorilla-glass/)); Tacoma ~$1,000 indie vs ~$1,900 Safelite ([Tacoma4G](https://www.tacoma4g.com/forum/threads/windshield-replacement-costs.6659/)); BMW ~$198–806, up to ~$1,129 w/ calibration ([Glass.net BMW](https://www.glass.net/cars/bmw)). *(These feed Phase 2 economics & Phase 4 pricing.)*

---

## 1.4 AI Overview / GEO opportunity

**Method (honest):** I cannot view/screenshot a live Google AI Overview (AIO) box. I (1) categorized 20 queries by AIO-trigger heuristics (question/definitional/cost/"can/does/how" → AIO; pure "near me"/geo → local pack), and (2) ran the likely-AIO queries through WebSearch to capture the **actual ranking domains** — the pool an AIO synthesizes from. All ranking-domain claims are from real results; AIO-box claims are inference.

### Query likelihood

| Query | AIO? | Note |
|---|---|---|
| can a cracked windshield be repaired | LIKELY | yes/no + conditions |
| how long does windshield repair take | LIKELY | duration |
| how much does it cost to replace a windshield | LIKELY | cost → table synthesis |
| does insurance cover windshield replacement | LIKELY | insurer-heavy set |
| is windshield replacement free in california | LIKELY | corrects "free" premise |
| what is ADAS calibration | LIKELY | definitional (highest-prob) |
| do I need ADAS calibration after replacement | LIKELY | advisory yes+why |
| rock chip repair vs replacement | LIKELY | comparison |
| how big of a crack can be repaired | LIKELY | threshold rule |
| is it illegal to drive w/ cracked windshield in CA | LIKELY | cites CVC §26710 |
| windshield replacement cost tesla model 3 | MIXED | cost vs shopping vs brand |
| how long does windshield resin take to cure | LIKELY | process |
| can you use insurance for a rock chip | LIKELY | insurance |
| deductible for windshield replacement in CA | LIKELY | definitional + state |
| mobile windshield repair near me | UNLIKELY | local pack + ads |
| auto glass repair anaheim hills | UNLIKELY | local pack |
| windshield replacement anaheim hills | UNLIKELY | local pack |
| best auto glass shop orange county | MIXED | AIO listicle or local pack |
| how to file a windshield insurance claim | LIKELY | how-to step list |
| will a windshield crack spread | LIKELY | predictive yes+factors |

**14 LIKELY / 3 UNLIKELY (all geo/near-me) / 3 MIXED.** Informational set = AIO wins; geo "near me / anaheim hills" = won via Google Business Profile + map pack, **not** content.

### Source/entity patterns (what AIO synthesizes from)

- **National glass brands dominate** ([Safelite](https://www.safelite.com/windshield-repair) most recurring; [Glass Doctor](https://glassdoctor.com/expert-tips/all-about-auto-glass/windshield-replacement-prices), [Caliber](https://www.caliber.com/services/auto-glass/auto-glass-calibration), [Auto Glass Now](https://www.autoglassnow.com/blog/how-fast-does-a-cracked-windshield-spread/), [GlassUSA](https://glassusa.com/services/adas-and-calibration/)).
- **Insurers + finance publishers own coverage/cost queries** ([Nationwide](https://www.nationwide.com/lc/resources/auto-insurance/articles/can-a-cracked-windshield-be-repaired), [Allstate](https://www.allstate.com/resources/car-insurance/repair-or-replace-cracked-windshield), [Progressive](https://www.progressive.com/answers/windshield-damage/), [State Farm](https://www.statefarm.com/claims/auto/windshield-repair), [Bankrate](https://www.bankrate.com/insurance/car/windshield-replacement/)).
- **Auto authorities anchor cost/basics** ([AAA](https://www.aaa.com/autorepair/articles/how-much-does-it-cost-to-replace-a-windshield), [KBB](https://www.kbb.com/car-advice/it-may-cost-more-than-you-think-to-replace-windshield/)).
- **ADAS specialists/authorities** ([caradas](https://caradas.com/what-is-windshield-calibration/), [AGSC](https://agsc.org/understanding-the-importance-of-calibration-what-are-the-facts/), [ADAS Depot](https://adasdepot.com/blog/windshield-adas-calibration-guide), [Tesla Support](https://www.tesla.com/support/windshield-protection)).
- **CA state-law queries favor law-firm sites citing CVC §26710** ([West Coast Trial Lawyers](https://westcoasttriallawyers.com/is-it-illegal-to-drive-with-a-cracked-windshield), [California Car Laws](https://www.californiacarlaws.com/cracked-windshield/)). No .gov ranked, but quoting the code number is high-value.
- **Critically: small shop blogs DO rank on long-tail + CA-specific terms** ([NuVision](https://www.nuvisionautoglass.com/guide/how-to-file-an-auto-glass-insurance-claim/), [Windshield Advisor](https://www.windshieldadvisor.org/safety-guides/california-windshield-insurance-coverage-laws-consumer-rights)) — proof a small Anaheim Hills shop can earn citations without outranking Safelite head-on.

**Format patterns that win citations:** 40–60-word definitional answer up top; cost **ranges in HTML tables**; quantified threshold rules (chips <1", cracks <3" repairable; ⅜" in sightline → replace); numbered how-to steps; named-authority citations (CVC §26710, AGSC, OEM); FAQ H2s phrased as the literal question.

### GEO recommendations (carry into Phase 3)
1. One FAQ/answer page per LIKELY query cluster, H2 = the literal question.
2. Lead each with a 40–60-word direct answer before marketing copy.
3. Add `FAQPage` + `HowTo` JSON-LD; `LocalBusiness`/`AutoRepair` for geo pages.
4. Publish cost ranges as real HTML `<table>`s (standard / ADAS / luxury-Tesla; OEM vs aftermarket; with/without insurance), dated "updated 2026."
5. State quantified rules and example math (deductible example, cure/drive-away times).
6. Cite named authorities (CVC §26710, AGSC, OEM).
7. Add CA-specific framing to every applicable page (less competitive than national terms; correct the "free windshield" myth).
8. Cover ADAS aggressively — technical, growing, nationally-dominated → differentiation + high-intent leads.
9. Demonstrate E-E-A-T: named technician/author bylines, certifications (AGSC/AGRSS, I-CAR), reviewed-by dates, real AH address/phone.
10. **Do not over-invest** in "near me / anaheim hills" info content — those are GBP + review + service-area-page plays.

---

## Sources (consolidated)

**Demographics / demand:** [Point2Homes AH](https://www.point2homes.com/US/Neighborhood/CA/Anaheim/Anaheim-Hills-Demographics.html) · [city-data 92807](https://www.city-data.com/zips/92807.html) · [city-data 92808](https://www.city-data.com/zips/92808.html) · [city-data AH neighborhood](https://www.city-data.com/neighborhood/Anaheim-Hills-Anaheim-CA.html) · [Data USA Yorba Linda](https://datausa.io/profile/geo/yorba-linda-ca/) · [Data USA Orange](https://datausa.io/profile/geo/orange-ca/) · [Data USA Villa Park](https://datausa.io/profile/geo/villa-park-ca) · [Crosstown LA](https://xtown.la/2025/11/19/los-angeles-commute-data/) · [OCTA SR-91 CMCP](https://www.octa.net/pdf/OCTA_91_CMCP.pdf) · [Santa Ana Fast Auto Glass](https://www.santaanafastautoglass.com/areas-served/orange-county-ca.html) · [Affordable Auto Glass (AZ claims)](https://affordableautoglasswi.com/2025/07/08/will-my-insurance-go-up-for-glass-repair/) · [Ultrabond](https://www.ultrabond.com/professional-windshield-crack-repair/decades-of-data-on-windshield-chips-and-cracks-in-the-united-states) · [GT Glass](https://www.gtglass.com/pages/windshield-repair-market-potential) · [IBISWorld](https://www.ibisworld.com/united-states/industry/auto-windshield-repair-services/5629/)

**Competitors:** see linked names in §1.2 table; Yelp/Birdeye/Angi listings linked inline.

**CA legal / cost:** [SB 1107 text](https://leginfo.legislature.ca.gov/faces/billNavClient.xhtml?bill_id=202120220SB1107) · [Kohn Law SB 1107](https://www.kohnlawoffice.com/big-changes-ahead-california-raises-minimum-auto-insurance-coverage-with-sb-1107) · [Maison Law SB 1107](https://maisonlaw.com/2025/01/what-is-sb-1107) · [Policygenius zero-deductible states](https://www.policygenius.com/auto-insurance/which-states-have-zero-deductible-for-auto-glass/) · [Progressive free-windshield states](https://www.progressive.com/answers/free-windshield-replacement-states/) · [WalletHub windshield insurance](https://wallethub.com/edu/ci/windshield-insurance/14098) · [Windshield Advisor CA](https://www.windshieldadvisor.org/safety-guides/california-windshield-insurance-coverage-laws-consumer-rights) · [OEHHA Prop 65](https://oehha.ca.gov/proposition-65/proposition-65-list) · [p65warnings.ca.gov](https://www.p65warnings.ca.gov/) · [ADAS Depot](https://adasdepot.com/blog/windshield-adas-calibration-guide) · [Revv static vs dynamic](https://www.revvhq.com/blog/static-vs-dynamic-adas-calibration) · [CarADAS](https://caradas.com/dynamic-vs-static-adas-calibration/) · [TS Auto Glass chip cost](https://tsautoglass.com/windshield-chips-repair-costs-2026/) · [Glass.net Tesla](https://www.glass.net/cars/tesla) · [Glass.net BMW](https://www.glass.net/cars/bmw) · [TorqueNews Model Y](https://www.torquenews.com/18003/i-thought-my-tesla-model-y-windshield-repair-would-be-650-safelite-raised-it-1450-after) · [QualityGlassAZ F-150](https://www.qualityglassaz.com/auto-glass-news/ford-f-150-windshield-replacement-cost-guide-repairs-adas-gorilla-glass/) · [Tacoma4G](https://www.tacoma4g.com/forum/threads/windshield-replacement-costs.6659/)

**AIO/GEO entity set:** see §1.4 inline links.
