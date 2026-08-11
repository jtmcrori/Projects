# Research Notes — Section 2: Chart Review / Gold-Standard Adjudication Protocol Design

> Raw findings from structured literature research (2026-08-11). Numeric details drawn from
> indexed abstracts/summaries; spot-verify against primary text before quoting in a manuscript.

## Q1. Canonical methodology papers on retrospective chart review quality

### Gilbert, Lowenstein, Koziol-McLain, Barta & Steiner (1996) — the foundational "8 criteria" paper
- **Citation:** Gilbert EH, Lowenstein SR, Koziol-McLain J, Barta DC, Steiner J. "Chart reviews in emergency medicine research: Where are the methods?" *Ann Emerg Med.* 1996;27(3):305–308. PMID 8599488. DOI 10.1016/S0196-0644(96)70264-0.
- **Study design:** Reviewed original research articles in 3 EM journals, Jan 1989–Dec 1993; 244/986 (25%) relied on chart review. A 15% random sample was re-assessed by a second investigator (high interrater agreement across all 8 criteria).
- **The 8 methodologic criteria (the canonical checklist):**
  1. Abstractors **trained** before data collection
  2. Explicit **case selection** criteria
  3. Clear **definition of variables**
  4. Use of **standardized abstraction forms**
  5. **Meetings** with abstractors to resolve disputes / monitor
  6. **Monitoring** of abstractor performance
  7. **Blinding** of abstractors (to hypothesis and/or study aims)
  8. **Testing/mention of interrater reliability**
- **Baseline compliance rates found:** inclusion criteria described 98%; variables defined 73%; abstractor training mentioned **18%**; standardized abstraction forms **11%**; periodic monitoring of abstractors **4%**; blinding to hypothesis **3%**; IRR mentioned **5%**; IRR tested statistically **0.4%**.
- URL: https://pubmed.ncbi.nlm.nih.gov/8599488/

### Kaji, Schriger & Green (2014) — "Looking through the retrospectoscope"
- **Citation:** Kaji AH, Schriger D, Green S. "Looking through the retrospectoscope: Reducing bias in emergency medicine chart review studies." *Ann Emerg Med.* 2014;64(3):292–298. PMID 24746846. DOI 10.1016/j.annemergmed.2014.03.025.
- Extends Gilbert with a bias-reduction framework: a priori variable definitions and abstraction manual; abstractor training with pilot/practice charts; **blinding abstractors to the study hypothesis and to the exposure/outcome status**; ongoing IRR monitoring with a pre-specified kappa target; independent duplicate abstraction on a sample; explicit rules for handling missing/ambiguous data; transparent reporting.
- URL: https://pubmed.ncbi.nlm.nih.gov/24746846/

### Worster & Haines (2004) — Medical Record Review (MRR) statistics/standards
- **Citation:** Worster A, Haines T. "Advanced statistics: Understanding medical record review (MRR) studies." *Acad Emerg Med.* 2004;11(2):187–192. DOI 10.1111/j.1553-2712.2004.tb01433.x.
- MRR ≈ 25% of published EM studies; no reporting standards existed. Emphasizes reporting of kappa/IRR, sampling, and abstractor blinding.

### Vassar & Holzmann (2013)
- **Citation:** Vassar M, Holzmann M. "The retrospective chart review: important methodological considerations." *J Educ Eval Health Prof.* 2013;10:12. PMID 24324853. DOI 10.3352/jeehp.2013.10.12.
- Consolidates Gilbert/Worster criteria: define variables and abstraction rules, train abstractors, pilot-test the form, sample appropriately, monitor IRR with kappa, blind abstractors, address ethics/IRB.

### Gearing, Mian, Barber & Ickowicz (2006) — psychiatric chart review methodology
- **Citation:** Gearing RE, Mian IA, Barber J, Ickowicz A. "A methodology for conducting retrospective chart review research in child and adolescent psychiatry." *J Can Acad Child Adolesc Psychiatry.* 2006;15(3):126–134. PMID 18392182.
- **Nine-step method.** Key operational recommendations: **minimum two abstractors drawn from the field of study**; abstractors **blind to the study hypothesis**; **pilot the abstraction instrument** before full data collection; standardized abstraction form; monitor interrater reliability. Most-cited psychiatric-specific chart review methodology paper.
- URL: https://pubmed.ncbi.nlm.nih.gov/18392182/

## Q2. Published phenotype/case-definition validations with detailed adjudication

### eMERGE network phenotype validation — Newton et al. (2013)
- **Citation:** Newton KM, Peissig PL, Kho AN, et al. "Validation of electronic medical record-based phenotyping algorithms: results and lessons learned from the eMERGE network." *J Am Med Inform Assoc.* 2013;20(e1):e147–e154. PMID 23531748. DOI 10.1136/amiajnl-2012-000896.
- 13 EMR-derived phenotype algorithms validated across Group Health, Marshfield, Mayo, Northwestern, Vanderbilt. Validation via manual record review to confirm variables and estimate PPV.
- **Operational eMERGE norm:** "at least 2 people review the charts and review at least a few of the same charts in the beginning to ensure inter-rater reliability, while a more senior person adjudicates any differences" — double review on an overlap sample + senior-reviewer tiebreak. Random sample of algorithm-identified subjects, ≥1 clinical expert per chart, PPV as the primary metric.
- URL: https://academic.oup.com/jamia/article/20/e1/e147/2909179 ; algorithms at https://phekb.org

### Sepsis — Rhee et al. (2016)
- **Citation:** Rhee C, Kadri S, Huang SS, et al. "Objective Sepsis Surveillance Using Electronic Clinical Data." *Infect Control Hosp Epidemiol.* 2016;37(2):163–171. PMC4743875.
- Surveillance definitions applied to all MGH + Brigham hospitalizations 2003–2012, then manual chart review to adjudicate. **Interrater agreement between the 2 chart reviewers: kappa = 0.8.** Discrepant cases examined post hoc. Lineage feeds the CDC **Adult Sepsis Event** definition.

### Delirium — CHART-DEL family (posted instrument)
- **Original CHART-DEL:** Inouye SK, Leo-Summers L, Zhang Y, Bogardus ST Jr, Leslie DL, Agostini JV. "A chart-based method for identification of delirium: validation compared with interviewer ratings using the Confusion Assessment Method." *J Am Geriatr Soc.* 2005;53(2):312–318. PMID 15673358. N=919 hospitalized elders. Chart vs interviewer: **sensitivity 74%, specificity 83%, overall agreement 82%, kappa = 0.41.**
- **CHART-DEL-ICU:** Krewulak KD, et al. *J Am Geriatr Soc.* 2021;69(4):1027–1034. N=213 prospective cohort. **Interrater reliability kappa = 0.90**; sensitivity 66.0%, specificity 82.1%. PMC8049975.
- ED validation: "Validation of a chart review method for identifying delirium in the emergency department." *Am J Emerg Med* 2025. PMID 40532407 (accuracy 86.4%, sens 74.2%, spec 87.0%).

### Psychiatric — C-CASA (suicidal-event adjudication; posted algorithm)
- **Citation:** Posner K, Oquendo MA, Gould M, Stanley B, Davies M. "Columbia Classification Algorithm of Suicide Assessment (C-CASA)." *Am J Psychiatry.* 2007;164(7):1035–1043. PMID 17606655. PMC3804920.
- **Adjudication protocol:** 427 adverse events from 25 pediatric antidepressant RCTs; **each event independently rated by 3 of 9 independent expert suicidologists**, blinded (both suicidal and non-suicidal AEs included to enable blinding). **Median ICC = 0.89.** Agreement: **366/427 (85.7%) unanimous among 3 raters; 59 (13.8%) 2-of-3; 2 (0.47%) no agreement.** Basis for FDA reference standard and the C-SSRS.

### Psychiatric — self-harm/suicide attempt code validation (Simon et al., MHRN/Group Health)
- Simon GE, Johnson E, Lawrence JM, et al. "Predicting Suicide Attempts and Suicide Deaths Following Outpatient Visits Using Electronic Health Records." *Am J Psychiatry.* 2018;175(10):951–960. PMID 29792051. PMC6167136. 7 health systems, 2,960,929 patients; outcomes = ICD-coded self-harm plus death-certificate data.
- **Group Health code validation:** optimized algorithm PPV ~92% vs chart review; clinician review of 200 full-text records yielded **PPV 100% / 80% / 86%** for three successive code criteria vs treating-provider documentation of self-inflicted injury with suicidal intent. (Confirm exact source paper — Simon 2013 *Psychiatr Serv* vs 2018 AJP — before citing.)

### Psychiatric — psychotic-illness ICD case-definition validation across 3 systems (2024)
- **Citation:** "Validation of an ICD-code-based case definition for psychotic illness across three health systems." *Schizophr Bull.* 2024;50(6):1482–. DOI 10.1093/schbul/sbae064. medRxiv preprint 2024.02.28.24303443 (has supplementary materials). (Verify first author at DOI.)
- Expert-clinician chart review of **1,133 records**, ages 15–35, across Mass General Brigham, Boston Children's Hospital, Boston Medical Center. ICD codes grouped into 5 higher-order groups. **PPVs: MGB 0.72 (0.68–0.77), BCH 0.80 (0.75–0.84), BMC 0.83 (0.79–0.86);** schizoaffective highest (0.80–0.92), MDD-with-psychosis most variable (0.57–0.79).

### ED intentional self-harm code validation — multi-state
- **Citation:** Gabella BA, Hume B, Li L, Mabida M, Costich J. "Multi-site medical record review for validation of intentional self-harm coding in emergency departments." *Inj Epidemiol.* 2022;9(1):16. PMID 35672865. PMC9175468. DOI 10.1186/s40621-022-00380-y.
- MD, CO, MA teams sampled ED billing records with ICD-10-CM self-harm codes; PPV = share with physician diagnosis of intentional self-harm on original-record review. **PPV: MD 89.8% (85.0–93.4), CO 91.9% (87.7–95.0), MA 97.3% (95.1–98.7).**

## Q3. Kappa thresholds

### Benchmarks
- **Landis & Koch (1977)** — *Biometrics* 1977;33(1):159–174. ≤0 poor; **0.01–0.20 slight; 0.21–0.40 fair; 0.41–0.60 moderate; 0.61–0.80 substantial; 0.81–1.00 almost perfect.**
- **McHugh (2012)** — *Biochem Med (Zagreb).* 2012;22(3):276–282. PMID 23092060. Argues Landis–Koch too lenient for clinical use: **κ < 0.60 inadequate**, **κ ≥ 0.80 minimum acceptable for healthcare**; "% of data reliable" ≈ κ².

### Achieved/target kappas in actual validations
1. Rhee sepsis surveillance — **κ = 0.8** (2 reviewers)
2. C-CASA — **median ICC = 0.89** (9 experts; 3 per event)
3. CHART-DEL original — **κ = 0.41** (chart vs interviewer)
4. CHART-DEL-ICU — **κ = 0.90** (interrater)
5. Ann Fam Med 2011 IRR-methods study — **pre-set threshold κ ≥ 0.75 and/or ≥95% agreement**
6. Convention across phenotype papers: **κ ≥ 0.6 minimally acceptable, κ ≥ 0.8 preferred**, operational programs often set **κ ≥ 0.75** + percent-agreement floor.

## Q4. Blinding procedures

- **Blinding to study hypothesis:** Gilbert criterion #7; Gearing 2006.
- **Blinding to algorithm/code classification:** reviewers determine gold-standard diagnosis from full record **without seeing which ICD code triggered inclusion** (Gabella 2022; psychotic-illness validation 2024).
- **Blinding of reviewers to each other:** the "2+1" pattern — two independent blinded reads; on disagreement a **third blinded adjudicator** issues the final label (or consensus meeting, escalating only unresolved cases). C-CASA used 3 blinded raters per event and included decoy non-suicidal events specifically to preserve blinding.
- **Blinding to prior adjudication:** third adjudicator blinded to first two reviewers' calls.

## Q5. REDCap abstraction-instrument design

### Core REDCap citations
- Harris PA, et al. "Research electronic data capture (REDCap)..." *J Biomed Inform.* 2009;42(2):377–381. PMID 18929686. (Metadata-driven data dictionary; branching logic; field validation.)
- Harris PA, et al. "The REDCap consortium." *J Biomed Inform.* 2019;95:103208. PMID 31078660. (Data-quality rules, double-data-entry, instrument-design workflow.)

### Chart-abstraction instrument / IRR-monitoring design with concrete parameters
- **"Methods to Achieve High Interrater Reliability in Data Collection From Primary Care Medical Records."** *Ann Fam Med.* 2011;9(1):57–62. PMC3022047. DOI 10.1370/afm.1195.
  - 4-part data-quality procedure: **(1) standardized protocols and forms (chart-audit manual), (2) extensive abstractor training, (3) continuous IRR monitoring, (4) QI feedback loop.**
  - Concrete IRR check: **4 abstractors re-checked a 5% sample of charts at 3 time points.**
  - **Pre-set quality threshold: κ ≥ 0.75, percent agreement ≥ 95%, or both.**
- **"Establishing a Valid, Reliable, and Efficient Chart Review Process for Research in Pediatric Integrated Primary Care Psychology."** *J Clin Psychol Med Settings.* 2022. DOI 10.1007/s10880-022-09881-w.
- Design elements to model: branching/skip logic; required-field and range/validation rules; coded (not free-text) response options with definitions in the manual; pilot on small N before launch; periodic IRR re-abstraction (e.g., 5% sample or every ~50 charts) with pre-registered kappa target and retraining loop.

## Q6. Published adjudication manuals / supplements to model from

1. **C-CASA** — Posner 2007, AJP 164(7):1035–1043 (PMC3804920) — algorithm and rating procedure published in-paper.
2. **CHART-DEL / CHART-DEL-ICU** — Inouye 2005; Krewulak 2021 — instrument and scoring rules published as reusable tools.
3. **eMERGE algorithms on PheKB** (https://phekb.org) — posted definitions + validation/adjudication documentation and pseudocode (Newton 2013).
4. **Gabella 2022** multi-state ED self-harm validation — multi-site record-review protocol template.
5. **Psychotic-illness ICD validation 2024** — Schizophr Bull 50(6):1482 / medRxiv 2024.02.28.24303443 — supplement describes multi-site chart-review/adjudication.
6. **Ann Fam Med 2011** IRR-methods — chart-audit manual + training + IRR-monitoring package adaptable into a REDCap SOP.
7. **CDC Adult Sepsis Event surveillance toolkit** (stacks.cdc.gov) — operational surveillance definition + chart-abstraction guidance.

## Verification caveats
- Full texts of several sources were unavailable during search (publisher egress blocks); numeric details from indexed abstracts/summaries.
- First authors unconfirmed for: Ann Fam Med 2011 IRR-methods paper; 2024 psychotic-illness validation — verify at DOIs.
- Simon self-harm PPVs (100%/80%/86%; ~92%): confirm exact source (Simon 2013 Psychiatr Serv vs Simon 2018 AJP).
