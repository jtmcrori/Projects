# Constructing and Validating a Computable Phenotype for "Acute Psychiatric Presentation Without Acute Medical Etiology" in Linked EMS–Hospital Data

**A methods-focused report and synthesized validation protocol**

*Prepared 2026-08-11. Companion raw-findings files with full citations live in `research-notes/` (one file per section). Numeric values were extracted from indexed abstracts and summaries under network constraints; spot-verify flagged values against primary full text before quoting in a manuscript.*

---

## Executive summary

The phenotype you propose — an encounter-level, multi-channel case definition combining discharge ICD-10-CM codes, ED disposition, psychiatric admission/transfer, involuntary commitment, scheduled antipsychotic administration, and negative medical workup, validated by blinded double chart review with verification-bias-corrected estimation — has **every component precedented in the published literature, but no published assembly**. Four specific gaps are claimable as contributions: (a) no encounter-level validation exists for R44.x psychosis-symptom codes; (b) no published phenotype uses scheduled (non-PRN) antipsychotic administration as an etiologic discriminator; (c) no computable phenotype formally encodes "negative medical workup" as an inclusion channel; and (d) no unified validated phenotype exists for "acute psychiatric presentation without acute medical etiology" at the ED/EMS-encounter level.

The design decisions the literature most strongly compels:

1. **Build tiered (definite/probable/possible), not binary.** The Castro bipolar tiers (PPV 0.79–0.86 by stringency), broad-vs-narrow algorithm comparisons, and Sentinel's broad/narrow febrile-seizure PPVs (70% vs 91%) all show per-tier PPV is the informative product.
2. **Anchor to the encounter, not the patient.** PPV of a psychosis code is ~84% when assigned in emergency settings (ages 15–29) and ~19% in general-medical outpatient settings — setting is itself a validity channel. Do not import chronicity logic (eMERGE "2/30/180" rules); PheValuator 2.0's key fix was index-date anchoring for acute outcomes.
3. **Do not rely on codes alone for sensitivity.** Code-only definitions miss ~29% of true suicide-related ED visits and ~47% of pediatric suicidality encounters; chief complaint alone misses ~54%. Multi-channel OR-logic (the delirium code-OR-CAM-OR-haloperidol precedent) is the published remedy.
4. **Sample the validation stratified by algorithm result with enriched negatives, and correct with Begg–Greenes/IPW.** Roughly 900–1,200 charts (≈275–300 positives + 600–900 enriched negatives) achieves Se ±0.05–0.06 and PPV ±0.045–0.05 at your prevalence — versus ~1,600–2,000 charts for a naive random design that learns less.
5. **Treat chart review as imperfect but do not "fix" it with naive latent class analysis.** The algorithm and the chart review read the same documentation, so conditional independence — the load-bearing LCA assumption — fails in the direction that flatters both. Use probabilistic bias analysis as the primary sensitivity analysis; reserve Bayesian LCA (with modeled dependence, per STARD-BLCM) for a secondary analysis that includes at least one genuinely independent information channel (e.g., the EMS-side record).
6. **Report to STARD 2015 + RECORD (+ RECORD-PE for the medication channel), and deposit the phenotype PheKB/OHDSI-style** so it is citable and reusable as a reference standard.

The final section gives a step-by-step protocol you can adapt directly.

---

## 1. Phenotype construction

### 1.1 What has validated best at the encounter level

**Self-harm / suicide-attempt codes are the best-validated psychiatric channel in existence at the ED-encounter level.** The CDC surveillance definition (Hedegaard et al., *Natl Health Stat Rep* No. 108, 2018) — X71–X83; T36–T50/T51–T65/T71 with the intentional-self-harm intent character; T14.91; initial encounter — has repeated multi-site record-review validations:

| Validation | Setting | PPV |
|---|---|---|
| Gabella et al. 2022, *Inj Epidemiol* (3-state ED billing review) | MD / CO / MA | **89.8% / 91.9% / 97.3%** |
| Stewart et al. 2022, *JAMIA* (MHRN, 7 systems, blinded panel) | integrated-system EHR | **89.1%** of self-harm-coded events had documented intent |
| Hospital Pediatrics 2023 | pediatric inpatient | **0.88** overall; 0.94 primary-position |
| Kentucky adolescent ED 2021, *Inj Epidemiol* | single ED, n=207 | **88.9%** |

Sensitivity is the universal weakness: E-code/intent-code sensitivity runs 2–19% in claims (Swain systematic review, *IJE* 2019; Kim VA study Se 2.1%), ~53% in pediatric ED chart-review comparison, and codes miss ~29% of true suicide-related ED visits even in a well-coded system (Edgcomb, *JMIR Ment Health* 2023).

**Psychosis codes (F20–F29 + affective psychosis F30.2/F31.2/F31.5/F32.3/F33.3) validate well only in acute settings.** The Simon MHRN first-episode algorithm (chart review n=1,337; *Psychiatr Serv* 2017) and the 2024 three-system validation (*Schizophr Bull*, DOI 10.1093/schbul/sbae064; n=1,133) converge: PPV ~0.72–0.84 when the index code arises in ED/inpatient settings, collapsing to ~0.19 in general-medical outpatient settings. This setting gradient is the strongest published justification for an encounter-anchored definition.

**Category scaffolding:** use AHRQ CCSR (MBD body system) as the code-grouping backbone — MBD001 (schizophrenia spectrum/psychotic), MBD002/003 (depressive/bipolar), MBD012/MBD027 (suicidal ideation/attempt/self-harm). Note that CCSR itself maps neurocognitive disorders (F01–F05) *out* of MBD into the nervous-system chapter — precedent for your organic-etiology exclusion at the classification level. For pediatric encounters, CAMHD-CS (Zima 2020) is the standard grouping. The classic Larkin 2005 / Hazlett 2004 NHAMCS definitions (any-listed 290–319 + E950–E959) define the historical "psychiatric ED visit" denominator but are surveillance-grade, not validation-grade.

### 1.2 Non-code channels and their evidentiary status

| Channel | Precedent | Evidence |
|---|---|---|
| **ED disposition: psychiatric admission / transfer** | HCUP NEDS uniform disposition (no psych-specific transfer value — must be inferred as transfer + BH principal dx) | Face-valid; **no published Se/Sp/PPV validation of disposition fields — state as assumption** |
| **Involuntary hold** | Trivedi 2019 *Ann Emerg Med* (Alameda 5150s found via 4 ePCR fields: MPDS code, primary/secondary impression, narrative); Hedman 2016 50-state statute dataset | Hold case-mix: 51% psychiatric, 43% SUD-involved, **5.2% neither** → hold ≈95% "behavioral" but not specific for *primary psychiatric* etiology; **no formal validation of hold data quality — evidence gap** |
| **Antipsychotic administration** | Delirium phenotype using haloperidol administration as an OR-channel (JAMIA Open 2022); SAWS consensus phenotype combining labs + codes + monitoring orders (ATS 2022) | Administration-record accuracy is high (Part D vs MDS kappa 0.90) but drug→diagnosis inference is weak: antipsychotic-prescription PPV for SMI is only **0.35–0.62** (Marston 2014, drug-specific). **Scheduled-vs-PRN as etiologic discriminator is unpublished — a novel, defensible contribution if you validate it** |
| **Negative medical workup (labs/vitals)** | SMART Medical Clearance thresholds (glucose <60/>200 mg/dL, vitals, mental status; externally validated 2024, PMID 38229496); ACEP 2017 Level C (no routine labs); AAEP Task Force Parts I–II; yield studies (Janiak: labs changed disposition in 0.19%; Amin: UDS changed management in 0) | No published phenotype encodes it as an inclusion channel — **use as the "without acute medical etiology" arm, inverted into medical-instability exclusion flags** |
| **Organic-etiology exclusion codes** | F01–F09, G92/G93.4x encephalopathy, E86–E87, E03.5/E05.x, E16.2 | Delirium codes are specific (99.6–99.8%) but insensitive (**Se 24–46%**) — code-based exclusion alone removes only a quarter to half of organic cases; the labs/vitals channel is what makes the exclusion defensible |

### 1.3 Recommended architecture (assembled strictly from validated elements)

- **Definite:** (first-listed CCSR-MBD psychiatric code — MBD001–MBD012 family, or Hedegaard self-harm set — on the ED/hospital encounter) **AND** (≥1 corroborating non-code channel: psychiatric admission or transfer disposition, involuntary hold, or inpatient psychiatric unit admission) **AND** (no acute-medical-etiology flags: no F01–F09/encephalopathy/metabolic codes AND no medical-instability lab/vital flags).
- **Probable:** any-position psychiatric code (incl. R45.851) **AND** ≥1 supportive channel (scheduled non-PRN antipsychotic administration; psychiatric chief complaint; psychiatric consult) with negative medical workup, but lacking definite-tier corroboration.
- **Possible:** symptom-only codes (R44.x, R45.x), chief complaint only, or hold without any BH code.
- **Excluded / competing etiology:** medical-instability flags present, delirium/organic codes, intoxication-only presentation (per your study question, decide a priori whether primary SUD presentations count as cases, mixed, or excluded — the hold case-mix data show this is ~40% of the behavioral population and it is the single largest classification-policy decision in the phenotype).

Validate and report each tier's PPV separately (Sentinel broad/narrow convention), and report the definite+probable composite as the primary reference standard with possible-tier handling pre-specified (typically: adjudicate all sampled "possible" encounters; analyze primary with possible=non-case, sensitivity analysis with possible=case).

---

## 2. Chart review protocol design

### 2.1 Methodological anchors

The chart-review arm should be built to the **Gilbert 1996 eight criteria** (abstractor training; explicit case selection; variable definitions; standardized forms; dispute-resolution meetings; abstractor monitoring; blinding; IRR testing) as extended by **Kaji, Schriger & Green 2014** (*Ann Emerg Med* — a priori abstraction manual, pilot charts, blinding to hypothesis AND to index-test status, pre-specified kappa target, duplicate abstraction, explicit missing/ambiguous-data rules). Gearing 2006 is the psychiatric-specific methods citation (≥2 abstractors from the field, hypothesis blinding, instrument piloting).

### 2.2 Protocol parameters with published precedent

- **Reviewers:** two independent clinician reviewers per chart (emergency physicians and/or psychiatrists; eMERGE used "content experts," Sentinel used dual physician adjudicators), with a **third senior adjudicator for discordance** ("2+1"). C-CASA (Posner 2007) is the strongest psychiatric model: 3 of 9 blinded expert raters per event, decoy events included specifically to preserve blinding, median ICC 0.89, 85.7% unanimous / 13.8% two-of-three / 0.5% no agreement.
- **Blinding:** reviewers blinded to (i) the algorithm's classification and which channel triggered sampling, (ii) each other, (iii) the study hypothesis (they adjudicate the clinical construct, not "did the algorithm get it right"). Third adjudicator blinded to the first two verdicts. Because your sample is enriched, reviewers must not be told stratum membership.
- **Written case definition + adjudication manual:** define the target construct clinically ("at ED disposition, the primary driver of this encounter was an acute psychiatric condition, and no acute medical condition requiring treatment explained the presentation"), with explicit rules for the hard cases: intoxication-only, delirium vs psychosis, medical comorbidity present-but-incidental, malingering/social presentations, insufficient documentation (record as "unable to determine," report the rate — STARD item 15). Models to copy: **C-CASA** (categories + decision rules in-paper), **CHART-DEL/CHART-DEL-ICU** (published reusable abstraction instruments; original kappa 0.41 chart-vs-interviewer, ICU adaptation IRR kappa 0.90), the **Gabella 2022** multi-state self-harm review protocol, and the 2024 *Schizophr Bull* psychosis validation supplement.
- **Adjudication output:** 3-level ordinal (definite psychiatric-without-medical / uncertain / not) rather than binary — lets you analyze the reference standard's own gray zone and feeds the imperfect-reference sensitivity analyses.
- **Kappa thresholds:** Landis–Koch "substantial" (0.61–0.80) is the floor cited in most validations; McHugh 2012 argues ≥0.80 for clinical-grade decisions. Published validations achieved: Rhee sepsis κ=0.8; C-CASA ICC 0.89; CHART-DEL-ICU κ=0.90. **Pre-register: pilot until κ ≥ 0.75 (and ≥90–95% raw agreement) before production review; monitor on an overlap sample (e.g., 10% dual-review throughout, or every ~50 charts) with retraining triggered if κ drops below 0.6.** The *Ann Fam Med* 2011 IRR-methods paper (κ ≥ 0.75 or ≥95% agreement threshold; 5% re-abstraction at 3 time points; 4-part QI loop) is the operational template.
- **REDCap instrument** (Harris 2009/2019): coded fields only (no free-text determinations), branching logic, range/validation rules, required fields; capture the *evidence basis* for each determination (which note types, labs, med records reviewed) plus the final ordinal adjudication; pilot on 20–30 charts across all strata; version the data dictionary and publish it as a supplement (this is what makes your adjudication manual citable the way CHART-DEL is).

---

## 3. Sampling design for validation

### 3.1 Design logic

Review everything below assumes the two-phase (verification-biased-by-design) architecture: phase 1 = algorithm applied to all ~100,000 encounters; phase 2 = chart review of a **stratified random sample by algorithm result** (and sub-strata within negatives). Because sampling fractions are then known by design, the missing-at-random assumption of verification-bias correction holds **by construction**, and Begg–Greenes (1983) / inverse-probability-weighting (Alonzo & Pepe 2005 — algebraically identical here) recovers Se, Sp, NPV, and prevalence exactly:

```
Ŝe = (N₊·p̂₁) / (N₊·p̂₁ + N₋·p̂₀)          Ŝp = (N₋·(1−p̂₀)) / (N₋·(1−p̂₀) + N₊·(1−p̂₁))
π̂  = (N₊·p̂₁ + N₋·p̂₀) / N                  p̂₁ = PPV in verified positives; p̂₀ = 1−NPV in verified negatives
```

McNamee 2003's efficiency condition for two-phase designs (phase-1 instrument Se+Sp > ~1.6–1.7) is comfortably met by any plausible version of your algorithm.

### 3.2 Where the information lives

The delta-method variance of corrected Se is dominated by the term `(1−p₀)/p₀ / v₋` — i.e., by how precisely you pin down the **rare missed cases among the 85–90k algorithm-negatives**. Consequences:

- **Random negatives are nearly uninformative**: 600 random negatives give NPV ≈ 0.97 (0.957–0.983), which sounds fine but spans a 3-fold difference in annual missed cases. You need to *observe* ≥20–40 true false negatives for corrected Se to be stable (the few-false-negatives failure mode, *BMC Med Res Methodol* 2008).
- **Enrich the negative stratum**: partition algorithm-negatives into "psych-adjacent" (behavioral chief complaint or EMS impression without qualifying codes; R45.x/R44.x symptom codes; psychiatric consult; PRN-only antipsychotic; prior-year psychiatric history) vs "other," Neyman-allocate, and reweight by known sampling fractions. Worked example at your scale: 600 negatives split ~276/324 gives ~42% variance reduction on p₀ — 600 enriched charts ≈ 1,036 random charts. The MHRN missed-self-harm work (reviewing undetermined/accident-intent codes; Se rose 36.9%→44.8% when adjacent codes were added) is the published precedent for hunting false negatives where they concentrate.
- **Specificity takes care of itself**: corrected Sp draws its information mostly from false positives in the well-sampled positive stratum (±<0.01 with ~300 positives).

### 3.3 Sample size (formulas + worked numbers at π≈0.12)

- PPV precision (Wald n = z²p(1−p)/d²): PPV 0.80 ± 0.05 → **246 positives** (~275 after ~10% unabstractable inflation); ±0.04 → 385.
- Se precision: 0.85 ± 0.05 → **196 verified true cases**; via Buderer's prevalence adjustment a *random* design would need ~1,634 charts to net those cases — the argument for stratification in one line.
- If a reviewer must defend "Se lower bound ≥ 0.80" as an assurance claim, Flahault 2005 requires ~**624 cases** — use only if a regulatory-grade floor claim is needed.
- **Recommended budget: ~900–1,200 charts** — ~275–300 random algorithm-positives + ~600–900 enriched-and-Neyman-allocated negatives, run in two waves (see protocol, §8) with the second wave adaptively allocated (multiwave sampling literature; R package `optimall`). Expected precision: PPV ±0.045–0.05, Se ±0.05–0.06, Sp/NPV ±<0.01.
- Analysis: stratified Begg–Greenes/IPW point estimates; CIs by delta method or (preferably, given weighting) stratified bootstrap; R package `PVBcorrect` (Arifin & Yusof 2022 *Stat Med* tutorial) implements the estimator family.

What real validations did, for calibration: Sentinel/Mini-Sentinel typically reviewed 150–216 algorithm-positives (PPV-only — a recognized gap); PCORnet used 50 cases + 50 controls per site (too few negatives to estimate Se at 12% prevalence); eMERGE ~50–100 per site with PPV ≥90% targets. Your design, at ~1,000 charts with corrected Se/Sp, would be *more* rigorous than nearly all published phenotype validations — appropriate, since the phenotype must serve as a reference standard.

---

## 4. Imperfect reference standard methods

### 4.1 The core problem, stated honestly

Chart review is itself imperfect, and — critically — **its errors are correlated with the algorithm's errors**, because both read the same hospital documentation. A psychiatric presentation never documented (or documented only in the EMS narrative) is missed by both; erroneous carried-forward documentation fools both. Valenstein 1990 gives the direction of bias: independent reference errors bias measured Se/Sp *down*; **correlated errors inflate agreement and make the algorithm look spuriously good**.

### 4.2 Why naive LCA is not the fix

Hui–Walter (1980) two-test/two-population models and their Bayesian extensions (Joseph 1995; Branscum 2005) are identified only under **conditional independence** — exactly the assumption your design violates. Albert & Dodd 2004 showed that different dependence structures can fit equally well yet yield materially different Se/Sp; Pepe & Janes 2007 conclude the "latent class" is defined by the tests, not the disease, and caution against LCA as a mechanical fix; van Smeden 2014's systematic review found most applied LCAs never justify the CI assumption. If you use latent-class methods at all:

- include **a third, genuinely different information source** — the EMS ePCR side of your linked data is the natural candidate (EMS impression/narrative is generated before and independently of the hospital chart), and patient-level psychiatric history or regional psychiatric-registry data are alternatives;
- model conditional dependence explicitly (Dendukuri & Joseph 2001 covariance terms; Qu–Tan–Kutner random effects) and fit **multiple dependence structures as sensitivity analyses**;
- use informative priors from §5 (elicited into Betas via `PriorGen::findbeta`);
- report per **STARD-BLCM** (Kostoulas 2017).

Software: `runjags::template_huiwalter()` (auto-generates multi-test/multi-population Hui–Walter JAGS models with optional covariance terms); `randomLCA` (Qu-type random-effects LCA — the Albert–Dodd sensitivity-analysis workhorse); Stan via Gelman & Carpenter 2020 (*JRSS-C*) with the marginalized mixture and Se+Sp>1 constraint (full repo: bob-carpenter.github.io/diagnostic-testing); PyMC marginalized-mixture examples. Psychiatric precedents: Laliberté 2015 (Bayesian LCM for schizophrenia prevalence in Quebec admin data), Hubbard 2019 (*Stat Med* Bayesian latent phenotype model for EHR), Pence 2009 (psychiatric reference standards as imperfect, with Monte-Carlo correction).

### 4.3 The recommended primary approach: probabilistic bias analysis

Treat the design-based Begg–Greenes estimates as primary, then quantify how much an imperfect reference could move them:

1. Elicit plausible ranges for chart-review Se/Sp against "truth" (from §2's dual-review agreement data, the C-CASA/CHART-DEL analogues, and your own third-adjudicator overturn rates).
2. Propagate via Staquet 1981 closed-form correction (if treating errors as independent) and via `episensr::probsens()` Monte Carlo (drawing reference Se/Sp from Beta distributions; model *correlated* errors with the NORTA-correlation option since episensr 2.0).
3. Report corrected Se/Sp as intervals under stated dependence scenarios (none / moderate positive / strong positive), per the Lash–Fox–MacLehose good-practice guidance (*IJE* 2014).

This is transparent, reviewer-friendly, and does not smuggle in unverifiable identifying assumptions.

---

## 5. Reported operating characteristics as priors

Full extraction tables in `research-notes/05-published-operating-characteristics.md`. The parameters you will actually use:

| Parameter | Prior evidence | Suggested Beta prior (rationale) |
|---|---|---|
| PPV, psychosis codes in ED/acute setting | Simon 2017: 84% (young, ED/inpatient); SchizBull 2024: 0.72–0.83 across 3 systems (n=1,133) | Beta(≈80, ≈20) — mean 0.80, informative; use stratum-specific (age × setting) if feasible |
| PPV, self-harm codes (ED) | Gabella 2022: 0.90–0.97 (3 states); Stewart 2022: 0.89; Hosp Pediatr 2023: 0.88 | Beta(≈90, ≈10) |
| Se, self-harm codes | Swain 2019 review: 2–19% (claims); pediatric ED 53%; Edgcomb 71% (miss 29%) | wide, left-shifted: e.g., Beta(5, 5) truncated or Beta(≈8, ≈8) on 0.2–0.8 — **do not use a tight Se prior** |
| PPV, SI code R45.851 | Swain: 43–88% (adolescents); pediatric ED overall suicidality PPV 86.9% | Beta(≈13, ≈5) — mean ~0.72, wide |
| PPV, SMI composite codes, US EHR/claims | Davis 2016 review median 76%; Kurdyak combined algorithm PPV 67.4% (Se 91.6%, Sp 61.3%); VA PTSD 78–97% by stringency; Castro bipolar 0.79–0.85 | Beta(≈30, ≈10) |
| PPV, registry-grade (do NOT transport to US claims) | Uggerby Danish F20: 97.5%; Sellgren ≥2-code bipolar: 0.92 | anchor for "ceiling," not for your setting |
| Antipsychotic → SMI inference | Marston 2014: 0.35–0.62 drug-specific | Beta(≈6, ≈6) — deliberately weak; scheduled-vs-PRN discriminator is unvalidated |
| Involuntary hold → psychiatric/SUD case | hold case-mix study: ~95% psych/SUD, ~5% neither | Beta(≈19, ≈1) for "behavioral," much weaker for "primary psychiatric" |
| ED disposition fields, hold-record quality | **no published validation** | explicit assumption: e.g., Beta mean 0.8, wide (state as such) |
| Chart-review reference Se/Sp (for §4.3) | C-CASA ICC 0.89; CHART-DEL κ 0.41–0.90 range; your own pilot κ | elicit from pilot dual-review data |

Conversion conventions (Lash & Fox): reported x/n → Beta(x+1, n−x+1); point estimate + CI only → moment-match mean/variance with variance = (CI width/3.92)². Three structural rules from the extraction: (i) **Se priors must be far wider and left-shifted than Sp priors** — psychiatric codes are consistently specific and insensitive; (ii) **stratify priors by setting** (the 0.19–0.84 PPV span within one study is larger than the between-study span); (iii) **split priors at the Oct 2015 ICD-9→10 boundary** if any historical data cross it (Stewart 2017 transition artifact).

---

## 6. Reporting standards

**STARD 2015** applies nearly item-for-item (the phenotype is the index test; adjudicated chart review is the reference standard). The items downstream users need most — and that audits show are worst-reported — are 10a/10b (full replicable specification of both algorithm and review protocol), 11 (rationale for the reference standard), 12 (pre-specified tier cutoffs), 13a/b (bidirectional blinding), 15 (indeterminates), 18 (sample-size determination per stratum), 19 (flow diagram: source population → linked → algorithm-classified → sampled → adjudicated), 23 (the actual weighted and unweighted 2×2 counts), 24 (CIs on everything).

**RECORD** adds the routinely-collected-data items: 6.1 (population-selection codes/algorithms in detail), **6.2** (validation methods and results reported in full — the item that makes your paper citable infrastructure), **6.3** (linkage flow diagram with N at each stage — note: 6.3, not 12.3), 7.1 (complete code lists in supplement, never "available on request"), 12.2–12.3 (data cleaning; linkage methods and linkage-quality evaluation), 19.1 (limitations of data not collected for research). **RECORD-PE** 7.1.a–c apply to the antipsychotic channel (how the exposure definition was developed; source — orders vs MAR vs dispensing; time windows).

**eMERGE/PheKB portability conventions:** publish (i) narrative logic + flowchart + pseudocode; (ii) versioned value sets — ICD-10-CM lists, RxNorm antipsychotic list flagged scheduled-vs-PRN, LOINC lab list with thresholds (Mo 2015 desiderata, esp. #7 value-set reuse); (iii) data-provenance notes (Newton lesson #8: specify whether medication data are orders, administrations, or dispensings — for you, MAR administrations); (iv) per-site/per-tier PPV alongside the definition. Deposit in PheKB or the OHDSI Phenotype Library (which now expects operating-characteristic summaries with submissions); SUPREME-DM's channel-provenance reporting (% of cases first identified by each channel) is a convention worth copying for your multi-channel phenotype. Use **TRIPOD only if** you later convert the phenotype to a trained probabilistic model; the rule-based validation is STARD territory. Kaji–Schriger–Green govern reporting of the chart-review arm (per-variable kappas).

---

## 7. Prehospital-specific gaps and pitfalls

### 7.1 What exists

- **The closest analogue to your whole study** is Martin-Gill/Ramgopal 2024 (*Prehosp Emerg Care*): 35,833 pediatric transports in the 2021 ESO Data Collaborative with linked hospital diagnoses; EMS impression vs hospital diagnosis concordance 64.8%, κ=0.59; psychiatric/behavioral + SUD agreement 73.9%. It used raw hospital diagnosis groupings — **no validated phenotype as reference standard**, which is precisely the gap your study fills.
- Prehospital screen-vs-hospital-phenotype designs are established in stroke (CPSS Se 66%/Sp 87%; LAPSS Se 91%/Sp 97%) and sepsis (PRESS Se 86%/Sp 47%) — your study is the behavioral-health member of this family, with the added rigor of a *validated* reference phenotype.
- Behavioral-health EMS epidemiology: 7.3% of national EMS activations carry a behavioral-health impression (Rivard 2022, NEMSIS), with 47.9% dispatched under non-behavioral complaints — the impression–dispatch mismatch that motivates your accuracy question. EMS-vs-hospital diagnosis agreement benchmarks: 58% overall (κ=0.42); mental/drug-related category ~71%.
- Linkage validation precedents: Newgard's probabilistic-linkage lineage (2006–2018; the 2018 *Acad Emerg Med* validation achieved 87.3% any-match, linkage Se 99.9%/Sp 95.7%, but only 59.7% index-visit match); CARES–Medicare probabilistic linkage (47.6% match); Kentucky stroke deterministic-vs-probabilistic comparison (73.0% vs 79.2% matched; **IPW for linkage selection moved effect estimates <1%** — the reassuring precedent for your design); UK deterministic ambulance–ED linkage (81% overall, 50–94% by site, failure mode = inconsistent recording of event identifiers, the direct analogue of ePCR-ID/CSN mismatches).

### 7.2 The three pitfalls, and their published handling

1. **Linkage failure as differential misclassification.** Unlinked encounters have no hospital data → algorithm-negative by absence → if behavioral presentations link worse (registration friction with agitated patients, alias registrations, psychiatric-receiving diversion), Se is differentially underestimated and the downstream EMS-accuracy estimates biased. Handling (Harron 2017 *IJE*; GUILD; Bohensky 2010): (i) quantify linkage on a gold-standard subset; (ii) **compare linked vs unlinked encounter characteristics** — especially EMS impression category — and report it (RECORD 6.3 flow diagram); (iii) estimate linkage propensity and apply IPW as a sensitivity analysis (the Kentucky stroke template); (iv) treat "unlinked" as its own category in the flow diagram, never silently as "non-case."
2. **Out-of-system care / non-participating destinations.** Transports to facilities outside your EHR footprint (notably freestanding psychiatric receiving facilities, which are *systematically* behavioral) truncate the denominator differentially. Quantify per-destination transport counts from the ePCR side (which you have for all transports); restrict the primary analysis to in-network destinations with an explicit generalizability statement; consider HIE lookup for a sample of out-of-network transports to bound the bias.
3. **Refusals and non-transports** have no hospital outcome by definition (Knight/Dean 2003: ~20% of refusals had an ED visit within 7 days). Your phenotype is transport-anchored; say so, and define the target population as *transported* encounters.

---

## 8. Synthesized step-by-step validation protocol

### Phase 0 — Governance and pre-specification (months 0–2)

1. IRB protocol + waiver of consent for records review; data-use agreements covering ePCR–EHR linkage.
2. **Pre-register the validation** (OSF or ClinicalTrials.gov-style protocol deposit): phenotype logic v1.0, tier definitions, code lists (versioned value sets), sampling plan, precision targets, kappa thresholds, analysis plan including Begg–Greenes estimator, bias analyses, and the possible-tier handling rule. This converts every later reviewer question into "as pre-specified."
3. Write the chart-review case definition + adjudication manual (model: C-CASA decision rules + CHART-DEL instrument format + Gabella multi-site protocol). Explicit rules for intoxication-only, delirium-vs-psychosis, incidental medical comorbidity, insufficient documentation.

### Phase 1 — Cohort assembly and linkage audit (months 1–3)

4. Freeze one year of transports (~100,000). Deterministic linkage (ePCR ID → CSN/MRN); record per-step match counts for the RECORD 6.3 flow diagram.
5. **Linkage quality audit:** manual verification of ~200 random claimed links (true-match rate) + ~200 random non-links (missed-match rate, using name/DOB/time-window review); compare linked vs unlinked on EMS impression, destination, age, sex, acuity. If behavioral impressions link differentially, plan IPW sensitivity analysis.
6. Enumerate out-of-network destinations from the ePCR side; define the analyzable population.

### Phase 2 — Phenotype implementation (months 2–4)

7. Implement the tiered algorithm (§1.3) as versioned, executable code; verify channel availability and completeness (MAR scheduled/PRN flag fidelity; hold-record capture; lab coverage). Run on the frozen cohort; output per-encounter tier + per-channel provenance (SUPREME-DM convention).
8. Face-validity checks: overall flagged fraction vs the expected 10–15%; seasonal/site patterns; channel overlap matrix.

### Phase 3 — Chart review build and calibration (months 3–5)

9. Build the REDCap instrument (coded fields, branching, validation rules; ordinal outcome: definite / uncertain / not; evidence-basis fields). Pilot on 25–30 charts spanning all strata.
10. Train reviewers (≥2 clinicians + 1 senior adjudicator) on the manual; **calibration rounds until κ ≥ 0.75 and raw agreement ≥ 90%** on training sets of ~20 charts; document all training materials (they become the citable supplement).

### Phase 4 — Sampled adjudication (months 5–10)

11. **Wave 1 (~500 charts):** 150 random algorithm-positives (spread across tiers) + 350 negatives Neyman-allocated across enriched sub-strata (psych-adjacent vs other; initial allocation from pilot p₀ guesses). All charts double-reviewed, blinded (to algorithm result, stratum, and co-reviewer); third-adjudicator tiebreak; ongoing IRR on the full double-review set with drift monitoring.
12. Interim estimation (stratified Begg–Greenes + bootstrap): update p₀ estimates per sub-stratum; check the ≥20–40 observed-false-negatives condition.
13. **Wave 2 (~400–700 charts):** re-optimize allocation (`optimall`-style) to hit PPV ±0.05 and Se ±0.06; top up positives to ~275–300 total and negatives to ~600–900 total. Stop when precision targets met (adaptive multiwave convention).

### Phase 5 — Analysis (months 9–12)

14. Primary: per-tier PPV (Wilson CIs); corrected Se, Sp, NPV, prevalence via stratified Begg–Greenes/IPW with design weights; stratified bootstrap CIs; report weighted AND unweighted 2×2 (STARD 23).
15. Secondary/sensitivity: (a) possible-tier reclassification; (b) probabilistic bias analysis for imperfect chart review (`episensr::probsens`, Beta priors from §5, correlated-error scenarios); (c) optional Bayesian latent-class analysis adding the EMS-side channel as a third test, with Dendukuri–Joseph dependence terms, priors via `PriorGen`, reported per STARD-BLCM; (d) linkage-IPW re-analysis; (e) subgroup Se/Sp (age, sex, race/ethnicity, SUD-involvement, hospital site) — equity reporting matters for behavioral phenotypes.
16. Pre-specified acceptance criteria for reference-standard use, e.g.: definite+probable PPV ≥ 0.85 (lower CI ≥ 0.80), corrected Se ≥ 0.75, chart-review κ ≥ 0.75 maintained. If unmet: one pre-specified algorithm revision + wave-3 re-validation on fresh charts (never re-validate on the charts that drove the revision — eMERGE iterate-then-revalidate convention).

### Phase 6 — Reporting and deposition (months 12–15)

17. Manuscript to STARD 2015 + RECORD (+RECORD-PE items for the medication channel); both checklists as supplements; flow diagram covering linkage AND validation sampling; adjudication manual + REDCap data dictionary + full value sets as supplements.
18. Deposit the phenotype (PheKB or OHDSI Phenotype Library) with versioned value sets, pseudocode/flowchart, per-tier operating characteristics, and channel-provenance table.
19. Only then: run the EMS clinician classification-accuracy study against the validated phenotype, carrying the phenotype's error rates into that study's analysis as quantitative bias parameters (the §5 Beta priors now come from *your own* validation).

### Budget reality check

~900–1,200 charts at 20–40 min/chart double-reviewed ≈ 700–1,400 reviewer-hours plus adjudication — comparable to a single Sentinel HOI validation and larger than most eMERGE site validations, which is defensible given the phenotype's role as a reference standard for a diagnostic-accuracy study.

---

## Key methodological references (selection)

Full per-section bibliographies with URLs/PMIDs are in `research-notes/01–07`. The load-bearing citations: Hedegaard 2018 (self-harm surveillance definition); Gabella 2022, Stewart 2022 (encounter-level self-harm PPV); Simon 2017 + Schizophr Bull 2024 (psychosis PPV by setting); Castro 2015 (tiered psychiatric phenotype); Swerdel 2019/2022 (acute-vs-chronic phenotype evaluation); ACEP 2017 + AAEP Task Force I–II + SMART form (medical clearance); Gilbert 1996 + Kaji 2014 (chart review); Posner 2007 C-CASA (psychiatric adjudication); Begg & Greenes 1983, McNamee 2002/2003, Alonzo & Pepe 2005, Arifin 2022 (verification-bias design/correction); Buderer 1996, Flahault 2005, Hajian-Tilaki 2014 (sample size); Hui & Walter 1980, Dendukuri & Joseph 2001, Albert & Dodd 2004, Pepe & Janes 2007, Kostoulas 2017 STARD-BLCM (imperfect reference); Lash/Fox/MacLehose QBA + episensr (bias analysis); Davis 2016, Swain 2019, Kurdyak 2015, Marston 2014 (priors); Bossuyt 2015 STARD, Benchimol 2015 RECORD, Mo 2015, Kirby 2016 PheKB (reporting/portability); Newgard 2006–2018, Bohensky 2010, Harron 2017, GUILD 2018, McLouth/Goldstein 2025, Martin-Gill/Ramgopal 2024 (EMS linkage).
