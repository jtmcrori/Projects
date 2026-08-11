# Research Notes — Section 1: Phenotype Construction (Tiered Case Definitions, Code Sets, Multi-Channel Logic)

> Raw findings from structured literature research (2026-08-11). Full texts of several sources were
> proxy-blocked; content extracted through indexed search summaries. Items flagged for primary verification
> at the end.

## 1. Tiered / multi-channel case definitions for acute psychiatric encounters

### 1.1 PsycheMERGE / multi-system psychosis code validation (most on-point)
- *Validation of an ICD-Code-Based Case Definition for Psychotic Illness Across Three Health Systems.* **Schizophr Bull 2024. DOI 10.1093/schbul/sbae064.** Preprint medRxiv 2024.02.28.24303443. PMC11548932.
- PPV of *initial* psychosis ICD codes across 3 systems. **Headline: setting dependence — PPV 84% (ages 15–29, emergency settings) down to 19% (ages 30–59, general medical outpatient).**
- **Implication: the encounter setting itself (ED/inpatient psych) is a validity-enhancing channel** — strongest published justification for building the phenotype at encounter level.

### 1.2 Simon et al. MHRN — first-episode psychosis algorithm
- **Simon GE, et al.** *First Presentation With Psychotic Symptoms in a Population-Based Sample.* Psychiatr Serv. 2017;68(5):456–461. DOI 10.1176/appi.ps.201600257. PMID 28045349.
- Algorithm: first-occurring psychosis codes (ICD-9 295.x/297.x/298.x; ICD-10 F20–F29 + affective psychosis) ages 15–59, 2007–2013 (N=37,843 putative); "first episode" = no prior psychosis dx/treatment >60 days before index.
- Validation: chart review of **1,337** stratified by age × setting of index code. Gold standard = documented psychotic symptoms + no prior dx/treatment.
- **Confirmation (encounter-level PPVs): 84% (15–29, ED/inpatient MH) to 19% (30–59, general medical outpatient).** True incidence 86/100k/yr (15–29), 46/100k/yr (30–59).
- Companion: Simon GE et al. *Care Pathways Before First Diagnosis of a Psychotic Disorder.* Am J Psychiatry 2018. PMID 29361848.

### 1.3 Tiered "definite/probable/possible"-style architectures
- **Castro VM, et al.** *Validation of Electronic Health Record Phenotyping of Bipolar Disorder Cases and Controls.* Am J Psychiatry. 2015;172(4):363–372. PMID 25827034.
- Canonical **tiered-confidence architecture** (i2b2/Partners): NLP-informed, "coded-strict," "coded-broad" definitions of graded stringency vs SCID interviews (N=190).
- **PPV 0.85 NLP; 0.79 coded-strict; 3 of 4 definitions PPV up to 0.86; control algorithm PPV = 1.0.**
- Genetic validation follow-up: Transl Psychiatry 2018;8:86 (PMC5904248) — PGS of EHR-phenotyped cases comparable to interview-ascertained cohorts.
- **eMERGE/PheKB context:** algorithms combine ICD + CPT + meds + temporal rules; the "2/30/180 rule" (≥2 dx, ≥30 days apart, within 180 days) establishes **chronicity — exactly the logic an encounter-level acute phenotype must NOT import.**

### 1.4 HCUP / AHRQ CCSR — standard categorical scaffolding for BH ED visits
- CCSR for ICD-10-CM aggregates >70,000 codes into >530 categories; body system **MBD** = Mental, Behavioral and Neurodevelopmental Disorders. User guide v2025-1: hcup-us.ahrq.gov/toolssoftware/ccsr/DXCCSR-User-Guide-v2025-1.pdf
- Relevant categories: **MBD001** schizophrenia spectrum/other psychotic (F20–F25, F28, F29, +F53.1); MBD002 depressive; MBD003 bipolar; MBD005 anxiety; MBD007 trauma/stressor; MBD009 personality; **MBD012** suicidal ideation/attempt/intentional self-harm (R45.851, T14.91, self-harm T36–T65, X71–X83) — newer versions split with **MBD027** (subsequent encounter); MBD017–MBD025 substance-related.
- **Critical design detail: neurocognitive disorders (F01–F05 delirium/dementia) are mapped OUT of MBD into Nervous System (NVS011)** — CCSR already implements an "organic etiology" exclusion at classification level.
- HCUP Statistical Briefs: Owens PL, Mutter R, Stocks C. SB #92 (2010, ICD-9 era, MHSA ED visits via CCS); SB #257 (2017 CCSR-based MSUD ED visits).

### 1.5 Pediatric standard: CAMHD-CS (Zima)
- **Zima BT, Gay JC, et al.** *Classification System for ICD-9-CM and ICD-10 Pediatric Mental Health Disorders.* PMID 32202603 (2020). 30 MH diagnosis groups spanning ICD-9→10, aligned to DSM-5; standard for pediatric MH ED visits by first-listed dx.

### 1.6 Classic ED psychiatric-visit epidemiology definitions
- **Larkin GL, et al.** *Trends in U.S. emergency department visits for mental health conditions, 1992 to 2001.* Psychiatr Serv. 2005;56(6):671–677. PMID 15939942. NHAMCS; ICD-9-CM 290–319 + E950–E959 + V codes, any-listed.
- **Hazlett SB, McCarthy ML, Londner MS, Onyike CU.** *Epidemiology of adult psychiatric visits to US emergency departments.* Acad Emerg Med. 2004;11(2):193–195. PMID 14759965. Psychiatric ED visit = any psychiatric discharge dx (290–312) or suicide attempt (E950–E959); ≈4.3M visits 2000.
- Psychosis ED trends: PMID 19303744. Research agenda: Larkin & Beautrais, Acad Emerg Med 2009;16(11):1110–1119.

### 1.7 CDC MMWR / NSSP syndromic definitions
- NSSP ESSENCE syndrome definitions combine dx codes + free-text chief complaints (~75% of nonfederal EDs). MMWR 2023;72(19) adolescent MH ED visits. PMID 37167103. CDC caveat: hospital-level coding variability.
- Australian validation analogue: BMC Med Inform Decis Mak. 2014;14:84.

## 2. Best-validated ICD-10-CM code sets at encounter level

### 2.1 CDC/Hedegaard surveillance definition (nonfatal suicide attempt / intentional self-harm)
- **Hedegaard H, Schoenbaum M, Claassen C, Crosby A, Holland K, Proescholdbell S.** *Natl Health Stat Rep* No. 108, 2018. PMID 29616901.
- Code set (initial encounters): **X71–X83**; **T36–T50** (drug poisoning) and **T51–T65** (toxic effects), **T71** (asphyxiation) with intentional-self-harm 5th/6th character ("…2", e.g., T39.1X2A) and 7th char initial encounter; **T14.91** suicide attempt unspecified. **R45.851 (ideation) deliberately separate.** New code R45.88 nonsuicidal self-harm (PMID 40908110).

### 2.2 Encounter-level PPV studies for self-harm/suicidality codes

| Study | Setting | Codes | PPV | Se |
|---|---|---|---|---|
| Gabella 2022 (Inj Epidemiol 9:22, PMID 35672865) | ED billing, 3 states, ≥10 y, treat-and-release | Hedegaard set | **MD 89.8 / CO 91.9 / MA 97.3%** | — |
| Stewart C, et al. (MHRN). *Accuracy of ICD-10-CM encounter diagnoses for identifying self-harm events.* JAMIA 2022;29(12):2023–2031. PMC9667165 | 7 systems, high-risk patients, blinded panel review | self-harm vs undetermined vs accident coding | **89.1%** (254/285) self-harm-coded had documented intent; undetermined-intent 28.2%; accident 7.9%; no-intent 11.0% | 7.9–11% of accident/uncoded were true self-harm |
| Hosp Pediatr 2023 (PMID 37497585) | pediatric hospital, 332 confirmed | SI/SH set | **0.88 (0.85–0.91)**; primary dx 0.94; secondary 0.86 | — |
| Pediatric ED suicidality (PMID 39730147) | 205 pediatric ED encounters 2016–2022 | suicidality codes | **86.9% (84.5–89.3)**; NPV 76.2% | **53.4%** — half of true suicidality encounters uncoded |
| **Edgcomb JB, et al.** *Computable Phenotyping Approaches (suicide-related emergencies).* JMIR Ment Health 2023;10:e47084. PMID 37477974 | 600 ED visits ages 10–17, chart-review gold standard (SITB 284/600) | codes vs CC vs ML | **codes missed 28.9%** of true SITB visits; **chief complaint missed 53.9%**; ML improved | — |
| Adolescent ISH ED review, Inj Epidemiol 2020;7 | Colorado EDs | ICD-10-CM self-harm | ≥90% | — |
| **Swain RS, et al.** systematic review. IJE 2019;48(5):1636–1649 | 34 studies | E-codes & algorithms | **E950–E959: PPV 83–100%, Se 2–18%**; best 3 multi-element algorithms **PPV 74–92% with improved Se**; SI codes PPV 43–88% | 2–19% codes alone |

- **ICD-9→10 transition warning:** Stewart, Crawford & Simon, Psychiatr Serv 2017;68(3):215 — coding-artifact rate shifts across Oct 2015.

### 2.3 Psychosis codes (encounter level)
- Code sets: ICD-9 295.x/297.x/298.x; ICD-10-CM **F20–F29** (+ affective psychosis F30.2/F31.2/F31.5/F32.3/F33.3). **PPV 84% ED/inpatient MH ages 15–29; 19% general-medical outpatient 30–59.**
- Symptom R codes (**R44.0–R44.3 hallucinations; R45.x** incl. R45.1 agitation, R45.851 SI): appear in CCSR MBD012/NSSP definitions but **no dedicated encounter-level PPV validation of R44.x found — genuine gap.**

### 2.4 Agitation/aggression (pediatric encounter level)
- Peleggi A, et al. 2022 (single center): 9 ICD-10-CM codes for acute agitation in pediatric MH ED visits: **Se 90.1%, Sp 81.7%, PPV 82%, NPV 86%.** External validation: PMC12888791 (urban children's hospital, ages 6–18, 2023).

### 2.5 Delirium codes — for the organic-exclusion channel
- **Chuen VL, et al.** *Assessing the Accuracy of ICD Coding for Delirium.* J Appl Gerontol. 2022;41(5): **F05 Se 46.3%, Sp 99.6%.**
- *Characterizing medical patients with delirium.* PLOS ONE 2024;19(5):e0302888: 3,881 admissions, 6 hospitals: ICD-10-CA delirium codes **Se 24.1%, Sp 99.8%, PPV 97.6%, NPV 79.2%** (6.3% coded vs 25.7% true prevalence).
- ICD-9 delirium codes: low Se, biased to hyperactive subtypes (PMID 27108353).
- **Design consequence: code-only delirium exclusion is specific but very insensitive (removes only ~¼–½ of organic cases) → lab/vital-sign channels required for defensible "no acute medical etiology" arm.**

## 3. Multi-channel logic: dispositions, holds, medications, labs

### 3.1 Multi-modal encounter-level phenotype analogues
1. **ED opioid use disorder phenotype (closest structural analogue):** Chartash D, et al. JMIR Med Inform 2019;7(4):e15794. PMC6913746 — two-algorithm phenotype (diagnoses + medications + clinical elements) across **13 EDs**, validated vs physician chart review.
2. **Delirium multi-channel:** *A machine learning approach to identifying delirium from electronic health records.* JAMIA Open 2022. PMID 35663114 — delirium = **(ICD code) OR (positive CAM-ICU) OR (haloperidol administration)** — published precedent for medication administration as a phenotype channel.
3. **Severe alcohol withdrawal (SAWS) consensus phenotypes:** ATS Research Statement, Am J Respir Crit Care Med 2022;205(9):e61–e87 — combines **BAC (lab), alcohol ICD codes, documented heavy use, CIWA-Ar monitoring order (order as clinician-concern signal), PAWSS ≥4**. Face-valid, staged validation — template for labs + codes + orders.
4. Edgcomb 2023 (codes + CC + ML). 5. Castro 2015 tiers. 6. General framework: JAMIA 2024;31(8):1785 (PMC11258420); NIH Collaboratory phenotyping chapter.

### 3.2 Disposition and transfer channels
- **HCUP NEDS:** uniform disposition = treated-and-released / admitted-same-hospital / transferred / died / unknown. **Psychiatric hospitals excluded from NEDS; no psych-specific transfer disposition — must infer (transfer disposition + BH principal dx).**
- NHAMCS: some years separate psychiatric admission/transfer — verify year-specific item wording.
- *Involuntary Psychiatric Holds in Preadolescent Children.* West J Emerg Med 2017 (PMC5654888): of held children, 56% discharged from ED, **42% transferred to psychiatric hospital**; median LOS 4.7 h (discharged) vs 11.7 h (psych transfer).

### 3.3 Involuntary hold records
- **Trivedi TK, et al.** *EMS Use Among Patients Receiving Involuntary Psychiatric Holds and the Safety of an Out-of-Hospital Screening Protocol to "Medically Clear" Psychiatric Emergencies in the Field, 2011 to 2016.* Ann Emerg Med 2019;73(1):42–51. Alameda County; **holds ("5150") identified in EMS records via 4 fields: MPDS dispatch code, primary impression, secondary impression, medic narrative.** Template for EMS-side hold ascertainment + key field-medical-clearance safety study.
- **Hedman LC, Petrila J, et al.** *State Laws on Emergency Holds.* Psychiatr Serv 2016;67(5):529–535 — 50-state statute dataset (>200,000 5150 holds/yr in CA).
- Case-mix: PMC6998304 — 251 held adults: 51.4% psychiatric, 9.2% SUD, 34.3% both, **5.2% neither** → hold ≈ 95% PPV for psychiatric/SUD condition but not 100% specific for primary psychiatric etiology.

### 3.4 Medication administration channel
- Direct precedent: haloperidol in delirium phenotype (§3.1.2). Pediatric ED antipsychotic MAR review: PMC6510520.
- **No published phenotype uses *scheduled (non-PRN)* antipsychotic administration as a confirmation channel — the scheduled-vs-PRN etiologic discriminator (scheduled = treating disease; PRN = treating behavior) appears novel.** Nearest analogues: delirium/haloperidol rule; chemical-restraint literature.

### 3.5 Laboratory channel ("negative medical workup")
- No published psychiatric-encounter phenotype formally encodes negative labs as an inclusion channel; building blocks = medical-clearance literature (§4) + SAWS BAC use. SMART thresholds (glucose <60 or >200 mg/dL etc.) invertible into "medical instability flags."

## 4. Operationalizing "medical clearance" / absence of acute medical etiology

### 4.1 Consensus guidelines
- **ACEP Clinical Policy:** Nazarian DJ, et al. *Clinical Policy: Critical Issues in the Diagnosis and Management of the Adult Psychiatric Patient in the ED.* Ann Emerg Med 2017;69(4):480–498. (1) Routine labs in alert patients with acute psychiatric symptoms — **Level C: do not use routine laboratory testing; H&P guides targeted testing**; (2) **Level C: routine urine toxicology should not delay evaluation/transfer**; also new-onset-psychosis neuroimaging, ketamine for agitation. (Verify exact wording.)
- **AAEP Task Force (often mislabeled ACEP):** Part I: Anderson EL, Nordstrom K, Wilson MP, Peltzer-Jones JM, Zun L, Ng A, Allen MH. West J Emerg Med 2017;18(2):235–242. PMID 28210358. Part II: Wilson MP, et al. West J Emerg Med 2017;18(4):640–646. PMID 28611885. Consensus: "medical clearance" → focused "medical stability screening"; testing driven by H&P red flags (abnormal vitals, altered mentation, no psych history, age extremes, intoxication).
- Systematic review: **Chennapan K, et al.** *Medical Screening of Mental Health Patients in the ED.* J Emerg Med 2018;55(6):799–812 — 60 studies, 7 recommendations.

### 4.2 Quantitative yield studies
- **Janiak BD, Atteberry S.** J Emerg Med 2012;43(5):866–870. PMID 20117904 — routine screening labs changed management/disposition in **1/~519 (0.19%)**.
- **Amin M, Wang J.** West J Emerg Med 2009;10(2):97–100. PMID 19561828 — 375 patients: 34.1% abnormal labs (56.2% of those = positive UDS); **UDS changed management in 0**; 4 patients (1.1%) with normal H&P had incidental abnormal urinalyses.
- Korn CS, Currier GW, Henderson SO. J Emerg Med 2000;18(2):173–176. PMID 10699517. Olshaker JS et al. 1997, PMID 9043539 (H&P Se ~94% vs labs ~20% for medical illness — verify).
- Pediatric: PMID 24219903; Health Affairs 2015;34(5). Mandatory-lab policy: PMID 28853115. De-implementation QI: Psychiatr Serv 2021 (appi.ps.202000121).
- **Meta-analysis:** *Utility of Investigations, History, and Physical Examination in "Medical Clearance" of Psychiatric Patients.* Psychiatr Serv 2022 (appi.ps.202000858).
- Contemporary review: Focus 2023, PMID 37205042.

### 4.3 SMART Medical Clearance form
- smartmedicalclearance.org; state adaptations (MI-SMART, TN, UC Davis, IL DHS).
- Mnemonic: **S**ugar (fingerstick **<60 or >200 mg/dL**), **M**ental status/vitals, **A**ge/medical history flags, **R**isk of withdrawal, **T**alk-and-ambulate functional criteria. Directly invertible into computable medical-instability exclusion flags.
- **External validation:** PMID 38229496 (2024; data Sept 2019–June 2022) — extract exact miss-rate from full text.
- EMS analogue: Trivedi 2019 field medical clearance.

### 4.4 Coding the organic-etiology exclusion
- CCSR maps F01–F05 out of MBD (§1.4). Practical exclusion set: **F01–F09** (incl. F05 delirium, F06.x, F07.x), **G93.4x/G92** encephalopathy, **E86–E87** fluid/electrolyte, **E03.5/E05.x** myxedema/thyrotoxicosis, **E16.2** hypoglycemia, intoxication-only presentations.
- But code-based exclusion insensitive (F05 Se 24–46%) → lab/vitals channels required.

## 5. Encounter-level vs patient-level phenotype validation — explicit discussions

1. **PheValuator:** Swerdel JN, Hripcsak G, Ryan PB. *J Biomed Inform* 2019;97:103258. PMID 31369862 — evaluates acute (MI, cerebral infarction) vs chronic (AF, CKD) phenotypes as methodologically distinct classes.
2. **PheValuator 2.0:** Swerdel JN, et al. *J Biomed Inform* 2022;135:104177. PMID 35995107 — v1 underestimated PPV (median −21 [IQR −34, −3]) vs chart review; v2.0 → +4 (IQR −3, 15); Se difference −39 → −16. Key change: **index-date anchoring for acute outcomes** (evaluate the visit/event window, not lifetime record).
3. **Broad vs narrow algorithms & immortal time:** PMID 38235322 — quantifies Se/PPV trade + time-bias of tiered definitions; justifies definite/probable/possible ladder.
4. **Problem list vs encounter diagnoses:** JAMIA 2022;29(5):770–778. PMID 35165743 — triangulate encounter diagnoses with labs/meds.
5. **Book of OHDSI Ch. 16 Clinical Validity** — cohort entry events (encounter-anchored) vs persistent conditions.
6. Acute-on-chronic framing: arXiv 2508.12104 — chronic phenotype (≥2 outpatient or 1 emergent, before index) vs acute (emergent encounter code in window); chronic SMI history is a *modifier*, not the case definition.
7. Setting-stratified PPV (Simon/SchizBull 84% vs 19%) + eMERGE 2/30/180 chronicity rule = patient-level (chronicity-seeking) and encounter-level (acuity-seeking) algorithms are near-opposite constructions.
8. Informed presence bias: PMC5152663.

## 6. Synthesis: supported definite/probable/possible encounter-level architecture

- **Definite tier** (elements with published encounter-level PPV ≥ ~85–90%): first-listed F20–F25/F28–F29 (or CCSR MBD001) in ED (PPV ~84% ages 15–29); Hedegaard-set self-harm codes (PPV 89.8–97.3% Gabella; 89.1% Stewart; 0.88–0.94 Hosp Pediatr); PLUS corroborating non-code channel — involuntary hold (~95% psych/SUD case-mix), psychiatric admission/transfer disposition (per delirium OR-rule / SAWS / ED-OUD precedents).
- **Probable tier:** any-position MBD codes or R45.851 (SI codes PPV 43–88%, Swain) + supportive channels (parenteral/scheduled antipsychotic administration; psychiatric chief complaint — CC alone misses ~54%).
- **Possible tier:** symptom-only codes (R44.x — unvalidated, flag as gap), CC only, or hold without BH code.
- **"No acute medical etiology" arm:** absence of medical-instability flags (SMART thresholds), absence of F01–F09/encephalopathy/metabolic codes (accepting 24–46% delirium-code sensitivity → lab/vitals channel required), consistent with ACEP 2017 Level C + 0–1.1% lab-driven disposition-change literature + AAEP focused-stability framing.
- **Sensitivity ceiling to report:** code-only Se for suicidality-type acute events ~53%; codes miss ~29% of true suicide-related visits — the peer-review-defensible reason the phenotype cannot be codes-only.

**Genuine gaps (claimable contributions):** (a) no encounter-level validation of R44.x psychosis-symptom codes; (b) no phenotype using scheduled (non-PRN) antipsychotic administration as etiologic discriminator; (c) no computable phenotype formally encoding negative medical workup as an inclusion channel; (d) no unified validated phenotype for "acute psychiatric presentation without acute medical etiology" at ED/EMS encounter level — components exist, assembly does not.

**Needs primary verification:** exact ACEP-2017 level wording; NHAMCS year-specific psych-transfer disposition; full MBD code enumeration (DXCCSR reference file); SMART external-validation miss rate (PMID 38229496); Simon 2017 code-list appendix.
