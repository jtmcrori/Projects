# Research Notes — Section 4: Imperfect Reference Standard Methods (LCA, Hui–Walter, QBA)

> Raw findings from structured literature research (2026-08-11).

## 1. The Hui–Walter paradigm

### 1.1 Original model
- **Hui SL, Walter SD (1980). "Estimating the error rates of diagnostic tests." *Biometrics* 36(1):167–171. DOI 10.2307/2530508. PMID 7370371.**
- Two binary tests applied to every subject in **two populations** with different prevalences; true disease latent; two-component finite mixture:

```
P(T1=i, T2=j | pop k) = π_k·Se1^i(1−Se1)^(1−i)·Se2^j(1−Se2)^(1−j)
                       + (1−π_k)·(1−Sp1)^i Sp1^(1−i)·(1−Sp2)^j Sp2^(1−j)
```

- **Identifiability:** each population's 2×2 table gives 3 df; 2 populations = 6 df = 6 unknowns (Se1,Sp1,Se2,Sp2,π1,π2). Just-identified; closed-form MLEs.
- **Assumptions:** (1) conditional independence T1⊥T2|D; (2) constant accuracy across populations (no spectrum effect); (3) π1 ≠ π2; (4) label-switching resolved by Se_j+Sp_j > 1 (Youden > 0).
- General df condition, T tests / P populations under CI: P(2^T − 1) ≥ 2T + P. Minimal just-identified designs: 2 tests/2 pops or 3 tests/1 pop.
- Formal identifiability: Jones G, Johnson WO, Hanson TE, Christiansen R (2010). *Biometrics* 66(3):855–863. Review: Hui SL, Zhou XH (1998). *Stat Methods Med Res* 7(4):354–370. Extension: *Sci Rep* 2015;5:11861.

### 1.2 Bayesian extensions
- **Joseph L, Gyorkos TW, Coupal L (1995). *Am J Epidemiol* 141(3):263–272. PMID 7840100.** Gibbs sampling with latent-data augmentation, Beta priors on π/Se/Sp. Works even for **non-identified** models (2 tests/1 pop: 5 params, 3 df) via informative priors — posterior partly reflects prior regardless of N. Canonical example: *Strongyloides* serology vs stool exam.
- **Branscum AJ, Gardner IA, Johnson WO (2005). *Prev Vet Med* 68(2–4):145–163. PMID 15820113.** The "cookbook": 1 test/1 pop; 2 CI tests/≥2 pops (Bayesian Hui–Walter); 2 **correlated** tests/≥2 pops; 3 tests with 2 correlated. WinBUGS code; ports to JAGS.
- Toft N, Jørgensen E, Højsgaard S (2005). "Diagnosing diagnostic tests." *Prev Vet Med* 68:19–33 — practical checklist of when Hui–Walter assumptions fail.

## 2. Conditional independence — meaning, failure with EHR-derived tests, dependence extensions

**Meaning:** among truly diseased, an error by test 1 carries no information about test 2 erring (likewise non-diseased). Fails when tests share a pathway — same analyte, specimen, or **the same documentation source**.

**Why it fails for algorithm vs chart review:** both are functions of the *same underlying documentation*. Undocumented conditions are missed by both; erroneous carried-forward documentation is false-positive on both. Under positive dependence, CI-LCA misreads shared-error agreement as accuracy and **overestimates Se and Sp of both tests** (same structural critique as "discrepant analysis" — Hadgu 1996).

**Dependence extensions:**
- **Dendukuri N, Joseph L (2001). *Biometrics* 57(1):158–167. PMID 11252592.** (a) fixed-effects covariance: P(T1+,T2+|D+) = Se1·Se2 + covD+, with max(0,Se1+Se2−1)−Se1Se2 ≤ covD+ ≤ min(Se1,Se2)−Se1Se2; (b) random-effects (probit) subject-level latent trait. Frequentist identifiability needs ≥4 tests for saturated pairwise dependence; Bayesian handles 2-test case via informative priors. Code: nandinidendukuri.com.
- **Qu Y, Tan M, Kutner MH (1996). *Biometrics* 52(3):797–810. PMID 8805757.** Gaussian random-effect LCA: P(T_j=1|D=d,b) = Φ(α_jd + β_jd·b), b~N(0,1). Implemented in R `randomLCA`.
- **Albert PS, Dodd LE (2004). *Biometrics* 60(2):427–435. PMID 15180668.** Pivotal critique: two different dependence structures fit comparably by likelihood yet gave **substantially different Se/Sp/prevalence**; with K≤10 tests data cannot discriminate dependence structures. "Estimated diagnostic accuracy can be misleading when the dependence structure is misspecified"; GOF does not rescue. Follow-up: Albert & Dodd 2008 (*Biometrics*, PMID 19101935) — incorporating a small gold-standard subsample.
- Newer: Wang Z et al. 2017 *Stat Med* 36:4843–4859; Schofield MR et al. 2021 *Stat Med* 40(19):4359–4385; Zhang J et al. 2023 *BMC Med Res Methodol* 23:58 (CI-violation simulations).

## 3. Critiques and "when is LCA defensible"

- **Pepe MS, Janes H (2007). "Insights into latent class analysis of diagnostic test performance." *Biostatistics* 8(2):474–484. PMID 17085745.** Closed-form MLEs for 3-test CI model are essentially functions of between-test agreement; the "latent class" is *defined by the tests*, not clinical disease. Cautions **against** LCA as a fix for an imperfect gold standard; dependence models relocate untestable assumptions.
- **van Smeden M, Naaktgeboren CA, Reitsma JB, Moons KGM, de Groot JAH (2014). *Am J Epidemiol* 179(4):423–431. PMID 24272278.** Systematic review: sharp rise in LCM use, 59% infectious disease; most used CI model with little justification, rarely checked dependence robustness; poor reporting. Companion: Collins J, Huynh M (2014). *Stat Med* 33:4141–4169. PMID 24910172.
- **STARD-BLCM: Kostoulas P, Nielsen SS, Branscum AJ, Johnson WO, Dendukuri N, Dhand NK, Toft N, Gardner IA (2017). *Prev Vet Med* 138:37–47. PMID 28237234** (also *Stat Med* 2017;36:3603–3604). Requires justification of priors, dependence structure, population choice, convergence, sensitivity analyses — de facto checklist for defensible LCA.
- QUADAS-2 (Whiting 2011): imperfect reference = risk-of-bias domain. GRADE for diagnostics (Schünemann, *BMJ* 2008;336:1106–1110). Solutions menu: **Reitsma JB et al. (2009). "A review of solutions for diagnostic accuracy studies with an imperfect or missing reference standard." *J Clin Epidemiol* 62(8):797–806.** (No guidance actually named "COMPASS" found.)

**Synthesis — LCA defensible when:** tests use genuinely different information sources (NOT codes vs chart review of the same chart); ≥3 tests and/or ≥2 populations; dependence modeled at least as sensitivity analyses across structures (Albert–Dodd); external priors; genuinely different prevalences with plausibly constant accuracy; reported per STARD-BLCM. **Not defensible** as a mechanical fix when index algorithm and reference read the same documentation.

## 4. Psychiatric / phenotype-validation applications

- **Pence BW, Miller WC, Gaynes BN (2009).** *Psychological Assessment* 2009;21(2):235–239. PMID 19485679. Psychiatric reference instruments (SCID-type) as imperfect; demonstrates LCA + Monte-Carlo sensitivity-analysis correction of prevalence and operating characteristics.
- **Laliberté V, Joseph L, Gold I (2015). "A Bayesian approach to latent class modeling for estimating the prevalence of schizophrenia using administrative databases." *Front Psychiatry* 6:99. PMID 26217241.** Directly on point: schizophrenia case definitions in Quebec administrative data via Bayesian LCM without assuming chart diagnosis is gold. Follow-on: PMC6067824 (underdiagnosis-adjusted admissions).
- **Hubbard RA, Huang J, Harton J, Oganisian A, Choi G, Utidjian L, Eneli I, Bailey LC, Chen Y (2019). "A Bayesian latent class approach for EHR-based phenotyping." *Stat Med* 38(1):74–87. PMID 30252148.** Key EHR-phenotyping LCM: codes/labs/anthropometrics as imperfect indicators; patient-varying availability; MNAR missingness; PEDSnet pediatric obesity/T2DM. Scalable successors: variational Bayes (arXiv:2304.03733; arXiv:2512.14272 R implementation).
- Mood/anxiety prevalence with multiple imperfect measures: *Epidemiol Psychiatr Sci* (Cambridge).
- "Swain et al." psychiatric LCA — **not located; treat as unverified.**

## 5. Software

**JAGS-based:**
- **`runjags` (Denwood)** — flagship. **`template_huiwalter(testdata, outfile, covariance=FALSE, se_priors, sp_priors, ...)`** auto-generates complete Hui–Walter JAGS model for arbitrary tests/populations, optional pairwise covariance terms, editable Beta priors, tolerates missing results. Denwood MJ (2016). *J Stat Softw* 71(9):1–25. DOI 10.18637/jss.v071.i09. https://github.com/ku-awdc/runjags
- **HARMONY (EU COST CA18208)** training materials — Hui–Walter/BLCM courses with JAGS exercises: https://harmony-net.eu/training-material/
- `rjags`/`R2jags` — hand-coded mixture; Branscum 2005 code ports directly.
- **`PriorGen`** (Kostoulas) — **`findbeta(themean/themedian/themode, percentile, ...)`**, `findbetamupsi()` translate expert statements ("mean Se≈0.90, 95% sure >0.80") into Beta hyperparameters. CRAN. Web front-end **tPRiors** (Pateras & Kostoulas, *BMC Med Res Methodol* 2022;22:138).

**ML / general LCA in R:**
- **`randomLCA`** (Beath) — standard LCA + Qu–Tan–Kutner random-effects (`randomLCA(patterns, nclass=2, random=TRUE)`, `outcomeProbs()`, `classProbs()`). Beath KJ (2017). *J Stat Softw* 81(13):1–25. **The package for Albert–Dodd dependence sensitivity analysis.**
- **`poLCA`** (Linzer & Lewis 2011, *J Stat Softw* 42(10)) — EM LCA, polytomous indicators, CI only.
- **`BayesLCA`** (White & Murphy 2014, *J Stat Softw* 61(13)) — `blca.em()`, `blca.gibbs()`, `blca.vb()`; CI only.

**Stan / PyMC:**
- Stan: no discrete latent variables — marginalize the latent disease state; handle label switching via informative priors and/or Se+Sp>1 constraint. **Gelman A, Carpenter B (2020). "Bayesian analysis of tests with unknown specificity and sensitivity." *JRSS-C* 69(5):1269–1283. DOI 10.1111/rssc.12435.** Full R/Stan repo: https://bob-carpenter.github.io/diagnostic-testing/ (hierarchical pooling of external Se/Sp calibration studies — reusable for phenotype + external chart-review calibration).
- PyMC: worked Joseph–Gyorkos–Coupal replication via marginalization/`pm.Mixture`: https://discourse.pymc.io/t/gibbs-sampling-for-bayesian-estimation-of-disease-prevalence/2812
- "estimateDiagnosticAccuracy" / "DTAinfer" — **could not verify these exist on CRAN; do not cite.**
- Online calculators: Ausvet **Epitools** — Rogan–Gladen + Bayesian 1-/2-test latent-class: https://epitools.ausvet.com.au/trueprevalence

## 6. Alternative (non-LCA) bias correction

- **Rogan WJ, Gladen B (1978). *Am J Epidemiol* 107(1):71–76. PMID 623091.** Adjusted prevalence: **π̂ = (p̂ + Sp − 1)/(Se + Sp − 1)**, truncated to [0,1]. R: `epiR::epi.prev()`.
- **Staquet M, Rozencweig M, Lee YJ, Muggia FM (1981). *J Chronic Dis* 34(12):599–610. PMID 6458624.** Closed-form correction of index Se/Sp when reference Se_R/Sp_R **known** and index⊥reference|D: P(T+,R+) = π·Se_T·Se_R + (1−π)(1−Sp_T)(1−Sp_R); solve for (π, Se_T, Sp_T). Head-to-head: Umemneku-Chikere et al. (PMC8040223) — Staquet best when CI holds. **Same CI caveat as LCA in EHR settings.**
- **Valenstein PN (1990). *Am J Clin Pathol* 93(2):252–258. PMID 2405632.** Distortion directions: independent errors → measured Se/Sp biased **down**; **correlated errors** (shared source — the chart-review scenario) → agreement inflated, index test spuriously good.
- **Quantitative bias analysis:** Lash TL, Fox MP, Fink AK. *Applying Quantitative Bias Analysis to Epidemiologic Data* (Springer 2009; 2nd ed. Fox, MacLehose, Lash 2021). Good-practice: Lash et al. 2014 *IJE* 43:1969–1985. R **`episensr`** (Haine): `misclassification()` (2×2 correction given assumed Se/Sp), `probsens()` (probabilistic bias analysis, NORTA-correlated draws since v2.0), bootstrap CIs; Shiny GUI `apisensr`. Fox MP et al. 2023 *IJE* 52(5):1624–1633 (SAS/R probabilistic QBA code). Pence 2009 demonstrates this workflow for a psychiatric reference standard.
- Also (Reitsma 2009 menu): composite reference standards (Alonzo & Pepe 1999 *Stat Med*), expert panel, gold-standard subsample (Albert & Dodd 2008), discrepant analysis (discredited).

## Practical bottom line

1. Naive validation against imperfect chart review biases Se/Sp — **down** if errors independent (Valenstein), **up** if correlated via shared documentation.
2. Hui–Walter/LCA "solves" this only under conditional independence — structurally implausible when algorithm and chart review read the same EHR. Defensible analysis: add a third information source (patient-reported, registry linkage, external claims), model covariance (Dendukuri–Joseph; `template_huiwalter(covariance=TRUE)`; `randomLCA(random=TRUE)`), fit multiple dependence structures as sensitivity analyses (Albert–Dodd), use external priors (PriorGen; Gelman–Carpenter pooling), report per STARD-BLCM.
3. Cheap transparent alternative: QBA — elicit plausible chart-review Se/Sp ranges, propagate via Staquet-type correction or `episensr::probsens()`.
