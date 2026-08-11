# Prehospital Psychiatric Phenotyping — Methods Research

Methods-focused research report for constructing and validating a computable phenotype for
**"acute psychiatric presentation without acute medical etiology"** at the encounter level in a
linked EMS ePCR ↔ hospital EHR dataset (urban US EMS system, ~100k transports/yr, behavioral
presentations ~10–15%). The phenotype is intended to serve as the reference standard for a
subsequent diagnostic-accuracy study of prehospital clinician classification.

## Contents

- **[REPORT.md](REPORT.md)** — the synthesized report: phenotype architecture, chart-review
  protocol design, validation sampling design, imperfect-reference-standard methods, literature
  operating characteristics for Beta priors, reporting standards (STARD/RECORD/PheKB), prehospital
  linkage pitfalls, and a step-by-step validation protocol (Phases 0–6).
- **research-notes/** — raw structured findings per section, with full citations, PMIDs/DOIs, URLs,
  extracted values, and verification caveats:
  - `01-phenotype-construction.md` — tiered case definitions, ICD-10-CM code sets and PPVs,
    multi-channel logic precedents, medical-clearance operationalization
  - `02-chart-review-protocols.md` — Gilbert/Kaji criteria, adjudication designs (C-CASA,
    CHART-DEL, eMERGE), kappa benchmarks, REDCap instrument design
  - `03-sampling-design.md` — Begg–Greenes/IPW verification-bias correction, two-phase optimal
    allocation, enriched-negative sampling, sample-size formulas with worked numbers
  - `04-imperfect-reference-standard.md` — Hui–Walter/Bayesian LCA, conditional-dependence
    critiques, quantitative bias analysis, software (runjags, randomLCA, Stan, episensr)
  - `05-published-operating-characteristics.md` — extraction tables of Se/Sp/PPV from published
    psychiatric case-definition validations; Beta-prior conversion conventions
  - `06-reporting-standards.md` — STARD 2015 / RECORD / RECORD-PE item mapping, eMERGE/PheKB
    portability conventions, exemplar methods-section structures
  - `07-ems-linkage-validation.md` — EMS–hospital linkage validations (Newgard, CARES, ESO,
    stroke registries), linkage-error bias handling (Harron/GUILD), prehospital screen analogues

## Provenance and caveats

Compiled 2026-08-11 via parallel structured literature research. Publisher full texts were
frequently blocked by the research environment's network proxy, so numeric values were extracted
from indexed abstracts and search summaries; values flagged in the notes (⚠ / "verify") should be
confirmed against primary full text before quotation in a manuscript or grant.
