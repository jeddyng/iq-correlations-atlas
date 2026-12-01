# IQ Correlations Atlas

**An audited, interactive scientific monograph cataloging 370+ verified empirical correlations, causal natural experiments, behavioral genetics, AI-era cognitive findings, and debunked myths surrounding intelligence (IQ / *g*-factor).**

[**→ View the Live Atlas**](https://jeddyng.github.io/iq-correlations-atlas/)

---

## ⚠️ Important Disclaimers

**Always verify primary papers before formal academic citation.** While v5 underwent a comprehensive scientific fact-check to remove hallucinated citations, failed replications, discredited datasets, and broken tooltips from v4, this remains a personal open-access synthesis — not a peer-reviewed journal article. If you spot an error or new replication, please reach out.

**Correlation ≠ causation** unless explicitly tagged `CAUSAL` (RCTs, natural experiments, within-family sibling designs, or Mendelian randomization). Effect sizes are rounded approximations across meta-analyses and cohort studies.

**This document does not endorse any political, racial, or eugenic interpretation of intelligence research.** It catalogs peer-reviewed empirical evidence — including where widely shared claims have failed replication.

---

## What's New in v5 (2026 Audit & Redesign)

### 1. Comprehensive Fact-Check & Removal of False / Outdated Claims
- **Refuted Mensa "Hyper Brain / Hyper Body" mental-illness claims**: Replaced Karpinski et al. (2018) self-selected Mensa survey claims (`+213% allergies`, `+108% asthma`, `2× anxiety`) with **Williams et al. (2023, *European Psychiatry*, UK Biobank N=252,410)** showing high IQ (≥130) has **−31% odds of general anxiety** (`OR=0.69`), **−33% odds of PTSD** (`OR=0.67`), no excess of asthma/depression/bipolar/schizophrenia, and only a modest `+13%` allergy odds (`OR=1.13`).
- **Fixed hallucinated citation**: Corrected *"Meta-analysis: On average, undergraduate students' intelligence is merely average"* from the misattributed `Wai & Kanaya (2024)` to the real authors **Uttl, Violo & Gibson (2024, *ScienceOpen Research*)**.
- **Retired discredited "National IQ" datasets**: Replaced uncritical ecological correlations built on Lynn & Vanhanen (2002) (methodologically discredited by **Wicherts et al., 2010** and **Sear, 2022**) with validated international **Harmonized Learning Outcomes across 164 countries (Angrist et al., 2021, *Nature*)**.
- **Updated failed replications**: Flagged **FADS2 × breastfeeding** (failed in 2024 UK Biobank N=335,650), **baseline pupil size ↔ Gf** (failed 2024–2025 replications), **Kanazawa attractiveness ↔ IQ** (refuted in blinded twin study **Mitchem et al., 2015**), **music lessons & brain training far-transfer** (null in **Sala & Gobet, 2019, 2020** & **Mosing et al., 2016**), **bilingual executive advantage** (null after bias correction in **Lehtonen et al., 2018**), and **Introversion / Perfectionism** myths (**Stanek & Ones, 2023, *PNAS***; **ClearerThinking, 2024**).
- **Fixed 422 broken/mismatched tooltips & 11 corrupted HTML labels**: Rebuilt the entire dataset cleanly in structured JSON (`data.js`) with 100% bespoke, accurately cited annotations.

### 2. Major New Research Added (2022–2026)
- **§02 Neuroscience, Connectomics & Brain Microstructure**: Lean dendritic wiring (**Genç et al., 2018, *Nature Communications***), P-FIT, Brain-Age, and large-N BWAS standards (**Marek et al., 2022, *Nature***).
- **§06 Behavioral Genetics, GWAS & Within-Family Designs**: **Savage et al. (2018)**, **Okbay et al. (2022, N=3M)**, **Howe et al. (2022, *Nature Genetics*, N=178K siblings)** within-family attenuation, **Hill & Deary (2025, *Genomic Psychiatry*)** childhood IQ ↔ longevity `rg=.35`, and **Abdellaoui et al. (2025, *PNAS*)** GWAS of lifelong sexlessness.
- **§41 AI, LLMs & Human Cognitive Augmentation**: **Dell'Acqua et al. (2023, *Organization Science*)** jagged technological frontier (`+40%` quality inside / `−19 pp` accuracy outside), **Noy & Zhang (2023, *Science*)** & **Brynjolfsson et al. (2025)** skill compression, **Lee et al. (2025, Microsoft/CMU)** & **Gerlich (2025)** cognitive offloading, **Doshi & Hauser (2024, *Science Advances*)** collective creativity narrowing, and **Bastani et al. (2024, Wharton)** AI tutoring crutch effect.
- **2024–2026 Updates Across Existing Domains**: **Dawson (2025, *JPSP*)** lifespan forecasting calibration, **Gignac & Zajenkowski (2025, *Intelligence*)** midlife peak (ages 55–60), **Oberleiter et al. (2024, 2025)** weakening positive manifold, **Dworak et al. (2023, N=394K)** U.S. reverse Flynn patterns, **Sackett et al. (2022, 2024)** / **Sjöberg & Sjöberg (2025)** modern job-performance validity, and **Breit et al. (2024, *Psych Bull*)** 79-year cognitive stability.

### 3. Editorial Scientific Monograph UI Redesign
- **4 Interactive Views**: *Atlas Monograph*, *Effect-Size Spectrum* (diverging `−1.0` to `+1.0` interactive forest plot across 324 quantified correlations), *Fact-Check & Audit Log*, and *Verified Bibliography*.
- **Instant Full-Text Search (`/`) & Multi-Facet Filtering**: Filter live by direction (`+`, `−`, `~`), evidence tier (`Causal`, `Strong`, `Contested`, `Debunked`), and v5 status (`New`, `Fixed`).
- **Diverging Center-Zero Bars & Zero-Clip Evidence Inspector**: Viewport-clamped hover popovers on desktop + click-to-pin Inspector Drawer with one-click citation copying (mobile-friendly).
- **Obsidian Monograph (Dark) + Archival Vellum (Light)** theme toggle persisted in `localStorage`.
- **Zero external build tools or JS frameworks**: Pure modular HTML/CSS/JS (`index.html`, `styles.css`, `data.js`, `app.js`) ready for GitHub Pages.

---

## Architecture

| File | Role |
|------|------|
| `index.html` | Semantic HTML5 monograph shell, masthead, filter controls, and inspector mount points |
| `styles.css` | Editorial monograph design system (Obsidian dark + Archival Vellum light themes, diverging bars, responsive layout) |
| `data.js` | Structured, validated dataset of 10 domains, 45 sections, 370+ empirical rows, audit log, and 49 anchor references |
| `app.js` | Zero-dependency interactive engine (search, multi-facet filtering, forest plot, scrollspy, popover/drawer) |

---

## Version History

| Version | Sections | Findings | Key Changes |
|---------|----------|----------|-------------|
| v3 | 21 | ~300 | Original static atlas |
| v4 | 57 | ~769 (with duplicates) | Expanded topics & CSS hover tooltips |
| **v5** | **45 curated (10 domains)** | **370 audited + 16 essays** | Full scientific fact-check & myth-buster audit, 422 broken tooltips rebuilt, hallucinated/discredited entries removed, +4 major new research domains (Neuroscience, Within-Family GWAS, AI & Cognition, Debunked Myths), interactive Forest Plot & Editorial UI overhaul |

## Contact

I'm Jedidiah — an SMU student interested in data, psychometrics, and systems thinking.

If you spot an error, have a new replication, or want to discuss any finding:
Please email me at jedidiahng2002@gmail.com

## License

This is a personal research compilation. The underlying research belongs to its respective authors and publishers. Shared for educational purposes under the MIT License.
