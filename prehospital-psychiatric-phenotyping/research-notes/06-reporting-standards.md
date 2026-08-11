# Research Notes — Section 6: Reporting Standards & Phenotype Portability Conventions

> Raw findings from structured literature research (2026-08-11). Items marked (*) are standard
> checklist text not independently re-verified this session — spot-check wording against linked PDFs.

## 1. STARD 2015 applied to a phenotype-validation study

**Framing.** A phenotype-validation study *is* a diagnostic-accuracy study: computable phenotype = index test; chart review/adjudication = reference standard. STARD 2015 (30 items) maps almost item-for-item. Same position taken by STARD-AI (Nat Med 2025).

**Citation:** Bossuyt PM, Reitsma JB, Bruns DE, et al. "STARD 2015: an updated list of essential items for reporting diagnostic accuracy studies." *BMJ* 2015;351:h5527. PMID 26511519. Checklist: https://www.equator-network.org/wp-content/uploads/2015/03/STARD-2015-checklist.pdf. E&E: Cohen JF et al., *BMJ Open* 2016;6:e012799. PMID 28137831.

**Items most relevant** (phenotype interpretation in italics):

| Item | Text (abbrev.) | Phenotype mapping |
|---|---|---|
| 1 | Identify as diagnostic-accuracy study | *State Se/Sp/PPV/NPV validation in title/abstract* |
| 5* | Prospective vs retrospective | *Retrospective EHR — say so* |
| 6–9* | Eligibility; setting/dates; sampling | *Source population, EHR system, window; how validation sample drawn (stratified by algorithm result?)* |
| **10a** | Index test detail sufficient for replication | *Full algorithm: logic, code lists, thresholds, software versions* |
| **10b** | Reference standard detail | *Chart-review protocol, abstraction form, adjudication rules, reviewer qualifications* |
| **11** | Rationale for reference standard choice | *Why chart review vs registry vs SCID* |
| **12a/b** | Positivity cut-offs / categories, pre-specified vs exploratory | *Definite/probable/possible tiers of both algorithm and review* |
| **13a/b** | Blinding of index-test performers to reference results and vice versa | *Reviewers blinded to algorithm output; algorithm run without adjudication access* |
| 14* | Methods for accuracy estimation | |
| **15** | Handling indeterminate results | *"Insufficient documentation" charts, reviewer disagreements* |
| 16* | Missing data handling | |
| 17* | Variability analyses (subgroups/sites) | *Cross-site heterogeneity* |
| 18* | Intended sample size and determination | *Charts per stratum; precision targets* |
| **19** | Participant flow **diagram** | *Source pop → algorithm-flagged → sampled → adjudicated 2×2* |
| 20–21* | Baseline characteristics; case severity spectrum, alternative dx in non-cases | *Spectrum matters for portability* |
| 22* | Time interval index↔reference | *State look-back windows* |
| 23* | **Cross-tabulation** (actual 2×2) | *Report counts, not just derived stats* |
| 24* | Accuracy estimates **with 95% CIs** | *Frequently omitted in phenotype papers* |
| 26–27* | Limitations; intended use | *Transportability to downstream diagnostic-accuracy study* |
| 28–30* | Registration, protocol, funding | |

Worst-reported per adherence audits (Insights into Imaging 2023): 10a/10b, 13a/b, 15, 19, 23, 24 — exactly the items downstream users need.

## 2. RECORD and RECORD-PE

**Citation:** Benchimol EI, Smeeth L, Guttmann A, et al. *PLOS Med* 2015;12(10):e1001885. PMID 26440803. Checklist: http://www.record-statement.org/Files/checklist/RECORD%20Checklist.pdf

13-item extension of STROBE. Key items (verbatim where verified):
- **1.1–1.3***: name database(s); geographic region and timeframe; state if databases linked.
- **6.1:** "The methods of study population selection (such as codes or algorithms used to identify subjects) should be listed in detail..."
- **6.2:** "Any validation studies of the codes or algorithms used to select the population should be referenced. If validation was conducted for this study and not published elsewhere, detailed methods and results should be provided." — *the item that makes a phenotype-validation paper citable infrastructure.*
- **6.3:** "If the study involved linkage of databases, consider use of a flow diagram... including the number of individuals with linked data at each stage." — **NOTE: linkage flow diagram is item 6.3, not 12.3.** Overall study-population flow diagram is 13.1.
- **7.1:** "A complete list of codes and algorithms used to classify exposures, outcomes, confounders, and effect modifiers should be provided..." — *full code lists in supplement, not "available on request."*
- **12.1***: access to database population. **12.2:** data cleaning methods. **12.3:** "State whether the study included person-level, institutional-level, or other data linkage across two or more databases. The methods of linkage and methods of linkage quality evaluation should be provided."
- **13.1:** describe selection of persons in detail incl. filtering by data quality/availability/linkage (text and/or flow diagram).
- **19.1:** discuss implications of using data not created for research — misclassification, unmeasured confounding, missing data.
- **22.1***: how to access protocol, raw data, or **programming code**.

**RECORD-PE:** Langan SM, Schmidt SAJ, Wing K, et al. *BMJ* 2018;363:k3532. PMID 30429167. 15 items. Relevant to medication-based phenotype criteria: **7.1.a** how drug exposure definition was developed; **7.1.b** data sources for drug exposure; **7.1.c** exposure time windows with rationale. Relevant whenever the phenotype includes medication channels (RxNorm/ATC lists).

## 3. eMERGE / PheKB portability conventions

- **Kho AN, et al.** *Sci Transl Med* 2011;3(79):79re1. Five phenotypes across five EMR systems; **PPV 73–98%, NPV 98–100%**; established primary-site development → secondary-site implementation with local re-validation.
- **Newton KM, et al.** *JAMIA* 2013;20(e1):e147–54. 13 phenotypes; ten lessons: (1) multisite validation improves accuracy; (2) define validation targets carefully; (3) specify time frames; (4) define relevant period/value for repeated measures; (5) plan for migration/fragmented data; (6) define review scope; (7) care combining EMR + research data; (8) specify medication data provenance (claims vs dispensing vs prescription); (9) iterate development↔validation; (10) content-expert/structured chart review yields accurate results. Convention: report **PPV per site** (target ≥95% for genomics), reviewer counts, case/control validation separately.
- **Mo H, et al. "Desiderata for computable representations of electronic health records-driven phenotype algorithms."** *JAMIA* 2015;22(6):1220–30. PMID 26342218. 10 desiderata: (1) structure data queryable; (2) common data model w/ site customization; (3) human-readable AND computable; (4) set operations/relational algebra; (5) structured rules; (6) temporal relations; (7) standardized terminologies + **value-set reuse**; (8) text search/NLP representations; (9) external software interfaces; (10) backward compatibility. → Publish logic + versioned code lists (ICD/SNOMED, RxNorm, LOINC) as reusable value sets.
- **Rasmussen LV, et al.** *J Biomed Inform* 2014;51:280–6. PMID 24960203. 21 design patterns from 24 eMERGE algorithms. Related: PhEMA (CQL/FHIR executable representations); JAMIA 2018;25(11):1540 portability case study.
- **Kirby JC, et al. "PheKB: a catalog and workflow for creating electronic phenotype algorithms for transportability."** *JAMIA* 2016;23(6):1046–52. PheKB workflow: feasibility, **versioning**, standardized data elements, validation checks, dissemination. Submission conventions: metadata (data modalities: ICD, CPT, labs, meds, NLP), algorithm description with narrative logic, **flowchart, pseudocode, code/value lists**, per-site **implementation records with PPV**. Audit (medRxiv 2022.07.10.22277390): ~2/3 of PheKB definitions provide narrative + flowchart, only ~1/3 pseudocode.

## 4. Methods-section anatomy of exemplar validation papers

**(a) Rhee C, et al. JAMA 2017;318(13):1241–9** (sepsis): (1) Data sources — 409 hospitals, 7.8M hospitalizations; (2) Objective definition — presumed infection (blood culture + ≥4 d antibiotics) AND organ dysfunction, fully parameterized; (3) Validation substudy — >500 record reviews vs Sepsis-3: **Se 69.7% (52.9–92.0) vs claims 32.3%; PPV 70.4% (64.0–76.8) vs 75.2%**; (4) Application to trends; (5) Sensitivity analyses of definition variants. Swedish replication: Valik JK, BMJ Open 2020 — stratified random 1,000 admissions; Se 0.887, Sp 0.985, PPV 0.881, NPV 0.986.

**(b) SUPREME-DM (Nichols GA, et al. Prev Chronic Dis 2012;9:E110)**: (1) 11 systems, VDW common data model; (2) multi-channel algorithm — inpatient dx OR ≥2 outpatient dx OR antihyperglycemic dispensing OR qualifying lab; (3) enrollment requirements; (4) **provenance reporting** — % of incident cases first identified per component (9.9% inpatient dx, 22.6% outpatient dx, 20.7% pharmacy, 46.8% labs) — much-imitated transparency convention; (5) cross-site prevalence benchmarking as face validity.

**(c) Castro VM, et al. Am J Psychiatry 2015;172(4):363–72** (bipolar): (1) Partners EHR, 4.6M patients; (2) candidate algorithms of increasing complexity (billing-only → NLP); (3) reference = direct **SCID interviews of 190 participants** (stronger than chart review — STARD item 11 rationale); (4) PPV per algorithm for cases and controls + feature-level accuracy; (5) downstream genetic validation (Transl Psychiatry 2018).

**(d) Delirium ICD validation (PLOS ONE 2024;19(5):e0302888)**: 3,881 random internal-medicine admissions; ICD-10-CA codes vs validated CHART-DEL-lineage instrument; full 2×2 with CIs — **Se 24.1% (21.5–26.8), Sp 99.8%, PPV 97.6%, NPV 79.2%**; misclassification-predictor analysis.

**Common skeleton:** Data source & population → algorithm specification (code lists, thresholds, temporal logic) → validation sampling frame (random/stratified; verification design stated) → reference-standard procedure (instrument, reviewers, blinding, adjudication, IRR) → statistical analysis (measures, CI method, subgroups) → explicit 2×2 counts.

## 5. TRIPOD, DECIDE-AI, chart-review standards

- **TRIPOD** (Collins 2015; TRIPOD+AI BMJ 2024;385:e078378) — for multivariable prediction models. Rule-based phenotype vs reference = **STARD, not TRIPOD**. TRIPOD+AI relevant only if phenotype is a trained probabilistic model.
- **DECIDE-AI** (Vasey, Nat Med 2022) — live clinical deployment only. **STARD-AI** (Nat Med 2025) if index phenotype is AI-based.
- **Kaji AH, Schriger D, Green S.** *Ann Emerg Med* 2014;64(3):292–8 — operative checklist for the adjudication component: abstractor training, written case definitions/forms, blinding to hypothesis and index-test result, dual independent abstraction of a sample with **kappa reported per variable**, missing-data rules, abstractor monitoring.
- **Ehrenstein V et al. "Validation of algorithms in studies based on routinely collected health data: general principles."** *Am J Epidemiol* 2024;193(11):1612–24. PMID 38754870 — terminology, prioritization of accuracy measures by variable role, sampling designs, portability ("validity is judged in the context of a data source").
- DEVELOP-RCD guidance (Mil Med Res 2024, PMC11302358). Single-reviewer validation economy: J Biomed Inform 2016.

## 6. FAIR principles and phenotype deposition venues

- **Chapman M, et al. "Desiderata for the development of next-generation electronic health record phenotype libraries."** *GigaScience* 2021;10(9):giab059. PMID 34508578. 14 desiderata across authoring, refining/logging, implementation, validation, sharing — built around FAIR.
- **HDR UK Phenotype Library** (phenotypes.healthdatagateway.org; CALIBER/Denaxas lineage): Thayer D, et al. *JAMIA Open* 2024;7(2):ooae049 — versioned code lists, provenance, API.
- **OpenCodelists / OpenSAFELY** (opencodelists.org) — versioned SNOMED/dm+d/ICD codelists with permalinks + version hashes.
- **OHDSI**: ATLAS cohort definitions on OMOP CDM; **OHDSI Phenotype Library** with explicit submission requirements incl. PheValuator operating-characteristic summaries and open peer review — most formalized "validation metadata travels with the definition."
- **PheKB** — deposit venue for eMERGE-style algorithms with per-site PPV records.

**Practical FAIR convention:** deposit versioned code lists with a resolvable identifier; cite it in the paper (satisfies RECORD 7.1 + 22.1 and Mo desideratum 7); publish logic as flowchart + pseudocode or executable form; record per-site accuracy alongside the definition.
