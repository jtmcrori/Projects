# Research Notes — Section 3: Sampling Design for Validation (Verification Bias, Allocation, Sample Size)

> Raw findings from structured literature research (2026-08-11). Worked numbers computed from stated
> formulas with running example: N=100,000/yr; algorithm flags N+=12,000 (12%); true prevalence π=12%;
> PPV=0.80 → TP=9,600, Se=0.80, FN=2,400 among N−=88,000; p₀=1−NPV=2,400/88,000=0.0273; NPV=Sp≈0.973.

## 1. Verification bias and the Begg–Greenes / IPW correction

### 1.1 The problem
Reviewing charts only (or disproportionately) for algorithm-positives biases naive Se **up** and naive Sp **down** ("partial verification" / workup bias) because false negatives are systematically under-verified.

### 1.2 Begg & Greenes (1983) — exact formula
- **Citation:** Begg CB, Greenes RA. "Assessment of diagnostic tests when disease verification is subject to selection bias." *Biometrics*. 1983;39(1):207–215. PMID 6871349. DOI 10.2307/2530820.
- **Assumption (MAR):** P(V=1 | T, D) = P(V=1 | T) — verification depends only on test result (and observed covariates), not true disease given T. Then PPV/NPV within verified subsets are unbiased and Se/Sp recovered by Bayes:

```
Ŝe = (N+ · d+/v+) / (N+ · d+/v+ + N− · d−/v−)
Ŝp = (N− · (1 − d−/v−)) / (N− · (1 − d−/v−) + N+ · (1 − d+/v+))
π̂ = [N+·p̂₁ + N−·p̂₀] / N       where p̂₁ = d+/v+ = PPV̂, p̂₀ = d−/v− = 1−NPV̂
```

- **Key design insight:** a stratified random sample by algorithm result makes verification probabilities *known by design* — MAR holds **by construction** and the correction is exact.

### 1.3 IPW estimators (Alonzo & Pepe) and equivalence
- **Citation:** Alonzo TA, Pepe MS. *JRSS-C* 2005;54(1):173–190. DOI 10.1111/j.1467-9876.2005.00477.x.
- IPW weights each verified subject by 1/π̂(T,X). With verification depending only on binary test result (weights N+/v+, N−/v−), **IPW reduces algebraically to Begg–Greenes**. Also: full imputation (FI), mean-score imputation (MSI), doubly-robust SPE estimator.
- **Tutorial with R code:** Arifin WN, Yusof UK. "Correcting for partial verification bias in diagnostic accuracy studies: A tutorial using R." *Stat Med.* 2022;41(9):1709–1727. DOI 10.1002/sim.9311. CRAN package **PVBcorrect**.
- **Books:** Zhou X-H, Obuchowski NA, McClish DK. *Statistical Methods in Diagnostic Medicine*, 2nd ed., Wiley 2011 (Ch. 10 verification bias). Pepe MS. *The Statistical Evaluation of Medical Tests*, Oxford 2003 (Ch. 7; frames two-phase sampling as the recommended prospective design).
- **Phenotype-specific:** Swietlik EM et al. "An Online Tool for Correcting Performance Measures of Electronic Phenotyping Algorithms for Verification Bias." *ACI Open* 2024;8(2); medRxiv 2023.11.22.23298913. Addresses the "50+50" phenotyping validation design; calculator implements design-based correction.

### 1.4 Variance (delta method; matches McNamee 2002)
```
Var(Ŝe) ≈ Se²(1−Se)² · [ (1−p₁)/(p₁·v+) + (1−p₀)/(p₀·v−) ]
Var(Ŝp) ≈ Sp²(1−Sp)² · [ p₁/((1−p₁)·v+) + p₀/((1−p₀)·v−) ]
```
- (1−p₀)/p₀ ≈ 36 in the running example: **Var(Ŝe) dominated by precision on the tiny missed-case fraction among negatives.**
- **Few-false-negatives failure mode:** "Statistical methods to correct for verification bias in diagnostic studies are inadequate when there are few false negatives." *BMC Med Res Methodol.* 2008;8:75. Plan for **≥20–40 expected false negatives** in the reviewed negative sample.

## 2. Optimal allocation between strata (two-phase sampling)

### 2.1 Key methods papers
- **McNamee R.** "Optimal designs of two-stage studies for estimation of sensitivity, specificity and positive predictive value." *Stat Med.* 2002;21(23):3609–3625. PMID 12436459. Derives variance formulas; cost-optimal verification fractions.
- **McNamee R.** "Efficiency of two-phase designs for prevalence estimation." *Int J Epidemiol.* 2003;32(6):1072–1078. Two-phase beats one-phase only if phase-1 instrument accurate: roughly **Se+Sp > 1.6 (1.7 with uncertainty)**. Algorithm at 0.80+0.97=1.77 clears this bar.
- **Holcroft CA, Spiegelman D.** *Biometrics.* 1999;55(4):1193–1201. PMID 11315067. **Balanced design** (equal validation counts per surrogate×outcome cell) near-optimal and robust — classic justification for "150+150"-style designs.
- **Yin Z, Tong J, Chen Y, Hubbard RA, Tang CY.** "A cost-effective chart review sampling design to account for phenotyping error in EHR data." *JAMIA.* 2022;29(1):52–61. PMID 34718618. Algorithm-dependent sampling: same power with **~50% fewer charts** at prevalence <30%.
- **Multi-wave/adaptive:** Lotspeich et al. "Multiwave validation sampling for error-prone electronic health records." *Biometrics.* 2023;79(3):2649–2663. Yang JB, Shepherd BE, Lumley T, Shaw PA — R package **optimall**. "Adaptive multi-wave sampling for efficient chart validation." *Clin Epidemiol* 2025. "Optimal Surrogate-Assisted Sampling for Cost-Efficient Validation of EHR Outcomes." *Stat Med* 2025, PMID 40404279.

### 2.2 Allocation minimizing Var(Ŝe)
Minimize A/v+ + B/v− s.t. v+ + v− = n, A=(1−p₁)/p₁, B=(1−p₀)/p₀. Neyman-type allocation:
```
v+/v− = √(A/B) = √[ (1−p₁)/p₁ · p₀/(1−p₀) ]
```
**Worked:** A=0.25, B=35.67 → v+/v− ≈ 0.084. For n=900: Se-optimal ≈ **69 positives / 831 negatives**, SE(Ŝe)≈0.035 (vs 0.039 for 300/600). In practice compromise: **250–300 positives for PPV ±0.045–0.05**, remainder to negatives.

### 2.3 Enriched sampling of algorithm-negatives
Split negatives into sub-strata by "risk of being a missed case" (psych-adjacent features: psychotropic prescriptions, prior MH history, injury/poisoning codes, psychiatry referrals, positive PHQ-9s); oversample high-yield sub-stratum; reweight by known sampling fractions (stratified Begg–Greenes: p̂₀ = Σ_h W_h p̂₀h; Neyman v_h ∝ W_h√(p₀h(1−p₀h))).

**Worked:** 15,000/88,000 negatives "psych-adjacent" holding 80% of the 2,400 FNs (p₀,adj=0.128; p₀,rest=0.0066). Neyman allocation of 600 negatives → **~276 adjacent + ~324 other**; Var(p̂₀)=2.56e−5 vs 4.43e−5 under SRS — **42% variance reduction; 600 stratified ≈ 1,036 random charts.** SE(Ŝe) with 300 pos + 600 Neyman neg ≈ 0.030 (CI ±0.059) vs ±0.077 unstratified.

**Precedent:** surrogate/outcome-dependent sampling papers above; "Overcoming data challenges through enriched validation and targeted sampling..." (arXiv 2502.05380); MHRN self-harm enriched-negatives hunt (Simon et al., medRxiv 2020.09.24.20200998); PheValuator 2.0 (Swerdel et al., *J Biomed Inform* 2022, PMID 35995107).

## 3. Sample size formulas targeting CI width

### 3.1 Basic precision (Wald): n = z²·p(1−p)/d²
- **Se=0.85 ±0.05 → 196 TRUE cases** verified.
- **PPV=0.80 ±0.05 → 246 algorithm-positive charts** (+~10% unretrievable → ~275). ±0.04: 385. ±0.03: 683.
- Se=0.90 ±0.05: 139 cases; Se=0.80 ±0.05: 246 cases.
- **Wilson/exact refinement** for p near 0/1 (Sp, NPV ≈ 0.97+): use Wilson or Clopper–Pearson for reporting.

### 3.2 Buderer (1996) — incorporating prevalence
- **Citation:** Buderer NM. *Acad Emerg Med.* 1996;3(9):895–900. PMID 8870764.
```
N_total(Se) = z²·Se(1−Se)/d² ÷ prevalence      N_total(Sp) = z²·Sp(1−Sp)/d² ÷ (1−prevalence)
```
- **Worked:** Se=0.85 ±0.05 at π=0.12 → 196/0.12 = **1,634 random charts** just to net 196 cases — demonstrates *why* to stratify. Calculators: wnarifin.github.io/ssc/sssnsp.html; R pkg SampleSizeDiagnostics.

### 3.3 Flahault (2005) — assurance on CI lower bound
- **Citation:** Flahault A, Cadilhac M, Thomas G. *J Clin Epidemiol.* 2005;58(8):859–862. PMID 16018921.
- Number of cases such that with 95% assurance the exact 95% lower CL stays above a floor. **Worked example from paper: expected Se=0.85, floor 0.80 → 624 cases.** R: `MKpower::power.diagnostic.test`. (Erratum adjusted some table entries.)

### 3.4 Hajian-Tilaki (2014)
- **Citation:** Hajian-Tilaki K. *J Biomed Inform.* 2014;48:193–204. PMID 24582925. Precision-based n for Se/Sp/LR/AUC; recommends d=0.05–0.10; warns re extreme-p intervals.

### 3.5 SDAVV — PPV/NPV lower-bound-keyed sample size for EHR variables
- "A strategy for validation of variables derived from large-scale electronic health record data" (San Diego Approach to Variable Validation). *J Biomed Inform.* 2021. PMC9615095. Sample size from pre-specified critical lower bounds (H₀: PPV ≤ PPV₀); stratified algorithm± sampling; iterative develop–validate–revise loop.

## 4. What real phenotype validations actually did

| Study | Design | Charts | Result |
|---|---|---|---|
| Mini-Sentinel AMI (Cutrona, PDS 2013, PMID 22745038) | positives only | 153 identified, 143 retrieved | PPV 86.0% (79.2–91.2); site range 76.3–94.3% |
| Mini-Sentinel anaphylaxis (Walsh, PDS 2013, PMID 24038742) | random positives, dual physician adjudication | 150 | PPV 63.1% (53.9–71.7) |
| Sentinel PRISM febrile seizure (Kawai, Vaccine 2019, PMID 31186192) | positives by variant | 216 | broad PPV 70% (64–76); narrow 91% (85–95) |
| Medicare GBS (PMC11090889) | positives per algorithm | — | best PPVs 79.5–81.6% |
| eMERGE (Newton, JAMIA 2013) | blinded random review, ~50–100/site | varies | target PPV ≥90%; several sites 100% |
| PCORnet nephrotic syndrome (Kidney360 2021, PMID 35419531) | **50 cases + 50 non-cases × 3 sites** | 300 | PPV/NPV by stratum |
| PCORnet resistant HTN (PMID 32844549) | two independent reviewers | 425 | PPV-focused, iterative |
| Self-harm ICD-10 ED multi-site (Inj Epidemiol 2022, PMC9175468) | positives across sites | — | PPV 89.8%; companion 88.9% (83.8–92.8) |
| MHRN self-harm Se work (Simon, medRxiv) | **enriched review of negatives** (unknown/accidental-intent codes) | 10 systems | hospitalized-attempt Se 36.9% (intentional codes only) → 44.8% adding adjacent codes |

**Pattern:** Sentinel/VSD validations are overwhelmingly **PPV-only** (100–200 positives) — cannot estimate Se/Sp; recognized gap. PCORnet 50+50 samples too few negatives to pin Se at 12% prevalence.

## 5. Why random negatives are uninformative for Sp/NPV at low prevalence — and the fix

1. **Raw-proportion illusion:** NPV̂≈0.97 with CI (0.957, 0.983) from 600 random negatives looks fine but NPV 0.99 vs 0.97 = 3-fold difference in missed cases (880 vs 2,640/yr). Need ≥20–40 observed FNs; target of estimation is p₀=1−NPV (rare proportion; relative precision matters).
2. **Biased shortcut worse:** choosing "clean" negatives inflates NPV/Sp — see "Assessing the accuracy of diagnostic codes in administrative databases: The impact of the sampling frame on sensitivity and specificity" (PMC1839455).
3. **Fix:** enriched negatives + IPW with known sampling fractions (exact stratified Begg–Greenes). Note asymmetry: corrected **Sp** gets most information from false positives in the positive stratum (300 pos + 600 neg → Ŝp ±0.006); the scarce-information problem concerns **Se and 1−NPV**.

## Bottom-line design recipe (running example)

1. Freeze year cohort (N=100,000); classify all encounters (N+≈12,000; N−≈88,000).
2. Review **~275–300 random algorithm-positives** → PPV ±0.045–0.05.
3. Partition negatives psych-adjacent vs other; review **~600–900 negatives, Neyman-allocated** (≈50/50); ensure ≥20–40 expected FNs.
4. Stratified Begg–Greenes/IPW with design-based weights; delta-method or bootstrap CIs. Expect Se ±0.05–0.06, Sp/NPV ±<0.01.
5. Optionally two waves (150 + adaptive remainder), stopping when Se lower bound clears floor (Flahault assurance → budget ~600+ verified cases for regulatory-grade claims).

Total ≈ 900–1,200 charts vs ~1,600–2,000 for simple random design with strictly less information.

## Caveats
- Worked numbers assume π=0.12, PPV=0.80, Se=0.80 — recompute with pilot values.
- Some full texts proxy-blocked; formulas verified against search summaries and standard references.
