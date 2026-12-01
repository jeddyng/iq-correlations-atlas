# IQ Correlations Atlas

**An audited, plain-English interactive monograph cataloging 420 verified empirical correlations, 10 major scientific and online IQ debates, 6 deep research dossiers, and 117 peer-reviewed anchor sources surrounding intelligence (IQ / *g*-factor).**

[**View the Live Atlas**](https://jeddyng.github.io/iq-correlations-atlas/)

---

## Important Disclaimers

**Always verify primary papers before formal academic citation.** Every entry includes direct citation details and one-click Google Scholar lookup, but this remains an open-access personal synthesis rather than a peer-reviewed journal article.

**Correlation does not equal causation** unless explicitly classified as `Causal` (randomized trials, natural experiments, within-family sibling designs, or Mendelian randomization). Effect sizes synthesize rounded estimates across meta-analyses and cohort studies.

**This document endorses no political, racial, or eugenic interpretation of intelligence research.** It catalogs peer-reviewed empirical evidence, including where widely shared claims have failed replication.

---

## What's New in v6 (Sixth Edition: Deep Research & Design Overhaul)

### 1. Expanded Deep Research & Peer-Reviewed Sources
- **420 Audited Empirical Entries across 47 Sections & 10 Domains** (up from 370 entries / 45 sections in v5), including **371 quantified effect sizes** plotted on the Effect-Size Spectrum and rewritten into plain, readable English.
- **10 Major IQ Debates View**: Two-sided plain-English breakdowns of the biggest scientific, Substack, and Reddit IQ debates (Cosma Shalizi's "g is a statistical myth", Nassim Taleb's right-tail critique vs. 40-year SMPY data, the viral 30-point communication range myth, Victorian reaction-time decline vs. hardware lag, breastfeeding sibling controls vs. Belarus PROBIT RCT, 10,000-hours deliberate practice vs. raw talent, the Schmidt/Hunter vs. Sackett job-validity war, polygenic embryo screening limits, the "tortured genius" myth, and whether LLMs have a human-like IQ).
- **117 Verified Anchor References** (more than doubled from 49 in v5) with one-click Google Scholar lookup links across the Bibliography, Debates, and Evidence Inspector drawer.
- **2 New Deep Frontier Sections**:
  - **Comparative Intelligence, Evolution & Cross-National Genetics**: Cross-species general intelligence (*g* in primates, rodents, and dogs; Burkart, Schubiger & van Schaik, 2017, *BBS*), Cultural Intelligence Hypothesis, and cross-national Scarr-Rowe moderation (Tucker-Drob & Bates, 2016, *Psychological Science*).
  - **Neurodivergence, Psychiatric Genetics & Sensory Pleiotropy**: Autism polygenic paradox (`rg=.20`; Grove et al., 2019, *Nature Genetics*), exceptional age-16 achievement and bipolar risk (MacCabe et al., 2010, *BJP*, N=713,876), 148-locus general cognition GWAS (Davies et al., 2018, *Nature Communications*, N=300,486), and bidirectional Mendelian randomization proving schooling causally drives myopia (Mountjoy et al., 2018, *BMJ*).
- **New Deep Studies Across Existing Domains**: Living human temporal pyramidal neurons (Goriounova et al., 2018, *eLife*), childhood IQ accounting for 68% of late-life cortical thickness correlations (Karama, Deary et al., 2014, *Molecular Psychiatry*), resting-state functional connectome prediction of latent *g* (`r=.46`; Dubois et al., 2018, HCP N=884), visual motion surround suppression partial replication (Melnick et al., 2013; PLOS ONE 2018), sleep spindle meta-analysis (`r=.18`; Ujma, 2018), Good Judgment superforecasting (Mellers et al., 2015), partisan fake-news discernment & post-retraction belief updating (Pennycook & Rand, 2019, 2021; De keersmaecker & Roets, 2017), refutation of "Digital Dementia" (`OR=0.42`; Benge & Scullin, 2025, *Nature Human Behaviour*, N=411,430), multivariable MR separating IQ vs. education on Alzheimer's disease (Anderson et al., 2020), age 11 to 77/90 lifetime stability (Deary et al., 2000, 2013), Swedish adoption cosibling +4.41 IQ gain (Kendler et al., 2015, *PNAS*), multi-trait GCSE heritability (Krapohl, Plomin et al., 2014, *PNAS*, N=13,306), NLSY79/97 cognitive ability vs. parental SES stratification (Marks, 2022, *Intelligence*), America's cognitive elite (Wai, 2013, *Intelligence*), early-intervention IQ fadeout (Protzko, 2015, 39 RCTs), heat and air pollution causal effects (Park et al., 2020; Zhang et al., 2018), post-COVID-19 cognitive deficits (Hampshire et al., 2024, *NEJM*, N=112,964), accidental injury & homicide mortality gradients (Batty, Deary et al., 2009, N=1M), within-brother attenuation of IQ-violent crime (Frisell, Pawitan & Långström, 2012, *PLOS ONE*, N=700,514), cognitive flexibility and ideological dogmatism (Zmigrod et al., 2021, *Phil Trans R Soc B*), Anti-Jensen effect on Flynn gains (te Nijenhuis & van der Flier, 2013), Intelligence Compensation Hypothesis (Moutafi, Furnham & Paltiel, 2004), risk aversion meta-analysis (Lilleholt, 2019), Swedish CEO cognitive traits (Adams, Keloharju & Knüpfer, 2018, N>1M), level-*k* strategic depth in beauty contests (Gill & Prowse, 2016), LLM latent factor structure (Burnell et al., 2023), Spearman's Law of Diminishing Returns (Blum & Holling, 2017, 408 studies), and Process Overlap Theory (Kovacs & Conway, 2016).
- **6 Deep Research Dossiers**: Dedicated long-form cross-study syntheses with structured key takeaways and direct jumps into related Atlas sections.
- **17 Fact-Check & Replication Audit Entries** (+4 new v6 audits: Digital Dementia refutation, sleep-spindle small-N deflation, visual surround-suppression partial replication, and Alzheimer's multivariable MR).

### 2. Cartographic Scientific Design System
- **Archival Cartographic Light (default) + Deep Marine Observatory (dark)** dual palette with WCAG AA contrast throughout.
- **Strict 2-font typographic system** (`Newsreader` + `Plus Jakarta Sans` with `tabular-nums`) and disciplined 3-size body scale.
- **6 Interactive Views**: *Empirical Atlas*, *Effect-Size Spectrum* (with interactive SVG beeswarm distribution strip across all 371 quantified correlations), *Major IQ Debates* (10 two-sided plain-English debates), *Deep Research Dossiers*, *Fact-Check Audit Log*, and *Verified Bibliography*.
- **Zero external build tools or JS frameworks**: Pure static HTML/CSS/JS ready for GitHub Pages.

---

## Architecture

| File | Role |
|------|------|
| `index.html` | Semantic HTML5 atlas shell, compact editorial masthead, segmented filter controls, and inspector mount points |
| `styles.css` | Archival Cartographic Light and Deep Marine Observatory themes, responsive hairline grids, and diverging bar styling |
| `data.js` | Structured, validated dataset of 10 domains, 47 sections, 420 empirical rows, 10 major IQ debates, 6 deep research dossiers, 17 audit entries, and 117 anchor references |
| `app.js` | Zero-dependency interactive engine (search, multi-facet filters, SVG beeswarm + forest plot, dossiers, scrollspy, hover popover, inspector drawer) |

---

## Contact

Compiled by Jedidiah Ng (SMU). If you spot an error, have a new replication, or want to discuss any finding, email jedidiahng2002@gmail.com or open an issue on GitHub.

## License

Shared for educational purposes under the MIT License. The underlying empirical studies belong to their respective authors and publishers.
