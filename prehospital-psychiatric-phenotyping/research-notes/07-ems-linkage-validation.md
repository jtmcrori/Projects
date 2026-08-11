# Research Notes — Section 7: Validation in Linked EMS–Hospital Data & Linkage Pitfalls

> Raw findings from structured literature research (2026-08-11). Numeric details drawn from
> indexed abstracts/summaries; spot-verify against primary text before quoting in a manuscript.

## 1. Prior work validating outcomes in linked EMS–hospital data

### CARES (Cardiac Arrest Registry to Enhance Survival)
- **CARES design.** Linked registry assembling a single OHCA record from 911 dispatch, EMS, and receiving hospital with outcome through discharge — the reference example of within-episode deterministic assembly. McNally B, et al. *Ann Emerg Med.* 2009 (PMID 19394110).
- **CARES–Medicare linkage.** Chan PS, McNally B, et al. "Long-Term Outcomes for Out-of-Hospital Cardiac Arrest in Elderly Patients: An Analysis of CARES Data Linked to Medicare Files." *Circ Cardiovasc Qual Outcomes.* 2022;15(10):e009042 (PMID 36193751). CARES 2013–2019 linked to Medicare via **probabilistic matching**. **Match rate: 26,875/56,425 (47.6%)** of CARES patients ≥65 surviving to admission.
- **CARES–CMS validation:** probabilistic matching on 10 variables; 6,592 matched observations.

### NEMSIS / NHTSA
- NEMSIS built as the uniform national EMS dataset; hospital outcome data historically largely unavailable on the ePCR; linkage to ED an explicit design goal. Outcome completeness improved notably in 2024. https://nemsis.org/what-is-nemsis/history-of-nemsis/

### ESO Data Collaborative
- ESO Health Data Exchange: **bidirectional linkage** (ePCR into hospital EHR; hospital disposition/outcome back to EMS); "high patient match rates" claimed, number not disclosed publicly. https://www.eso.com/ems/health-data-exchange/

### Trauma registry–EMS probabilistic linkage (Newgard lineage)
- **Newgard CD.** "Validation of Probabilistic Linkage to Match De-Identified Ambulance Records to a State Trauma Registry." *Acad Emerg Med.* 2006;13(1):69–75 (PMID 16495415). LinkSolv; validated against 3,919 true deterministic matches.
- **Newgard CD, et al.** "The Validity of Using Multiple Imputation for Missing Out-of-Hospital Data in a State Trauma Registry." *Acad Emerg Med.* 2006;13(3):314–324 (PMID 16495420).
- **Newgard CD, et al.** "Evaluating the Use of Existing Data Sources, Probabilistic Linkage, and Multiple Imputation to Build Population-Based Injury Databases Across Phases of Trauma Care." *Acad Emerg Med.* 2012;19(4):469–480 (PMID 22506952).
- **Newgard CD, et al.** "Building a Longitudinal Cohort From 9-1-1 to 1-Year Using Existing Data Sources, Probabilistic Linkage, and Multiple Imputation: A Validation Study." *Acad Emerg Med.* 2018;25(11):1268–1283 (PMID 29969840). N=15,649 injured older adults; **87.3% any match; 59.7% matched to index ED/hospital visit. Linkage sensitivity 99.9% (99.3–100), specificity 95.7% (93.7–97.2); 100% (99.2–100) for index-event matches.** Highest-yield fields: name, DOB, home ZIP, age, hospital. Electronically-derived variable validity: sensitivity 18.2% (abdominal-pelvic AIS ≥3) to 97.4% (in-hospital mortality); specificity 88.0–99.8%.

### CODES (Crash Outcome Data Evaluation System, NHTSA)
- Probabilistic linkage (LinkSolv) joining police crash reports to EMS, ED, inpatient, FARS, death certificates. NHTSA DOT HS 812 178 (2015).

### Utah / Dean linkage work
- "Probabilistic Linkage of Prehospital and Outcomes Data in Out-of-Hospital Cardiac Arrest." *Prehosp Emerg Care.* 2015;19(3).
- Knight S, Olson LM, Cook LJ, Mann NC, Corneli HM, Dean JM. "Against All Advice: An Analysis of Out-of-Hospital Refusals of Care." *Ann Emerg Med.* 2003;42(5):689–696 (PMID 14581923). 277,244 EMS incidents; 14,109 (5.1%) refusals linked to statewide ED/inpatient/death data within 7 days — ~1/5 of refusals had subsequent ED visit, <2% hospitalized.

## 2. EMS behavioral-health / clinician-impression validation using linked data

- **Martin-Gill C, Ramgopal S, et al.** "Mapping Prehospital Clinician Impression to Hospital-Based Diagnoses in Children Transported to the Hospital by EMS." *Prehosp Emerg Care.* 2025;29(1):22–29 (PMID 38913542; DOI 10.1080/10903127.2024.2370511). **2021 ESO Data Collaborative linked data; N=35,833 pediatric transports. Overall 64.8% concordance; Cohen's κ = 0.59 (moderate). Psychiatric/behavioral + SUD agreement 73.9%** — among the better categories. Closest direct analogue to validating behavioral-health prehospital classification against hospital diagnosis in linked EMS data.
- **Rivard MK, Cash RE, Chrzan K, Powell J, Kaye G, Salsberry P, Panchal AR.** "Public Health Surveillance of Behavioral Health Emergencies Through Emergency Medical Services Data." *Prehosp Emerg Care.* 2022;26(6):792–800 (PMID 34469269). 2018 NEMSIS v3: **1,594,821 (7.3%) of EMS calls had a BHE impression**; commonest = psychoactive substance use (42.3%); **47.9% dispatched under a non-behavioral complaint** (impression–dispatch mismatch).
- Pediatric BHE descriptive (*Prehosp Disaster Med*): 102,014 (9.5%) of 1,079,406 pediatric encounters had a BHE impression; commonest = unspecified mental disorder (43.8%).

### Impression-vs-diagnosis concordance benchmarks
- EMT first diagnosis vs hospital discharge: **58% agreement (95% CI 49–65), κ = 0.42 (0.37–0.48)**; mixed anxiety/depressive disorder only 43%. *Prehosp Emerg Care* 2022 (PMID 35307148).
- Multicentre EMS-vs-ED-physician agreement: mental/drug-related category **71%** (vs 94% trauma, 90% neuro). PMC11256654.

## 3. Known pitfalls — methodological literature

### (a) Linkage failure as differential misclassification / selection bias
- **Bohensky MA, et al.** "Data Linkage: A Powerful Research Tool with Potential Problems." *BMC Health Serv Res.* 2010;10:346 (PMID 21176171). Systematic review: missed matches cause selection bias when subgroups link differentially; differences by age, sex, ethnicity, geography, SES, health status recur.
- **Harron K, Doidge JC, et al.** "A Guide to Evaluating Linkage Quality for the Analysis of Linked Data." *Int J Epidemiol.* 2017;46(5):1699–1710 (PMID 29025131). Three approaches: (1) apply algorithm to a **gold-standard subset**; (2) **compare linked vs unlinked record characteristics**; (3) **sensitivity analysis across linkage thresholds**.
- **Harron K, et al.** "Challenges in Administrative Data Linkage for Research." *Big Data & Society.* 2017;4(2).
- **Gilbert R, et al.** "GUILD: GUidance for Information about Linking Data sets." *J Public Health (Oxf).* 2018;40(1):191–198 (PMID 28369581). Reporting guidance complementing STROBE/RECORD.
- "Reflections on Modern Methods: Linkage Error Bias." *Int J Epidemiol.* 2019;48(6):2050.

### (b) Out-of-system care / non-participating facilities
- Newgard 2018 mechanism: any-match 87.3% but index-visit match 59.7% — loss largely from encounters outside the captured hospital set. Registry-restricted linkages (GWTG-Stroke, trauma registries) miss patients at non-participating facilities. Handling: statewide all-hospital datasets, wide blocking, inverse-probability weighting for representativeness.

### (c) Refusals / non-transports
- Knight/Dean 2003: refusal patients have no ED outcome unless linked; ~20% had subsequent ED visits, <2% admitted. Non-transports are a structurally missing-outcome subgroup biasing transport-anchored phenotypes.

## 4. Deterministic linkage on ePCR ID / CSN / MRN & HIE-based linkage

- **McLouth CJ, Goldstein LB.** "Linking EMS and In-Hospital Stroke Records: Impact of Deterministic vs. Probabilistic Methods on Selection Bias." *Neurology: Open Access* 2025 (DOI 10.1212/WN9.0000000000000092). **N=13,567 stroke patients, 40 Kentucky GWTG-Stroke hospitals (2021–2023). Deterministic linkage matched 73.0%; probabilistic 79.2%.** Variables: sex, DOB, arrival date, destination hospital, 60-min window. **After IPW for linkage-related selection bias, effect estimates changed <1%.**
- Companion: "A Comparison of Probabilistic and Deterministic Match Strategies for Linking Prehospital and In-Hospital Stroke Registry Data." (PMID 32912531).
- **UK deterministic ambulance↔ED linkage without patient identifiers.** *Int J Popul Data Sci.* 2021 (PMC8142959). 958,057 ED records; **81% linked; per-trust 50–94%. Dominant failure mode: inconsistent recording of ambulance event identifiers (CAD number, call sign)** — directly analogous to ePCR-ID/CSN mismatches.
- **HIE in EMS.** PMC6291398 — HIE-based EMS-to-hospital linkage for QI and outcomes research; operational barriers to identifier-based matching.
- Bhattarai IE, et al. "Linkage of EMS and Hospital Data: A Necessary Precursor..." *Prehosp Emerg Care.* 2022;26(6) (PMID 34505811).
- Victorian trauma EMS linkage: ~66.7% of EMS patients located in ED data (PMC2596105).

## 5. Hospital-diagnosis phenotype as reference standard for prehospital classification — analogues

- **Martin-Gill/Ramgopal 2024** (above) — most direct analogue.
- **Stroke.** Kothari RU, et al. "Cincinnati Prehospital Stroke Scale: Reproducibility and Validity." *Ann Emerg Med.* 1999;33(4):373–378 (PMID 10092713). **Se 66%, Sp 87%** (88% Se anterior circulation); inter-rater ICC 0.89–0.92.
- Kidwell CS, et al. "Identifying Stroke in the Field: Prospective Validation of LAPSS." *Stroke.* 2000;31(1):71–76. **Se 91%, Sp 97%** vs hospital stroke diagnosis.
- **Sepsis.** Polito CC, et al. (PRESS score) *Am J Emerg Med.* 2015 — **Se 86%, Sp 47%** vs hospital ICD-defined sepsis. 2023 *J Clin Med* comparison: EMS-suspected sepsis Se 25% / Sp 99.8%; qSOFA 83.3%/74.2%; PRESEP 91.7%/41.2%; MEWS 83.3%/77.6% vs hospital ICD-10 sepsis.

## Quick reference table

| Study | Data / linkage | Match rate | Validation metric |
|---|---|---|---|
| Chan 2022 CARES–Medicare | Probabilistic | 47.6% (26,875/56,425) | — |
| Newgard 2018 (9-1-1→1yr) | Probabilistic + MI | 87.3% any / 59.7% index | Linkage Se 99.9%, Sp 95.7% (100% index) |
| Newgard 2006 | Probabilistic (LinkSolv) | vs 3,919 deterministic matches | — |
| McLouth/Goldstein 2025 (KY stroke) | Deterministic vs probabilistic | 73.0% vs 79.2% | IPW changed ORs <1% |
| UK ambulance↔ED 2021 | Deterministic (no PII) | 81% (50–94% by trust) | Failure = CAD/call-sign inconsistency |
| Victorian trauma EMS | — | 66.7% | — |
| Martin-Gill/Ramgopal 2024 (ESO peds) | ESO linked | 35,833 linked | 64.8% concordance; κ=0.59; BH/SUD 73.9% |
| Paramedic vs hospital dx 2022 | — | — | 58% agreement; κ=0.42 |
| CPSS (Kothari 1999) | vs hospital dx | — | Se 66%, Sp 87% |
| LAPSS (Kidwell 2000) | vs hospital dx | — | Se 91%, Sp 97% |
| PRESS sepsis | vs ICD sepsis | — | Se 86%, Sp 47% |

**Pitfall anchors:** Bohensky 2010; Harron 2017 IJE 46:1699; GUILD/Gilbert 2018; Knight/Dean 2003.
