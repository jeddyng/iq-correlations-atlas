// IQ Correlations Atlas v6 - Verified & Audited Empirical Dataset
window.ATLAS_DATA = {
  "meta": {
    "edition": "Sixth Edition · Audited & Expanded (2026)",
    "totalDomains": 10,
    "totalSections": 47,
    "totalFindings": 411,
    "totalQuantified": 363,
    "totalDebunked": 16,
    "totalNew": 77,
    "totalNewV6": 41,
    "totalCorrected": 33,
    "totalReferences": 98,
    "totalDossiers": 6,
    "totalAuditItems": 17
  },
  "domains": [
    {
      "id": "cognition",
      "num": "I",
      "title": "Cognition, Rationality & Neuroscience",
      "short": "Cognition & Brain"
    },
    {
      "id": "genetics",
      "num": "II",
      "title": "Genetics, Development & Environment",
      "short": "Genetics & Dev"
    },
    {
      "id": "personality",
      "num": "III",
      "title": "Personality, Affect & Inner Life",
      "short": "Personality"
    },
    {
      "id": "health",
      "num": "IV",
      "title": "Body, Health, Sleep & Lifestyle",
      "short": "Body & Health"
    },
    {
      "id": "work",
      "num": "V",
      "title": "Education, Careers & Performance",
      "short": "Education & Work"
    },
    {
      "id": "economics",
      "num": "VI",
      "title": "Finance, Economics & Policy",
      "short": "Finance & Macro"
    },
    {
      "id": "social",
      "num": "VII",
      "title": "Social Dynamics, Romance & Fertility",
      "short": "Social & Mating"
    },
    {
      "id": "culture",
      "num": "VIII",
      "title": "Politics, Morality, Language & Leisure",
      "short": "Politics & Culture"
    },
    {
      "id": "frontiers",
      "num": "IX",
      "title": "AI Era, Cohorts & Meta-Science",
      "short": "AI & Cohorts"
    },
    {
      "id": "audit",
      "num": "X",
      "title": "Myth-Buster & Failed Replications",
      "short": "Debunked Myths"
    }
  ],
  "sections": [
    {
      "id": "cognitive",
      "num": "01",
      "domain": "cognition",
      "title": "Cognitive Architecture & Processing Style",
      "qualifier": "Core psychometric correlates of general intelligence (g). Working memory and processing speed are among the most replicated cognitive components in psychology.",
      "cards": [
        {
          "title": "Information Processing & Speed",
          "accent": "gold",
          "rows": [
            {
              "label": "Working memory capacity",
              "dir": "pos",
              "r": "r≈.50–.60",
              "bar": 55,
              "tier": "strong",
              "cite": "Ackerman, Beier & Boyle (2005); Kane et al. (2005)",
              "tip": "Holding and manipulating multiple representations simultaneously (operation/reading/symmetry span). At the latent level, WMC and fluid reasoning (Gf) share substantial variance without being identical.",
              "num": 0.55
            },
            {
              "label": "Processing speed (coding / symbol search)",
              "dir": "pos",
              "r": "r≈.40–.50",
              "bar": 45,
              "tier": "strong",
              "cite": "Sheppard & Vernon (2008)",
              "tip": "Speed of elementary clerical and perceptual operations. Declines reliably across adulthood yet correlates strongly with fluid IQ at every age.",
              "num": 0.45
            },
            {
              "label": "Choice reaction time (faster = higher IQ)",
              "dir": "pos",
              "r": "r≈.30–.40",
              "bar": 35,
              "tier": "strong",
              "cite": "Jensen (1993); Deary et al. (2001)",
              "tip": "Simple RT correlates ~−.20 with IQ; choice RT (Hick paradigm) correlates ~−.30 to −.40, and RT variability (consistency) is often an even stronger predictor than mean speed.",
              "num": 0.35
            },
            {
              "label": "Visual inspection time (shorter threshold)",
              "dir": "pos",
              "r": "r≈.30–.45",
              "bar": 38,
              "tier": "strong",
              "cite": "Grudnik & Kranzler (2001) meta-analysis",
              "tip": "Minimum stimulus exposure duration (in milliseconds) required to discriminate two line lengths accurately without speeded motor response. One of the purest elementary cognitive correlates of g.",
              "num": 0.38
            },
            {
              "label": "Cognitive flexibility / task switching",
              "dir": "pos",
              "r": "r≈.30",
              "bar": 30,
              "tier": "strong",
              "cite": "Miyake et al. (2000); Friedman et al. (2006)",
              "tip": "Shifting rapidly between mental sets or rules (e.g., Wisconsin Card Sorting). Updating correlates most strongly with g; shifting and inhibition show moderate correlations.",
              "num": 0.3
            },
            {
              "label": "Finger tapping speed (elementary motor)",
              "dir": "pos",
              "r": "r≈.20–.25",
              "bar": 22,
              "tier": "moderate",
              "cite": "Sheppard & Vernon (2008)",
              "tip": "Rapid repetitive motor speed correlates modestly with IQ, reflecting general central nervous system temporal precision rather than peripheral muscle strength.",
              "num": 0.22
            }
          ]
        },
        {
          "title": "Analytical & Epistemic Style",
          "accent": "teal",
          "rows": [
            {
              "label": "Actively open-minded thinking (AOT)",
              "dir": "pos",
              "r": "r=.43",
              "bar": 43,
              "tier": "strong",
              "cite": "Erceg, Greenberg & Cobeta (2024, ClearerThinking, N=3,691)",
              "tip": "Willingness to revise beliefs when confronted with new evidence and consider counter-arguments. Strongest non-task disposition correlate of IQ in ClearerThinking's 40-claim empirical audit.",
              "num": 0.43,
              "status": "new"
            },
            {
              "label": "Need for Cognition (enjoying effortful thought)",
              "dir": "pos",
              "r": "r≈.25–.30",
              "bar": 28,
              "tier": "strong",
              "cite": "Cacioppo & Petty (1982); Fleischhauer et al. (2010)",
              "tip": "Intrinsic enjoyment of complex mental effort. Distinct from raw IQ: people high in both IQ and Need for Cognition outperform equally smart but cognitively disengaged peers.",
              "num": 0.28
            },
            {
              "label": "Abstract & systems-level reasoning",
              "dir": "pos",
              "r": "r≈.45+",
              "bar": 48,
              "tier": "strong",
              "cite": "Raven (2000); Ackerman (1996)",
              "tip": "Preference for abstract structural rules over concrete surface details; forms the core of Raven's Progressive Matrices and drives sorting into theoretical/analytical fields.",
              "num": 0.48
            },
            {
              "label": "Deliberative System 2 override",
              "dir": "pos",
              "r": "r≈.35–.45",
              "bar": 40,
              "tier": "strong",
              "cite": "Stanovich & West (2008); Toplak et al. (2011)",
              "tip": "Greater capacity to inhibit intuitive but misleading heuristics when cues signal conflict—though detection of conflict still depends on rational thinking dispositions.",
              "num": 0.4
            },
            {
              "label": "Pattern recognition speed on novel stimuli",
              "dir": "pos",
              "r": "r≈.55–.70",
              "bar": 62,
              "tier": "strong",
              "cite": "Snow, Kyllonen & Marshalek (1984)",
              "tip": "Rapid induction of relational rules in unfamiliar visual or symbolic matrices sits near the geometric center (radex) of the g-factor.",
              "num": 0.62
            },
            {
              "label": "Tolerance for ambiguity & uncertainty",
              "dir": "pos",
              "r": "r≈.20–.25",
              "bar": 22,
              "tier": "moderate",
              "cite": "Onraet et al. (2015); Kruglanski (2004)",
              "tip": "Greater comfort holding unresolved questions without premature closure; partially mediates inverse links between cognitive ability and dogmatic/authoritarian attitudes.",
              "num": 0.22
            }
          ]
        },
        {
          "title": "Cognitive Failure Modes & Paradoxes",
          "accent": "red",
          "rows": [
            {
              "label": "Over-complication / apophenia errors",
              "dir": "pos",
              "r": "qualitative",
              "bar": 45,
              "tier": "weak",
              "cite": "Stanovich (2009); Charlton (2009)",
              "tip": "High-ability reasoners can overfit noisy data by constructing elaborate hypotheses when a simple base-rate explanation suffices."
            },
            {
              "label": "\"Clever sillies\" rationalization effect",
              "dir": "pos",
              "r": "qualitative",
              "bar": 45,
              "tier": "weak",
              "cite": "Charlton (2009, Medical Hypotheses)",
              "tip": "Theoretical observation that high abstract reasoning can generate internally coherent defenses of counter-commonsensical beliefs when decoupled from practical feedback."
            },
            {
              "label": "Analysis paralysis on open-ended choices",
              "dir": "pos",
              "r": "qualitative",
              "bar": 45,
              "tier": "weak",
              "cite": "Schwartz et al. (2002) maximizing research",
              "tip": "Modeling more decision branches and counterfactual risks can delay action in high-option environments, though direct IQ-maximizing correlations are small."
            },
            {
              "label": "Sophisticated belief rationalization (myside)",
              "dir": "pos",
              "r": "r≈.00 fairness",
              "bar": 8,
              "tier": "strong",
              "cite": "Stanovich, West & Toplak (2013)",
              "tip": "Higher IQ generates more elaborate arguments in support of prior beliefs without improving even-handedness; raw myside bias is virtually orthogonal to IQ.",
              "num": 0
            },
            {
              "label": "Resistance to social conformity pressure",
              "dir": "pos",
              "r": "r≈.15–.20",
              "bar": 18,
              "tier": "moderate",
              "cite": "Crutchfield (1955); Rhodes & Wood (1992)",
              "tip": "Higher-IQ participants conform less to obviously incorrect group consensus in Asch-style paradigms, though independence can cut both ways when group wisdom is accurate.",
              "num": 0.18
            }
          ]
        }
      ]
    },
    {
      "id": "neuroscience",
      "num": "02",
      "domain": "cognition",
      "title": "Neuroscience, Connectomics & Brain Microstructure",
      "badge": {
        "text": "New in v5",
        "tone": "causal"
      },
      "qualifier": "Modern neuroimaging moved past 'bigger = smarter' toward network efficiency, parieto-frontal integration (P-FIT), lean dendritic wiring, and large-N brain-wide association standards.",
      "stats": [
        {
          "num": "r≈.24",
          "label": "Total brain volume ↔ IQ (Pietschnig 2015/2022)",
          "tone": "gold"
        },
        {
          "num": "r≈−.25",
          "label": "Gray-matter dendritic density ↔ IQ (leaner = smarter)",
          "tone": "teal"
        },
        {
          "num": "N>2,000",
          "label": "Sample size needed for reproducible BWAS (Marek 2022)",
          "tone": "blue"
        },
        {
          "num": "24–72 yr",
          "label": "Brain-age range at chronological age 45 (Dunedin)",
          "tone": "red"
        }
      ],
      "cards": [
        {
          "title": "Macro-Structure & Neural Efficiency",
          "accent": "blue",
          "rows": [
            {
              "label": "Total brain volume (in vivo MRI)",
              "dir": "pos",
              "r": "r≈.24 (.31–.39 high-Q)",
              "bar": 24,
              "tier": "strong",
              "cite": "Pietschnig et al. (2015, 2022, R Soc Open Sci); Gignac & Bates (2017)",
              "tip": "Multiverse meta-analyses place overall MRI brain volume ↔ IQ near r≈.24 (N>8,000), rising to r≈.31–.39 when restricted to comprehensive, high-quality IQ batteries.",
              "num": 0.24,
              "status": "corrected"
            },
            {
              "label": "Gray-matter dendritic density & arborization",
              "dir": "neg",
              "r": "r≈−.20 to −.30",
              "bar": 25,
              "tier": "strong",
              "cite": "Genç et al. (2018, Nature Communications)",
              "tip": "Using NODDI diffusion MRI, Genç et al. found higher IQ correlates with LOWER neurite/dendritic density and simpler branching—resolving the paradox of why larger, smarter brains burn less glucose: lean, sparse, low-noise wiring.",
              "num": -0.25,
              "status": "new"
            },
            {
              "label": "White matter integrity / myelination (DTI FA)",
              "dir": "pos",
              "r": "r≈.20–.30",
              "bar": 25,
              "tier": "strong",
              "cite": "Penke et al. (2012, Molecular Psychiatry); Chiang et al. (2009)",
              "tip": "Higher fractional anisotropy across major association tracts supports faster axonal conduction and accounts for part of the processing-speed ↔ g link.",
              "num": 0.25
            },
            {
              "label": "Cortical thickness developmental trajectory",
              "dir": "pos",
              "r": "trajectory",
              "bar": 45,
              "tier": "moderate",
              "cite": "Shaw et al. (2006, Nature)",
              "tip": "Superior-IQ children showed prolonged cortical thickening into late childhood followed by steeper adolescent synaptic pruning, indicating plasticity rate matters more than static adult thickness."
            },
            {
              "label": "Cortical glucose metabolic efficiency",
              "dir": "neg",
              "r": "neural efficiency",
              "bar": 25,
              "tier": "moderate",
              "cite": "Haier et al. (1988); Neubauer & Fink (2009)",
              "tip": "On moderately difficult tasks, higher-IQ brains expend LESS metabolic energy (lower PET/EEG activation) via targeted recruitment; on extremely hard novel tasks, activation increases.",
              "num": -0.25
            },
            {
              "label": "Head circumference (crude anatomical proxy)",
              "dir": "pos",
              "r": "r≈.17–.19",
              "bar": 18,
              "tier": "strong",
              "cite": "Pietschnig et al. (2015); Rushton & Ankney (2009)",
              "tip": "External cranial size correlates weakly (~.17–.19) with IQ across large samples as an imprecise proxy for intracranial volume.",
              "num": 0.18
            }
          ]
        },
        {
          "title": "Connectomics, Electrophysiology & BWAS Rigor",
          "accent": "teal",
          "rows": [
            {
              "label": "Parieto-Frontal Integration Theory (P-FIT) hubs",
              "dir": "pos",
              "r": "replicated",
              "bar": 30,
              "tier": "strong",
              "cite": "Jung & Haier (2007, BBS); Basten et al. (2015)",
              "tip": "Intelligence maps not to one locus but to an integrated network linking dorsolateral prefrontal, anterior cingulate, and superior/inferior parietal cortices via white-matter tracts.",
              "num": 0.3,
              "status": "new"
            },
            {
              "label": "Global brain network efficiency & path length",
              "dir": "pos",
              "r": "r≈.20–.30",
              "bar": 25,
              "tier": "moderate",
              "cite": "van den Heuvel et al. (2009); Hilger et al. (2017)",
              "tip": "Shorter characteristic path lengths and optimal integration/modularity balance across resting-state and task connectomes correlate with higher general intelligence.",
              "num": 0.25
            },
            {
              "label": "Dynamic network reconfiguration flexibility",
              "dir": "pos",
              "r": "r≈.20–.28",
              "bar": 24,
              "tier": "moderate",
              "cite": "Schultz & Cole (2016, J Neurosci); Hilger et al. (2020)",
              "tip": "Smarter brains exhibit smaller, more efficient shifts from resting-state architecture into task-specific configurations, reflecting closer alignment of baseline wiring to cognitive demands.",
              "num": 0.24
            },
            {
              "label": "Resting EEG peak alpha frequency (8–13 Hz)",
              "dir": "pos",
              "r": "r≈.15–.25",
              "bar": 20,
              "tier": "moderate",
              "cite": "Grandy et al. (2013); Klimesch (1999)",
              "tip": "Higher individual alpha peak frequency indexes faster cortical sampling cycles and correlates modestly with fluid and general cognitive ability.",
              "num": 0.2
            },
            {
              "label": "P300 ERP latency (shorter) & amplitude",
              "dir": "pos",
              "r": "r≈.15–.25",
              "bar": 20,
              "tier": "moderate",
              "cite": "Polich (2007); Schubert et al. (2017)",
              "tip": "Faster P300 event-related potential latencies reflect quicker stimulus categorization and working-memory context updating.",
              "num": 0.2
            },
            {
              "label": "Large-N BWAS reproducibility threshold",
              "dir": "mix",
              "r": "r_max≈.15–.20",
              "bar": 22,
              "tier": "strong",
              "cite": "Marek et al. (2022, Nature, N≈50,000)",
              "tip": "Landmark replication showing small-N neuroimaging studies (N<100) massively inflate brain-IQ effect sizes; reproducible single-feature brain-wide associations require thousands of participants.",
              "status": "new"
            }
          ]
        },
        {
          "title": "Cellular Microstructure, Connectome & Sensory Inhibition",
          "accent": "teal",
          "rows": [
            {
              "label": "Living human pyramidal neuron size & action-potential speed",
              "dir": "pos",
              "r": "r≈.50 (dendritic)",
              "bar": 50,
              "tier": "moderate",
              "cite": "Goriounova et al. (2018, eLife, N=46 neurosurgical patients)",
              "tip": "Direct electrophysiological and morphological measurements of living temporal-cortex pyramidal neurons resected during neurosurgery show higher-IQ patients have larger, more complex dendritic trees and sustain faster action-potential kinetics during repeated high-frequency firing.",
              "num": 0.5,
              "status": "v6"
            },
            {
              "label": "Resting-state functional connectome prediction of latent g",
              "dir": "pos",
              "r": "r=.46 (g) vs .26 (PMAT)",
              "bar": 46,
              "tier": "strong",
              "cite": "Dubois, Galdi, Paul & Adolphs (2018, Phil Trans R Soc B, HCP N=884)",
              "tip": "Whole-brain resting-state connectivity across distributed cortical networks explains ~21% of variance in a multi-task psychometric g-factor (r=.457), nearly double the accuracy on a short 24-item matrices test (r=.26), demonstrating how measurement reliability constrains neuroimaging prediction.",
              "num": 0.46,
              "status": "v6"
            },
            {
              "label": "Visual motion surround suppression (cortical GABA inhibition)",
              "dir": "pos",
              "r": "r≈.43 (partial rep)",
              "bar": 43,
              "tier": "contested",
              "cite": "Melnick et al. (2013, Current Biology); PLOS ONE (2018) replication",
              "tip": "Ability to suppress large, high-contrast background motion correlates positively with IQ, linked to GABA-mediated cortical inhibition (Cook et al., 2016). Independent replication confirmed motion suppression at a smaller r=.43 (vs original .71) while static contrast suppression failed to replicate (r=-.09).",
              "num": 0.43,
              "status": "v6"
            },
            {
              "label": "NREM fast sleep spindle amplitude (12-15 Hz oscillations)",
              "dir": "pos",
              "r": "r=.18 (slow .11)",
              "bar": 18,
              "tier": "moderate",
              "cite": "Ujma (2018, Sleep Spindles & Cortical Up States, k=22, N=953)",
              "tip": "Meta-analysis of 22 studies deflated early small-sample claims (r>.60) to a modest, reliable link between general cognitive ability and fast sleep spindle amplitude (r=.183) and slow spindle amplitude (r=.113), with no consistent global link for spindle density or frequency.",
              "num": 0.18,
              "status": "v6"
            }
          ]
        }
      ]
    },
    {
      "id": "rationality",
      "num": "03",
      "domain": "cognition",
      "title": "Rationality, Cognitive Biases & Forecasting",
      "badge": {
        "text": "Stanovich & Dawson",
        "tone": "causal"
      },
      "qualifier": "Stanovich's 'dysrationalia' framework: IQ and epistemic rationality correlate moderately (r≈.40–.55), yet several notorious biases—especially myside bias and bias blind spot—do not shrink with higher IQ.",
      "causalNote": {
        "title": "The Core Rationality Paradox",
        "paragraphs": [
          "Higher IQ reliably predicts stronger performance on probability calibration, syllogistic logic, and Cognitive Reflection tasks—and Chris Dawson (2025, JPSP) showed via Mendelian randomization that +1 SD IQ cuts probabilistic lifespan forecasting errors by ~20%.",
          "Yet myside bias shows r≈.00 with IQ (Stanovich et al., 2013), and the bias blind spot can even be slightly larger among high-IQ individuals (West et al., 2012). Intelligence is a high-powered reasoning engine; without epistemic humility, it excels equally at truth-seeking and post-hoc rationalization."
        ]
      },
      "cards": [
        {
          "title": "Biases Resistant to (or Amplified by) IQ",
          "accent": "red",
          "rows": [
            {
              "label": "Myside bias (evaluating evidence in own favor)",
              "dir": "mix",
              "r": "r≈.00",
              "bar": 8,
              "tier": "strong",
              "cite": "Stanovich, West & Toplak (2013, Current Directions)",
              "tip": "Tendency to evaluate evidence and generate arguments favoring one's pre-existing beliefs shows virtually zero correlation with IQ. High IQ builds better arguments for one's side, not fairer evaluations.",
              "num": 0
            },
            {
              "label": "Bias blind spot (seeing others' bias, not own)",
              "dir": "pos",
              "r": "r≈.10–.15",
              "bar": 12,
              "tier": "moderate",
              "cite": "West, Meserve & Stanovich (2012, JPSP)",
              "tip": "Recognizing cognitive biases in other people while assuming personal immunity is NOT reduced by higher IQ and is modestly higher among more cognitively sophisticated participants.",
              "num": 0.12
            },
            {
              "label": "Non-causal base-rate neglect",
              "dir": "mix",
              "r": "r≈.00–.10",
              "bar": 8,
              "tier": "moderate",
              "cite": "Stanovich & West (2008)",
              "tip": "When statistical base rates lack an intuitive causal story, even high-IQ participants frequently weight vivid case anecdotes over prior probabilities.",
              "num": 0.04
            },
            {
              "label": "Framing effects (gain vs. loss wording)",
              "dir": "neg",
              "r": "r≈−.10 to −.15",
              "bar": 12,
              "tier": "moderate",
              "cite": "Stanovich & West (2008); Bruine de Bruin et al. (2007)",
              "tip": "Higher IQ provides only modest protection against risky-choice framing shifts; wording still sways highly educated professionals.",
              "num": -0.12
            },
            {
              "label": "Anchoring susceptibility",
              "dir": "neg",
              "r": "r≈−.10",
              "bar": 10,
              "tier": "moderate",
              "cite": "Bergman et al. (2010); Furnham & Boo (2011)",
              "tip": "Higher cognitive ability reduces anchoring bias slightly, but arbitrary numerical anchors still strongly distort estimates even among high-IQ adults.",
              "num": -0.1
            },
            {
              "label": "Sunk cost fallacy resistance",
              "dir": "pos",
              "r": "r≈.08–.15",
              "bar": 11,
              "tier": "moderate",
              "cite": "Stanovich & West (2008); Bruine de Bruin et al. (2007)",
              "tip": "Only weakly correlated with IQ; honoring sunk costs is driven more by emotional loss aversion and self-justification than lack of computational power.",
              "num": 0.11
            }
          ]
        },
        {
          "title": "Where IQ Strongly Boosts Rationality & Calibration",
          "accent": "teal",
          "rows": [
            {
              "label": "Probabilistic lifespan forecasting accuracy",
              "dir": "pos",
              "r": "−20% error/SD",
              "bar": 30,
              "tier": "causal",
              "cite": "Dawson (2025, JPSP — ELSA cohort + MR)",
              "tip": "Each +1 SD in IQ reduces probabilistic lifespan forecast errors by ~20% (12% error at top vs >26% at bottom), with Mendelian randomization supporting a causal role of cognitive ability in expectation calibration.",
              "num": 0.3,
              "status": "new"
            },
            {
              "label": "Cognitive Reflection Test (CRT) score",
              "dir": "pos",
              "r": "r≈.40–.50",
              "bar": 45,
              "tier": "strong",
              "cite": "Frederick (2005); Toplak et al. (2011)",
              "tip": "Ability to suppress a compelling intuitive wrong answer (e.g., bat-and-ball problem) and engage reflective calculation correlates ~.40–.50 with IQ and numeracy.",
              "num": 0.45
            },
            {
              "label": "Composite Rationality Quotient (CART) ↔ IQ",
              "dir": "pos",
              "r": "r≈.45–.60",
              "bar": 52,
              "tier": "strong",
              "cite": "Stanovich, West & Toplak (2016, The Rationality Quotient)",
              "tip": "Across broad probabilistic, scientific, and calibration tasks, rationality correlates robustly with g while still leaving substantial unique variance.",
              "num": 0.52
            },
            {
              "label": "Syllogistic belief-bias resistance",
              "dir": "pos",
              "r": "r≈.30–.40",
              "bar": 35,
              "tier": "strong",
              "cite": "Stanovich & West (2000)",
              "tip": "Evaluating whether a conclusion logically follows from premises regardless of whether the conclusion sounds believable correlates reliably with fluid intelligence.",
              "num": 0.35
            },
            {
              "label": "Conjunction fallacy resistance (Linda problem)",
              "dir": "pos",
              "r": "r≈.20–.30",
              "bar": 25,
              "tier": "strong",
              "cite": "Stanovich & West (2008)",
              "tip": "Higher-IQ respondents are significantly more likely to recognize that P(A & B) cannot exceed P(A), though many still fall for compelling narratives.",
              "num": 0.25
            },
            {
              "label": "Metacognitive calibration & scope sensitivity",
              "dir": "pos",
              "r": "r≈.25–.35",
              "bar": 30,
              "tier": "moderate",
              "cite": "Bruine de Bruin et al. (2007); Dawson (2025)",
              "tip": "Better alignment between stated confidence and actual accuracy, plus more proportional valuation across orders of magnitude rather than flat emotional scope insensitivity.",
              "num": 0.3
            },
            {
              "label": "Geopolitical superforecasting accuracy (Good Judgment Project)",
              "dir": "pos",
              "r": "r≈.30-.40",
              "bar": 36,
              "tier": "strong",
              "cite": "Mellers, Tetlock et al. (2015, Perspectives on Psychological Science)",
              "tip": "Fluid reasoning (Raven matrices, Shipley-2) and political knowledge strongly predict geopolitical forecasting accuracy, yet raw IQ is necessary rather than sufficient: probabilistic training, actively open-minded thinking, Fermi decomposition, and frequent belief updates multiply accuracy.",
              "num": 0.35,
              "status": "v6"
            },
            {
              "label": "Fake news truth discernment (even for partisan headlines)",
              "dir": "pos",
              "r": "r≈.25-.35",
              "bar": 30,
              "tier": "strong",
              "cite": "Pennycook & Rand (2019, Cognition; 2021, Trends in Cognitive Sciences)",
              "tip": "Higher analytic thinking (CRT) predicts sharper discernment between real and fabricated news headlines even when the falsehood aligns with a reader's own political party, supporting a 'lazy thinking' rather than purely partisan motivated-reasoning account of misinformation.",
              "num": 0.3,
              "status": "v6"
            },
            {
              "label": "Updating social impressions after fake news is explicitly retracted",
              "dir": "pos",
              "r": "higher IQ rebounds to baseline",
              "bar": 38,
              "tier": "moderate",
              "cite": "De keersmaecker & Roets (2017, Intelligence, N=390)",
              "tip": "After participants learned negative claims about a person were fabricated, higher-IQ participants successfully revised their judgments back to control-group baselines, whereas lower-IQ participants retained biased negative impressions even controlling for need for closure and authoritarianism.",
              "num": 0.28,
              "status": "v6"
            }
          ]
        }
      ]
    },
    {
      "id": "creativity-humor",
      "num": "04",
      "domain": "cognition",
      "title": "Creativity, Divergent Thinking & Humor",
      "qualifier": "Updated meta-analyses show intelligence and creativity correlate positively across the full range (weakening the classic 'IQ 120 threshold' ceiling myth), and humor production correlates moderately (~.37–.38) with verbal IQ.",
      "cards": [
        {
          "title": "Creativity & Divergent Thinking",
          "accent": "gold",
          "rows": [
            {
              "label": "Overall IQ ↔ divergent thinking (849 effects)",
              "dir": "pos",
              "r": "r=.25",
              "bar": 25,
              "tier": "strong",
              "cite": "Gerwig et al. (2021, J Intelligence, N=34,610)",
              "tip": "Comprehensive multilevel meta-analysis across 849 effect sizes finds r=.25 overall between intelligence and divergent thinking—stronger than earlier Kim (2005) r=.17 estimate.",
              "num": 0.25
            },
            {
              "label": "Divergent thinking originality (quality over fluency)",
              "dir": "pos",
              "r": "r≈.31–.37",
              "bar": 34,
              "tier": "strong",
              "cite": "Silvia (2015); Gerwig et al. (2021)",
              "tip": "When creativity is scored for genuine originality/cleverness rather than mere quantity of ideas, the correlation with intelligence rises substantially into the .31–.37 range.",
              "num": 0.34
            },
            {
              "label": "Threshold hypothesis (plateau above IQ ~120)",
              "dir": "mix",
              "r": "weak / contested",
              "bar": 22,
              "tier": "contested",
              "cite": "Karwowski et al. (2016); Weiss et al. (2020)",
              "tip": "Necessary Condition Analysis finds high IQ may act as a necessary-but-not-sufficient condition for top creative eminence, yet linear correlations do not vanish cleanly above IQ 120."
            },
            {
              "label": "Both Gf (fluid) and Gc (crystallized) contribute",
              "dir": "pos",
              "r": "r≈.25 each",
              "bar": 25,
              "tier": "strong",
              "cite": "Gerwig et al. (2021); Silvia (2015)",
              "tip": "Divergent thinking correlates similarly with fluid reasoning (recombining novel patterns) and crystallized knowledge (rich semantic memory to draw from).",
              "num": 0.25
            },
            {
              "label": "Creative eminence in science/patents (SMPY)",
              "dir": "pos",
              "r": "linear in top 1%",
              "bar": 35,
              "tier": "strong",
              "cite": "Kell, Lubinski & Benbow (2013, Psychological Science)",
              "tip": "Within the top 1% of youth cognitive ability, the top quartile (top 0.25%) earned dramatically more patents, literary publications, and tenured STEM professorships than the bottom quartile of the top 1%.",
              "num": 0.35
            }
          ]
        },
        {
          "title": "Humor Production, Comprehension & Irony",
          "accent": "teal",
          "rows": [
            {
              "label": "Humor production ability (generating funny captions)",
              "dir": "pos",
              "r": "r≈.37–.38",
              "bar": 38,
              "tier": "strong",
              "cite": "Greengross & Miller (2011); Christensen et al. (2018)",
              "tip": "Rated funniness of spontaneously produced cartoon captions correlates r≈.37–.38 with verbal/general intelligence (correcting v4's exaggerated 'r≈.50–.91' claim).",
              "num": 0.38,
              "status": "corrected"
            },
            {
              "label": "Professional stand-up comedians' verbal IQ",
              "dir": "pos",
              "r": "above norm",
              "bar": 35,
              "tier": "moderate",
              "cite": "Greengross, Martin & Miller (2012)",
              "tip": "Stand-up comedians scored significantly higher on verbal intelligence than college students, consistent with rapid semantic recombination demands.",
              "num": 0.35
            },
            {
              "label": "Dark / black humor comprehension & appreciation",
              "dir": "pos",
              "r": "r≈.25–.35",
              "bar": 30,
              "tier": "moderate",
              "cite": "Willinger et al. (2017, Cognitive Processing, N=156)",
              "tip": "Highest appreciation and comprehension of sick/dark humor cartoons occurred in participants with higher verbal and nonverbal IQ, lower aggression, and better mood stability.",
              "num": 0.3
            },
            {
              "label": "Sarcasm, irony & satire comprehension",
              "dir": "pos",
              "r": "r≈.25–.35",
              "bar": 30,
              "tier": "moderate",
              "cite": "Filippova & Astington (2008); Milanowicz (2013)",
              "tip": "Decoding multi-layer intent (literal vs. implied meaning plus social context) loads reliably on verbal comprehension and theory of mind.",
              "num": 0.3
            },
            {
              "label": "Wordplay / pun fluency",
              "dir": "pos",
              "r": "r≈.30",
              "bar": 30,
              "tier": "moderate",
              "cite": "Feingold & Mazzella (1991)",
              "tip": "Simultaneous lexical access to ambiguous meanings draws directly on crystallized vocabulary and associative fluency.",
              "num": 0.3
            },
            {
              "label": "Slapstick / physical comedy appreciation",
              "dir": "mix",
              "r": "≈null",
              "bar": 8,
              "tier": "moderate",
              "cite": "Ruch & Hehl (1998)",
              "tip": "Simple incongruity-absent physical slapstick shows essentially zero correlation with psychometric intelligence.",
              "num": 0
            }
          ]
        }
      ]
    },
    {
      "id": "metacognition",
      "num": "05",
      "domain": "cognition",
      "title": "Metacognition, Insight & Lucid Dreaming",
      "qualifier": "Metacognitive monitoring shares prefrontal substrates with general intelligence, though direct links between lucid dreaming and raw IQ remain preliminary.",
      "cards": [
        {
          "title": "Metacognition & Insight",
          "accent": "blue",
          "rows": [
            {
              "label": "Metacognitive monitoring accuracy ↔ IQ",
              "dir": "pos",
              "r": "r≈.25–.35",
              "bar": 30,
              "tier": "strong",
              "cite": "Veenman et al. (2006); Fleming & Lau (2014)",
              "tip": "Knowing what you know (and detecting errors in real time) correlates positively with IQ while also contributing unique variance to learning outcomes.",
              "num": 0.3
            },
            {
              "label": "Insight problem solving (Aha! puzzles)",
              "dir": "pos",
              "r": "r≈.30–.40",
              "bar": 35,
              "tier": "moderate",
              "cite": "Chuderski & Jastrzębski (2018)",
              "tip": "Contrary to claims that insight is 'unconscious' and IQ-independent, modern studies show insight puzzle solving loads substantially on working memory and fluid reasoning.",
              "num": 0.35
            },
            {
              "label": "Anterior prefrontal cortex (BA10) volume",
              "dir": "pos",
              "r": "shared substrate",
              "bar": 25,
              "tier": "moderate",
              "cite": "Filevich et al. (2015, J Neurosci — MPI Berlin)",
              "tip": "Frequent lucid dreamers show larger gray-matter volume in rostrolateral/anterior prefrontal cortex (BA10)—the same region supporting waking metacognitive reflection.",
              "num": 0.25
            }
          ]
        },
        {
          "title": "Lucid Dreaming (Emerging / Preliminary)",
          "accent": "purple",
          "rows": [
            {
              "label": "Lucid dreamers: waking metacognitive monitoring",
              "dir": "pos",
              "r": "moderate",
              "bar": 22,
              "tier": "moderate",
              "cite": "Filevich et al. (2015); Baird et al. (2019)",
              "tip": "Frequent lucid dreamers perform better on waking reality-monitoring and thought-monitoring tasks, suggesting a domain-general self-reflection system.",
              "num": 0.22
            },
            {
              "label": "Lucid dreamers: insight puzzle solving",
              "dir": "pos",
              "r": "+25% (small N)",
              "bar": 22,
              "tier": "weak",
              "cite": "Bourke & Shaw (2014, Dreaming)",
              "tip": "Frequent lucid dreamers solved ~25% more compound remote-associate insight puzzles than non-lucid dreamers; modest sample size awaits larger replication.",
              "num": 0.22
            },
            {
              "label": "Direct lucid dreaming frequency ↔ IQ",
              "dir": "mix",
              "r": "not established",
              "bar": 22,
              "tier": "weak",
              "cite": "Baird, Mota-Rolim & Dresler (2019, Neurosci Biobehav Rev)",
              "tip": "No robust, large-sample direct correlation between lucid dreaming frequency and psychometric IQ has been established; the link is primarily to Openness and metacognition."
            }
          ]
        }
      ]
    },
    {
      "id": "genetics",
      "num": "06",
      "domain": "genetics",
      "title": "Behavioral Genetics, GWAS & Within-Family Designs",
      "badge": {
        "text": "New in v5",
        "tone": "causal"
      },
      "qualifier": "Twin heritability rises across development (the Wilson Effect), while 2022–2025 within-sibship GWAS studies reveal how much population polygenic prediction reflects indirect 'genetic nurture' and assortative mating.",
      "stats": [
        {
          "num": "h²≈.70–.80",
          "label": "Adult twin IQ heritability (Wilson Effect)",
          "tone": "gold"
        },
        {
          "num": "R²≈12–16%",
          "label": "EA4 polygenic score variance (Okbay 2022)",
          "tone": "blue"
        },
        {
          "num": "~40–50%",
          "label": "PGS attenuation inside families (Howe 2022)",
          "tone": "teal"
        },
        {
          "num": "rg=.35",
          "label": "Childhood IQ ↔ longevity genes (Hill & Deary 2025)",
          "tone": "gold"
        }
      ],
      "cards": [
        {
          "title": "Twin Heritability & Developmental Trajectories",
          "accent": "gold",
          "rows": [
            {
              "label": "Wilson Effect: IQ heritability rises with age",
              "dir": "pos",
              "r": "h²: .20 → .80",
              "bar": 75,
              "tier": "strong",
              "cite": "Haworth et al. (2010, Mol Psychiatry); Bouchard (2013)",
              "tip": "Across 11,000+ twin pairs, IQ heritability climbs from ~.20 in infancy and ~.41 in childhood to ~.66–.80 in adulthood as people increasingly select environments matching their genetic predispositions.",
              "num": 0.75
            },
            {
              "label": "Identical twins reared apart IQ similarity",
              "dir": "pos",
              "r": "r≈.72–.78",
              "bar": 75,
              "tier": "strong",
              "cite": "Bouchard et al. (1990, Science); Segal (2012)",
              "tip": "Monozygotic twins separated early in life correlate ~.72–.78 on adult IQ (slightly lower than the ~.86 MZ-together correlation), demonstrating major genetic contribution alongside environmental effects.",
              "num": 0.75
            },
            {
              "label": "Unrelated 'virtual twins' raised together",
              "dir": "mix",
              "r": "r: .28 → .11",
              "bar": 11,
              "tier": "strong",
              "cite": "Segal et al. (2007); Plomin & von Stumm (2018)",
              "tip": "Same-age unrelated siblings raised in the same household correlate ~.25–.30 in early childhood, fading toward ~.00–.11 by late adolescence as shared family environment wanes.",
              "num": 0.11,
              "status": "new"
            },
            {
              "label": "Specific abilities have genetic architecture beyond g",
              "dir": "pos",
              "r": "747K twin pairs",
              "bar": 50,
              "tier": "strong",
              "cite": "Procopio et al. (2022, Nature Human Behaviour)",
              "tip": "Meta-analysis of 747,000+ twin pairs across 77 studies shows verbal, spatial, and quantitative abilities carry substantial specific genetic variance independent of g.",
              "num": 0.5
            },
            {
              "label": "SES × Heritability (Scarr-Rowe interaction)",
              "dir": "mix",
              "r": "US yes / EU weak",
              "bar": 22,
              "tier": "contested",
              "cite": "Turkheimer et al. (2003); Tucker-Drob & Bates (2016, Psych Sci)",
              "tip": "In US samples, IQ heritability is lower in poverty and higher in affluence (Scarr-Rowe); in Western Europe and Australia with stronger social safety nets, the interaction is near zero."
            }
          ]
        },
        {
          "title": "Molecular GWAS & Within-Family Attenuation",
          "accent": "blue",
          "rows": [
            {
              "label": "Intelligence GWAS loci & neurodevelopmental pathways",
              "dir": "pos",
              "r": "205 loci / >1,000 genes",
              "bar": 30,
              "tier": "strong",
              "cite": "Savage et al. (2018, Nature Genetics, N=269,867)",
              "tip": "Largest intelligence GWAS identified 205 genomic loci enriched in genes regulating neurogenesis, neuron differentiation, and synaptic structure; intelligence is massively polygenic.",
              "num": 0.3,
              "status": "new"
            },
            {
              "label": "Polygenic scores (PGS) predicting IQ & education",
              "dir": "pos",
              "r": "r≈.25–.38 (R² 7–16%)",
              "bar": 32,
              "tier": "strong",
              "cite": "Lee et al. (2018); Okbay et al. (2022, Nature Genetics, N=3M)",
              "tip": "EA4 polygenic scores predict ~12–16% of variance in educational attainment and ~7–10% in cognitive test scores in European-ancestry samples (attenuating in other ancestries due to LD structure).",
              "num": 0.32,
              "status": "new"
            },
            {
              "label": "Within-sibship GWAS attenuation (genetic nurture)",
              "dir": "neg",
              "r": "~40–50% smaller",
              "bar": 45,
              "tier": "causal",
              "cite": "Howe et al. (2022, Nature Genetics, N=178,086 siblings)",
              "tip": "Comparing biological siblings removes population stratification, assortative mating, and parental 'genetic nurture': direct genetic effects on cognition/education shrink by ~40–50%, and EA ↔ BMI genetic correlation drops toward zero!",
              "num": -0.45,
              "status": "new"
            },
            {
              "label": "Childhood IQ ↔ parental longevity genetic overlap",
              "dir": "pos",
              "r": "rg=.35",
              "bar": 35,
              "tier": "strong",
              "cite": "Hill & Deary (2025, Genomic Psychiatry, N=12.4K / 389K)",
              "tip": "First molecular genetic correlation linking childhood cognitive function directly to parental lifespan (rg=0.35, p=.01), showing shared pleiotropic biology alongside health-behavior pathways.",
              "num": 0.35,
              "status": "new"
            },
            {
              "label": "IQ genetic correlation with psychopathology",
              "dir": "neg",
              "r": "mixed (ASD + / ADHD −)",
              "bar": 20,
              "tier": "strong",
              "cite": "Savage et al. (2018); Grove et al. (2019); Bruins et al.",
              "tip": "Intelligence-associated alleles correlate negatively with ADHD (rg≈−.36), depression, and schizophrenia, yet correlate POSITIVELY with autism spectrum disorder polygenic risk (rg≈+.20) despite lower average IQ in clinical ASD.",
              "num": -0.2
            },
            {
              "label": "GWAS link: higher cognitive PGS ↔ lifelong sexlessness",
              "dir": "pos",
              "r": "significant rg",
              "bar": 22,
              "tier": "moderate",
              "cite": "Abdellaoui et al. (2025, PNAS, UK Biobank)",
              "tip": "Large-scale GWAS found genetic correlations linking never having had sex with higher educational attainment, intelligence, introversion, and autism spectrum traits, alongside lower substance use.",
              "num": 0.22,
              "status": "new"
            }
          ]
        }
      ]
    },
    {
      "id": "childhood",
      "num": "07",
      "domain": "genetics",
      "title": "Childhood & Developmental Milestones",
      "qualifier": "Early language milestones are far stronger predictors of later intelligence than gross motor milestones. Extremely early milestones carry high specificity but low sensitivity (many bright kids hit typical milestones).",
      "cards": [
        {
          "title": "Language & Early Cognitive Markers",
          "accent": "teal",
          "rows": [
            {
              "label": "Earlier first words & vocabulary explosion",
              "dir": "pos",
              "r": "r≈.20–.30",
              "bar": 25,
              "tier": "strong",
              "cite": "Murray et al. (2007); Flensborg-Madsen & Mortensen (2018)",
              "tip": "Earlier speech onset and steeper 18–24 month vocabulary growth predict higher adult IQ; in Davidson/Ruf gifted samples (IQ>145), average first words occur ~9 months vs ~12 months norm.",
              "num": 0.25
            },
            {
              "label": "Early sentence formation (<24 months)",
              "dir": "pos",
              "r": "β=−.17 (age)",
              "bar": 20,
              "tier": "moderate",
              "cite": "Flensborg-Madsen & Mortensen (2018, Pediatrics)",
              "tip": "In the Copenhagen Perinatal Cohort, earlier milestone attainment in language and social communication predicted higher adult intelligence at age 20–34.",
              "num": 0.2
            },
            {
              "label": "Precocious sight-reading (before age 4–5)",
              "dir": "pos",
              "r": "strong marker",
              "bar": 35,
              "tier": "moderate",
              "cite": "Ruf (2005); Gross (2006)",
              "tip": "Spontaneous early reading before formal instruction strongly correlates with high verbal IQ, though late readers can also be profoundly gifted (especially with dyslexia / 2e profiles).",
              "num": 0.35
            },
            {
              "label": "Milestones at 24 months → IQ at age 5–6",
              "dir": "pos",
              "r": "R²≈.15–.20",
              "bar": 42,
              "tier": "moderate",
              "cite": "Bayley / longitudinal developmental cohorts",
              "tip": "Combined early language, symbolic play, and attention-habituation milestones by age 2 explain ~15–20% of IQ variance in early childhood (infant visual habituation is an even better marker than motor scales).",
              "num": 0.42
            },
            {
              "label": "Infant visual novelty preference / habituation",
              "dir": "pos",
              "r": "r≈.35–.45",
              "bar": 40,
              "tier": "strong",
              "cite": "Fagan et al. (2007); Kavšek (2004) meta-analysis",
              "tip": "How quickly an infant loses interest in a familiar stimulus and shifts gaze to a novel one (information processing efficiency) predicts childhood IQ far better than Bayley motor scores.",
              "num": 0.4,
              "status": "new"
            }
          ]
        },
        {
          "title": "Motor, Social & Gifted Child Patterns",
          "accent": "gold",
          "rows": [
            {
              "label": "Earlier unaided walking / standing",
              "dir": "pos",
              "r": "r≈.10–.15",
              "bar": 12,
              "tier": "moderate",
              "cite": "Murray et al. (2007, BMJ — 1966 Northern Finland Birth Cohort)",
              "tip": "Earlier infant standing/walking predicts slightly higher adult executive function and educational attainment—weaker than language milestones, reflecting general neurodevelopmental pacing.",
              "num": 0.12
            },
            {
              "label": "Spontaneous categorization / sorting as toddler",
              "dir": "pos",
              "r": "observational",
              "bar": 25,
              "tier": "weak",
              "cite": "Ruf (2005); Baron-Cohen (2002)",
              "tip": "Sorting toys by taxonomy, size, or abstract attribute reflects early rule-extraction and systemizing tendencies.",
              "num": 0.25
            },
            {
              "label": "Preference for older peers or adult conversation",
              "dir": "pos",
              "r": "clinical",
              "bar": 45,
              "tier": "weak",
              "cite": "Gross (2006); Silverman (2013)",
              "tip": "Commonly documented in high-IQ children seeking matched conversational complexity rather than indicating inherent social deficit."
            },
            {
              "label": "Asynchronous development (cognition > emotion)",
              "dir": "pos",
              "r": "clinical",
              "bar": 45,
              "tier": "moderate",
              "cite": "Silverman (1997); Webb et al. (2005)",
              "tip": "Adult-level abstract reasoning paired with age-typical emotional regulation can trigger frustration and occasional misdiagnosis when teachers mistake boredom for ADHD."
            },
            {
              "label": "Academic acceleration in profoundly gifted youth",
              "dir": "pos",
              "r": "beneficial",
              "bar": 35,
              "tier": "strong",
              "cite": "Gross (2006); Wai et al. (2010, SMPY); Steenbergen-Hu et al. (2016)",
              "tip": "Meta-analyses and 30-year SMPY follow-ups show grade-skipping and acceleration improve BOTH academic achievement and long-term psychological wellbeing—refuting myths that acceleration harms social adjustment.",
              "num": 0.35,
              "status": "new"
            }
          ]
        }
      ]
    },
    {
      "id": "aging",
      "num": "08",
      "domain": "genetics",
      "title": "Aging, Cognitive Reserve & Lifespan Stability",
      "qualifier": "Rank-order IQ is one of the most stable psychological traits across an entire human life (Breit et al., 2024), while fluid speed peaks in the 20s and overall cognitive-personality functioning peaks in midlife (ages 55–60).",
      "cards": [
        {
          "title": "Lifespan Stability & Peak Trajectories",
          "accent": "gold",
          "rows": [
            {
              "label": "Rank-order stability across 59–79 years",
              "dir": "pos",
              "r": "r=.67 (59y) / .54 (79y)",
              "bar": 67,
              "tier": "strong",
              "cite": "Deary et al. (2013, LBC1921); Breit et al. (2024, Psych Bull)",
              "tip": "Breit et al. (2024) meta-analysis confirms extraordinary lifespan rank-order stability of cognitive abilities—from r≈.67 over 59 years to r≈.54 across nearly eight decades.",
              "num": 0.67,
              "status": "new"
            },
            {
              "label": "Overall psychological functioning peaks in midlife",
              "dir": "mix",
              "r": "peak age 55–60",
              "bar": 22,
              "tier": "strong",
              "cite": "Gignac & Zajenkowski (2025, Intelligence, 113:101961)",
              "tip": "Integrating fluid reasoning, crystallized knowledge, emotional stability, conscientiousness, and financial literacy shows overall real-world human functioning peaks around ages 55–60—not in the 20s!",
              "status": "new"
            },
            {
              "label": "Fluid (Gf) vs. Crystallized (Gc) divergence",
              "dir": "mix",
              "r": "Gf ↓25+ / Gc ↑60s",
              "bar": 22,
              "tier": "strong",
              "cite": "Hartshorne & Germine (2015, Psych Sci, N=48,537)",
              "tip": "Processing speed peaks ~18–20 and working memory ~25–30, whereas vocabulary and general knowledge continue rising into the late 60s."
            },
            {
              "label": "Childhood IQ → midlife biological aging pace",
              "dir": "neg",
              "r": "slower aging",
              "bar": 22,
              "tier": "strong",
              "cite": "Schaefer et al. (2016, J Gerontol B — Dunedin Study)",
              "tip": "Higher childhood IQ predicts slower multi-organ biological aging (epigenetic clocks, cardiovascular, pulmonary, and dental biomarkers) at ages 38–45.",
              "num": -0.22
            },
            {
              "label": "Childhood IQ → midlife Brain-Age gap at 45",
              "dir": "neg",
              "r": "β=−.17",
              "bar": 17,
              "tier": "strong",
              "cite": "Elliott et al. (2021, Molecular Psychiatry — Dunedin Study)",
              "tip": "At identical chronological age 45, MRI-estimated brain-age spanned 24 to 72 years; lower childhood IQ predicted older brain-age and accelerated structural decline.",
              "num": -0.17
            }
          ]
        },
        {
          "title": "Cognitive Reserve, Dementia & Family Factors",
          "accent": "blue",
          "rows": [
            {
              "label": "Cognitive reserve delays dementia symptom onset",
              "dir": "pos",
              "r": "+5–10 yrs delay",
              "bar": 30,
              "tier": "strong",
              "cite": "Stern (2002, 2012, Lancet Neurology)",
              "tip": "Higher baseline IQ and education allow the brain to compensate for neuropathology longer, delaying clinical dementia diagnosis by years.",
              "num": 0.3
            },
            {
              "label": "Alzheimer's amyloid plaque protection (NONE)",
              "dir": "mix",
              "r": "≈null pathology",
              "bar": 8,
              "tier": "strong",
              "cite": "Stern (2012); Brayne et al. (2010)",
              "tip": "Crucial null: high IQ does NOT prevent Alzheimer's plaques or tangles from accumulating—it buffers clinical symptoms until pathology overwhelms compensation.",
              "num": 0
            },
            {
              "label": "Steeper post-diagnosis decline cliff (paradox)",
              "dir": "pos",
              "r": "faster once onset",
              "bar": 25,
              "tier": "moderate",
              "cite": "Stern (2012); Hall et al. (2007)",
              "tip": "Because high-reserve individuals absorb more hidden pathology before crossing the clinical threshold, decline after symptom onset often proceeds more steeply.",
              "num": 0.25
            },
            {
              "label": "Advanced paternal age (>40) → offspring IQ",
              "dir": "neg",
              "r": "small (−1 to −2 pts)",
              "bar": 8,
              "tier": "moderate",
              "cite": "Saha et al. (2009); Janecka et al. (2017)",
              "tip": "Modest association with de novo germline mutations; largely attenuated in within-family sibling designs (older fathers who delay childbearing also have higher baseline SES/IQ).",
              "num": -0.06
            },
            {
              "label": "Wisdom (Berlin Paradigm) ↔ intelligence",
              "dir": "pos",
              "r": "r≈.30",
              "bar": 30,
              "tier": "moderate",
              "cite": "Baltes & Staudinger (2000)",
              "tip": "Fluid and crystallized intelligence correlate ~.30 with life-pragmatic wisdom: cognitive capacity is helpful, but life experience and openness are equally essential.",
              "num": 0.3
            }
          ]
        },
        {
          "title": "Cognitive Reserve, Technology & Dementia Pathways",
          "accent": "teal",
          "rows": [
            {
              "label": "Everyday digital technology use in adults 50+ & cognitive decline",
              "dir": "pos",
              "r": "OR=0.42 decline risk",
              "bar": 42,
              "tier": "strong",
              "cite": "Benge & Scullin (2025, Nature Human Behaviour, N=411,430)",
              "tip": "Meta-analysis across 411,430 older adults (mean baseline age 68.7) directly tested 'digital dementia' against 'technological reserve'. Routine smartphone, computer, and internet use predicted substantially lower cognitive impairment risk and slower decline, contradicting digital-dementia panic.",
              "num": 0.32,
              "status": "v6"
            },
            {
              "label": "Intelligence vs. education causal protection against Alzheimer's (MR)",
              "dir": "neg",
              "r": "OR=0.65 per +1 SD IQ",
              "bar": 35,
              "tier": "causal",
              "cite": "Anderson et al. (2020, Int J Epidemiol, IGAP N=54,162, Multivariable MR)",
              "tip": "In univariable Mendelian randomization, both education (OR=0.63/SD) and intelligence (OR=0.65/SD) lower Alzheimer's odds. In multivariable MR adjusting for both jointly, the direct protective path of schooling attenuates while intelligence retains the primary causal protective signal.",
              "num": -0.24,
              "status": "v6"
            },
            {
              "label": "Lifetime cognitive rank stability from age 11 to age 77 & age 90",
              "dir": "pos",
              "r": "r=.73 (77) / .67 (90)",
              "bar": 70,
              "tier": "strong",
              "cite": "Deary et al. (2000, Intelligence; 2013, Psychological Science, LBC1921)",
              "tip": "Follow-ups of the 1932 Scottish Mental Survey show childhood Moray House Test scores at age 11 correlate r=.63 uncorrected (.73 range-corrected) at age 77 and r=.54 uncorrected (.67 range-corrected) at age 90, accounting for roughly half the variance in late-life ability.",
              "num": 0.7,
              "status": "v6"
            },
            {
              "label": "Childhood IQ accounts for 68% of late-life cortical thickness <-> IQ link",
              "dir": "pos",
              "r": "68% explained by age-11 IQ",
              "bar": 68,
              "tier": "strong",
              "cite": "Karama, Deary et al. (2014, Molecular Psychiatry, LBC1936 N=588)",
              "tip": "In 73-year-olds from the Lothian Birth Cohort 1936, over two-thirds (68%) of the association between cortical thickness and old-age cognitive ability was already explained by age-11 childhood IQ, demonstrating lifelong brain-cognition continuity rather than purely late-life sparing.",
              "num": 0.44,
              "status": "v6"
            }
          ]
        }
      ]
    },
    {
      "id": "environment",
      "num": "09",
      "domain": "genetics",
      "title": "Environmental & Causal Factors",
      "badge": {
        "text": "Causal Evidence",
        "tone": "causal"
      },
      "qualifier": "Not everything is fixed at birth. Neurotoxins, micronutrient deficiency, severe deprivation, and compulsory schooling have rigorous natural-experiment or randomized causal evidence.",
      "causalNote": {
        "title": "Top 3 Proven Population-Level Causal Levers",
        "paragraphs": [
          "1. Compulsory Education (+1 to +5 IQ pts/year): Ritchie & Tucker-Drob (2018, Psychological Science) meta-analyzed 42 quasi-experimental datasets (N>600,000) and found education is the most consistent, durable causal booster of intelligence test scores across the lifespan.",
          "2. Lead Removal (No Safe Threshold): Blood lead from 2.4 → 10 μg/dL drops IQ by ~3.9 points, with steepest losses at low doses (Lanphear et al., 2005); Reuben et al. (2017, JAMA) showed childhood lead causes lifelong IQ loss and downward SES mobility by age 38.",
          "3. Salt Iodization (Up to +15 IQ pts in deficient zones): Severe prenatal iodine deficiency causes up to −15 IQ points; US salt iodization in the 1920s raised regional IQ by ~3.5–15 points specifically in iodine-poor goiter-belt states (Feyrer et al., 2017)."
        ]
      },
      "cards": [
        {
          "title": "Neurotoxins & Biological Insults",
          "accent": "red",
          "rows": [
            {
              "label": "Childhood blood lead (>10 μg/dL & low-level <7.5)",
              "dir": "neg",
              "r": "−4 to −7 pts",
              "bar": 35,
              "tier": "causal",
              "cite": "Lanphear et al. (2005, EHP); Reuben et al. (2017, JAMA)",
              "tip": "Zero safe threshold: steepest IQ loss occurs below 10 μg/dL. Dunedin longitudinal data confirms childhood lead exposure reduces adult IQ and SES 30 years later.",
              "num": -0.35
            },
            {
              "label": "Prenatal alcohol exposure (FASD)",
              "dir": "neg",
              "r": "−5 to −30 pts",
              "bar": 45,
              "tier": "causal",
              "cite": "Streissguth et al. (1989); Mattson et al. (2019)",
              "tip": "Leading preventable cause of neurodevelopmental disability; full Fetal Alcohol Syndrome averages IQ ~70, with dose-dependent executive deficits across the spectrum.",
              "num": -0.45
            },
            {
              "label": "Ambient air pollution (PM2.5 / traffic NO2)",
              "dir": "neg",
              "r": "−1 to −3 pts",
              "bar": 15,
              "tier": "moderate",
              "cite": "Sunyer et al. (2015, PLOS Med); Zhang et al. (2018, PNAS)",
              "tip": "Chronic childhood exposure to traffic particulate matter impairs working-memory growth trajectories and adult verbal/math test performance via neuroinflammation.",
              "num": -0.15
            },
            {
              "label": "Childhood secondhand smoke exposure",
              "dir": "neg",
              "r": "small deficit",
              "bar": 12,
              "tier": "moderate",
              "cite": "Yolton et al. (2005, EHP, N=4,399)",
              "tip": "Serum cotinine levels in non-smoking children inversely predict reading, math, and visuospatial reasoning even after controlling for parental education and SES.",
              "num": -0.12
            },
            {
              "label": "Hospitalization for severe infection",
              "dir": "neg",
              "r": "−1.76 IQ pts",
              "bar": 12,
              "tier": "moderate",
              "cite": "Benros et al. (2015, PLOS ONE — Danish conscripts, N=190,000)",
              "tip": "Dose-response relationship: each hospital admission for infection predicts lower adult conscript IQ (~1.76 pts for any infection; up to −9.4 pts for ≥5 infections), likely via systemic neuroinflammation.",
              "num": -0.12
            },
            {
              "label": "High-dose fluoride (>1.5 mg/L, well above US tap)",
              "dir": "neg",
              "r": "contested at low dose",
              "bar": 15,
              "tier": "contested",
              "cite": "NTP Monograph (2024); Choi et al. (2012); Guth et al. (2020)",
              "tip": "Meta-analyses link high natural groundwater fluoride (>1.5 mg/L) to lower child IQ, while evidence at standard US/Western municipal fluoridation (0.7 mg/L) remains inconclusive/contested.",
              "num": -0.15
            },
            {
              "label": "High-altitude chronic hypoxia (>3,500m)",
              "dir": "neg",
              "r": "modest deficit",
              "bar": 18,
              "tier": "moderate",
              "cite": "Virués-Ortega et al. (2004)",
              "tip": "Prolonged severe hypoxia at extreme altitude impairs attention, memory, and processing speed in non-adapted migrants; indigenous high-altitude populations show physiological adaptation.",
              "num": -0.18
            },
            {
              "label": "Childhood aircraft noise exposure (near airports)",
              "dir": "neg",
              "r": "reading/memory ↓",
              "bar": 14,
              "tier": "moderate",
              "cite": "Stansfeld et al. (2005, Lancet — RANCH study)",
              "tip": "Chronic environmental aircraft noise at schools causally impairs reading comprehension and recognition memory via attentional disruption.",
              "num": -0.14
            }
          ]
        },
        {
          "title": "Education, Adoption & Poverty Cognitive Load",
          "accent": "blue",
          "rows": [
            {
              "label": "Additional year of compulsory schooling",
              "dir": "pos",
              "r": "+1 to +5 pts/yr",
              "bar": 35,
              "tier": "causal",
              "cite": "Ritchie & Tucker-Drob (2018, Psychological Science, N>600K)",
              "tip": "Meta-analysis of school-cutoff and compulsory-schooling natural experiments proves ~1–5 IQ points (mean ~3.4) gained per additional year of education, persisting across life (correcting v4's '+0.6–1' label).",
              "num": 0.35,
              "status": "corrected"
            },
            {
              "label": "Adoption from deprivation into higher-SES family",
              "dir": "pos",
              "r": "+4 to +12 pts",
              "bar": 38,
              "tier": "causal",
              "cite": "Kendler et al. (2015, PNAS — Swedish siblings); van IJzendoorn et al. (2005)",
              "tip": "Swedish sibling-adoption data (Kendler et al., 2015) proved adopted-away brothers raised in higher-education homes scored +4.4 IQ points higher than their biological brothers raised in lower-SES homes; gains from severe orphanage deprivation reach +10–15 pts.",
              "num": 0.38
            },
            {
              "label": "Poverty / financial scarcity cognitive load",
              "dir": "neg",
              "r": "≈−13 pts (contested)",
              "bar": 25,
              "tier": "contested",
              "cite": "Mani et al. (2013, Science); Carvalho et al. (2016, AER)",
              "tip": "Mani et al. reported acute financial stress temporarily reduced functional fluid performance by ~13 IQ points in Indian farmers/mall shoppers; subsequent replications (Carvalho et al., 2016; Shah et al.) found smaller or null effects on pure fluid IQ while confirming attentional tunneling.",
              "num": -0.25,
              "status": "corrected"
            },
            {
              "label": "Urban green space / nature exposure in childhood",
              "dir": "pos",
              "r": "small (+2–3 pts)",
              "bar": 12,
              "tier": "moderate",
              "cite": "Bijnens et al. (2020, PLOS Med — Belgian twins, N=620)",
              "tip": "Higher residential greenness associated with ~2.6 higher child IQ points in urban (not rural) areas even after SES controls; plausible stress-reduction and lower-pollution pathways (fixed v4's broken fertility tooltip!).",
              "num": 0.12,
              "status": "corrected"
            },
            {
              "label": "Severe early institutional deprivation (Romanian orphanages)",
              "dir": "neg",
              "r": "−15 to −20 pts",
              "bar": 50,
              "tier": "causal",
              "cite": "Nelson et al. (2007, Science — BEIP RCT)",
              "tip": "Bucharest Early Intervention Project RCT showed profound deprivation slashes IQ, and foster care before age 2 recovers ~8–10 IQ points compared to remaining institutionalized.",
              "num": -0.5,
              "status": "new"
            }
          ]
        },
        {
          "title": "Interventions, Physical Climate & Early-Life Policy",
          "accent": "teal",
          "rows": [
            {
              "label": "Early childhood IQ intervention fadeout after program exit",
              "dir": "mix",
              "r": "converges toward 0 (39 RCTs)",
              "bar": 28,
              "tier": "causal",
              "cite": "Protzko (2015, Intelligence, 39 RCTs, N=7,584)",
              "tip": "Meta-analysis of 39 randomized early interventions proves IQ gains systematically fade after programs end because treated children lose their score advantage rather than controls catching up, supporting a reactive-environment model even when non-cognitive adult outcomes (graduation, earnings) persist.",
              "num": 0.05,
              "status": "v6"
            },
            {
              "label": "Cumulative school-year heat exposure without air conditioning",
              "dir": "neg",
              "r": "-1% learning per +1°F",
              "bar": 32,
              "tier": "causal",
              "cite": "Park, Goodman, Hurwitz & Smith (2020, AEJ: Economic Policy, N=10M PSAT)",
              "tip": "Panel analysis of 10 million U.S. students taking repeated PSAT exams shows hot school days causally impair cumulative skill learning, while school air conditioning almost completely offsets the thermal cognitive penalty.",
              "num": -0.18,
              "status": "v6"
            },
            {
              "label": "Long-term ambient air pollution (PM10, SO2, NO2) exposure",
              "dir": "neg",
              "r": "causal verbal & math drop",
              "bar": 30,
              "tier": "causal",
              "cite": "Zhang, Chen & Zhang (2018, PNAS, China CFPS longitudinal panel)",
              "tip": "Quasi-experimental longitudinal tracking shows cumulative air pollution degrades both verbal and math test performance, with steepening damage in older adults and stronger verbal losses among men and less-educated groups.",
              "num": -0.16,
              "status": "v6"
            },
            {
              "label": "Adopted-away full brother raised in higher-SES home (Swedish registry)",
              "dir": "pos",
              "r": "+4.41 IQ pts (full sibs)",
              "bar": 44,
              "tier": "causal",
              "cite": "Kendler et al. (2015, PNAS, 436 full-sib & 2,341 half-sib pairs)",
              "tip": "Swedish national cosibling adoption control study comparing biological brothers at military enlistment (ages 18-20): adopted brothers raised in higher-education homes scored +4.41 IQ points above home-reared full brothers (+3.18 pts in half-siblings), gaining +1.71 to +1.94 points per unit of adoptive parental education.",
              "num": 0.29,
              "status": "v6"
            }
          ]
        }
      ]
    },
    {
      "id": "nutrition",
      "num": "10",
      "domain": "genetics",
      "title": "Nutrition, Micronutrients & Perinatal Factors",
      "qualifier": "Micronutrients have powerful causal IQ effects when correcting DEFICIENCY—but almost zero boosting effect when supplementing already well-nourished children. Note: FADS2 × breastfeeding failed replication in 2024 UK Biobank.",
      "cards": [
        {
          "title": "Deficiencies & Prenatal Environment",
          "accent": "red",
          "rows": [
            {
              "label": "Prenatal / childhood iodine deficiency",
              "dir": "neg",
              "r": "−12 to −15 pts",
              "bar": 48,
              "tier": "causal",
              "cite": "Zimmermann (2009); Feyrer et al. (2017, AEJ)",
              "tip": "Single largest preventable nutritional cause of intellectual loss worldwide. Severe deficiency costs 12–15 IQ points; universal salt iodization eliminates the gap.",
              "num": -0.48
            },
            {
              "label": "Early childhood iron-deficiency anemia",
              "dir": "neg",
              "r": "−6 to −10 pts",
              "bar": 32,
              "tier": "causal",
              "cite": "Lozoff et al. (2006, Arch Pediatr Adolesc Med)",
              "tip": "Severe iron deficiency in the first 2 years disrupts myelination and dopamine signaling, leaving cognitive deficits that can persist into adolescence even after iron repletion.",
              "num": -0.32
            },
            {
              "label": "General stunting / protein-energy malnutrition",
              "dir": "neg",
              "r": "−5 to −15 pts",
              "bar": 38,
              "tier": "causal",
              "cite": "Grantham-McGregor et al. (2007, Lancet)",
              "tip": "Chronic early-life undernutrition directly impairs brain volume growth and myelination; early nutritional + psychosocial stimulation RCTs recover significant ground.",
              "num": -0.38
            },
            {
              "label": "Low birth weight (<2,500g) & very preterm birth",
              "dir": "neg",
              "r": "−5 to −12 pts",
              "bar": 30,
              "tier": "strong",
              "cite": "Twilhaar et al. (2018, JAMA Pediatrics meta-analysis)",
              "tip": "Very preterm infants (<32 weeks) average ~12–13 IQ points below term peers, reflecting interrupted third-trimester cortical folding and white-matter maturation.",
              "num": -0.3
            },
            {
              "label": "Maternal folate, B12 & zinc deficiency",
              "dir": "neg",
              "r": "deficiency only",
              "bar": 18,
              "tier": "moderate",
              "cite": "Black (2008); Sandstead et al. (1998)",
              "tip": "Deficiencies impair neural tube closure, myelination (B12), and attention/memory (zinc); supplementing deficient mothers helps, while megadosing adequate diets does not raise IQ.",
              "num": -0.18
            },
            {
              "label": "Maternal omega-3 / DHA adequacy",
              "dir": "pos",
              "r": "modest / prenatal",
              "bar": 12,
              "tier": "moderate",
              "cite": "Helland et al. (2003); Gould et al. (2013) Cochrane review",
              "tip": "DHA is a primary structural lipid in cortical gray matter and retina; observational fish-intake links are partly SES-confounded, and RCTs of prenatal DHA show small or null IQ gains in well-nourished populations (fixed v4's broken spousal-IQ tooltip!).",
              "num": 0.12,
              "status": "corrected"
            }
          ]
        },
        {
          "title": "Breastfeeding, Maternal IQ & Birth Order",
          "accent": "gold",
          "rows": [
            {
              "label": "Maternal IQ (strongest single child IQ predictor)",
              "dir": "pos",
              "r": "r≈.45–.55",
              "bar": 50,
              "tier": "strong",
              "cite": "Der et al. (2006, BMJ); Bouchard & McGue (1981)",
              "tip": "Combines ~50% shared genetics, prenatal environment, and postnatal cognitive environment—making maternal IQ the critical confounder in almost all child nutrition and parenting studies.",
              "num": 0.5
            },
            {
              "label": "Breastfeeding ↔ IQ after controlling for maternal IQ",
              "dir": "mix",
              "r": "≈0 to +2 pts",
              "bar": 8,
              "tier": "strong",
              "cite": "Der et al. (2006, BMJ); Colen & Ramey (2014) sibling design",
              "tip": "Raw breastfeeding correlates with +4–5 IQ points, but controlling for maternal IQ and comparing differently-fed siblings collapses the effect to near zero (PROBIT cluster-RCT still found modest +2–5 verbal advantage in Belarus).",
              "num": 0.05
            },
            {
              "label": "FADS2 gene × breastfeeding (+6.8 IQ pts)",
              "dir": "mix",
              "r": "FAILED REPLICATION",
              "bar": 8,
              "tier": "debunked",
              "cite": "Caspi et al. (2007, PNAS) vs. UK Biobank (2024, N=335,650)",
              "tip": "Classic candidate gene-environment claim failed to replicate in Steer (2010), Hartwig (2019), and a 2024 UK Biobank study of 335,650 people—likely a population-stratification artifact.",
              "num": 0,
              "status": "debunked"
            },
            {
              "label": "Birth order (firstborn IQ advantage)",
              "dir": "pos",
              "r": "+1 to +2.3 pts",
              "bar": 8,
              "tier": "strong",
              "cite": "Kristensen & Bjerkedal (2007, Science, N=250K); Rohrer et al. (2015, PNAS)",
              "tip": "Real but tiny (~1.5–2.3 IQ points) social effect—secondborns raised as eldest after an older sibling's death also show the advantage, pointing to tutoring/resource dilution rather than gestational biology.",
              "num": 0.08
            },
            {
              "label": "Childhood fish consumption (2+ servings/week)",
              "dir": "pos",
              "r": "+3 to +5 pts (confounded)",
              "bar": 15,
              "tier": "moderate",
              "cite": "Liu et al. (2017, Scientific Reports); Hibbeln et al. (2007)",
              "tip": "Associated with higher child IQ and better sleep quality; partly DHA neurobiology and substantially confounded by family SES and maternal diet.",
              "num": 0.15
            }
          ]
        }
      ]
    },
    {
      "id": "personality",
      "num": "11",
      "domain": "personality",
      "title": "Big Five Personality & Traits",
      "qualifier": "Grounded in Stanek & Ones (2023, PNAS)—the largest synthesis in history (60,690 relations, 3,543 meta-analyses, millions of participants). Corrects two widespread v4 myths: Introversion does NOT correlate positively with IQ, and Conscientiousness overall is near-zero with g.",
      "cards": [
        {
          "title": "The Big Five Factors (Stanek & Ones, 2023 PNAS)",
          "accent": "gold",
          "rows": [
            {
              "label": "Openness to Experience (especially Intellect)",
              "dir": "pos",
              "r": "r≈.25–.33",
              "bar": 29,
              "tier": "strong",
              "cite": "Stanek & Ones (2023, PNAS); Ackerman & Heggestad (1997)",
              "tip": "The strongest and most replicated Big Five correlate of g, driven primarily by the Intellect/Ideas aspect (curiosity, abstract engagement) rather than mere sensation-seeking.",
              "num": 0.29
            },
            {
              "label": "Neuroticism (emotional instability)",
              "dir": "neg",
              "r": "r≈−.07 to −.10",
              "bar": 9,
              "tier": "strong",
              "cite": "Stanek & Ones (2023, PNAS); Anglim et al. (2022)",
              "tip": "Small but remarkably consistent NEGATIVE correlation across cognitive abilities—test anxiety, chronic worry, and depression consume working-memory bandwidth and reduce scores.",
              "num": -0.09
            },
            {
              "label": "Extraversion (and why 'Introverts are smarter' is false)",
              "dir": "mix",
              "r": "r≈.00 to +.05",
              "bar": 8,
              "tier": "strong",
              "cite": "Stanek & Ones (2023, PNAS); Wolf & Ackerman (2005)",
              "tip": "Overall Extraversion correlates near zero with g (reversing v4's erroneous 'Introversion r≈.15–.20' entry!): its Activity/energy facet is POSITIVE, while Sociability is near zero.",
              "num": 0.02,
              "status": "corrected"
            },
            {
              "label": "Conscientiousness (overall near-zero with g)",
              "dir": "mix",
              "r": "r≈−.02 to +.04",
              "bar": 8,
              "tier": "strong",
              "cite": "Stanek & Ones (2023, PNAS); Moutafi et al. (2004)",
              "tip": "Despite predicting grades and job performance almost as well as IQ, overall Conscientiousness correlates near zero (or slightly negatively for Orderliness) with g—confirming it acts as an independent compensatory trait (corrected v4's '+.10–.20' bar).",
              "num": 0.01,
              "status": "corrected"
            },
            {
              "label": "Agreeableness (overall weakest Big Five link)",
              "dir": "mix",
              "r": "r≈.00 to −.04",
              "bar": 8,
              "tier": "strong",
              "cite": "Stanek & Ones (2023, PNAS)",
              "tip": "Factor-level Agreeableness has the weakest correlation with IQ, because its two aspects cancel each other out: Compassion correlates POSITIVELY while Politeness correlates NEGATIVELY.",
              "num": -0.02
            }
          ]
        },
        {
          "title": "Broad Dispositions & Cognitive Style Traits",
          "accent": "teal",
          "rows": [
            {
              "label": "Intellectual curiosity (epistemic hunger)",
              "dir": "pos",
              "r": "r≈.30–.35",
              "bar": 32,
              "tier": "strong",
              "cite": "DeYoung et al. (2014); von Stumm et al. (2011)",
              "tip": "Curiosity ('the hungry mind') bridges personality and cognitive investment, driving lifelong knowledge acquisition (Gc) alongside effort.",
              "num": 0.32
            },
            {
              "label": "Delay of gratification / low temporal discounting",
              "dir": "pos",
              "r": "r≈.23",
              "bar": 23,
              "tier": "strong",
              "cite": "Shamosh & Gray (2008) meta-analysis",
              "tip": "Higher IQ robustly predicts preferring larger-later rewards over smaller-sooner rewards, with strong shared genetic overlap (rg≈−.63).",
              "num": 0.23
            },
            {
              "label": "Non-conformity & questioning authority",
              "dir": "pos",
              "r": "r≈.18–.25",
              "bar": 21,
              "tier": "moderate",
              "cite": "Onraet et al. (2015); DeYoung (2014)",
              "tip": "Lower automatic deference to tradition or unreasoned authority; rules are evaluated on internal coherence rather than source status.",
              "num": 0.21
            },
            {
              "label": "Perfectionism (MYTH BUSTED: near-zero overall)",
              "dir": "mix",
              "r": "r≈.00",
              "bar": 8,
              "tier": "strong",
              "cite": "Erceg et al. (2024, ClearerThinking, N=3,691); Stricker et al.",
              "tip": "Contrary to the 'perfectionist genius' trope, overall perfectionism shows virtually zero correlation with IQ (adaptive high standards show at most tiny positive links; maladaptive self-criticism tracks neuroticism, not IQ).",
              "num": 0,
              "status": "corrected"
            },
            {
              "label": "Psychological neoteny (retained youthful curiosity)",
              "dir": "pos",
              "r": "theoretical",
              "bar": 45,
              "tier": "weak",
              "cite": "Charlton (2006, Medical Hypotheses)",
              "tip": "Hypothesis that high-IQ adults retain juvenile plasticity, playfulness, and openness to novel domains longer into adulthood."
            }
          ]
        },
        {
          "title": "Compensatory Dynamics Between Traits & Intelligence",
          "accent": "gold",
          "rows": [
            {
              "label": "Intelligence Compensation Hypothesis (fluid IQ <-> orderliness)",
              "dir": "neg",
              "r": "r≈-.10 to -.15 (fluid/order)",
              "bar": 15,
              "tier": "contested",
              "cite": "Moutafi, Furnham & Paltiel (2004, PAID); Rob Henderson synthesis",
              "tip": "Proposes that lower fluid processing speed nudges individuals to cultivate stricter organization, thoroughness, and methodical habits to compensate, whereas high-IQ individuals can more often coast without rigid structure. Modern large-N meta-analyses show the global Big Five C link is near zero, with small negative effects concentrated in specific orderliness facets and selected samples.",
              "num": -0.12,
              "status": "v6"
            }
          ]
        }
      ]
    },
    {
      "id": "facets",
      "num": "12",
      "domain": "personality",
      "title": "Personality Facets — Below the Big Five",
      "qualifier": "Factor-level Big Five scores hide opposite-sign facet relationships. Below the surface, Stanek & Ones (2023, PNAS) and Kaufman's 45-facet analysis reveal striking dissociations.",
      "cards": [
        {
          "title": "Openness & Agreeableness Facets",
          "accent": "teal",
          "rows": [
            {
              "label": "Ideas / Intellect facet (strongest personality bridge)",
              "dir": "pos",
              "r": "r≈.30–.35",
              "bar": 33,
              "tier": "strong",
              "cite": "DeYoung et al. (2014); Stanek & Ones (2023, PNAS)",
              "tip": "Love of abstract debate, conceptual frameworks, and intellectual engagement—accounts for most of the Big Five Openness ↔ IQ correlation.",
              "num": 0.33
            },
            {
              "label": "Compassion aspect (Agreeableness)",
              "dir": "pos",
              "r": "r≈.15–.26",
              "bar": 20,
              "tier": "strong",
              "cite": "Stanek & Ones (2023, PNAS)",
              "tip": "Willingness to invest empathy and care in others correlates POSITIVELY with cognitive abilities—the opposite direction from Politeness.",
              "num": 0.2
            },
            {
              "label": "Politeness aspect (Agreeableness)",
              "dir": "neg",
              "r": "r≈−.12 to −.22",
              "bar": 17,
              "tier": "strong",
              "cite": "Stanek & Ones (2023, PNAS)",
              "tip": "Deference to social norms and avoiding confrontation correlates NEGATIVELY with cognitive ability. Being compassionate and being polite diverge sharply with IQ.",
              "num": -0.17
            },
            {
              "label": "Values / Openness to liberal values facet",
              "dir": "pos",
              "r": "r≈.20–.25",
              "bar": 22,
              "tier": "strong",
              "cite": "Stanek & Ones (2023, PNAS); Anglim et al. (2022)",
              "tip": "Readiness to re-examine social, political, and religious conventions correlates reliably with verbal and general intelligence.",
              "num": 0.22
            },
            {
              "label": "Aesthetics & Fantasy (imagination) facets",
              "dir": "pos",
              "r": "r≈.15–.22",
              "bar": 18,
              "tier": "strong",
              "cite": "Stanek & Ones (2023, PNAS)",
              "tip": "Appreciation of art/beauty and vivid imaginative absorption correlate positively—most strongly with verbal/crystallized ability rather than pure spatial speed.",
              "num": 0.18
            },
            {
              "label": "HEXACO Honesty-Humility",
              "dir": "mix",
              "r": "r≈.00",
              "bar": 8,
              "tier": "strong",
              "cite": "Anglim et al. (2022); Stanek & Ones (2023)",
              "tip": "Moral integrity, sincerity, and greed avoidance are orthogonal to psychometric IQ—intelligence does not automatically confer virtue.",
              "num": 0
            }
          ]
        },
        {
          "title": "Extraversion, Conscientiousness & Neuroticism Facets",
          "accent": "gold",
          "rows": [
            {
              "label": "Activity / Energy facet (Extraversion)",
              "dir": "pos",
              "r": "r≈.15–.25",
              "bar": 20,
              "tier": "strong",
              "cite": "Stanek & Ones (2023, PNAS)",
              "tip": "High pace, vigor, and cognitive/behavioral engagement correlate POSITIVELY with IQ and verbal fluency—even while Sociability does not.",
              "num": 0.2
            },
            {
              "label": "Sociability / Gregariousness facet (Extraversion)",
              "dir": "mix",
              "r": "r≈−.05 to .00",
              "bar": 8,
              "tier": "strong",
              "cite": "Stanek & Ones (2023, PNAS)",
              "tip": "Seeking crowds and frequent small talk shows near-zero or tiny negative correlation with cognitive ability.",
              "num": -0.03
            },
            {
              "label": "Orderliness / Cautiousness facets (Conscientiousness)",
              "dir": "neg",
              "r": "r≈−.08 to −.15",
              "bar": 11,
              "tier": "strong",
              "cite": "Stanek & Ones (2023, PNAS); Kaufman",
              "tip": "Rigid neatness, routine-seeking, and cautious rule-adherence correlate slightly NEGATIVELY with fluid intelligence.",
              "num": -0.11
            },
            {
              "label": "Industriousness / Achievement-striving facet",
              "dir": "pos",
              "r": "r≈.08–.18 (mixed)",
              "bar": 12,
              "tier": "moderate",
              "cite": "Stanek & Ones (2023, PNAS)",
              "tip": "Goal-directed effort correlates modestly positively with specific crystallized/verbal outcomes, contrasting with negative Orderliness.",
              "num": 0.12
            },
            {
              "label": "Aggression / Hostility & Irritability facets",
              "dir": "neg",
              "r": "r≈−.15 to −.20",
              "bar": 17,
              "tier": "strong",
              "cite": "Stanek & Ones (2023, PNAS); Huesmann et al.",
              "tip": "Higher cognitive ability correlates with lower physical/verbal hostility and fewer explosive temper responses across life.",
              "num": -0.17
            },
            {
              "label": "Depression & Vulnerability facets (Neuroticism)",
              "dir": "neg",
              "r": "r≈−.08 to −.15",
              "bar": 11,
              "tier": "strong",
              "cite": "Stanek & Ones (2023, PNAS); Williams et al. (2023)",
              "tip": "Contrary to the 'tortured genius' myth, population-wide depression and emotional vulnerability correlate negatively (weakly) with IQ.",
              "num": -0.11
            }
          ]
        }
      ]
    },
    {
      "id": "emotions",
      "num": "13",
      "domain": "personality",
      "title": "Emotional Intelligence, Empathy & Affect",
      "qualifier": "The crucial distinction: Ability-based EI (solving emotion problems) correlates moderately with IQ, while self-report EI measures personality. Similarly, cognitive empathy rises with IQ while affective empathy does not.",
      "cards": [
        {
          "title": "Emotional Intelligence & Empathy Split",
          "accent": "teal",
          "rows": [
            {
              "label": "Ability-based EI (MSCEIT) ↔ IQ",
              "dir": "pos",
              "r": "r≈.25–.35",
              "bar": 30,
              "tier": "strong",
              "cite": "Joseph & Newman (2010); Olderbak et al. (2019)",
              "tip": "Performance-tested emotional reasoning (especially emotion understanding) loads moderately on crystallized and general intelligence.",
              "num": 0.3
            },
            {
              "label": "Self-report trait EI (EQ-i / TEIQue) ↔ IQ",
              "dir": "mix",
              "r": "r≈.00–.05",
              "bar": 8,
              "tier": "strong",
              "cite": "Joseph & Newman (2010); Schulte et al. (2004)",
              "tip": "Questionnaire EI largely overlaps with Big Five Emotional Stability, Extraversion, and Agreeableness rather than cognitive ability.",
              "num": 0.02
            },
            {
              "label": "Cognitive empathy (Theory of Mind / RMET)",
              "dir": "pos",
              "r": "r≈.24",
              "bar": 24,
              "tier": "strong",
              "cite": "Baker et al. (2014) meta-analysis",
              "tip": "Accurately inferring others' mental states from eye expressions or scenarios (Reading the Mind in the Eyes) correlates r≈.24 with IQ.",
              "num": 0.24
            },
            {
              "label": "Affective empathy ('hyper-empathic gifted' myth)",
              "dir": "mix",
              "r": "≈null",
              "bar": 8,
              "tier": "strong",
              "cite": "2025 cognitive neuroscience review; Gauvrit & Ramus",
              "tip": "Feeling others' emotional distress automatically does NOT rise with IQ—high-IQ individuals can model what you think without being flooded by what you feel.",
              "num": 0,
              "status": "new"
            }
          ]
        },
        {
          "title": "Affective Processing & Regulation",
          "accent": "purple",
          "rows": [
            {
              "label": "Cognitive reappraisal (reframing stressors)",
              "dir": "pos",
              "r": "r≈.15–.22",
              "bar": 18,
              "tier": "moderate",
              "cite": "McRae et al. (2012); Opitz et al. (2014)",
              "tip": "Generating alternative appraisals of negative events recruits dorsolateral prefrontal executive control and correlates modestly with verbal/working-memory ability.",
              "num": 0.18
            },
            {
              "label": "Abstract / verbal worry vs. clinical anxiety",
              "dir": "mix",
              "r": "nuanced split",
              "bar": 22,
              "tier": "contested",
              "cite": "Penney et al. (2015, N=126) vs. Williams et al. (2023, N=252K)",
              "tip": "A small student study (Penney 2015) linked verbal IQ to worry/rumination, but the 252K UK Biobank study proved clinical general anxiety is 31% LOWER in high-IQ adults.",
              "status": "corrected"
            },
            {
              "label": "Emotional manipulation capability (when motivated)",
              "dir": "pos",
              "r": "mediated",
              "bar": 18,
              "tier": "moderate",
              "cite": "Nguyen et al. (2020, SAGE Open); Hyde & Grieve (2014)",
              "tip": "Higher ability-EI and verbal IQ provide the cognitive tools for persuasion or manipulation, though whether someone uses them depends on Dark Triad personality, not IQ.",
              "num": 0.18
            },
            {
              "label": "Emotion perception vs. emotion management",
              "dir": "mix",
              "r": "perception + / mgmt ~0",
              "bar": 18,
              "tier": "moderate",
              "cite": "MacCann et al. (2014, Emotion)",
              "tip": "Decoding emotional cues loads modestly on g; actually regulating your own impulses under stress relies more on conscientiousness and attachment security.",
              "num": 0.18
            }
          ]
        }
      ]
    },
    {
      "id": "impostor",
      "num": "14",
      "domain": "personality",
      "title": "Self-Perception, Overestimation & Impostor Syndrome",
      "qualifier": "People have modest insight into their own intelligence (r≈.30), systematically overestimate both themselves and their romantic partners, and show persistent sex differences in self-estimates despite equal average IQ.",
      "cards": [
        {
          "title": "Self-Assessed vs. Measured Intelligence",
          "accent": "gold",
          "rows": [
            {
              "label": "Self-assessed IQ ↔ objective IQ (meta-analysis)",
              "dir": "pos",
              "r": "r=.30",
              "bar": 30,
              "tier": "strong",
              "cite": "Freund & Kasten (2012, Psych Bull, N=36,833, 278 effects)",
              "tip": "People's self-estimates correlate ~.30 with tested IQ—modest accuracy. Numerical self-estimates are more accurate than general 'overall IQ' guesses.",
              "num": 0.3
            },
            {
              "label": "65% of Americans rate themselves 'above average'",
              "dir": "pos",
              "r": "65% (better-than-avg)",
              "bar": 30,
              "tier": "strong",
              "cite": "Heck, Simons & Chabris (2018, PLOS ONE)",
              "tip": "Nearly two-thirds of US adults agree they are more intelligent than the average person, with younger and more educated respondents most likely to agree.",
              "num": 0.3
            },
            {
              "label": "Men rate own IQ higher than women (+5–15 pts)",
              "dir": "mix",
              "r": "d≈.37 sex gap in estimate",
              "bar": 22,
              "tier": "strong",
              "cite": "Furnham (2001, 2017); Syzmanowicz & Furnham (2011) meta-analysis",
              "tip": "Despite negligible sex differences in mean g, men consistently estimate their own IQ 5–15 points higher than women do ('male hubris, female humility' effect) across cultures."
            },
            {
              "label": "Overestimation of own & partner IQ (Gignac 2019)",
              "dir": "pos",
              "r": "+30 self / +36–38 partner",
              "bar": 35,
              "tier": "moderate",
              "cite": "Gignac & Zajenkowski (2019, Intelligence, 218 couples)",
              "tip": "Measured against Raven's APM, Polish couples overestimated their own IQ by ~30 pts and their partner's by +36–38 pts—while still tracking rank-order IQ modestly (women r=.30, men r=.19). Note: exact point inflation depends partly on test norms/anchoring.",
              "num": 0.35
            },
            {
              "label": "Dunning-Kruger miscalibration (and statistical debate)",
              "dir": "neg",
              "r": "debated mechanism",
              "bar": 25,
              "tier": "contested",
              "cite": "Kruger & Dunning (1999); Gignac & Zajenkowski (2020, Intelligence)",
              "tip": "Low performers overestimate absolute scores most, while top performers slightly underestimate relative rank; Gignac & Zajenkowski (2020) showed much of the classic graph arises from regression-to-the-mean + better-than-average bias rather than pure metacognitive blindness.",
              "num": -0.25,
              "status": "new"
            }
          ]
        },
        {
          "title": "Impostor Phenomenon in High Achievers",
          "accent": "purple",
          "rows": [
            {
              "label": "Impostor feelings at elite transition points",
              "dir": "pos",
              "r": "prevalent in high-achievers",
              "bar": 45,
              "tier": "moderate",
              "cite": "Bravata et al. (2020, JGIM systematic review)",
              "tip": "Common when top students enter selective universities or elite labs and lose their 'smartest in the room' reference group; driven far more by neuroticism than by IQ itself."
            },
            {
              "label": "Impostor feelings ↔ Neuroticism & perfectionism",
              "dir": "pos",
              "r": "r≈.50+",
              "bar": 52,
              "tier": "strong",
              "cite": "Bernard et al. (2002); Vergauwe et al. (2015)",
              "tip": "Maladaptive perfectionism and Neuroticism—not raw intelligence—are the primary psychological engines of chronic impostor feelings.",
              "num": 0.52
            },
            {
              "label": "Dual coping modes: over-preparation vs. avoidance",
              "dir": "mix",
              "r": "clinical pattern",
              "bar": 22,
              "tier": "moderate",
              "cite": "Clance & Imes (1978); Sakulku (2011)",
              "tip": "Impostor anxiety splits into compulsive over-preparation (working 3× harder to avoid exposure) or procrastination (creating an excuse if results disappoint)."
            }
          ]
        }
      ]
    },
    {
      "id": "giftedness",
      "num": "15",
      "domain": "personality",
      "title": "Giftedness — The Label Problem",
      "prose": [
        {
          "heading": "What Is Real vs. What Is Constructed",
          "body": "The upper tail of cognitive ability exists, is measurable, and produces genuine developmental consequences. Children at the extreme upper end process information faster, form more complex abstractions, and experience standard curricula as genuinely under-stimulating—a functional mismatch rather than a mere preference. Yet the classic boundary (IQ 130, top 2%) is completely arbitrary: there is no biological cliff between IQ 128 and 132. Giftedness identification programs also suffer from well-documented equity gaps, systematically under-identifying low-income and minority students with identical ability profiles unless universal screening is used (Card & Giuliano, 2016)."
        },
        {
          "heading": "Terman's Lesson & Dabrowski's Overexcitabilities",
          "body": "Lewis Terman's famous longitudinal cohort of 1,528 children (IQ>135) grew into healthier, wealthier, better-adjusted adults than average—refuting the 'mad genius' stereotype—yet produced zero Nobel laureates (two children Terman's screening rejected, Luis Alvarez and William Shockley, went on to win Nobel Prizes). Meanwhile, Dabrowski's 'overexcitabilities' describe real phenomenological intensity but map largely onto Big Five Openness and Neuroticism rather than a distinct biological syndrome (Vuyk et al., 2016; Williams et al., 2023). High IQ predicts a favorable trajectory—not destiny, and not fragility."
        }
      ]
    },
    {
      "id": "qualitative",
      "num": "16",
      "domain": "personality",
      "title": "Qualitative Observations & Philosophical Inner Life",
      "badge": {
        "text": "Qualitative / Clinical",
        "tone": "anec"
      },
      "qualifier": "Important distinction: Unlike the quantitative sections above, these 12 recurring clinical and phenomenological themes are qualitative observations from counselors, educators, and high-IQ cohorts—valuable as hypotheses, not established population correlations.",
      "anecdotes": [
        {
          "title": "Analysis Paralysis",
          "body": "High-IQ individuals consistently report that simple decisions — what to eat, whether to reply to a message — become cognitively expensive. The more options you can model, the harder it is to commit. This is option paralysis applied to everyday life. The cost-benefit analysis never terminates cleanly."
        },
        {
          "title": "Reading the Room at the Wrong Speed",
          "body": "Teachers, therapists, and managers consistently observe that high-IQ individuals process content faster than emotional tempo. They resolve the intellectual puzzle before the person has finished wanting to be heard. The effect looks like coldness or dismissiveness but is actually processing speed mismatch."
        },
        {
          "title": "The Intensity of Boredom",
          "body": "Very high-IQ individuals describe boredom not as mild irritation but as physically aversive — almost painful. A nervous system tuned for high cognitive throughput experiences low-stimulus environments as genuine deprivation. Consistent with the Dabrowskian overexcitability framework."
        },
        {
          "title": "Memory Paradox",
          "body": "High-IQ individuals often have excellent semantic memory (facts, patterns, arguments) but weaker autobiographical memory (when things happened, what people said). Processing at high abstraction extracts principles rather than encoding episodes. They remember the insight but not the conversation that produced it."
        },
        {
          "title": "Children's Questions That Skip Steps",
          "body": "Teachers of gifted children consistently report questions that seem random or off-topic — but are actually 3–5 logical steps ahead of where the lesson is. The child has processed the intermediate steps internally and is asking from a different position. Often misread as inattention."
        },
        {
          "title": "The \"I Know I'm Right\" Trap",
          "body": "High-IQ individuals update well from evidence but poorly from social pressure. This is sometimes adaptive (intellectual independence) and sometimes catastrophic (being correct while making collaboration impossible). The failure mode is holding a correct position in a way that destroys the relationship."
        },
        {
          "title": "Beliefs as working hypotheses",
          "body": "One of the most consistent patterns in clinicians who work with high-IQ adults: they hold opinions as provisional, not permanent. When new information arrives, the update is fast and relatively frictionless — not emotionally painful in the way it is for average-IQ individuals. This can look like inconsistency to observers but is actually a form of epistemic hygiene. The flip side: they are sometimes perceived as untrustworthy or \"wishy-washy.\""
        },
        {
          "title": "Existential depression as cognitive byproduct",
          "body": "Higher intelligence correlates with grappling with questions of meaning, mortality, and cosmic insignificance — not casually, but persistently and sometimes overwhelmingly. The capacity to hold the full frame of one's situation — the randomness of birth, the certainty of death, the scale of the universe relative to an individual life — produces a form of despair that is structurally different from clinical depression. It's described as a tax on awareness."
        },
        {
          "title": "The \"why can't everything be interesting\" frustration",
          "body": "A consistent frustration across gifted adults: the gap between the richness of their inner engagement and the flatness of most institutional environments. Jobs, meetings, social gatherings, administrative tasks — designed for median engagement — feel not just boring but slightly insulting. The boredom is experienced as wasted capacity, which produces a specific kind of irritability distinct from simple displeasure."
        },
        {
          "title": "Self-correction as internal compulsion",
          "body": "High-IQ individuals often report a compulsion to qualify their own statements mid-sentence — to insert caveats, acknowledge exceptions, and undermine their own confident delivery before the listener even has a chance to challenge it. This is related to the \"ideas facet\" correlation with verbal intelligence: they see the flaws in their own reasoning faster than others do. Socially, this can come across as wishy-washy or neurotic. Epistemically, it's accurate modeling."
        },
        {
          "title": "Multi-domain curiosity as identity",
          "body": "Many high-IQ adults describe their intellectual curiosity as the stable core of their identity — more fundamental than their career, their relationships, or their opinions. The drive to understand something new is experienced as intrinsically rewarding rather than instrumentally useful. This produces the \"rabbit hole\" pattern of deep, often economically irrelevant investigation. The value is the understanding, not the application."
        },
        {
          "title": "Asynchronous development: smart brain, average life",
          "body": "One of the most widely reported subjective experiences of gifted adults: the gap between cognitive age and emotional/social age. They understood Kant at 14 but couldn't manage a rejection without catastrophizing until 30. The intelligence is precocious; the emotional equipment is not. This creates specific forms of suffering that don't fit neatly into either the \"successful person\" or \"struggling person\" categories — and that therapists and coaches who don't specialize in high-IQ profiles often completely misread."
        }
      ]
    },
    {
      "id": "body",
      "num": "17",
      "domain": "health",
      "title": "Physical Body Correlates & Biomarkers",
      "qualifier": "Many body-IQ links reflect 'system integrity' (shared neurodevelopmental and vascular quality) or genetic pleiotropy. Note: Two viral claims from v4—facial attractiveness (Kanazawa) and baseline pupil size (Tsukahara)—failed large replications.",
      "stats": [
        {
          "num": "r=.38",
          "label": "Walking speed at age 45 ↔ IQ (Dunedin)",
          "tone": "teal"
        },
        {
          "num": "2.4×",
          "label": "Myopia odds in top IQ quartile (pleiotropy + reading)",
          "tone": "gold"
        },
        {
          "num": "r≈.15–.20",
          "label": "Height ↔ IQ (pleiotropy + childhood nutrition)",
          "tone": "blue"
        },
        {
          "num": "d=−0.07",
          "label": "Left vs. right handedness IQ gap (negligible)",
          "tone": "red"
        }
      ],
      "cards": [
        {
          "title": "System Integrity, Motor & Somatic Markers",
          "accent": "teal",
          "rows": [
            {
              "label": "Walking speed (gait velocity) at age 45",
              "dir": "pos",
              "r": "r=.38 (16-pt gap)",
              "bar": 38,
              "tier": "strong",
              "cite": "Rasmussen et al. (2019, JAMA Network Open — Dunedin Study, N=904)",
              "tip": "In 45-year-olds, gait speed correlated r=.38 with IQ—a 16-point gap between slowest and fastest walkers already visible in age-3 neurocognitive tests. Classic 'system integrity' marker.",
              "num": 0.38
            },
            {
              "label": "Height ↔ intelligence",
              "dir": "pos",
              "r": "r≈.15–.20",
              "bar": 18,
              "tier": "strong",
              "cite": "Marioni et al. (2014, Behavior Genetics); Silventoinen et al.",
              "tip": "Modest positive correlation driven by genetic pleiotropy, assortative mating, and shared early-life nutrition/health; cognitive ability partially mediates the height-income premium.",
              "num": 0.18
            },
            {
              "label": "Lung function (FEV1 / peak expiratory flow)",
              "dir": "pos",
              "r": "r≈.15–.20",
              "bar": 18,
              "tier": "strong",
              "cite": "Deary et al. (2006); Richards et al. (2005)",
              "tip": "Higher respiratory capacity correlates with higher IQ across adulthood, indexing both developmental system integrity and lower lifetime smoking.",
              "num": 0.18
            },
            {
              "label": "Grip strength (especially in mid-to-late life)",
              "dir": "pos",
              "r": "r≈.10–.18",
              "bar": 14,
              "tier": "strong",
              "cite": "Firth et al. (2018, Schizophrenia Bulletin — UK Biobank N=475K)",
              "tip": "Stronger handgrip correlates with better reaction time, reasoning, and memory across 475,000+ UK Biobank adults, reflecting preserved neuromuscular/vascular integrity.",
              "num": 0.14
            },
            {
              "label": "Myopia (nearsightedness)",
              "dir": "pos",
              "r": "r≈.20 / 2.4× top Q",
              "bar": 22,
              "tier": "strong",
              "cite": "Czepita et al. (2008); Mountjoy et al. (2018, BMJ Mendelian randomization)",
              "tip": "Top-quartile IQ carries ~2.4× myopia odds. Mendelian randomization shows education/near-work causally increases myopia alongside modest shared genetic pleiotropy.",
              "num": 0.22
            },
            {
              "label": "Fluctuating bodily / facial symmetry",
              "dir": "pos",
              "r": "r≈.05–.12 (small)",
              "bar": 8,
              "tier": "contested",
              "cite": "Banks et al. (2010); Penke et al. (2009)",
              "tip": "Tiny positive correlation in meta-analyses, with substantial heterogeneity; far weaker than early 'good genes' evolutionary theories predicted.",
              "num": 0.08
            }
          ]
        },
        {
          "title": "Metabolic, Autonomic & Handedness Markers",
          "accent": "blue",
          "rows": [
            {
              "label": "Midlife C-reactive protein (CRP / systemic inflammation)",
              "dir": "neg",
              "r": "r≈−.12 to −.18",
              "bar": 15,
              "tier": "strong",
              "cite": "Luciano et al. (2009); Calvin et al.",
              "tip": "Higher childhood IQ predicts lower midlife inflammatory biomarkers (CRP, IL-6), mediated by lower BMI, non-smoking, and better chronic stress management.",
              "num": -0.15
            },
            {
              "label": "Resting heart rate variability (HRV / vagal tone)",
              "dir": "pos",
              "r": "r≈.10–.18",
              "bar": 14,
              "tier": "moderate",
              "cite": "Thayer et al. (2009, Neurovisceral Integration); Forte et al. (2019)",
              "tip": "Higher vagally mediated HRV correlates modestly with executive function and prefrontal inhibitory control.",
              "num": 0.14
            },
            {
              "label": "Blood glucose regulation / insulin sensitivity",
              "dir": "pos",
              "r": "r≈.15–.20 (aging)",
              "bar": 17,
              "tier": "strong",
              "cite": "Rawlings et al. (2014, Annals Internal Med)",
              "tip": "Chronic hyperglycemia and insulin resistance impair hippocampal memory and accelerate midlife cognitive decline.",
              "num": 0.17
            },
            {
              "label": "Dental health / retained teeth in older age",
              "dir": "pos",
              "r": "mediated",
              "bar": 15,
              "tier": "moderate",
              "cite": "Naorungroj et al. (2013); Starr et al. (2008)",
              "tip": "Retained natural teeth in old age correlates with higher IQ, reflecting lifelong health literacy, lower systemic periodontal inflammation, and SES.",
              "num": 0.15
            },
            {
              "label": "Left-handedness vs. right-handedness (mean IQ)",
              "dir": "mix",
              "r": "d=−0.07 (trivial)",
              "bar": 8,
              "tier": "strong",
              "cite": "Ntolka & Papadatou-Pastou (2018, Neurosci Biobehav Rev meta-analysis)",
              "tip": "Meta-analysis of 36 studies (N>66,000) shows right-handers score trivially higher (~1 IQ point, d=0.07), while left-handers show slightly wider tail variance in some samples; mixed-handedness/ambidexterity shows slightly lower mean scores.",
              "num": -0.03
            },
            {
              "label": "Baseline pupil size ↔ fluid intelligence (FAILED REP)",
              "dir": "mix",
              "r": "≈null in 2024–25 reps",
              "bar": 8,
              "tier": "debunked",
              "cite": "Tsukahara et al. (2016) vs. Unsworth et al. (2024); PMC12325416 (2025)",
              "tip": "Initial claim of r≈.30 between resting pupil diameter and fluid IQ failed to replicate across large 2024–2025 studies in both children and adults ('No evidence for association between pupil size and fluid intelligence').",
              "num": 0.02,
              "status": "debunked"
            }
          ]
        }
      ]
    },
    {
      "id": "health",
      "num": "18",
      "domain": "health",
      "title": "Health, Longevity & Mental Health",
      "badge": {
        "text": "Major v5 Correction",
        "tone": "taboo"
      },
      "qualifier": "CRITICAL CORRECTION: v4 highlighted Karpinski et al. (2018) Mensa self-reports (+213% allergies, +108% asthma, 2× anxiety). Williams et al. (2023, European Psychiatry, UK Biobank N=252,410) decisively refuted the 'hyper brain / hyper body' mental-illness model: high IQ is PROTECTIVE against anxiety and PTSD!",
      "causalNote": {
        "title": "Williams et al. (2023, UK Biobank N=252,410) vs. Karpinski (2018, Mensa N=3,715)",
        "paragraphs": [
          "Karpinski et al. (2018) surveyed self-selected American Mensa members on self-reported or 'suspected' diagnoses and compared them to unmatched national averages—creating severe ascertainment bias (people who seek IQ testing or join high-IQ clubs differ systematically from unselected high-IQ adults).",
          "Comparing 16,137 unselected UK Biobank participants ≥2 SD above the mean (IQ≥130) against 236,273 average-IQ controls, Williams et al. (2023) found HIGH IQ had 31% LOWER odds of general anxiety (OR=0.69), 33% LOWER odds of PTSD (OR=0.67), 38% LOWER odds of childhood abuse (OR=0.62), NO excess of depression, bipolar, schizophrenia, OCD, or asthma, and only a modest 13% excess of allergies (OR=1.13, mainly eczema/food allergies)."
        ]
      },
      "cards": [
        {
          "title": "Cognitive Epidemiology & Physical Health",
          "accent": "teal",
          "rows": [
            {
              "label": "All-cause mortality risk (68-year Scottish follow-up)",
              "dir": "neg",
              "r": "−24% per +1 SD IQ",
              "bar": 25,
              "tier": "strong",
              "cite": "Calvin et al. (2017, BMJ, N=65,765); Deary (2008)",
              "tip": "Every +1 SD higher childhood IQ at age 11 predicts ~24% lower mortality risk across 68 years—spanning cardiovascular disease, lung/smoking cancers, respiratory illness, dementia, and accidental injury.",
              "num": -0.25
            },
            {
              "label": "Cardiovascular disease & stroke risk",
              "dir": "neg",
              "r": "−25% to −30% per SD",
              "bar": 24,
              "tier": "strong",
              "cite": "Calvin et al. (2017, BMJ); Batty et al. (2009)",
              "tip": "Higher early-life IQ strongly lowers coronary heart disease and stroke risk via non-smoking, health literacy, safer occupations, and shared genetic resilience.",
              "num": -0.24
            },
            {
              "label": "Adult obesity & BMI",
              "dir": "neg",
              "r": "r≈−.12 to −.18",
              "bar": 15,
              "tier": "strong",
              "cite": "Chandola et al. (2006); Kanazawa (2013)",
              "tip": "Higher childhood IQ predicts lower adult obesity risk (though Howe et al., 2022 showed the EA-BMI genetic correlation attenuates sharply within families, highlighting environmental/SES mediation).",
              "num": -0.15
            },
            {
              "label": "Allergies / eczema in high IQ (UK Biobank — modest!)",
              "dir": "pos",
              "r": "OR=1.13 (31.5% vs 28.5%)",
              "bar": 8,
              "tier": "strong",
              "cite": "Williams et al. (2023, European Psychiatry, N=252,410)",
              "tip": "The ONE small grain of truth in the allergy link: high-IQ UK Biobank adults had slightly higher odds of eczema (4.1% vs 3.2%) and food allergies (OR=1.13)—NOT +213%—and NO excess of asthma or hay fever; likely reflects urban/hygiene SES and higher diagnosis awareness.",
              "num": 0.08,
              "status": "corrected"
            },
            {
              "label": "Asthma & autoimmune disease in high IQ (Mensa myth)",
              "dir": "mix",
              "r": "NO excess in UK Biobank",
              "bar": 8,
              "tier": "debunked",
              "cite": "Williams et al. (2023, European Psychiatry)",
              "tip": "Refutes Karpinski et al. (2018) Mensa claims of +108% asthma and +84% autoimmune disease; unselected high-IQ cohorts show no elevated asthma rate.",
              "num": 0,
              "status": "debunked"
            }
          ]
        },
        {
          "title": "Mental Health & Neurodevelopmental Profiles",
          "accent": "blue",
          "rows": [
            {
              "label": "General anxiety disorder (protective in high IQ!)",
              "dir": "neg",
              "r": "OR=0.69 (−31% odds)",
              "bar": 18,
              "tier": "strong",
              "cite": "Williams et al. (2023, European Psychiatry, N=252,410)",
              "tip": "Reverses the popular 'anxious genius' myth: unselected IQ≥130 adults have 31% LOWER odds of general anxiety than average-IQ peers.",
              "num": -0.18,
              "status": "corrected"
            },
            {
              "label": "Post-traumatic stress disorder (PTSD)",
              "dir": "neg",
              "r": "OR=0.67 (−33% odds)",
              "bar": 20,
              "tier": "strong",
              "cite": "Williams et al. (2023); Breslau et al. (2006)",
              "tip": "Higher premorbid IQ consistently protects against developing PTSD after trauma exposure and correlates with lower lifetime trauma exposure.",
              "num": -0.2
            },
            {
              "label": "Major depression, OCD & schizophrenia",
              "dir": "neg",
              "r": "null to protective",
              "bar": 12,
              "tier": "strong",
              "cite": "Williams et al. (2023); Gale et al. (2009); Khandaker et al. (2011)",
              "tip": "Lower premorbid IQ is a well-established risk factor for schizophrenia and severe depression; high IQ (≥130) shows no excess of depression, social anxiety, eating disorders, or OCD.",
              "num": -0.12
            },
            {
              "label": "ADHD (lower mean, yet 2e overlap exists)",
              "dir": "neg",
              "r": "−7 to −9 pts avg",
              "bar": 20,
              "tier": "strong",
              "cite": "Frazier et al. (2004) meta-analysis",
              "tip": "Clinical ADHD averages ~7–9 IQ points lower (largely driven by working-memory and processing-speed subtests), though 'twice-exceptional' (2e) high-IQ + ADHD individuals exist and are frequently under-diagnosed.",
              "num": -0.2
            },
            {
              "label": "Autism spectrum (dual profile: clinical vs. polygenic)",
              "dir": "mix",
              "r": "clinical ↓ / PGS rg=+.20",
              "bar": 22,
              "tier": "strong",
              "cite": "Grove et al. (2019, Nature Genetics); Williams et al. (2023)",
              "tip": "Fascinating paradox: clinical ASD includes higher rates of intellectual disability overall, yet common polygenic variants for autism correlate POSITIVELY (rg≈+.20) with intelligence and educational attainment."
            },
            {
              "label": "Bipolar disorder (u-shaped / verbal nuance)",
              "dir": "mix",
              "r": "≈null overall / slight verbal tail",
              "bar": 22,
              "tier": "contested",
              "cite": "MacCabe et al. (2010, Br J Psychiatry); Williams et al. (2023)",
              "tip": "Swedish conscript data showed elevated bipolar risk at both lowest and highest verbal/academic grades, while UK Biobank (Williams 2023) found no overall excess of bipolar disorder in IQ≥130."
            }
          ]
        },
        {
          "title": "Infectious Neurocognition & Clinical Trajectories",
          "accent": "red",
          "rows": [
            {
              "label": "Post-COVID-19 cognitive deficit (mild, Long COVID & ICU)",
              "dir": "neg",
              "r": "-3 / -6 / -9 IQ pts eq.",
              "bar": 36,
              "tier": "strong",
              "cite": "Hampshire, Elliott et al. (2024, NEJM, REACT cohort N=112,964)",
              "tip": "Large English community study across eight memory, reasoning, and executive tasks found small persistent deficits after resolved mild COVID-19 (~3 IQ pt equivalent), larger drops with unresolved symptoms >=12 weeks (~6 pts), and ~9 IQ pt deficits following ICU hospitalization.",
              "num": -0.22,
              "status": "v6"
            }
          ]
        }
      ]
    },
    {
      "id": "sleep",
      "num": "19",
      "domain": "health",
      "title": "Sleep Duration & Chronotype",
      "qualifier": "Optimal sleep duration (7–9 hours) has an unmistakable inverted-U link with cognition. By contrast, the viral 'night owls are much smarter' claim is heavily overstated—actual chronotype effect sizes are tiny (~1–2 IQ points).",
      "cards": [
        {
          "title": "Chronotype ('Night Owls' — Nuance & Reality)",
          "accent": "gold",
          "rows": [
            {
              "label": "Eveningness ↔ cognitive ability (meta-analysis)",
              "dir": "pos",
              "r": "r≈.08 (tiny)",
              "bar": 8,
              "tier": "moderate",
              "cite": "Preckel et al. (2011) meta-analysis; Kanazawa & Perina (2009)",
              "tip": "Meta-analytic correlation is very small (r≈.08; ~7 minutes later bedtime per +15 IQ pts in Kanazawa & Perina, 2009)—real in some samples, but far too small to treat late bedtimes as a badge of genius.",
              "num": 0.08
            },
            {
              "label": "UK Biobank night owls vs. morning types (West 2024)",
              "dir": "pos",
              "r": "+0.08 to +0.14 SD (~1–2 pts)",
              "bar": 9,
              "tier": "contested",
              "cite": "West, Ma et al. (2024, BMJ Public Health, N=26,820, aged 53–86)",
              "tip": "Media spun this as '7–13% smarter,' but the raw gap was only 0.075–0.135 SD (~1–2 IQ points), intermediate types scored nearly identically, and the cross-sectional analysis did not adjust for education.",
              "num": 0.09,
              "status": "corrected"
            },
            {
              "label": "Morningness ↔ cognitive ability vs. school grades",
              "dir": "mix",
              "r": "r≈−.04 IQ / r=+.14 grades",
              "bar": 8,
              "tier": "strong",
              "cite": "Preckel et al. (2011) meta-analysis",
              "tip": "Despite a tiny negative correlation with raw IQ (r≈−.04), morning types reliably OUTPERFORM night owls in school grades (r≈+.14) because early school start times create chronic circadian jetlag for evening types.",
              "num": -0.04
            },
            {
              "label": "Testing time-of-day synchrony effect",
              "dir": "mix",
              "r": "d≈.30–.50 mismatch",
              "bar": 22,
              "tier": "strong",
              "cite": "Goldstein et al. (2007); May & Hasher (1998)",
              "tip": "Evening types tested at 8:00 AM score markedly worse than when tested in the afternoon; apparent chronotype gaps depend heavily on testing hour and age."
            }
          ]
        },
        {
          "title": "Sleep Duration & Cognitive Impairment",
          "accent": "blue",
          "rows": [
            {
              "label": "Optimal sleep window (7–9 hours/night)",
              "dir": "pos",
              "r": "inverted-U peak",
              "bar": 22,
              "tier": "causal",
              "cite": "West et al. (2024, BMJ Public Health); Wild et al. (2018, Sleep, N=10,886)",
              "tip": "Cognitive reasoning and memory consistently peak at 7–8 hours of nightly sleep across large global cohorts; both shorter and longer habitual durations correlate with lower performance.",
              "num": 0.22
            },
            {
              "label": "Acute sleep deprivation (<6 hrs / all-nighter)",
              "dir": "neg",
              "r": "−0.5 to −1.0 SD acute",
              "bar": 45,
              "tier": "causal",
              "cite": "Lim & Dinges (2010, Psych Bull meta-analysis); Walker (2017)",
              "tip": "Sleep loss causally degrades vigilance, working memory, prefrontal executive control, and risk calibration—equivalent to severe functional cognitive impairment until recovery sleep.",
              "num": -0.45
            },
            {
              "label": "Habitual long sleep (>9–10 hours)",
              "dir": "neg",
              "r": "lower scores (confounded)",
              "bar": 15,
              "tier": "moderate",
              "cite": "Wild et al. (2018); West et al. (2024)",
              "tip": "Sleeping >9 hours regularly correlates with lower cognitive scores—primarily as a reverse-causal marker of underlying depression, inflammation, sleep apnea, or poor sleep efficiency (fixed v4's broken Kanazawa tooltip!).",
              "num": -0.15,
              "status": "corrected"
            }
          ]
        }
      ]
    },
    {
      "id": "lifestyle",
      "num": "20",
      "domain": "health",
      "title": "Lifestyle, Substance Use & Daily Habits",
      "qualifier": "The 'smart people drink more, smoke less, read more' pattern holds across multiple national cohorts—combining higher openness/novelty exploration with superior long-term harm avoidance.",
      "cards": [
        {
          "title": "Alcohol, Smoking & Psychoactive Substances",
          "accent": "gold",
          "rows": [
            {
              "label": "Alcohol: likelihood of drinking at all (vs. abstaining)",
              "dir": "pos",
              "r": "OR=1.4–1.6",
              "bar": 16,
              "tier": "strong",
              "cite": "Batty et al. (2008, AJPH); Kanazawa & Hellberg (2010)",
              "tip": "Higher childhood IQ predicts higher adult likelihood of drinking moderately/socially rather than abstaining, mediated by education, income, and social norms.",
              "num": 0.16
            },
            {
              "label": "Binge drinking, alcohol abuse & mortality",
              "dir": "neg",
              "r": "strongly protective",
              "bar": 22,
              "tier": "strong",
              "cite": "Sjölund et al. (2015, Alcohol Clin Exp Res — Swedish conscripts, N=49,321)",
              "tip": "In 49,321 Swedish men, lower IQ predicted binge drinking and alcohol-related hospitalization/death—higher IQ predicts drinking moderately while avoiding destructive abuse.",
              "num": -0.22
            },
            {
              "label": "Current smoking & initiation (Mendelian randomization)",
              "dir": "neg",
              "r": "r≈−.15 to −.20",
              "bar": 18,
              "tier": "causal",
              "cite": "Batty et al. (2007); Davies et al. (2019, BMJ MR)",
              "tip": "Higher childhood IQ predicts lower smoking initiation, fewer cigarettes/day, and higher smoking cessation; Mendelian randomization supports a causal protective pathway via education.",
              "num": -0.18
            },
            {
              "label": "Lifetime cannabis / drug experimentation (adolescence)",
              "dir": "pos",
              "r": "OR≈1.2–1.5 (non-addictive)",
              "bar": 12,
              "tier": "moderate",
              "cite": "White & Batty (2012, J Epidemiol Community Health — 1970 British Cohort)",
              "tip": "Higher childhood IQ predicted modestly higher odds of trying cannabis or cocaine by age 30—yet LOWER odds of chronic addiction/substance use disorder.",
              "num": 0.12
            },
            {
              "label": "Chronic drug addiction / substance use disorder",
              "dir": "neg",
              "r": "protective",
              "bar": 20,
              "tier": "strong",
              "cite": "Latvala et al. (2009); Williams et al. (2023)",
              "tip": "Higher cognitive ability reduces risk of severe substance dependence via stronger impulse control, better economic alternatives, and lower baseline trauma.",
              "num": -0.2
            }
          ]
        },
        {
          "title": "Exercise, Reading & Screen Habits",
          "accent": "teal",
          "rows": [
            {
              "label": "Adolescent cardiovascular fitness → adult IQ",
              "dir": "pos",
              "r": "r≈.17–.22",
              "bar": 20,
              "tier": "strong",
              "cite": "Åberg et al. (2009, PNAS — Swedish conscripts, N=1.2 million)",
              "tip": "In 1.2 million Swedish men (including brother pairs), gains in cardiovascular fitness between ages 15 and 18 predicted higher IQ and university attainment—muscle strength alone did NOT.",
              "num": 0.2
            },
            {
              "label": "Regular moderate adult exercise",
              "dir": "pos",
              "r": "r≈.15",
              "bar": 15,
              "tier": "strong",
              "cite": "Batty et al. (2007); Erickson et al. (2011, PNAS)",
              "tip": "Higher childhood IQ predicts sustained aerobic exercise in adulthood; aerobic training causally increases hippocampal volume (~2%) and BDNF in older adults.",
              "num": 0.15
            },
            {
              "label": "Print exposure / books read per year",
              "dir": "pos",
              "r": "r≈.30–.45 (Gc)",
              "bar": 38,
              "tier": "causal",
              "cite": "Stanovich & Cunningham (1992); Ritchie, Bates & Plomin (2015, twin study)",
              "tip": "Bidirectional Matthew Effect: smarter kids read more, AND monozygotic twin differences in early reading ability causally predict higher verbal AND nonverbal IQ at age 16!",
              "num": 0.38
            },
            {
              "label": "Heavy passive TV & screen time in childhood",
              "dir": "neg",
              "r": "r≈−.12 to −.18",
              "bar": 15,
              "tier": "moderate",
              "cite": "Madigan et al. (2019, JAMA Pediatrics); Walsh et al. (2018)",
              "tip": "Excessive passive screen time in early childhood displaces sleep, reading, and interactive conversation, correlating with lower language and executive scores (fixed v4's broken fertility tooltip!).",
              "num": -0.15,
              "status": "corrected"
            },
            {
              "label": "Self-directed speech (talking to self on hard tasks)",
              "dir": "pos",
              "r": "functional aid",
              "bar": 45,
              "tier": "moderate",
              "cite": "Lupyan & Swingley (2012); Vygotsky",
              "tip": "Verbalizing goals aloud aids visual search and complex multi-step executive control in adults generally—an effective cognitive scaffold rather than a direct IQ biomarker."
            },
            {
              "label": "Color & pitch perceptual discrimination fineness",
              "dir": "pos",
              "r": "r≈.20–.30",
              "bar": 25,
              "tier": "moderate",
              "cite": "Acton & Schroeder (2001); Melnick et al. (2013, Current Biology)",
              "tip": "Finer sensory discrimination (visual motion suppression, pitch/color thresholds) correlates modestly with IQ, reflecting low-noise cortical signal processing.",
              "num": 0.25
            }
          ]
        }
      ]
    },
    {
      "id": "food-drink",
      "num": "21",
      "domain": "health",
      "title": "Food, Drink & Consumption Preferences",
      "qualifier": "Beverage and dietary patterns show striking longitudinal associations with childhood IQ—though socioeconomic status, cultural signaling, and health literacy mediate large shares of these effects.",
      "cards": [
        {
          "title": "Beverage Preferences & Perceptions",
          "accent": "gold",
          "rows": [
            {
              "label": "Wine preference over beer/spirits (Danish cohort)",
              "dir": "pos",
              "r": "OR=2.8 (2 SD gap)",
              "bar": 25,
              "tier": "strong",
              "cite": "Mortensen et al. (2005, Addiction, N=1,800)",
              "tip": "A 2 SD IQ advantage predicted OR=2.8 for preferring wine over beer by age 40 (39% vs 13% in highest vs lowest IQ groups), surviving adjustment for parental and adult SES.",
              "num": 0.25
            },
            {
              "label": "'Imbibing idiot bias' (perceived IQ while holding alcohol)",
              "dir": "neg",
              "r": "perception penalty",
              "bar": 25,
              "tier": "moderate",
              "cite": "Rick & Schweitzer (2013, J Consumer Psychology)",
              "tip": "Observers rate job candidates and speakers holding an alcoholic drink (even wine) as significantly less intelligent and less hireable than identical people holding soda.",
              "num": -0.25
            },
            {
              "label": "Coffee / caffeine consumption",
              "dir": "mix",
              "r": "≈null direct",
              "bar": 8,
              "tier": "moderate",
              "cite": "Cornelis et al. (2016); UK Biobank",
              "tip": "Habitual coffee intake is driven primarily by caffeine-metabolism genetics (CYP1A2/AHR) and occupational schedule rather than psychometric IQ; acute caffeine transiently boosts alertness, not g.",
              "num": 0.02
            }
          ]
        },
        {
          "title": "Diet Quality & Vegetarianism",
          "accent": "teal",
          "rows": [
            {
              "label": "Vegetarianism (childhood IQ → adult diet)",
              "dir": "pos",
              "r": "OR=1.38 per SD",
              "bar": 16,
              "tier": "strong",
              "cite": "Gale et al. (2007, BMJ — 1970 British Cohort, N=8,170)",
              "tip": "Children scoring 1 SD higher on IQ at age 10 were 38% more likely to identify as vegetarian at age 30 (mean childhood IQ 106 vs 101), partly mediated by education and openness.",
              "num": 0.16
            },
            {
              "label": "Overall dietary quality score (fruits, veg, whole foods)",
              "dir": "pos",
              "r": "r≈.18–.24",
              "bar": 21,
              "tier": "strong",
              "cite": "Batty et al. (2007); Gale et al. (2009); Northstone et al. (2012)",
              "tip": "Higher childhood IQ predicts healthier adult dietary patterns (more vegetables, fish, whole grains; fewer ultra-processed foods), partially explaining IQ's link to longevity (fixed v4's broken fertility tooltip!).",
              "num": 0.21,
              "status": "corrected"
            },
            {
              "label": "Preference for novel / cross-cultural cuisines",
              "dir": "pos",
              "r": "mediated by Openness",
              "bar": 15,
              "tier": "weak",
              "cite": "Kanazawa (2010); Big Five Openness studies",
              "tip": "Openness to Experience correlates with culinary novelty-seeking; direct IQ links beyond Openness and urban income remain modest.",
              "num": 0.15
            }
          ]
        }
      ]
    },
    {
      "id": "academic",
      "num": "22",
      "domain": "work",
      "title": "Academic & University Performance",
      "qualifier": "Education is IQ's single strongest real-world correlate (r=.81 with national exams at age 16 in Deary et al., 2007). Note: Corrected v4's hallucinated 'Wai & Kanaya (2024)' citation to the real authors: Uttl, Violo & Gibson (2024).",
      "cards": [
        {
          "title": "Grades, Exams & Attainment",
          "accent": "gold",
          "rows": [
            {
              "label": "UK national exam performance at 16 (GCSE)",
              "dir": "pos",
              "r": "r=.81 (N=70,000)",
              "bar": 81,
              "tier": "strong",
              "cite": "Deary, Strand, Smith & Fernandes (2007, Intelligence, N=70,000+)",
              "tip": "Latent g at age 11 correlated r=.81 with general educational achievement across 25 GCSE subjects five years later—the largest documented real-world IQ correlation.",
              "num": 0.81
            },
            {
              "label": "School grades (K–12 meta-analysis)",
              "dir": "pos",
              "r": "r=.54 (ρ)",
              "bar": 54,
              "tier": "strong",
              "cite": "Roth et al. (2015, Intelligence, N=105,185, 240 studies)",
              "tip": "Comprehensive meta-analysis finds population correlation ρ=.54 between intelligence and school grades, highest in math/science (.49) and lowest in art/music (.31).",
              "num": 0.54
            },
            {
              "label": "Total years of education attained",
              "dir": "pos",
              "r": "r≈.55–.65",
              "bar": 58,
              "tier": "strong",
              "cite": "Strenze (2007, Intelligence meta-analysis); Deary & Johnson (2010)",
              "tip": "Childhood IQ predicts total educational attainment more strongly than parental socioeconomic status does.",
              "num": 0.58
            },
            {
              "label": "University GPA (range-restricted)",
              "dir": "pos",
              "r": "r≈.25–.35",
              "bar": 30,
              "tier": "strong",
              "cite": "Kuncel et al. (2004); ClearerThinking (2024)",
              "tip": "Lower observed correlation in college than high school because admissions already compress the cognitive range of enrolled students.",
              "num": 0.3
            },
            {
              "label": "SAT / ACT ↔ psychometric g",
              "dir": "pos",
              "r": "r≈.82",
              "bar": 82,
              "tier": "strong",
              "cite": "Frey & Detterman (2004, Psychological Science); Koenig et al. (2008)",
              "tip": "Standardized college admissions tests (SAT, ACT, GRE) load so heavily on g (r≈.82) that they function largely as crystallized-and-fluid general ability measures.",
              "num": 0.82
            },
            {
              "label": "Conscientiousness predicts GPA nearly as well as IQ",
              "dir": "pos",
              "r": "r≈.22–.24 (independent)",
              "bar": 23,
              "tier": "strong",
              "cite": "Poropat (2009, Psych Bull, N>70,000)",
              "tip": "Because Conscientiousness is uncorrelated with IQ, combining IQ + Conscientiousness dramatically outperforms either alone in predicting academic achievement.",
              "num": 0.23
            }
          ]
        },
        {
          "title": "Higher Education Expansion & Extreme Tails",
          "accent": "teal",
          "rows": [
            {
              "label": "Average undergraduate IQ today (~102 vs ~119 in 1940s)",
              "dir": "neg",
              "r": "−0.2 pts/yr cohort shift",
              "bar": 35,
              "tier": "strong",
              "cite": "Uttl, Violo & Gibson (2024, ScienceOpen Research)",
              "tip": "Meta-analysis of WAIS/test norms (1939–2022) shows average undergrad IQ dropped from ~119 to ~102 purely because university enrollment expanded from ~5% to ~40%+ of youth—a bachelor's degree no longer selects for far-above-average IQ (corrected v4's hallucinated 'Wai & Kanaya' attribution!).",
              "num": -0.35,
              "status": "corrected"
            },
            {
              "label": "Top 1% youth IQ (age 12) → doctorate attainment",
              "dir": "pos",
              "r": "~25–30% earn PhD/MD/JD",
              "bar": 45,
              "tier": "strong",
              "cite": "Lubinski & Benbow (2006); Wai et al. (2005, SMPY)",
              "tip": "In the Study of Mathematically Precocious Youth, top-1% 12-year-olds earn doctorates at 25× the general population rate; top 0.01% reach ~50% doctorate attainment (fixed v4's broken income tooltip!).",
              "num": 0.45,
              "status": "corrected"
            },
            {
              "label": "No ceiling effect inside the top 1% (linear returns)",
              "dir": "pos",
              "r": "top 0.25% >> bottom 0.25% of top 1%",
              "bar": 40,
              "tier": "strong",
              "cite": "Kell, Lubinski & Benbow (2013, Psych Sci); ClearerThinking (2024)",
              "tip": "Within the top 1%, higher scores continue predicting dramatically more patents, tenured STEM positions, and high incomes—refuting the 'above IQ 120 extra points don't matter' myth.",
              "num": 0.4
            },
            {
              "label": "College dropout risk by IQ band",
              "dir": "neg",
              "r": "~50% at IQ 105 vs ~10% at IQ 130",
              "bar": 32,
              "tier": "moderate",
              "cite": "Murray (2008); NLSY longitudinal analyses",
              "tip": "Dropout probability falls steeply with IQ, yet ~10% of IQ 130+ students still fail to finish college due to motivation, mental health, financial, or executive-function barriers.",
              "num": -0.32
            }
          ]
        },
        {
          "title": "Stratification, Multi-Trait Heritability & Social Mobility",
          "accent": "gold",
          "rows": [
            {
              "label": "Cognitive ability vs. parental SES in U.S. social stratification",
              "dir": "pos",
              "r": "32-35% educ. var; > parental SES",
              "bar": 58,
              "tier": "strong",
              "cite": "Marks (2022, Intelligence, NLSY79 & NLSY97)",
              "tip": "Across both 1979 and 1997 U.S. national cohorts, cognitive ability predicts grades, years of education (+1.4 to +1.6 years per SD controlling for parental SES), occupation, and earnings substantially more strongly than parental income or education, with stability across two decades.",
              "num": 0.58,
              "status": "v6"
            },
            {
              "label": "Multi-trait heritability of age-16 exam achievement (beyond IQ)",
              "dir": "pos",
              "r": "h²=62% GCSE (75% w/ 9 traits)",
              "bar": 56,
              "tier": "strong",
              "cite": "Krapohl, Plomin et al. (2014, PNAS, TEDS N=13,306 twins)",
              "tip": "UK national GCSE exam achievement is 62% heritable, yet intelligence is not the sole genetic driver: non-cognitive traits (personality, self-efficacy, behavioral regulation, well-being, health) collectively contribute roughly as much heritable variance as IQ, explaining 75% of exam heritability together.",
              "num": 0.54,
              "status": "v6"
            }
          ]
        }
      ]
    },
    {
      "id": "majors",
      "num": "23",
      "domain": "work",
      "title": "College Majors & Fields of Study",
      "qualifier": "Caution: 'Estimated IQ' figures for majors (e.g., Olson, 2014) are approximate conversions from ETS GRE/SAT scores among self-selected test-takers—NOT direct representative IQ tests—and within-major variance always dwarfs between-major averages.",
      "stats": [
        {
          "num": "~130+",
          "label": "Physics, Astronomy & Math (GRE top tier)",
          "tone": "gold"
        },
        {
          "num": "~128",
          "label": "Philosophy & Economics (high V + Q)",
          "tone": "teal"
        },
        {
          "num": "~16 pts",
          "label": "Approx gap: Physics/Math vs. Education",
          "tone": "blue"
        },
        {
          "num": "High",
          "label": "Overlap: within-major variance > between",
          "tone": "red"
        }
      ],
      "cards": [
        {
          "title": "Approximate Cognitive Hierarchy (ETS GRE / SAT Data)",
          "accent": "gold",
          "rows": [
            {
              "label": "Physics & Astronomy (top composite V + Q)",
              "dir": "pos",
              "r": "est. ~130–133",
              "bar": 55,
              "tier": "strong",
              "cite": "ETS GRE Guide (2020–2023); Wai, Lubinski & Benbow (2009)",
              "tip": "Consistently tops GRE Quantitative AND ranks near the very top in GRE Verbal—selecting for broad high ability across both spatial/quantitative and verbal dimensions.",
              "num": 0.55
            },
            {
              "label": "Mathematical Sciences & Philosophy",
              "dir": "pos",
              "r": "est. ~128–130",
              "bar": 52,
              "tier": "strong",
              "cite": "ETS GRE Guide (2020–2023)",
              "tip": "Math leads pure Quantitative GRE; Philosophy leads Verbal GRE and Analytical Writing while also scoring well above average on Quantitative.",
              "num": 0.52
            },
            {
              "label": "Engineering & Economics",
              "dir": "pos",
              "r": "est. ~124–129",
              "bar": 45,
              "tier": "strong",
              "cite": "ETS GRE Guide; Wai et al. (2009)",
              "tip": "Materials, Electrical, and Aerospace Engineering plus Economics cluster in the upper quantitative tier (fixed v4's broken Gottfredson tooltip!).",
              "num": 0.45,
              "status": "corrected"
            },
            {
              "label": "Computer Science, Chemistry & Biology",
              "dir": "pos",
              "r": "est. ~120–125",
              "bar": 40,
              "tier": "strong",
              "cite": "ETS GRE Guide; College Board SAT Reports",
              "tip": "Strong quantitative sorting in CS and physical sciences, with wide dispersion in large undergraduate biology/pre-med cohorts.",
              "num": 0.4
            },
            {
              "label": "Political Science, History & Literature",
              "dir": "pos",
              "r": "est. ~115–120",
              "bar": 32,
              "tier": "strong",
              "cite": "ETS GRE Guide",
              "tip": "High verbal reasoning and reading comprehension scores paired with moderate quantitative scores.",
              "num": 0.32
            },
            {
              "label": "Psychology, Sociology & Business",
              "dir": "mix",
              "r": "est. ~108–115",
              "bar": 18,
              "tier": "strong",
              "cite": "ETS GRE Guide; College Board",
              "tip": "Broad mid-tier averages with very high internal variance (e.g., quantitative/cognitive psychology PhD applicants score far higher than general undergrad averages).",
              "num": 0.18
            },
            {
              "label": "Education / Early Childhood majors",
              "dir": "neg",
              "r": "est. ~102–105 (~1 SD gap)",
              "bar": 20,
              "tier": "strong",
              "cite": "ETS GRE Guide; College Board SAT Reports",
              "tip": "Historically scores ~1 SD below physics/math on standardized admissions tests—a persistent policy concern for K–12 STEM instruction.",
              "num": -0.2
            }
          ]
        },
        {
          "title": "Structural Caveats & Ability Tilt",
          "accent": "blue",
          "rows": [
            {
              "label": "Math-Verbal 'ability tilt' predicts field choice",
              "dir": "pos",
              "r": "strong sorting",
              "bar": 40,
              "tier": "strong",
              "cite": "Park, Lubinski & Benbow (2007, Psychological Science — SMPY)",
              "tip": "Among equally high-g students, those with higher Math > Verbal tilt enter STEM/engineering, while Verbal > Math tilt enters humanities, law, and social sciences.",
              "num": 0.4,
              "status": "new"
            },
            {
              "label": "Within-major variance exceeds between-major variance",
              "dir": "mix",
              "r": "massive overlap",
              "bar": 22,
              "tier": "strong",
              "cite": "Wai et al. (2009); ETS score distributions",
              "tip": "Standard deviations within every major span 12–15+ IQ-equivalent points: top education majors outscore below-average physics majors."
            }
          ]
        }
      ]
    },
    {
      "id": "interests",
      "num": "24",
      "domain": "work",
      "title": "Vocational Interests & IQ (Holland RIASEC)",
      "qualifier": "Cognitive ability shapes what people find intrinsically interesting—most strongly pulling toward Investigative (science/analysis) and Artistic domains while pulling away from Conventional clerical routines.",
      "cards": [
        {
          "title": "The Six RIASEC Interest Dimensions",
          "accent": "teal",
          "rows": [
            {
              "label": "Investigative (science, research, abstract analysis)",
              "dir": "pos",
              "r": "r≈.25–.30 (strongest)",
              "bar": 28,
              "tier": "strong",
              "cite": "Ackerman & Heggestad (1997); Pässler et al. (2015) meta-analysis",
              "tip": "Strongest vocational interest correlate of both fluid and crystallized g across all six Holland types.",
              "num": 0.28
            },
            {
              "label": "Artistic (writing, design, aesthetics, music)",
              "dir": "pos",
              "r": "r≈.15–.20 (verbal)",
              "bar": 18,
              "tier": "strong",
              "cite": "Pässler et al. (2015); Ackerman & Heggestad (1997)",
              "tip": "Correlates positively with verbal/crystallized ability and Openness, with weaker links to pure quantitative speed.",
              "num": 0.18
            },
            {
              "label": "Realistic (mechanical, tools, outdoor, hands-on)",
              "dir": "pos",
              "r": "r≈.10–.18 (spatial only)",
              "bar": 14,
              "tier": "moderate",
              "cite": "Pässler et al. (2015) meta-analysis",
              "tip": "Correlates positively with spatial/mechanical reasoning specifically, while near-zero or slightly negative with verbal ability.",
              "num": 0.14
            },
            {
              "label": "Social (teaching, counseling, caregiving)",
              "dir": "mix",
              "r": "r≈−.05 to .00",
              "bar": 8,
              "tier": "strong",
              "cite": "Pässler et al. (2015); Ackerman & Heggestad (1997)",
              "tip": "Near-zero correlation with g; driven instead by Agreeableness, Extraversion, and people-orientation.",
              "num": -0.02
            },
            {
              "label": "Enterprising (sales, leadership, persuasion)",
              "dir": "mix",
              "r": "r≈−.05 to +.05",
              "bar": 8,
              "tier": "strong",
              "cite": "Pässler et al. (2015)",
              "tip": "Near-zero overall correlation with g; tracks Extraversion, dominance, and risk appetite.",
              "num": 0
            },
            {
              "label": "Conventional (clerical, data entry, rigid structure)",
              "dir": "neg",
              "r": "r≈−.10 to −.15",
              "bar": 12,
              "tier": "strong",
              "cite": "Pässler et al. (2015); Ackerman & Heggestad (1997)",
              "tip": "Modest negative correlation with fluid IQ and Openness; preference for highly predictable, rule-bound tasks.",
              "num": -0.12
            }
          ]
        }
      ]
    },
    {
      "id": "occupational",
      "num": "25",
      "domain": "work",
      "title": "Occupational Sorting & Job Performance Validity",
      "badge": {
        "text": "2022–2026 Revision",
        "tone": "causal"
      },
      "qualifier": "Major scientific update: For 25 years, textbooks cited Schmidt & Hunter (1998) ρ=.51 for IQ → job performance. Landmark 2022–2026 meta-analyses (Sackett 2022/2024, Nye 2022, Steel & Fariborzi 2024, Demeke 2026) revised modern corrected validity down to ρ≈.22–.32 (observed r≈.16–.19)—still useful, but far from supreme.",
      "stats": [
        {
          "num": "ρ=.31",
          "label": "Revised 20th-c GMA validity (Sackett 2022)",
          "tone": "gold"
        },
        {
          "num": "ρ=.22",
          "label": "21st-century GMA validity (Sackett 2024; r=.16)",
          "tone": "blue"
        },
        {
          "num": "r≈.55–.65",
          "label": "IQ ↔ occupational complexity sorting",
          "tone": "teal"
        },
        {
          "num": "Zero decay",
          "label": "GMA validity stable across experience (Hambrick 2024)",
          "tone": "gold"
        }
      ],
      "cards": [
        {
          "title": "Modern Job Performance Meta-Analyses (2022–2026)",
          "accent": "blue",
          "rows": [
            {
              "label": "GMA → job performance (20th-century revised)",
              "dir": "pos",
              "r": "ρ=.31 (was .51)",
              "bar": 31,
              "tier": "strong",
              "cite": "Sackett, Zhang, Berry & Lievens (2022, J Applied Psychology)",
              "tip": "Correcting Schmidt & Hunter's (1998) over-aggressive range-restriction adjustments reduced historical GMA validity from ρ=.51 to ρ=.31—putting structured interviews ahead of GMA tests alone.",
              "num": 0.31,
              "status": "corrected"
            },
            {
              "label": "GMA → job performance (21st-century US data)",
              "dir": "pos",
              "r": "r=.16 obs / ρ=.22 corr",
              "bar": 22,
              "tier": "strong",
              "cite": "Sackett et al. (2024, JAP, k=153, N=40,740); Nye et al. (2022, ρ=.23)",
              "tip": "Contemporary 21st-century selection studies yield observed r=.16 and corrected ρ=.22–.23; Steel & Fariborzi (2024) similarly found post-2004 Wonderlic validities of ~.16–.20.",
              "num": 0.22,
              "status": "new"
            },
            {
              "label": "GMA → job performance (Sweden meta-analysis)",
              "dir": "pos",
              "r": "r=.19 obs / ρ=.32 corr",
              "bar": 32,
              "tier": "strong",
              "cite": "Sjöberg & Sjöberg (2025, Economic & Industrial Democracy)",
              "tip": "Swedish personnel selection meta-analysis confirms a solid positive linear link (observed r=.19, corrected ρ=.32), showing GMA remains meaningful in modern European labor markets.",
              "num": 0.32,
              "status": "new"
            },
            {
              "label": "GMA validity stability across job experience",
              "dir": "pos",
              "r": "stable (no fadeout)",
              "bar": 30,
              "tier": "strong",
              "cite": "Hambrick et al. (2024, J Applied Psychology, 109(3))",
              "tip": "Refutes claims that experience erases IQ's predictive power: GMA predicts job-specific performance just as reliably among veteran workers as among novices, mediated through deeper job knowledge acquisition.",
              "num": 0.3,
              "status": "new"
            },
            {
              "label": "Excluding GMA from multi-predictor hiring batteries",
              "dir": "mix",
              "r": "small validity loss / big diversity gain",
              "bar": 22,
              "tier": "strong",
              "cite": "Berry et al. (2024, J Applied Psychology)",
              "tip": "Updated personnel-selection matrix shows combining structured interviews, job knowledge tests, work samples, and Conscientiousness retains nearly full validity while sharply reducing adverse impact.",
              "status": "new"
            }
          ]
        },
        {
          "title": "Gravitational Sorting Across Occupations",
          "accent": "gold",
          "rows": [
            {
              "label": "Gravitational sorting into complex careers",
              "dir": "pos",
              "r": "r≈.55–.65",
              "bar": 60,
              "tier": "strong",
              "cite": "Gottfredson (1997, Intelligence); Wilk et al. (1995)",
              "tip": "Over decades, workers gravitate toward jobs matching their cognitive complexity—creating a ~25–30 point gap in mean IQ between cognitive-intensive professions and routine manual jobs.",
              "num": 0.6
            },
            {
              "label": "Professors, scientists, physicians & lawyers",
              "dir": "pos",
              "r": "est. mean ~120–130",
              "bar": 50,
              "tier": "strong",
              "cite": "Gottfredson (1997); Hauser (2002, Wisconsin Longitudinal Study)",
              "tip": "High-complexity credentialed professions cluster 1.3–2.0 SD above population mean, though credential barriers also filter entry independently of raw ability.",
              "num": 0.5
            },
            {
              "label": "Engineers, programmers, accountants & managers",
              "dir": "pos",
              "r": "est. mean ~115–125",
              "bar": 40,
              "tier": "strong",
              "cite": "Gottfredson (1997); NLSY97",
              "tip": "Technical and managerial roles average ~1 to 1.6 SD above norm, with performance inside complex roles increasingly dependent on domain knowledge and conscientiousness.",
              "num": 0.4
            },
            {
              "label": "Within-occupation variance dwarfs mean gaps",
              "dir": "mix",
              "r": "huge overlap",
              "bar": 22,
              "tier": "strong",
              "cite": "Hauser (2002, WLS); ClearerThinking (2024)",
              "tip": "Crucial reality check: the top 25% of workers in manual/service jobs outscore the bottom 25% of physicians and professors—job title is a noisy proxy for individual IQ."
            }
          ]
        },
        {
          "title": "Elite Selection & Executive Representation",
          "accent": "gold",
          "rows": [
            {
              "label": "Top 1% cognitive ability representation among U.S. elites",
              "dir": "pos",
              "r": "strong over-representation",
              "bar": 54,
              "tier": "strong",
              "cite": "Wai (2013, Intelligence; 2014 global elite follow-up)",
              "tip": "Analyzing educational admissions credentials as standardized ability proxies across Fortune 500 CEOs, billionaires, federal judges, U.S. senators, and House members reveals massive over-representation from the top 1% of the cognitive ability distribution across institutional leadership.",
              "num": 0.48,
              "status": "v6"
            }
          ]
        }
      ]
    },
    {
      "id": "military",
      "num": "26",
      "domain": "work",
      "title": "Military, Armed Forces & Selection",
      "qualifier": "The U.S. and Scandinavian militaries provide the largest standardized cognitive datasets on Earth—proving strong predictive validity for technical training and hands-on task proficiency.",
      "causalNote": {
        "title": "The World's Largest Cognitive Selection Experiment",
        "paragraphs": [
          "From WWI Army Alpha/Beta (1.7M recruits) and WWII AGCT (12M recruits) to today's ASVAB/AFQT, military records establish clear cost-efficiency floors: federal law (10 U.S.C. §520) bars enlistment of Category V scorers (bottom 10%, roughly IQ <83) after Project 100,000 demonstrated severe training failure and casualty disparities.",
          "Contrary to popular stereotypes, U.S. enlisted recruits are slightly ABOVE civilian age-peer averages in cognitive ability and high-school completion (98% vs ~87% civilian)."
        ]
      },
      "cards": [
        {
          "title": "ASVAB, Training Speed & Proficiency",
          "accent": "blue",
          "rows": [
            {
              "label": "ASVAB / AFQT ↔ standard psychometric IQ",
              "dir": "pos",
              "r": "r≈.80–.90",
              "bar": 85,
              "tier": "strong",
              "cite": "Warne (2020); Frey & Detterman (2004)",
              "tip": "The Armed Services Vocational Aptitude Battery correlates .80–.90 with clinical IQ tests, serving as a massive national proxy for g.",
              "num": 0.85
            },
            {
              "label": "AFQT → hands-on military job proficiency (HOPT)",
              "dir": "pos",
              "r": "ρ=.44 (aptitude ρ=.55)",
              "bar": 44,
              "tier": "strong",
              "cite": "Cucina & Burtnick (2024/2025) meta-analysis",
              "tip": "Predicting objective hands-on work-sample tests (not subjective boss ratings), general AFQT reaches ρ=.44 and job-family aptitude composites reach ρ=.55.",
              "num": 0.44,
              "status": "new"
            },
            {
              "label": "AFQT → military technical training success",
              "dir": "pos",
              "r": "r≈.55–.65",
              "bar": 60,
              "tier": "strong",
              "cite": "Ree & Earles (1991, Psych Sci); Schmidt & Hunter (1998)",
              "tip": "Cognitive ability is the single strongest predictor of mastery speed in technical training—top-category recruits master complex equipment curricula 2–4× faster than low-category recruits (fixed v4's broken income tooltip!).",
              "num": 0.6,
              "status": "corrected"
            },
            {
              "label": "Officer vs. civilian cognitive averages",
              "dir": "pos",
              "r": "est. ~108–118",
              "bar": 35,
              "tier": "strong",
              "cite": "Department of Defense Population Representation Reports; Henderson",
              "tip": "Enlisted recruits average slightly above civilian youth norms (~102–105); commissioned officers (college-degree floor) average ~108–115+, with technical aviation/nuclear branches higher (fixed v4's broken GCSE/spousal tooltips!).",
              "num": 0.35,
              "status": "corrected"
            },
            {
              "label": "Statutory enlistment floor (Category V / bottom 10%)",
              "dir": "neg",
              "r": "IQ < ~83 barred",
              "bar": 40,
              "tier": "causal",
              "cite": "10 U.S.C. §520; Project 100,000 evaluations",
              "tip": "Empirical experience during Vietnam's Project 100,000 showed recruits in the bottom decile suffered dramatically higher training attrition, disciplinary discharge, and combat risk.",
              "num": -0.4
            }
          ]
        }
      ]
    },
    {
      "id": "financial",
      "num": "27",
      "domain": "economics",
      "title": "Financial & Economic Behavior",
      "qualifier": "Matched Finnish military-IQ + national tax/brokerage records (~160,000 men) provide some of the cleanest real-world behavioral finance data ever collected—while Zagorsky (2007) highlights the crucial gap between earning income and accumulating wealth.",
      "cards": [
        {
          "title": "Investing & Market Behavior (Finnish Registry)",
          "accent": "teal",
          "rows": [
            {
              "label": "Stock market participation (any equity investing)",
              "dir": "pos",
              "r": "+20+ pp gap (N=160K)",
              "bar": 32,
              "tier": "strong",
              "cite": "Grinblatt, Keloharju & Linnainmaa (2011, Journal of Finance)",
              "tip": "Across ~160,000 Finnish men matched to military IQ and tax records, top-IQ scorers had >20 percentage-point higher stock participation—even within the top 10% richest households.",
              "num": 0.32
            },
            {
              "label": "Portfolio diversification & lower fund fees",
              "dir": "pos",
              "r": "strong / replicated",
              "bar": 28,
              "tier": "strong",
              "cite": "Grinblatt, Keloharju & Linnainmaa (2012, JFE)",
              "tip": "Higher-IQ investors hold more diversified portfolios, favor low-fee index/mutual funds, and pay significantly lower annual management fees.",
              "num": 0.28
            },
            {
              "label": "Risk-adjusted returns (Sharpe ratio)",
              "dir": "pos",
              "r": "higher Sharpe ratio",
              "bar": 25,
              "tier": "strong",
              "cite": "Grinblatt et al. (2012, Journal of Financial Economics)",
              "tip": "Higher-IQ investors achieve better risk-adjusted returns—not via day-trading genius, but via diversification, lower fees, tax-loss harvesting, and avoiding classic retail errors.",
              "num": 0.25
            },
            {
              "label": "Disposition effect resistance (selling losers vs. winners)",
              "dir": "pos",
              "r": "better calibration",
              "bar": 22,
              "tier": "strong",
              "cite": "Grinblatt et al. (2012)",
              "tip": "Higher-IQ investors are significantly less prone to selling winners too early while stubbornly clinging to losing stocks.",
              "num": 0.22
            },
            {
              "label": "Avoiding peak bubble buying (2000 tech crash)",
              "dir": "pos",
              "r": "better timing",
              "bar": 18,
              "tier": "moderate",
              "cite": "Grinblatt et al. (2012)",
              "tip": "High-IQ Finnish investors were more likely to trim overheated tech exposure and avoid late-stage FOMO inflows during the 1999–2000 bubble.",
              "num": 0.18
            }
          ]
        },
        {
          "title": "Credit, Debt, Savings & Entrepreneurship",
          "accent": "gold",
          "rows": [
            {
              "label": "Annual earnings / income",
              "dir": "pos",
              "r": "r≈.25–.35",
              "bar": 30,
              "tier": "strong",
              "cite": "Strenze (2007) meta-analysis; Zagorsky (2007)",
              "tip": "Each additional IQ point predicts ~$234–$616/year higher income (in 2004 USD) in NLSY79; meta-analytic correlation sits near r≈.25–.30 across cohorts.",
              "num": 0.3
            },
            {
              "label": "Savings rate & net worth (controlling for income!)",
              "dir": "mix",
              "r": "≈null savings / weak wealth",
              "bar": 8,
              "tier": "strong",
              "cite": "Zagorsky (2007, Intelligence, NLSY79, N=7,403)",
              "tip": "Fixed v4's sign contradiction: once income is held constant, IQ has near-ZERO correlation with savings rate or net worth—higher IQ earns more, yet spends proportionally more and misses payments at similar rates!",
              "num": 0.02,
              "status": "corrected"
            },
            {
              "label": "Financial literacy & credit score",
              "dir": "pos",
              "r": "r≈.30–.40",
              "bar": 35,
              "tier": "strong",
              "cite": "Lusardi & Mitchell (2014); Agarwal & Mazumder (2013, AEJ)",
              "tip": "Higher quantitative IQ reduces costly financial mistakes (suboptimal mortgage refinancing, balance-transfer errors) and correlates ~.30–.40 with financial literacy.",
              "num": 0.35
            },
            {
              "label": "Payday loans & high-interest debt distress",
              "dir": "neg",
              "r": "lower reliance",
              "bar": 22,
              "tier": "moderate",
              "cite": "Agarwal & Mazumder (2013); Zagorsky (2007)",
              "tip": "Lower cognitive ability increases vulnerability to predatory fee structures, missed bills, and high-APR debt traps.",
              "num": -0.22
            },
            {
              "label": "Entrepreneurship (inverted-U / entry vs. success)",
              "dir": "mix",
              "r": "entry + / extreme tail ↓",
              "bar": 22,
              "tier": "contested",
              "cite": "Hartog et al. (2010); Levine & Rubinstein (2017, QJE)",
              "tip": "Incorporated business founders score well above average in both cognitive ability and youthful rule-breaking/risk-taking—while extreme-tail IQ (140+) disproportionately sorts into academia and specialist roles rather than founding companies."
            }
          ]
        },
        {
          "title": "Risk Preferences, Executive Selection & Markets",
          "accent": "gold",
          "rows": [
            {
              "label": "Risk aversion in experimental lotteries (gains vs. losses)",
              "dir": "neg",
              "r": "r≈-.10 gains / ~0 losses",
              "bar": 15,
              "tier": "strong",
              "cite": "Lilleholt (2019, Judgment and Decision Making, meta-analysis)",
              "tip": "Comprehensive meta-analysis resolves decades of mixed studies: higher cognitive ability shows only a weak negative link with risk aversion in pure gain domains and no reliable association in loss or mixed domains, with decision noise explaining much of the lower-IQ variance.",
              "num": -0.1,
              "status": "v6"
            },
            {
              "label": "Large-firm CEO cognitive ability (Swedish military cohort)",
              "dir": "pos",
              "r": "top 17% median CEO",
              "bar": 44,
              "tier": "strong",
              "cite": "Adams, Keloharju & Knüpfer (2018, Journal of Financial Economics, N>1M)",
              "tip": "Linking mandatory age-18 military tests for over one million Swedish men to corporate registries shows large-firm CEOs average top 17% cognitive ability and top 5% combined cognitive plus non-cognitive traits, scaling with firm size yet explaining less than a quarter of executive pay premiums.",
              "num": 0.34,
              "status": "v6"
            }
          ]
        }
      ]
    },
    {
      "id": "income-wealth",
      "num": "28",
      "domain": "economics",
      "title": "Income vs. Wealth: The Zagorsky Paradox",
      "stats": [
        {
          "num": "r≈.30",
          "label": "IQ ↔ annual income (NLSY79)",
          "tone": "teal"
        },
        {
          "num": "r≈.16",
          "label": "IQ ↔ raw net worth (≈0 controlling for income)",
          "tone": "gold"
        },
        {
          "num": "$234–616",
          "label": "Extra annual income per IQ pt (2004 USD)",
          "tone": "blue"
        },
        {
          "num": "6%",
          "label": "IQ 125+ who still maxed out credit cards",
          "tone": "red"
        }
      ],
      "prose": [
        {
          "heading": "Why Smart People Earn More—Yet Aren't Automatically Wealthier",
          "body": "Jay Zagorsky's (2007, Intelligence) analysis of 7,403 NLSY79 baby boomers revealed one of the sharpest dissociations in economics: intelligence strongly predicts higher annual paychecks (r≈.30), yet barely predicts accumulated net worth once income, age, and inheritance are held constant. Even among respondents with IQ ≥125, roughly 6% had maxed out credit cards and ~11% had missed bill payments—rates nearly indistinguishable from average-IQ earners. Earning money is heavily g-loaded; keeping and compounding money is driven largely by conscientiousness, lifestyle restraint, social norms, and automated savings systems."
        }
      ]
    },
    {
      "id": "temporal",
      "num": "29",
      "domain": "economics",
      "title": "Temporal Discounting & Future Orientation",
      "qualifier": "Delay discounting (preferring smaller-sooner over larger-later rewards) is one of the most replicated behavioral-economics correlates of IQ—and shares massive genetic overlap (rg=−.63).",
      "cards": [
        {
          "title": "Patience, Genetics & The Marshmallow Replication",
          "accent": "blue",
          "rows": [
            {
              "label": "Steeper temporal discounting (impatience)",
              "dir": "neg",
              "r": "r=−.23 (meta-analysis)",
              "bar": 23,
              "tier": "strong",
              "cite": "Shamosh & Gray (2008, Intelligence meta-analysis)",
              "tip": "Across 24 studies, higher IQ robustly predicts lower delay discounting (greater patience)—stronger than any single Big Five personality trait.",
              "num": -0.23
            },
            {
              "label": "Genetic overlap: delay discounting ↔ IQ & education",
              "dir": "neg",
              "r": "rg=−.63 (IQ) / −.67 (EA)",
              "bar": 63,
              "tier": "strong",
              "cite": "Sanchez-Roige et al. (2018, Nature Neuroscience, N=23,217)",
              "tip": "GWAS demonstrates massive shared genetic architecture between low impulsivity/patience, childhood intelligence (rg=−.63), and educational attainment (rg=−.67).",
              "num": -0.63
            },
            {
              "label": "Episodic future thinking (mental time travel)",
              "dir": "pos",
              "r": "reduces discounting",
              "bar": 25,
              "tier": "moderate",
              "cite": "Peters & Büchel (2010, Neuron); Benoit et al. (2011)",
              "tip": "Vividly simulating future scenarios recruits prefrontal-hippocampal networks and lowers impulsive discounting; higher cognitive capacity enhances future-scenario resolution.",
              "num": 0.25
            },
            {
              "label": "Marshmallow Test predictive power (2018 replication)",
              "dir": "mix",
              "r": "shrank by 2/3 after controls",
              "bar": 10,
              "tier": "contested",
              "cite": "Watts, Duncan & Quan (2018, Psychological Science, N=918)",
              "tip": "Conceptual replication found bivariate achievement correlations were HALF Mischel's original report and shrank by TWO-THIRDS once controlling for family background, home environment, and early cognitive ability—showing the Marshmallow Test was partly an IQ + SES proxy.",
              "num": 0.1,
              "status": "corrected"
            },
            {
              "label": "Childhood self-control → midlife aging & wealth",
              "dir": "pos",
              "r": "independent of IQ",
              "bar": 28,
              "tier": "strong",
              "cite": "Moffitt et al. (2011, PNAS); Richmond-Rakerd et al. (2021, PNAS — Dunedin)",
              "tip": "Even holding childhood IQ and SES completely constant, childhood self-control predicts adult financial security, lower crime, and slower pace of biological aging at age 45 (fixed v4's broken mortality tooltip!).",
              "num": 0.28,
              "status": "corrected"
            }
          ]
        }
      ]
    },
    {
      "id": "consumer",
      "num": "30",
      "domain": "economics",
      "title": "Consumer Behavior, Persuasion & Leadership",
      "qualifier": "Intelligence shifts persuasion from peripheral cues (celebrity, urgency) toward central-route evidence—and leadership effectiveness shows a famous inverted-U around +1.2 SD above the group mean.",
      "cards": [
        {
          "title": "Marketing, Persuasion & Fraud Vulnerability",
          "accent": "gold",
          "rows": [
            {
              "label": "Resistance to simple ads & scarcity/urgency tactics",
              "dir": "pos",
              "r": "central-route shift",
              "bar": 22,
              "tier": "moderate",
              "cite": "Petty & Cacioppo (1986, ELM); Rhodes & Wood (1992)",
              "tip": "Higher-IQ consumers scrutinize product specs and resist blunt scarcity/celebrity heuristics—yet remain persuadable by data-rich, logical framing.",
              "num": 0.22
            },
            {
              "label": "Pre-purchase research depth & comparison shopping",
              "dir": "pos",
              "r": "moderate",
              "bar": 22,
              "tier": "moderate",
              "cite": "Ratchford (2001); Elaboration Likelihood Model",
              "tip": "Greater information-processing capacity supports multi-attribute comparison shopping and willingness to pay premiums only when measurable quality justifies cost.",
              "num": 0.22
            },
            {
              "label": "Vulnerability to simple vs. sophisticated financial fraud",
              "dir": "mix",
              "r": "simple ↓ / complex paradox",
              "bar": 22,
              "tier": "contested",
              "cite": "DeLiema et al. (2020); FINRA Investor Education Foundation",
              "tip": "Higher financial literacy/IQ protects against obvious Nigerian-prince/lottery scams, yet high-income/educated investors are disproportionately targeted by sophisticated investment/affinity fraud where overconfidence lowers guard."
            }
          ]
        },
        {
          "title": "Leadership & Management",
          "accent": "blue",
          "rows": [
            {
              "label": "Leader emergence (being chosen/perceived as leader)",
              "dir": "pos",
              "r": "r≈.25–.27",
              "bar": 26,
              "tier": "strong",
              "cite": "Judge, Colbert & Ilies (2004, J Applied Psychology meta-analysis)",
              "tip": "Meta-analysis of 151 samples finds cognitive ability correlates ρ=.27 with leadership emergence and perceived effectiveness (slightly stronger when leaders aren't under high interpersonal stress).",
              "num": 0.26
            },
            {
              "label": "Leader IQ effectiveness optimum (+1.2 SD inverted-U)",
              "dir": "mix",
              "r": "peaks ~1.2 SD above group",
              "bar": 22,
              "tier": "moderate",
              "cite": "Antonakis, House & Simonton (2017, J Applied Psychology, N=379 leaders)",
              "tip": "Perceived leadership effectiveness rises with IQ up to ~1.2 SD (~18 IQ points, roughly IQ 120–128) above followers' mean, then plateaus/dips as communication gaps widen."
            },
            {
              "label": "Team mean cognitive ability → team performance",
              "dir": "pos",
              "r": "ρ≈.35–.40",
              "bar": 37,
              "tier": "strong",
              "cite": "Devine & Philips (2001); Bell (2007, JAP meta-analysis)",
              "tip": "A team's average cognitive ability—and its minimum/maximum members depending on task structure—predicts team output more strongly than any single leader's IQ.",
              "num": 0.37
            },
            {
              "label": "GMA vs. Emotional Intelligence in sales/complex work",
              "dir": "pos",
              "r": "GMA >> trait EI",
              "bar": 30,
              "tier": "strong",
              "cite": "Joseph & Newman (2010); Cote & Miners (2006); Grant",
              "tip": "Cognitive ability outperforms self-report EI by a wide margin across most knowledge/sales roles; ability-EI adds modest incremental validity primarily in high emotional-labor roles.",
              "num": 0.3
            }
          ]
        }
      ]
    },
    {
      "id": "policy",
      "num": "31",
      "domain": "economics",
      "title": "Macro-Economics, Human Capital & Public Policy",
      "badge": {
        "text": "Audit Updated",
        "tone": "causal"
      },
      "qualifier": "AUDIT CORRECTION: v4 cited Richard Lynn & Vanhanen (2002) 'National IQ' tables uncritically. Independent audits (Wicherts et al., 2010; Sear, 2022) proved Lynn's dataset uses systematically unrepresentative samples. Below we replace Lynn's flawed numbers with validated international Harmonized Learning Outcomes (Angrist et al., 2021, Nature) and rigorous micro-econometric policy studies.",
      "cards": [
        {
          "title": "Validated Global Human Capital & Growth",
          "accent": "blue",
          "rows": [
            {
              "label": "Harmonized Learning Outcomes (PISA/TIMSS) ↔ GDP growth",
              "dir": "pos",
              "r": "strong (164 countries)",
              "bar": 65,
              "tier": "strong",
              "cite": "Angrist, Djankov, Goldberg & Patrinos (2021, Nature); Hanushek & Woessmann (2012)",
              "tip": "Using standardized, representative international math/reading assessments across 164 countries (NOT Lynn's flawed IQ estimates), actual learning quality explains far more economic growth than mere years of schooling.",
              "num": 0.65,
              "status": "new"
            },
            {
              "label": "Lynn & Vanhanen 'National IQ' datasets (DISCREDITED)",
              "dir": "mix",
              "r": "unreliable dataset",
              "bar": 22,
              "tier": "debunked",
              "cite": "Wicherts et al. (2010, Intelligence); Sear (2022); Retraction Watch (2025)",
              "tip": "Systematic audits revealed cherry-picked, tiny, or clinical/rural samples assigned to entire nations; reputable journals increasingly reject or retract papers built on Lynn's national IQ tables.",
              "status": "debunked"
            },
            {
              "label": "Upward intergenerational social mobility",
              "dir": "pos",
              "r": "r≈.35–.45",
              "bar": 40,
              "tier": "strong",
              "cite": "Deary et al. (2005, Psych Sci); Strenze (2007); Marks (2014)",
              "tip": "Childhood cognitive ability is the strongest single individual predictor of upward socioeconomic mobility—even stronger than parental class in modern meritocratic cohorts.",
              "num": 0.4
            },
            {
              "label": "Non-cognitive skills & early-childhood ROI (Heckman)",
              "dir": "pos",
              "r": "causal complement",
              "bar": 35,
              "tier": "causal",
              "cite": "Heckman (2006, Science); Cunha & Heckman (2007, AER)",
              "tip": "Nobel laureate James Heckman showed early Perry Preschool / Abecedarian interventions raise adult earnings, health, and crime-avoidance primarily via durable non-cognitive skills (self-regulation, persistence) even when raw IQ gains fade.",
              "num": 0.35
            },
            {
              "label": "Compulsory schooling reforms → population IQ & earnings",
              "dir": "pos",
              "r": "+1 to +5 pts/yr",
              "bar": 35,
              "tier": "causal",
              "cite": "Brinch & Galloway (2012, PNAS — Norway); Ritchie & Tucker-Drob (2018)",
              "tip": "Norway's 1960s reform adding 2 years of mandatory schooling causally raised young men's IQ by ~3.7 points per extra year of education.",
              "num": 0.35
            }
          ]
        }
      ]
    },
    {
      "id": "social",
      "num": "32",
      "domain": "social",
      "title": "Social Behavior, Hierarchy & Group Dynamics",
      "qualifier": "Intelligence shapes how people navigate social frequency, hierarchy, and friendship depth—often reversing assumptions about popularity and social satisfaction.",
      "cards": [
        {
          "title": "Socializing, Solitude & Loneliness",
          "accent": "purple",
          "rows": [
            {
              "label": "Satisfaction from frequent socializing (inverted for high IQ)",
              "dir": "neg",
              "r": "interaction effect",
              "bar": 18,
              "tier": "contested",
              "cite": "Li & Kanazawa (2016, British Journal of Psychology, N=15,197)",
              "tip": "In Add Health data, more frequent socializing predicted HIGHER life satisfaction for most people, but LOWER satisfaction for very high-IQ adults—who derived more wellbeing from solitary or goal-directed pursuits (note: Savanna-IQ evolutionary explanation remains debated).",
              "num": -0.18
            },
            {
              "label": "Population density & urban happiness penalty",
              "dir": "mix",
              "r": "attenuated in high IQ",
              "bar": 22,
              "tier": "contested",
              "cite": "Li & Kanazawa (2016, BJP)",
              "tip": "High urban density correlated with lower life satisfaction overall, with the penalty significantly smaller among higher-IQ respondents."
            },
            {
              "label": "Deep vs. wide friendship preferences",
              "dir": "pos",
              "r": "qualitative / small N",
              "bar": 45,
              "tier": "weak",
              "cite": "Gross (2006); Hollingworth (1942) communication range",
              "tip": "Clinicians observe very high-IQ individuals often prefer a handful of deep, intellectually matched friendships over wide casual networks; Hollingworth's '±30 IQ point communication range' remains a clinical heuristic rather than a rigorously quantified law."
            },
            {
              "label": "Loneliness ↔ cognitive decline in aging (bidirectional)",
              "dir": "neg",
              "r": "r≈−.15 to −.20",
              "bar": 18,
              "tier": "strong",
              "cite": "Boss et al. (2015); Lara et al. (2019) meta-analysis",
              "tip": "Chronic social isolation accelerates mid-to-late-life cognitive decline and dementia risk—independent of baseline IQ.",
              "num": -0.18
            }
          ]
        },
        {
          "title": "Group Status, Norms & Conflict",
          "accent": "gold",
          "rows": [
            {
              "label": "Social Dominance Orientation (rigid group hierarchy)",
              "dir": "neg",
              "r": "r≈−.15 to −.20",
              "bar": 18,
              "tier": "strong",
              "cite": "Onraet et al. (2015, EJP meta-analysis, N>84K)",
              "tip": "Higher cognitive ability correlates negatively with Social Dominance Orientation (preference for rigid dominance hierarchies), favoring meritocratic or egalitarian structures.",
              "num": -0.18
            },
            {
              "label": "Generalized social trust",
              "dir": "pos",
              "r": "r≈.15–.22",
              "bar": 18,
              "tier": "strong",
              "cite": "Carl & Billari (2014, PLOS ONE — GSS data)",
              "tip": "Higher verbal IQ predicts higher generalized trust in strangers even after controlling for education, income, and race—possibly because higher-IQ adults are better at screening trustworthy partners.",
              "num": 0.18
            },
            {
              "label": "Parasocial beliefs about celebrities",
              "dir": "neg",
              "r": "r≈−.15 to −.25",
              "bar": 20,
              "tier": "moderate",
              "cite": "McCutcheon et al. (2021, BMC Psychology)",
              "tip": "Stronger celebrity worship and one-sided parasocial attachment correlate modestly with lower crystallized and fluid test scores.",
              "num": -0.2
            },
            {
              "label": "Winning arguments at relational cost",
              "dir": "pos",
              "r": "clinical pattern",
              "bar": 45,
              "tier": "weak",
              "cite": "Stanovich (2013); clinical couples literature",
              "tip": "Combining high verbal precision with low Politeness (Stanek & Ones, 2023) can turn interpersonal disagreements into courtroom cross-examinations."
            }
          ]
        }
      ]
    },
    {
      "id": "cooperation",
      "num": "33",
      "domain": "social",
      "title": "Cooperation & Strategic Interaction",
      "badge": {
        "text": "Causal / Experimental",
        "tone": "causal"
      },
      "qualifier": "Clean behavioral-economics experiments by Proto, Rustichini & Sofianos (2019, 2022) separate strategic intelligence from raw altruism: high-IQ groups sustain near-total cooperation because they model long-term equilibria accurately.",
      "causalNote": {
        "title": "Proto, Rustichini & Sofianos (2019, JPE; 2022, Management Science)",
        "paragraphs": [
          "When participants were split into high-IQ vs. lower-IQ rooms and played indefinitely repeated Prisoner's Dilemma games, high-IQ groups rapidly converged to near-100% mutual cooperation and earned far higher payoffs—while lower-IQ groups collapsed into mutual defection.",
          "Crucially, this was NOT automatic kindness: in one-shot games without future consequences, high-IQ players did not cooperate more, and in mixed-IQ rooms they strategically tightened forgiveness toward error-prone partners. Cooperation was equilibrium calculation."
        ]
      },
      "cards": [
        {
          "title": "Game Theory & Strategic Play",
          "accent": "blue",
          "rows": [
            {
              "label": "Cooperation in indefinitely repeated Prisoner's Dilemma",
              "dir": "pos",
              "r": "replicated (+30–40 pp)",
              "bar": 35,
              "tier": "causal",
              "cite": "Proto, Rustichini & Sofianos (2019, J Political Economy; 2022)",
              "tip": "High-IQ cohorts consistently learn and sustain cooperative equilibria in repeated games via clearer future-horizon modeling and conditional reciprocity.",
              "num": 0.35
            },
            {
              "label": "Fewer 'trembling-hand' strategy execution errors",
              "dir": "neg",
              "r": "lower error rate",
              "bar": 28,
              "tier": "causal",
              "cite": "Proto et al. (2019, 2022)",
              "tip": "Higher-IQ players execute their intended conditional strategies with far fewer accidental deviations, preventing accidental retaliation spirals.",
              "num": -0.28
            },
            {
              "label": "Strategic leniency calibration (payoff sensitivity)",
              "dir": "pos",
              "r": "strategic, not blind",
              "bar": 25,
              "tier": "causal",
              "cite": "Proto et al. (2022); Jones (2008)",
              "tip": "High-IQ players cooperate when future continuation probability makes cooperation rational and defect when it does not—payoff-sensitive rather than unconditionally prosocial (fixed v4's broken spousal-IQ tooltip!).",
              "num": 0.25,
              "status": "corrected"
            },
            {
              "label": "Lie detection accuracy (human judges)",
              "dir": "mix",
              "r": "≈null (~54% chance)",
              "bar": 8,
              "tier": "strong",
              "cite": "Bond & DePaulo (2006, PSPR meta-analysis, N=24,483)",
              "tip": "Across 206 studies, human lie-detection accuracy averages ~54% (barely above coin flip) and shows essentially zero correlation with general intelligence or professional experience.",
              "num": 0.02
            }
          ]
        },
        {
          "title": "Strategic Depth & Iterative Game Theory",
          "accent": "teal",
          "rows": [
            {
              "label": "Strategic depth (level-k reasoning) in p-beauty contest games",
              "dir": "pos",
              "r": "r≈.28-.38 closer to Nash",
              "bar": 34,
              "tier": "strong",
              "cite": "Gill & Prowse (2016, Journal of Political Economy)",
              "tip": "In dominance-solvable p-beauty contests where players guess two-thirds of the group mean, higher-IQ participants start closer to the Nash equilibrium, reason through deeper iterative steps, and converge much faster across repeated rounds.",
              "num": 0.33,
              "status": "v6"
            }
          ]
        }
      ]
    },
    {
      "id": "impressions",
      "num": "34",
      "domain": "social",
      "title": "Social Impressions — How Others Read Intelligence",
      "qualifier": "Observers judge intelligence from thin slices at modest accuracy (r≈.25–.35)—relying heavily on vocabulary, eye contact, and vocal fluency, while getting fooled by glasses, swearing, and false confidence.",
      "cards": [
        {
          "title": "Accurate Signals vs. Perceptual Illusions",
          "accent": "gold",
          "rows": [
            {
              "label": "Conversational vocabulary precision & syntax",
              "dir": "pos",
              "r": "r≈.30–.40 accuracy",
              "bar": 35,
              "tier": "strong",
              "cite": "Borkenau et al. (2004); Murphy et al. (2003)",
              "tip": "Actual verbal fluency and precise word choice are the most valid everyday cues observers use to infer intelligence accurately.",
              "num": 0.35
            },
            {
              "label": "Looking directly at partner while speaking",
              "dir": "pos",
              "r": "valid cue (r≈.25)",
              "bar": 25,
              "tier": "moderate",
              "cite": "Murphy (2007, PSPB)",
              "tip": "Eye gaze while speaking correlates with both measured and perceived intelligence, driving thin-slice accuracy.",
              "num": 0.25
            },
            {
              "label": "Swearing FLUENCY vs. swearing FREQUENCY (paradox)",
              "dir": "mix",
              "r": "fluency + / freq ~0 / perceived −",
              "bar": 25,
              "tier": "moderate",
              "cite": "Jay & Jay (2015, Language Sciences)",
              "tip": "People who can generate more taboo words in 60 seconds also have larger general vocabularies (swearing is verbal fluency)—yet observers mistakenly perceive frequent profanity as low intelligence.",
              "num": 0.25
            },
            {
              "label": "Wearing eyeglasses → perceived intelligence boost",
              "dir": "pos",
              "r": "perception bias only",
              "bar": 45,
              "tier": "strong",
              "cite": "Leder, Forster & Gerger (2011); Thornton (1943)",
              "tip": "Eyeglasses reliably boost perceived intelligence—a stereotype partly anchored in myopia's real r≈.20 correlation with IQ, yet still operating as a visual heuristic."
            },
            {
              "label": "Speaking rate & confident tone (even when wrong)",
              "dir": "pos",
              "r": "perception bias",
              "bar": 45,
              "tier": "moderate",
              "cite": "Miller et al. (1976); Tenney et al. (2007)",
              "tip": "Faster, fluent, assertive speakers are judged smarter regardless of factual accuracy—while openly admitting uncertainty ('I'm not sure, let's check') triggers an unfair competence penalty."
            },
            {
              "label": "Facial photo IQ estimation (male faces only, tiny)",
              "dir": "mix",
              "r": "men r≈.15–.20 / women ≈0",
              "bar": 14,
              "tier": "contested",
              "cite": "Kleisner et al. (2014, PLOS ONE, N=80)",
              "tip": "Raters estimated Czech men's IQ slightly above chance from neutral photos, but NOT women's—small sample, cues remain unclear, and Mitchem et al. (2015) found attractiveness itself does NOT track IQ.",
              "num": 0.14
            }
          ]
        }
      ]
    },
    {
      "id": "romance",
      "num": "35",
      "domain": "social",
      "title": "Romance, Assortative Mating & Sexuality",
      "qualifier": "Intelligence is one of the strongest human assortative-mating traits (r≈.40–.45—roughly equal to biological siblings!), established through initial partner selection rather than converging over decades of marriage.",
      "cards": [
        {
          "title": "Assortative Mating & Partner Selection",
          "accent": "teal",
          "rows": [
            {
              "label": "Spousal IQ correlation (meta-analysis)",
              "dir": "pos",
              "r": "r≈.40–.45",
              "bar": 42,
              "tier": "strong",
              "cite": "Horwitz et al. (2023, Nature Human Behaviour, ~23K pairs); Jensen (1998)",
              "tip": "Systematic review across 22 traits confirms cognitive ability is among the strongest assortative-mating dimensions in humans—behind political/religious attitudes and age, and far stronger than Big Five personality traits (r≈.10).",
              "num": 0.42
            },
            {
              "label": "Initial selection vs. convergence over marriage",
              "dir": "pos",
              "r": "initial assortment",
              "bar": 40,
              "tier": "strong",
              "cite": "Mascie-Taylor (1989); Horwitz et al. (2023)",
              "tip": "Couples do not grow cognitively more similar over decades; matching happens at partner selection via educational, occupational, and conversational filtering.",
              "num": 0.4
            },
            {
              "label": "IQ compatibility ↔ relationship satisfaction",
              "dir": "mix",
              "r": "≈null",
              "bar": 8,
              "tier": "moderate",
              "cite": "Gignac & Zajenkowski (2019, Intelligence, 218 couples); Watson et al. (2004)",
              "tip": "Surprisingly, neither objective nor perceived IQ similarity significantly predicted relationship satisfaction—individual traits (emotional stability, agreeableness, attachment) mattered far more.",
              "num": 0.02
            },
            {
              "label": "Stated mate preferences vs. actual speed-dating choices",
              "dir": "mix",
              "r": "weak alignment",
              "bar": 22,
              "tier": "strong",
              "cite": "Todd et al. (2007, PNAS); Eastwick & Finkel (2008)",
              "tip": "Although both sexes rank intelligence near the top of stated surveys, in live speed-dating actual choices track physical attractiveness and immediate rapport far more strongly than stated preference lists."
            },
            {
              "label": "Divorce risk (moderated by education & income)",
              "dir": "neg",
              "r": "small protective",
              "bar": 10,
              "tier": "moderate",
              "cite": "Holley et al.; NLSY longitudinal analyses",
              "tip": "Higher IQ correlates modestly with lower divorce risk and later, more stable marriage—largely mediated through higher education, older age at marriage, and economic stability.",
              "num": -0.1
            },
            {
              "label": "Heritability of mate preferences / choice",
              "dir": "mix",
              "r": "near-zero on choice",
              "bar": 8,
              "tier": "moderate",
              "cite": "Zietsch et al. (2011, American Naturalist, N>20,000)",
              "tip": "Twin modeling of >20,000 individuals found partner traits show substantial assortative matching yet minimal direct genetic heritability for mate-choice criteria themselves.",
              "num": 0.03
            }
          ]
        },
        {
          "title": "Sexuality, Debut & 2025 GWAS Findings",
          "accent": "purple",
          "rows": [
            {
              "label": "Age at first sexual intercourse (delayed debut)",
              "dir": "pos",
              "r": "later debut",
              "bar": 18,
              "tier": "strong",
              "cite": "Halpern et al. (2000, J Adolescent Health — Add Health)",
              "tip": "Higher adolescent IQ predicts significantly later sexual debut and higher teen virginity rates—consistent with slower life-history strategy and higher opportunity-cost weighting.",
              "num": 0.18
            },
            {
              "label": "Lifelong sexlessness ↔ IQ & education (2025 GWAS)",
              "dir": "pos",
              "r": "positive genetic & phenotypic link",
              "bar": 18,
              "tier": "strong",
              "cite": "Abdellaoui et al. (2025, PNAS, UK Biobank ages 39–73)",
              "tip": "Landmark 2025 PNAS study linked never having had sex with higher intelligence, higher educational attainment, introversion, and autism-spectrum genetic scores, alongside lower substance use and lower depression-risk lifestyle factors.",
              "num": 0.18,
              "status": "new"
            },
            {
              "label": "Adolescent sexual partner count (fewer in youth)",
              "dir": "neg",
              "r": "fewer teen partners",
              "bar": 14,
              "tier": "moderate",
              "cite": "Halpern et al. (2000); Cheng & Furnham (2014)",
              "tip": "Higher-IQ adolescents report fewer partners during high school/college; in adulthood, patterns diverge by sex and personality.",
              "num": -0.14
            },
            {
              "label": "Non-heterosexual experimentation / bisexuality",
              "dir": "pos",
              "r": "small / exploratory",
              "bar": 8,
              "tier": "contested",
              "cite": "UK Biobank; Rahman et al. (2017); Williams et al. (2023)",
              "tip": "Small positive associations appear in some Western samples (e.g., UK Biobank same-sex behavior experimentation), likely reflecting higher Openness to Experience and willingness to report non-conforming identities.",
              "num": 0.08
            }
          ]
        }
      ]
    },
    {
      "id": "fertility",
      "num": "36",
      "domain": "social",
      "title": "Fertility, Flynn Effect & Secular Trends",
      "badge": {
        "text": "Sensitive / 2023–2025",
        "tone": "taboo"
      },
      "qualifier": "The 20th century saw massive environmental IQ gains (+3 pts/decade, the Flynn Effect). Recent 2018–2025 cohorts in Norway, Germany, Austria, and the US show plateaus or reversals—paired with a newly discovered weakening of the positive manifold itself (Oberleiter et al., 2024).",
      "cards": [
        {
          "title": "IQ, Fertility & Polygenic Trends",
          "accent": "red",
          "rows": [
            {
              "label": "IQ ↔ completed fertility (number of children)",
              "dir": "neg",
              "r": "r≈−.08 to −.18",
              "bar": 13,
              "tier": "strong",
              "cite": "Meisenberg (2010); Reeve et al. (2018) meta-analysis",
              "tip": "Higher IQ correlates modestly negatively with completed family size in modern industrialized nations—stronger in women than men and mediated predominantly through years of education and delayed first birth.",
              "num": -0.13
            },
            {
              "label": "Polygenic scores for education/IQ ↔ fertility",
              "dir": "neg",
              "r": "small negative selection",
              "bar": 8,
              "tier": "strong",
              "cite": "Kong et al. (2017, PNAS — Iceland, N=129K); Beauchamp (2016, PNAS)",
              "tip": "In Iceland and US cohorts, polygenic scores for educational attainment negatively predict lifetime fertility, implying tiny per-decade genotypic shifts (~0.2–0.4 pts/decade) historically dwarfed by environmental Flynn gains.",
              "num": -0.08
            },
            {
              "label": "Lifetime childlessness in high-IQ women",
              "dir": "pos",
              "r": "+20% odds per SD",
              "bar": 16,
              "tier": "strong",
              "cite": "Kanazawa (2014); Meisenberg (2010)",
              "tip": "Higher cognitive ability and educational attainment correlate with higher childlessness rates, driven by career investment, delayed marriage, and 'deficit fertility' (having fewer children than desired).",
              "num": 0.16
            }
          ]
        },
        {
          "title": "Flynn Effect, Reversals & Weakening Positive Manifold",
          "accent": "blue",
          "rows": [
            {
              "label": "20th-century Flynn Effect (environmental gains)",
              "dir": "pos",
              "r": "+2.3 to +3.0 pts/decade",
              "bar": 45,
              "tier": "strong",
              "cite": "Flynn (1984, 1987); Trahan et al. (2014) meta-analysis (285 studies)",
              "tip": "IQ scores rose ~2.3–3.0 points per decade globally throughout the 20th century, driven by better nutrition, pathogen reduction, lead removal, iodization, and mass abstract schooling.",
              "num": 0.45
            },
            {
              "label": "Scandinavian Reverse Flynn Effect (within-family!)",
              "dir": "neg",
              "r": "environmental reversal",
              "bar": 25,
              "tier": "causal",
              "cite": "Bratsberg & Rogeberg (2018, PNAS — Norway, N=730,000)",
              "tip": "Norwegian conscript scores reversed downward for cohorts born after 1975. Crucial within-family sibling analysis proved the decline occurred INSIDE families—ruling out dysgenic fertility or immigration and implicating environmental shifts.",
              "num": -0.25
            },
            {
              "label": "U.S. adult online Reverse Flynn pattern (2006–2018)",
              "dir": "neg",
              "r": "3 domains ↓ / 3D rotation ↑",
              "bar": 18,
              "tier": "contested",
              "cite": "Dworak, Revelle & Condon (2023, Intelligence, N=394,378)",
              "tip": "In nearly 400,000 US SAPA participants, matrix reasoning, verbal-numerical, and letter-number series declined from 2006–2018 while 3D spatial rotation ROSE—with authors cautioning about online self-selection shifts.",
              "num": -0.18,
              "status": "new"
            },
            {
              "label": "Weakening of the Positive Manifold (2005–2024)",
              "dir": "neg",
              "r": "−7% inter-subtest r",
              "bar": 22,
              "tier": "strong",
              "cite": "Oberleiter et al. (2024, Intelligence); Frontiers in Psychology (2025)",
              "tip": "Measurement-invariant Austrian/German cohorts show subtest intercorrelations weakened by up to 7% over 19 years—people are specializing ('cognitive hurdlers' vs. all-around decathletes), helping explain mixed Flynn patterns!",
              "num": -0.22,
              "status": "new"
            }
          ]
        },
        {
          "title": "Structure of Secular Gains (Flynn & Jensen Effects)",
          "accent": "gold",
          "rows": [
            {
              "label": "Flynn effect gains vs. subtest g-loading (Anti-Jensen Effect)",
              "dir": "neg",
              "r": "rho=-.38 (hollow gains debate)",
              "bar": 38,
              "tier": "contested",
              "cite": "te Nijenhuis & van der Flier (2013, Intelligence, meta-analysis)",
              "tip": "Method-of-correlated-vectors meta-analysis found generational Flynn score gains correlate negatively (rho=-.38) with subtest g-loadings, suggesting larger gains occurred on narrower acquired or coached skills rather than pure general intelligence, though method critics debate vector artifacts.",
              "num": -0.38,
              "status": "v6"
            }
          ]
        }
      ]
    },
    {
      "id": "politics",
      "num": "37",
      "domain": "culture",
      "title": "Politics, Ideology, Religion & Policy Views",
      "qualifier": "Higher IQ does NOT map onto a simple Left-vs-Right binary: in Western datasets, verbal/general IQ correlates with BOTH social liberalism (low authoritarianism) AND fiscal/market-oriented independence, while tracking whichever side holds stronger public arguments.",
      "cards": [
        {
          "title": "Ideology, Authoritarianism & Within-Family Genetics",
          "accent": "gold",
          "rows": [
            {
              "label": "Right-wing authoritarianism & prejudice (meta-analysis)",
              "dir": "neg",
              "r": "r≈−.20 (N>84K)",
              "bar": 20,
              "tier": "strong",
              "cite": "Onraet et al. (2015, EJP, 67 studies, N>84,000); Dhont & Hodson (2014)",
              "tip": "Robust negative association between cognitive ability and authoritarianism/traditionalism/prejudice, mediated by openness and tolerance for ambiguity.",
              "num": -0.2
            },
            {
              "label": "Polygenic scores → social liberalism (within-family!)",
              "dir": "pos",
              "r": "survives sibling control",
              "bar": 18,
              "tier": "causal",
              "cite": "Edwards, Giannelis, Willoughby & Lee (2024, Intelligence)",
              "tip": "Comparing full biological siblings shows the sibling with higher cognitive/educational polygenic scores is significantly more socially liberal and anti-authoritarian—ruling out pure family-upbringing confounding.",
              "num": 0.18,
              "status": "new"
            },
            {
              "label": "Economic conservatism / free-market lean (US/UK)",
              "dir": "pos",
              "r": "small + (libertarian split)",
              "bar": 12,
              "tier": "moderate",
              "cite": "Carl (2014, 2015, Intelligence); Kemmelmeier (2008)",
              "tip": "In GSS and UK cohorts, higher verbal IQ predicts BOTH social liberalism AND classical economic liberalism (free markets, lower regulation)—producing a libertarian rather than purely left-wing profile.",
              "num": 0.12
            },
            {
              "label": "'Argument Advantage' opinion model",
              "dir": "mix",
              "r": "amplifies stronger public case",
              "bar": 22,
              "tier": "moderate",
              "cite": "PNAS Nexus (2023); Woodley (2012)",
              "tip": "Higher cognitive ability tracks whichever side currently commands the strongest intellectual consensus/argumentation in a culture (e.g., shifting across countries like Brazil or historical 1980s South Africa)."
            },
            {
              "label": "Free speech tolerance & opposition to censorship",
              "dir": "pos",
              "r": "r≈.20–.28",
              "bar": 24,
              "tier": "strong",
              "cite": "Bobo & Licari (1989); GSS waves",
              "tip": "Higher verbal/cognitive sophistication robustly predicts defending free speech even for deeply disliked political groups.",
              "num": 0.24
            },
            {
              "label": "Social tolerance (LGBTQ+ rights, anti-authoritarianism)",
              "dir": "pos",
              "r": "r≈.15–.25 (individual)",
              "bar": 20,
              "tier": "strong",
              "cite": "Onraet et al. (2015); Carl (2014); Edwards et al. (2024)",
              "tip": "Modest positive individual-level correlation with social tolerance and equal rights (corrected v4's erroneous 'r=−.58' ecological figure).",
              "num": 0.2,
              "status": "corrected"
            }
          ]
        },
        {
          "title": "Religion, Conspiracies & Political Knowledge",
          "accent": "teal",
          "rows": [
            {
              "label": "Religiosity / frequency of religious belief",
              "dir": "neg",
              "r": "r≈−.20 to −.25",
              "bar": 22,
              "tier": "strong",
              "cite": "Zuckerman, Silberman & Hall (2013, PSPR, 63 studies, N>63K); 2020 update",
              "tip": "Meta-analysis of 63 studies (and 2020 83-study update) confirms a modest negative correlation (r≈−.20 to −.25), stronger in college/Western samples and driven by analytical override of intuitive teleological beliefs.",
              "num": -0.22
            },
            {
              "label": "Conspiracy theory susceptibility & pseudoscience",
              "dir": "neg",
              "r": "r≈−.15 to −.25",
              "bar": 20,
              "tier": "strong",
              "cite": "Stieger et al. (2013); Swami et al. (2014); Pennycook et al. (2015)",
              "tip": "Lower analytical thinking and cognitive ability correlate with higher endorsement of conspiracy narratives and 'pseudo-profound bullshit'—though motivated reasoning still traps high-IQ partisans.",
              "num": -0.2
            },
            {
              "label": "Political knowledge, voter turnout & nuanced views",
              "dir": "pos",
              "r": "r≈.25–.35 (verbal)",
              "bar": 30,
              "tier": "strong",
              "cite": "Deary et al. (2008); Carl (2014); Denny & Doyle (2008)",
              "tip": "Higher verbal IQ predicts higher factual civic knowledge, greater voter participation, and less dogmatic black-and-white framing.",
              "num": 0.3
            },
            {
              "label": "Prejudice targets shift rather than disappear",
              "dir": "mix",
              "r": "different outgroups",
              "bar": 22,
              "tier": "moderate",
              "cite": "Brandt & Crawford (2016, Social Psych & Pers Sci); Stewart-Williams",
              "tip": "While high-IQ individuals show less traditional racial/ethnic prejudice, studies find they still show comparable ideological prejudice toward conservative or 'unenlightened' outgroups."
            }
          ]
        },
        {
          "title": "Cognitive Flexibility, Dogmatism & Political Neuroscience",
          "accent": "teal",
          "rows": [
            {
              "label": "Cognitive inflexibility & slower evidence accumulation -> dogmatism",
              "dir": "neg",
              "r": "4-15x stronger than demographics",
              "bar": 44,
              "tier": "strong",
              "cite": "Zmigrod, Eisenberg, Bissett, Robbins & Poldrack (2021, Phil Trans R Soc B)",
              "tip": "Data-driven battery of 37 cognitive tasks and 22 personality scales shows low-level perceptual evidence accumulation, working memory, and task-switching flexibility predict ideological dogmatism and extreme pro-group attitudes 4 to 15 times better than demographic variables alone.",
              "num": -0.32,
              "status": "v6"
            }
          ]
        }
      ]
    },
    {
      "id": "morality-crime",
      "num": "38",
      "domain": "culture",
      "title": "Morality, Crime, Legal System & Safety",
      "qualifier": "IQ is negatively correlated with street crime, traffic accidents, and recidivism—yet shows zero correlation with Machiavellianism or psychopathy, and intelligence can be weaponized for white-collar fraud.",
      "cards": [
        {
          "title": "Morality & Dark Triad Traits",
          "accent": "teal",
          "rows": [
            {
              "label": "Post-conventional moral reasoning (Kohlberg stages)",
              "dir": "pos",
              "r": "r≈.25–.35",
              "bar": 30,
              "tier": "moderate",
              "cite": "Kohlberg (1984); Derryberry et al. (2005)",
              "tip": "Abstract universal-principle reasoning requires cognitive capacity (necessary), yet high IQ does not guarantee ethical behavior (not sufficient).",
              "num": 0.3
            },
            {
              "label": "Utilitarian judgments in moral dilemmas (trolley)",
              "dir": "pos",
              "r": "r≈.15–.25",
              "bar": 20,
              "tier": "moderate",
              "cite": "Greene et al. (2008); Patil et al. (2021)",
              "tip": "Higher cognitive reflection/IQ predicts overriding immediate emotional aversion in favor of aggregate cost-benefit calculations on sacrificial dilemmas.",
              "num": 0.2
            },
            {
              "label": "Machiavellianism & Psychopathy ↔ IQ",
              "dir": "mix",
              "r": "r≈.00 (myth busted!)",
              "bar": 8,
              "tier": "strong",
              "cite": "O'Boyle et al. (2013, Intelligence meta-analysis, N>18,000)",
              "tip": "Despite the 'Hannibal Lecter evil genius' Hollywood trope, meta-analyses find virtually ZERO correlation between psychopathy or Machiavellianism and IQ (slightly negative for impulsive antisocial facets).",
              "num": 0
            },
            {
              "label": "Charitable giving (controlling for income)",
              "dir": "mix",
              "r": "≈flat after income",
              "bar": 8,
              "tier": "moderate",
              "cite": "Bekkers & Wiepking (2011) review",
              "tip": "Higher-IQ adults give more in raw dollars primarily because they earn higher incomes and hold more education; holding income constant, generosity is driven by empathy and religious/social norms (fixed v4's broken income tooltip!).",
              "num": 0.04,
              "status": "corrected"
            }
          ]
        },
        {
          "title": "Crime, Accidents & Legal Comprehension",
          "accent": "red",
          "rows": [
            {
              "label": "Criminal conviction & juvenile delinquency rate",
              "dir": "neg",
              "r": "r≈−.17 to −.20",
              "bar": 19,
              "tier": "strong",
              "cite": "Ttofi et al. (2016) meta-analysis; Moffitt et al. (1994)",
              "tip": "Modest negative correlation mediated by school failure, impulsivity, and legitimate labor-market options—yet high IQ combined with high psychopathy can facilitate more sophisticated offending.",
              "num": -0.19
            },
            {
              "label": "Recidivism (re-offending after release)",
              "dir": "neg",
              "r": "lower recidivism",
              "bar": 15,
              "tier": "moderate",
              "cite": "Gendreau et al. (1996); Swedish registry data",
              "tip": "Higher cognitive ability predicts lower re-offending via better long-term planning and employment reintegration (fixed v4's duplicated tooltip!).",
              "num": -0.15,
              "status": "corrected"
            },
            {
              "label": "White-collar crime & detection avoidance",
              "dir": "pos",
              "r": "opportunity / selection",
              "bar": 15,
              "tier": "contested",
              "cite": "Blickle et al. (2006); Frisell et al. (2012)",
              "tip": "Complex financial fraud requires high-level occupational access and accounting sophistication; some criminologists note smarter offenders may also evade detection more often.",
              "num": 0.15
            },
            {
              "label": "Fatal traffic accidents & workplace injuries",
              "dir": "neg",
              "r": "−20–30% per SD",
              "bar": 22,
              "tier": "strong",
              "cite": "Batty et al. (2009, Epidemiology — Swedish conscripts, N=1.1M)",
              "tip": "In 1.1 million men, lower IQ strongly predicted accidental death (motor vehicle crashes, drowning, poisoning, workplace accidents) via slower hazard anticipation and lower safety/seatbelt compliance.",
              "num": -0.22
            },
            {
              "label": "Jury instruction comprehension",
              "dir": "pos",
              "r": "r≈.35–.45",
              "bar": 40,
              "tier": "moderate",
              "cite": "Charrow & Charrow (1979); Lieberman & Sales (1997)",
              "tip": "Dense legalese creates large comprehension disparities across juror cognitive levels, directly impacting trial fairness.",
              "num": 0.4
            }
          ]
        },
        {
          "title": "External Mortality, Safety & Within-Family Crime Controls",
          "accent": "red",
          "rows": [
            {
              "label": "Unintentional injury deaths (poisoning, fire, falls, drowning, traffic)",
              "dir": "neg",
              "r": "HR=2.2x to 5.8x (lowest vs top)",
              "bar": 48,
              "tier": "strong",
              "cite": "Batty, Deary et al. (2009, Am J Epidemiol, N=1M Swedish men)",
              "tip": "Across one million Swedish military conscripts followed longitudinally, the lowest IQ category faced sharply higher fatal accident risks than the highest category: poisoning (HR=5.82), fire (4.39), falls (3.17), drowning (3.16), and road traffic injuries (2.17), largely persisting after SES adjustment.",
              "num": -0.34,
              "status": "v6"
            },
            {
              "label": "Homicide victimization risk across early-adult IQ",
              "dir": "neg",
              "r": "HR=0.49 per +1 SD (0.57 adj.)",
              "bar": 44,
              "tier": "strong",
              "cite": "Batty, Deary et al. (2009, British Journal of Psychiatry, N~1M men)",
              "tip": "Tracking nearly one million Swedish men over two decades showed a steep stepwise protective gradient: each +1 SD advantage in age-18 IQ cut subsequent death by homicide roughly in half (HR=0.49 age-adjusted; HR=0.57 after socioeconomic and baseline health controls).",
              "num": -0.31,
              "status": "v6"
            },
            {
              "label": "Violent criminal conviction link attenuated within biological brothers",
              "dir": "neg",
              "r": "attenuated within full brothers",
              "bar": 34,
              "tier": "causal",
              "cite": "Frisell, Pawitan & Långström (2012, PLOS ONE, N=700,514 Swedish men)",
              "tip": "Comparing full brothers and half-brothers across 700,514 Swedish men reveals that shared familial confounding (shared genetics and household environment) explains a substantial share of the population-level inverse association between IQ and violent criminal convictions.",
              "num": -0.18,
              "status": "v6"
            }
          ]
        }
      ]
    },
    {
      "id": "language",
      "num": "39",
      "domain": "culture",
      "title": "Language, Vocabulary & Communication",
      "qualifier": "Vocabulary is the single highest g-loaded everyday behavioral proxy (r≈.70–.80 with full-scale IQ), growing across the entire lifespan via reading and semantic integration.",
      "cards": [
        {
          "title": "Lexical, Syntactic & Reading Correlates",
          "accent": "gold",
          "rows": [
            {
              "label": "Vocabulary breadth & precision",
              "dir": "pos",
              "r": "r≈.70–.80 (strongest proxy)",
              "bar": 75,
              "tier": "strong",
              "cite": "Wechsler WAIS-IV manual; Jensen (1998)",
              "tip": "Vocabulary consistently posts the highest g-loading (~.75–.80) of any single subtest because acquiring precise word meanings from context requires continuous relational inference.",
              "num": 0.75
            },
            {
              "label": "Syntactic complexity (subordinate / embedded clauses)",
              "dir": "pos",
              "r": "r≈.35–.45",
              "bar": 40,
              "tier": "strong",
              "cite": "Kemper et al. (2001, Nun Study); Snowdon (1996)",
              "tip": "In the landmark Nun Study, higher 'idea density' and grammatical complexity in autobiographies written at age 22 strongly predicted cognitive preservation and absence of Alzheimer's symptoms 60 years later!",
              "num": 0.4
            },
            {
              "label": "Reading comprehension & speed (at equal comprehension)",
              "dir": "pos",
              "r": "r≈.40–.55",
              "bar": 48,
              "tier": "strong",
              "cite": "Daneman & Merikle (1996); Perfetti (2007)",
              "tip": "Comprehension speed loads heavily on verbal working memory and vocabulary; raw skimming speed without comprehension does not.",
              "num": 0.48
            },
            {
              "label": "Novel metaphor comprehension & generation",
              "dir": "pos",
              "r": "r≈.30–.40",
              "bar": 35,
              "tier": "strong",
              "cite": "Beaty & Silvia (2013, Intelligence); Silvia & Beaty (2012)",
              "tip": "Fluid intelligence strongly predicts generating creative, apt novel metaphors by bridging distant semantic categories (fixed v4's broken Savanna-IQ tooltip!).",
              "num": 0.35,
              "status": "corrected"
            },
            {
              "label": "Spelling accuracy & typing speed",
              "dir": "pos",
              "r": "r≈.30–.35 / .15–.20",
              "bar": 25,
              "tier": "moderate",
              "cite": "Ehri (2000); Salthouse (1984)",
              "tip": "Spelling reflects orthographic memory and reading exposure (r≈.30–.35); typing speed shows a smaller motor-processing correlation (~.15–.20).",
              "num": 0.25
            },
            {
              "label": "Internet search query specificity & source vetting",
              "dir": "pos",
              "r": "moderate",
              "bar": 25,
              "tier": "moderate",
              "cite": "Dommes et al. (2011); Pennycook & Rand (2019)",
              "tip": "Higher verbal/analytical ability predicts more targeted query formulation and better discrimination between reliable journalism and fabricated headlines—except when strong partisan bias intervenes.",
              "num": 0.25
            }
          ]
        }
      ]
    },
    {
      "id": "hobbies-music-games",
      "num": "40",
      "domain": "culture",
      "title": "Hobbies, Music, Strategy Games & Sports",
      "qualifier": "Important causal caveat: Chess, musical instruments, and complex strategy games CORRELATE positively with IQ due to self-selection—randomized trials prove they do NOT causally transfer into higher general IQ (Sala & Gobet, 2020).",
      "cards": [
        {
          "title": "Strategy Games, Esports & Sports",
          "accent": "teal",
          "rows": [
            {
              "label": "Chess skill ↔ intelligence (meta-analysis)",
              "dir": "pos",
              "r": "r=.24 (youth stronger)",
              "bar": 24,
              "tier": "strong",
              "cite": "Burgoyne et al. (2016, Intelligence, 19 studies, N=1,779)",
              "tip": "Fluid, numerical, and visuospatial abilities correlate r≈.24 with chess rating—strongest in youth and lower-rated players, with deliberate practice dominating at grandmaster tiers.",
              "num": 0.24
            },
            {
              "label": "MOBA esports rank (League of Legends, Dota 2) ↔ Gf",
              "dir": "pos",
              "r": "r≈.30–.40",
              "bar": 35,
              "tier": "moderate",
              "cite": "Kokkinakis et al. (2017, PLOS ONE)",
              "tip": "Competitive MOBA rankings correlated ~.30–.40 with Raven's fluid matrices, whereas first-person shooters (FPS) showed much weaker fluid-IQ links (favoring reflex/perceptual speed).",
              "num": 0.35
            },
            {
              "label": "Total video gaming hours ↔ IQ (genre matters, not hours)",
              "dir": "mix",
              "r": "≈flat overall",
              "bar": 8,
              "tier": "moderate",
              "cite": "Kokkinakis et al. (2017); Sauce et al. (2022, Scientific Reports)",
              "tip": "Raw hours spent gaming show little linear correlation with IQ (though Sauce et al., 2022 found a small +2.5 IQ point longitudinal association in 9,855 US children after controlling for genetics/SES, still debated).",
              "num": 0.02,
              "status": "corrected"
            },
            {
              "label": "Bridge, Poker & Scrabble (domain-specific g demands)",
              "dir": "pos",
              "r": "moderate",
              "bar": 28,
              "tier": "moderate",
              "cite": "Tuffiash et al. (2007); Gobet (2016)",
              "tip": "Bridge (Bayesian inference), Scrabble (lexical retrieval + spatial grid), and tournament Poker (expected-value math + opponent modeling) attract and reward high domain-relevant cognitive skills.",
              "num": 0.28
            },
            {
              "label": "NFL Wonderlic score ↔ on-field football performance",
              "dir": "mix",
              "r": "<1% variance (≈null)",
              "bar": 8,
              "tier": "strong",
              "cite": "Kuzmits & Adams (2008, J Strength Cond Res); Berri & Simmons (2011)",
              "tip": "Across decades of NFL draft data, Wonderlic IQ scores explain <1% of on-field performance variance even for quarterbacks—domain-specific 'sports IQ' and physical speed dominate.",
              "num": 0.04
            }
          ]
        },
        {
          "title": "Music Preferences & Instrument Selection",
          "accent": "gold",
          "rows": [
            {
              "label": "Instrumental music preference (jazz, classical, ambient)",
              "dir": "pos",
              "r": "small (weakens w/ SES)",
              "bar": 14,
              "tier": "contested",
              "cite": "Kanazawa & Perina (2012); Chamorro-Premuzic & Furnham (2007)",
              "tip": "Preference for reflective, complex, and instrumental genres correlates positively with IQ and Openness—though adjusting for education, age, and SES eliminates most of the raw classical-music gap.",
              "num": 0.14
            },
            {
              "label": "Playing a musical instrument ↔ IQ (selection, NOT causal)",
              "dir": "pos",
              "r": "r≈.20–.25 (genetic confound)",
              "bar": 22,
              "tier": "strong",
              "cite": "Mosing et al. (2016, Psych Sci, 10,500 twins); Sala & Gobet (2020)",
              "tip": "Musicians score higher on IQ tests, but monozygotic twin comparisons (N=10,500) and RCT meta-analyses prove the link is shared genetic/family predisposition—music lessons do NOT raise g!",
              "num": 0.22,
              "status": "corrected"
            },
            {
              "label": "Cognitive/analytical listening vs. background mood use",
              "dir": "pos",
              "r": "r≈.15–.22",
              "bar": 18,
              "tier": "moderate",
              "cite": "Chamorro-Premuzic & Furnham (2007, Psychology of Music)",
              "tip": "Higher-IQ and high-Openness listeners more often engage with music intellectually (analyzing structure/composition) rather than purely as emotional background regulation.",
              "num": 0.18
            },
            {
              "label": "Programming, reading & documentary hobbies",
              "dir": "pos",
              "r": "r≈.30–.45 (coding/reading)",
              "bar": 35,
              "tier": "moderate",
              "cite": "Prat et al. (2020, Scientific Reports); Stanovich (1992)",
              "tip": "Learning programming languages loads heavily on both fluid reasoning AND language aptitude (Prat et al., 2020); broad eclectic hobbies track Openness/Intellect.",
              "num": 0.35
            }
          ]
        }
      ]
    },
    {
      "id": "ai-cognition",
      "num": "41",
      "domain": "frontiers",
      "title": "AI, LLMs & Human Cognitive Augmentation (2023–2026)",
      "badge": {
        "text": "New in v5",
        "tone": "causal"
      },
      "qualifier": "The newest frontier in intelligence science: Generative AI acts simultaneously as an EQUALIZER inside its capability frontier (compressing skill gaps) and an AMPLIFIER at or beyond its frontier (where human judgment separates excellence from hallucination traps).",
      "stats": [
        {
          "num": "+40%",
          "label": "Quality gain inside AI frontier (Dell'Acqua 2023)",
          "tone": "teal"
        },
        {
          "num": "−19 pp",
          "label": "Accuracy drop blindly trusting AI outside frontier",
          "tone": "red"
        },
        {
          "num": "−17%",
          "label": "Unassisted exam drop after AI crutch (Bastani 2024)",
          "tone": "gold"
        },
        {
          "num": "r<0",
          "label": "AI reliance ↔ critical thinking via offloading (2025)",
          "tone": "blue"
        }
      ],
      "cards": [
        {
          "title": "Skill Compression & The Jagged Frontier",
          "accent": "teal",
          "rows": [
            {
              "label": "Jagged technological frontier: inside vs. outside AI skill",
              "dir": "mix",
              "r": "+40% inside / −19 pp outside",
              "bar": 22,
              "tier": "causal",
              "cite": "Dell'Acqua et al. (2023, Organization Science — BCG RCT, N=758)",
              "tip": "Field RCT with 758 BCG consultants: inside AI's competence frontier, GPT-4 boosted task completion +12%, speed +25%, and quality +40% (lifting lower-baseline consultants MOST); on tasks just outside the frontier, blind AI users scored 19 percentage points WORSE than unaided humans.",
              "status": "new"
            },
            {
              "label": "Skill compression / equalizer effect on routine work",
              "dir": "neg",
              "r": "narrows ability gap",
              "bar": 30,
              "tier": "causal",
              "cite": "Noy & Zhang (2023, Science, N=453); Brynjolfsson et al. (2025, QJE, N=5,172)",
              "tip": "Across professional writing (Science) and 5,172 customer-support agents (QJE), generative AI delivered the largest productivity jumps to novice and lower-baseline workers—acting as a cognitive floor-raiser on structured tasks.",
              "num": -0.3,
              "status": "new"
            },
            {
              "label": "Amplifier effect on frontier judgment & verification",
              "dir": "pos",
              "r": "experts gain more at edge",
              "bar": 30,
              "tier": "moderate",
              "cite": "Dell'Acqua et al. (2023); Brookings (2026); arXiv:2512.10961",
              "tip": "Beyond routine drafting, detecting subtle hallucinations and directing complex architecture requires deep domain expertise and critical reasoning—amplifying top human judgment.",
              "num": 0.3,
              "status": "new"
            }
          ]
        },
        {
          "title": "Cognitive Offloading, Learning Crutches & Homogenization",
          "accent": "red",
          "rows": [
            {
              "label": "AI trust & offloading → reduced critical thinking effort",
              "dir": "neg",
              "r": "significant negative link",
              "bar": 28,
              "tier": "moderate",
              "cite": "Lee et al. (2025, Microsoft/CMU, N=319); Gerlich (2025, Societies, N=666)",
              "tip": "Higher confidence in generative AI predicted lower self-reported critical thinking effort among knowledge workers (Microsoft/CMU), and frequent AI offloading correlated negatively with critical thinking scores (Gerlich 2025, N=666)—buffered by higher education.",
              "num": -0.28,
              "status": "new"
            },
            {
              "label": "Unrestricted AI tutoring → 'crutch effect' on exams",
              "dir": "neg",
              "r": "+48% practice / −17% exam",
              "bar": 25,
              "tier": "causal",
              "cite": "Bastani, Bastani, Sungu et al. (2024, Wharton RCT, N≈1,000 students)",
              "tip": "High-school math students with unrestricted GPT-4 scored +48% higher on practice sets—but when AI was removed on exams, they scored 17% WORSE than peers who practiced without AI. Guardrailed AI tutors eliminated the harm.",
              "num": -0.25,
              "status": "new"
            },
            {
              "label": "Individual creativity ↑ vs. collective novelty ↓",
              "dir": "mix",
              "r": "indiv ↑ / group diversity ↓",
              "bar": 22,
              "tier": "causal",
              "cite": "Doshi & Hauser (2024, Science Advances); Meincke et al. (2025)",
              "tip": "AI-assisted writers produced stories rated individually more creative—especially among less creative writers—yet the pool of AI-assisted stories was significantly more homogenized and less collectively diverse.",
              "status": "new"
            },
            {
              "label": "Medical deskilling after removing AI assistance",
              "dir": "neg",
              "r": "post-AI detection dip",
              "bar": 20,
              "tier": "moderate",
              "cite": "The Lancet Gastroenterology & Hepatology (2025)",
              "tip": "Clinicians who routinely used AI polyp-detection tools showed measurable dips in unaided detection accuracy after just months of reliance—illustrating real skill-atrophy risks from passive offloading.",
              "num": -0.2,
              "status": "new"
            }
          ]
        },
        {
          "title": "Psychometric Structure of AI Models",
          "accent": "teal",
          "rows": [
            {
              "label": "Latent factor structure of LLM capabilities (29 models, 27 tasks)",
              "dir": "mix",
              "r": "3 distinct AI factors",
              "bar": 40,
              "tier": "moderate",
              "cite": "Burnell et al. (2023, arXiv / psychometric evaluation of LLMs)",
              "tip": "Factor analysis across 29 language models and 27 cognitive benchmarks reveals three separable latent dimensions (Reasoning, Comprehension, Core Language Modeling) that scale differently with parameter count and can trade off under instruction tuning.",
              "num": 0,
              "status": "v6"
            }
          ]
        }
      ]
    },
    {
      "id": "technology",
      "num": "42",
      "domain": "frontiers",
      "title": "Technology Adoption & Spatial Navigation",
      "qualifier": "Cognitive ability accelerates early technology evaluation and powers spatial navigation (via performance/visuospatial IQ rather than verbal IQ).",
      "cards": [
        {
          "title": "Digital Adoption & Spatial Cognition",
          "accent": "blue",
          "rows": [
            {
              "label": "Early technology adoption & digital literacy",
              "dir": "pos",
              "r": "moderate",
              "bar": 25,
              "tier": "moderate",
              "cite": "Rogers (2003, Diffusion of Innovations); Czaja et al. (2006)",
              "tip": "Higher fluid intelligence and education predict earlier adoption of novel technologies and lower friction navigating unfamiliar software interfaces.",
              "num": 0.25
            },
            {
              "label": "Active informational reading vs. passive social posting",
              "dir": "mix",
              "r": "info reading + / heavy social −",
              "bar": 15,
              "tier": "moderate",
              "cite": "Stanovich & Cunningham (1992); social media literacy studies",
              "tip": "Higher cognitive ability correlates with informational reading and targeted querying, while excessive passive scrolling correlates negatively with academic/cognitive scores (fixed v4's broken vocational-interests tooltip!).",
              "num": 0.15,
              "status": "corrected"
            },
            {
              "label": "Mental rotation & spatial wayfinding",
              "dir": "pos",
              "r": "r≈.40–.55 (spatial g)",
              "bar": 48,
              "tier": "strong",
              "cite": "Wai, Lubinski & Benbow (2009, J Educ Psych); Hegarty et al. (2006)",
              "tip": "Spatial visualization and mental rotation predict STEM achievement and innovation ABOVE AND BEYOND math + verbal SAT scores (Wai et al., 2009, N=400,000 Project TALENT).",
              "num": 0.48
            },
            {
              "label": "Sense of direction (loads on visuospatial, not verbal IQ)",
              "dir": "pos",
              "r": "spatial-specific",
              "bar": 30,
              "tier": "moderate",
              "cite": "Hegarty et al. (2002, Intelligence); Maguire et al. (2000)",
              "tip": "Environmental wayfinding aligns with spatial working memory and hippocampal cognitive mapping rather than verbal crystallized ability.",
              "num": 0.3
            }
          ]
        }
      ]
    },
    {
      "id": "longitudinal",
      "num": "43",
      "domain": "frontiers",
      "title": "Longitudinal Landmarks: Dunedin & Harvard Grant Study",
      "qualifier": "Two of the world's greatest multi-decade cohorts illuminate BOTH sides of intelligence: Dunedin (N=1,037, birth→52) shows early IQ predicts whole-body aging, while the 85-year Harvard Grant Study shows warm relationships and mature coping beat extra IQ points for late-life flourishing.",
      "cards": [
        {
          "title": "Dunedin Multidisciplinary Study (N=1,037, Birth→Age 52)",
          "accent": "teal",
          "rows": [
            {
              "label": "Age-3 brain health → midlife gait, aging & socioeconomic burden",
              "dir": "pos",
              "r": "r=.38 gait / strong forecast",
              "bar": 38,
              "tier": "strong",
              "cite": "Caspi et al. (2016, Nature Human Behaviour); Rasmussen et al. (2019)",
              "tip": "A 45-minute neurocognitive exam at age 3 predicted adult welfare, crime, health, and age-45 walking speed—and a small vulnerable segment accounted for disproportionate social/health costs.",
              "num": 0.38
            },
            {
              "label": "Childhood IQ → midlife epigenetic aging & brain-age",
              "dir": "pos",
              "r": "β=−.17 brain-age",
              "bar": 22,
              "tier": "strong",
              "cite": "Schaefer et al. (2016); Elliott et al. (2021, Mol Psychiatry)",
              "tip": "Higher childhood IQ predicted slower multi-system biological aging and younger MRI brain-age at 45; cohort members who died before age 45 also had significantly lower childhood IQ (p=.04).",
              "num": 0.22
            },
            {
              "label": "Childhood lead → IQ & downward mobility at age 38",
              "dir": "neg",
              "r": "causal lifelong loss",
              "bar": 25,
              "tier": "causal",
              "cite": "Reuben et al. (2017, JAMA)",
              "tip": "Because lead exposure in 1970s Dunedin cut across ALL social classes (leaded petrol), Dunedin proved childhood blood lead causally reduced adult IQ and occupational status independent of family SES.",
              "num": -0.25
            }
          ]
        },
        {
          "title": "Harvard Grant Study (85+ Years, 1938–Present)",
          "accent": "gold",
          "rows": [
            {
              "label": "Warm relationships at 50 >> IQ for health & happiness at 80",
              "dir": "mix",
              "r": "relationships win",
              "bar": 22,
              "tier": "strong",
              "cite": "Waldinger & Schulz (2023, The Good Life); Vaillant (2012)",
              "tip": "Among Harvard cohorts (already cognitively selected), relationship warmth at age 50 predicted healthy aging at 80 far better than IQ, cholesterol, or social class."
            },
            {
              "label": "Mature defense mechanisms > extra IQ points",
              "dir": "mix",
              "r": "coping beats +20 IQ",
              "bar": 22,
              "tier": "strong",
              "cite": "Vaillant (1977, Adaptation to Life)",
              "tip": "Within the Grant Study, men with IQ ~120 and mature coping styles (humor, sublimation, altruism) consistently outperformed IQ ~140 peers trapped in neurotic or defensive coping."
            },
            {
              "label": "Education predicts healthy aging beyond IQ & SES",
              "dir": "pos",
              "r": "independent buffer",
              "bar": 25,
              "tier": "strong",
              "cite": "Vaillant (2002, Aging Well)",
              "tip": "Years of formal education predicted preserved physical and mental health into the 70s and 80s even holding baseline intelligence and parental class constant.",
              "num": 0.25
            },
            {
              "label": "Terman gifted cohort (IQ>140): NOT happier than average",
              "dir": "mix",
              "r": "hedonic treadmill holds",
              "bar": 8,
              "tier": "strong",
              "cite": "Terman & Oden (1959); Ali et al. (2013, N=6,870)",
              "tip": "While severe cognitive disadvantage lowers happiness (~50% mediated by income/health, Ali et al., 2013), Terman's 1,500+ gifted adults were no happier—and had similar divorce/suicide rates—as average peers.",
              "num": 0.05
            }
          ]
        }
      ]
    },
    {
      "id": "meta",
      "num": "44",
      "domain": "frontiers",
      "title": "Meta-Findings, Methodological Caveats & Critiques",
      "qualifier": "How to interpret every number in this atlas without falling for statistical illusions—from measurement attenuation and range restriction to Nassim Taleb's fat-tail critique and modern responses.",
      "cards": [
        {
          "title": "Psychometric Reality Checks",
          "accent": "gold",
          "rows": [
            {
              "label": "Positive manifold across diverse tasks (basis of g)",
              "dir": "pos",
              "r": "universal replication",
              "bar": 60,
              "tier": "strong",
              "cite": "Spearman (1904); Carroll (1993); ClearerThinking (2024, 62 tasks)",
              "tip": "Virtually all cognitive tasks correlate positively with one another across populations—though mutualism models (van der Maas et al., 2006) show g can emerge dynamically from mutually reinforcing skills rather than a single monolithic 'module'.",
              "num": 0.6
            },
            {
              "label": "Measurement attenuation (~15–20% underestimation)",
              "dir": "mix",
              "r": "short tests attenuate r",
              "bar": 22,
              "tier": "strong",
              "cite": "Spearman (1904); Erceg et al. (2024, ClearerThinking)",
              "tip": "Brief online cognitive tests correlate ~.76–.85 with full clinical batteries, attenuating observed correlations by ~15–25% relative to true latent g."
            },
            {
              "label": "Large-N significance trap (p<.05 ≠ meaningful)",
              "dir": "mix",
              "r": "use |r|≥.10 benchmark",
              "bar": 22,
              "tier": "strong",
              "cite": "Funder & Ozer (2019); ClearerThinking (2024)",
              "tip": "In samples of N=3,691 or N=250,000, trivial correlations (r=.03) reach p<.0001; practical significance requires evaluating effect size magnitude, not p-values alone."
            },
            {
              "label": "Within-group variance ALWAYS exceeds between-group variance",
              "dir": "mix",
              "r": "averages ≠ individuals",
              "bar": 22,
              "tier": "strong",
              "cite": "Hauser (2002); Gottfredson (1997)",
              "tip": "Group averages (majors, occupations, demographics) mask enormous individual overlap—never infer an individual's capability from a group mean."
            }
          ]
        },
        {
          "title": "Major Critiques & Public Scholarly Debates",
          "accent": "purple",
          "rows": [
            {
              "label": "Taleb's fat-tails & left-tail critique vs. empirical tests",
              "dir": "mix",
              "r": "partially refuted / nuanced",
              "bar": 22,
              "tier": "contested",
              "cite": "Taleb (2019); Brown, Wai & Chabris (2021); ClearerThinking (2024)",
              "tip": "Nassim Taleb argued IQ only detects disability at the left tail and fails under fat-tailed wealth outcomes; ClearerThinking (2024) and SMPY refute the left-tail-only claim (IQ predicts across the full curve), while Zagorsky (2007) supports Taleb's caution that IQ poorly predicts extreme net worth."
            },
            {
              "label": "Richardson's critique of personnel-selection corrections",
              "dir": "mix",
              "r": "partly vindicated by Sackett",
              "bar": 22,
              "tier": "contested",
              "cite": "Richardson & Norgate (2015); Sackett et al. (2022, 2024)",
              "tip": "Critics argued classic ρ=.51 job-validity estimates were inflated by aggressive range-restriction corrections and subjective ratings—a critique partially validated when Sackett et al. (2022/2024) revised modern validity down to ρ=.22–.31."
            },
            {
              "label": "Growth mindset interventions (small average, targeted subgroups)",
              "dir": "pos",
              "r": "d≈.05–.08 overall",
              "bar": 8,
              "tier": "contested",
              "cite": "Macnamara & Burgoyne (2023, Psych Bull) vs. Burnette et al. (2023)",
              "tip": "Broad meta-analyses show very small average academic gains (d≈.05–.08), though heterogeneity-attuned analyses (Burnette 2023; Yeager et al., 2019 Nature) find meaningful benefits specifically among lower-achieving students in supportive classrooms.",
              "num": 0.06
            },
            {
              "label": "'Nobody is a prisoner of their IQ' (compensatory norms)",
              "dir": "mix",
              "r": "norms + C raise the floor",
              "bar": 22,
              "tier": "strong",
              "cite": "Heckman (2006); Henderson (2023); Warne (2020)",
              "tip": "IQ shapes learning speed, but conscientiousness, stable social norms, warm relationships, and institutional scaffolding powerfully determine real-world flourishing."
            }
          ]
        },
        {
          "title": "Structural Theories of g & Ability Differentiation",
          "accent": "gold",
          "rows": [
            {
              "label": "Spearman's Law of Diminishing Returns (SLODR differentiation)",
              "dir": "neg",
              "r": "lower g-load at high IQ",
              "bar": 36,
              "tier": "strong",
              "cite": "Blum & Holling (2017, Intelligence, 106 articles, 408 studies)",
              "tip": "Century-spanning meta-analysis confirms that test intercorrelations and g-loadings systematically decline at higher ability levels: high-IQ individuals exhibit greater cognitive specialization across distinct domains, making a single composite score less complete at the upper tail.",
              "num": -0.25,
              "status": "v6"
            },
            {
              "label": "Process Overlap Theory (g as executive bottleneck overlap)",
              "dir": "mix",
              "r": "emergent formative g",
              "bar": 42,
              "tier": "moderate",
              "cite": "Kovacs & Conway (2016, Psychological Inquiry)",
              "tip": "Explains the positive manifold without positing a single physical brain module: diverse mental tasks correlate because they jointly tap overlapping domain-general executive attention processes (updating, interference control) alongside domain-specific skills.",
              "status": "v6"
            }
          ]
        }
      ]
    },
    {
      "id": "debunked",
      "num": "45",
      "domain": "audit",
      "title": "Debunked Myths, Null Findings & Failed Replications",
      "badge": {
        "text": "Fact-Check Hub",
        "tone": "taboo"
      },
      "qualifier": "Science progresses by discarding what fails to replicate. Every entry below is either a famous popular IQ myth OR an overstated/false claim removed or corrected from v4 of this atlas.",
      "cards": [
        {
          "title": "Brain Training, Music & Cognitive Enhancement Myths",
          "accent": "red",
          "rows": [
            {
              "label": "Brain training / dual n-back raises fluid IQ",
              "dir": "mix",
              "r": "NO far transfer (g≈.00)",
              "bar": 8,
              "tier": "debunked",
              "cite": "Sala & Gobet (2019); Melby-Lervåg et al. (2016, Dev Psych)",
              "tip": "Second-order meta-analyses prove commercial brain games and n-back working-memory drills improve ONLY the trained task—zero reliable far-transfer to general intelligence.",
              "num": 0,
              "status": "debunked"
            },
            {
              "label": "Mozart Effect (listening to Mozart boosts IQ)",
              "dir": "mix",
              "r": "DEBUNKED (mood artifact)",
              "bar": 8,
              "tier": "debunked",
              "cite": "Pietschnig, Voracek & Formann (2010, Intelligence — 'Shmozart Effect')",
              "tip": "Meta-analysis of 40 studies (N>3,000) proved listening to Mozart produces no specific IQ boost; tiny transient spatial bumps vanish when matched for arousal/enjoyment (even Blur or Stephen King stories matched Mozart!).",
              "num": 0,
              "status": "debunked"
            },
            {
              "label": "Music lessons in childhood causally boost IQ (+3 pts)",
              "dir": "mix",
              "r": "NO far transfer in RCTs",
              "bar": 8,
              "tier": "debunked",
              "cite": "Sala & Gobet (2020, Memory & Cognition); Mosing et al. (2016, 10.5K twins)",
              "tip": "When randomized trials include active controls (e.g., art/drama), music training yields zero causal IQ gain; observational musician advantages reflect genetic & family confounding.",
              "num": 0,
              "status": "debunked"
            },
            {
              "label": "Bilingualism grants a broad executive-function boost",
              "dir": "mix",
              "r": "≈null after bias correction",
              "bar": 8,
              "tier": "debunked",
              "cite": "Lehtonen et al. (2018, Psych Bull, 152 studies); Lowe et al. (2021, Psych Sci)",
              "tip": "Correcting for publication bias collapses the famous 'bilingual executive advantage' to near zero across both children and adults—bilingualism is wonderful for communication, not a secret g-booster.",
              "num": 0,
              "status": "debunked"
            },
            {
              "label": "Left-brain vs. right-brain personality dominance",
              "dir": "mix",
              "r": "DEBUNKED (N=1,011 fMRI)",
              "bar": 8,
              "tier": "debunked",
              "cite": "Nielsen et al. (2013, PLOS ONE, N=1,011 brain scans)",
              "tip": "While specific functions (like speech production) lateralize, zero evidence exists that individuals are globally 'left-brained analytical' or 'right-brained creative' thinkers.",
              "num": 0,
              "status": "debunked"
            }
          ]
        },
        {
          "title": "Viral IQ Claims Refuted in Large Modern Studies",
          "accent": "red",
          "rows": [
            {
              "label": "Mensa 'Hyper Brain / Hyper Body' (+213% allergies, 2× anxiety)",
              "dir": "mix",
              "r": "REFUTED in UK Biobank",
              "bar": 8,
              "tier": "debunked",
              "cite": "Williams et al. (2023, European Psychiatry, N=252,410) vs. Karpinski (2018)",
              "tip": "Unselected IQ≥130 UK Biobank adults had 31% LOWER anxiety, 33% LOWER PTSD, NO excess asthma/depression/bipolar, and only +13% allergy odds—Karpinski's Mensa survey suffered severe self-selection bias.",
              "num": 0,
              "status": "debunked"
            },
            {
              "label": "Beautiful people are significantly smarter (Kanazawa r=.38)",
              "dir": "mix",
              "r": "REFUTED in twin study",
              "bar": 8,
              "tier": "debunked",
              "cite": "Mitchem et al. (2015, Evol Hum Behav) vs. Kanazawa (2011)",
              "tip": "Large genetically informative twin study using blinded independent photo judges found ZERO phenotypic, genetic, or environmental correlation; Kanazawa's NCDS ratings were contaminated by teachers/interviewers knowing subjects' intelligence.",
              "num": 0,
              "status": "debunked"
            },
            {
              "label": "FADS2 gene × breastfeeding (+6.8 IQ pts)",
              "dir": "mix",
              "r": "FAILED REPLICATION",
              "bar": 8,
              "tier": "debunked",
              "cite": "UK Biobank (2024, N=335,650); Hartwig et al. (2019) vs. Caspi (2007)",
              "tip": "Failed to replicate in 335,650 UK Biobank adults and multiple consortium meta-analyses; classic candidate gene-by-environment false positive.",
              "num": 0,
              "status": "debunked"
            },
            {
              "label": "Baseline pupil size predicts fluid IQ at r≈.30",
              "dir": "mix",
              "r": "FAILED REPLICATION (2024–25)",
              "bar": 8,
              "tier": "debunked",
              "cite": "Unsworth et al. (2024, PMC11086595); PMC12325416 (2025)",
              "tip": "Large preregistered replications in both children and adults find no reliable correlation between resting baseline pupil diameter and fluid intelligence.",
              "num": 0,
              "status": "debunked"
            },
            {
              "label": "Introverts & perfectionists are smarter",
              "dir": "mix",
              "r": "MYTHS BUSTED (r≈.00)",
              "bar": 8,
              "tier": "debunked",
              "cite": "Stanek & Ones (2023, PNAS); ClearerThinking (2024, N=3,691)",
              "tip": "Introversion does NOT correlate positively with IQ (Extraversion's Activity facet is positive; Sociability is ~0), and perfectionism correlates r≈.00 with IQ.",
              "num": 0,
              "status": "debunked"
            },
            {
              "label": "Lynn & Vanhanen 'National IQ' country rankings",
              "dir": "mix",
              "r": "DISCREDITED DATASET",
              "bar": 8,
              "tier": "debunked",
              "cite": "Wicherts et al. (2010, Intelligence); Sear (2022)",
              "tip": "Systematically biased and unrepresentative country samples make Lynn's national IQ dataset scientifically invalid; use validated Harmonized Learning Outcomes (Angrist et al., 2021, Nature) instead.",
              "num": 0,
              "status": "debunked"
            },
            {
              "label": "'Digital Dementia' in older adults from smartphones & computers",
              "dir": "mix",
              "r": "REFUTED (OR=0.42)",
              "bar": 45,
              "tier": "debunked",
              "cite": "Benge & Scullin (2025, Nature Human Behaviour, N=411,430)",
              "tip": "Contrary to widespread warnings that digital devices rot aging brains, meta-analysis of 411,430 adults aged 50+ shows everyday technology use predicts significantly lower rates of cognitive impairment and slower cognitive decline over time.",
              "num": 0,
              "status": "v6"
            },
            {
              "label": "Sleep spindles strongly predict IQ (early claims r>.65)",
              "dir": "mix",
              "r": "INFLATED (true r=.18)",
              "bar": 22,
              "tier": "contested",
              "cite": "Ujma (2018, Sleep Spindles & Cortical Up States, k=22, N=953)",
              "tip": "Early small-N polysomnography papers reported r=.60 to .75 between sleep spindles and IQ. Pooling 22 studies shrinks the true association to r=.18 for fast spindle amplitude and r=.11 for slow amplitude, with density near zero.",
              "num": 0.18,
              "status": "v6"
            }
          ]
        }
      ]
    },
    {
      "id": "comparative",
      "num": "46",
      "domain": "frontiers",
      "title": "Comparative Intelligence, Evolution & Cross-National Genetics",
      "qualifier": "Does general intelligence exist beyond humans, and how do national social institutions reshape the heritability of IQ? Comparative ethology and cross-national behavior genetics provide two of the deepest structural tests of g.",
      "cards": [
        {
          "title": "Cross-Species General Intelligence (Animal g)",
          "accent": "teal",
          "rows": [
            {
              "label": "Psychometric g-factor in non-human primates, rodents & dogs",
              "dir": "pos",
              "r": "replicated positive manifold",
              "bar": 44,
              "tier": "strong",
              "cite": "Burkart, Schubiger & van Schaik (2017, Behavioral and Brain Sciences)",
              "tip": "Across cognitive test batteries in primates, mice, birds, and domestic dogs, performance correlates positively across distinct problem types, confirming that domain-general flexibility (g) predates human language and formal schooling.",
              "num": 0.35,
              "status": "v6"
            },
            {
              "label": "Cultural Intelligence Hypothesis (social tolerance drives g)",
              "dir": "pos",
              "r": "comparative phylogenetic link",
              "bar": 40,
              "tier": "moderate",
              "cite": "Burkart, Schubiger & van Schaik (2017, BBS)",
              "tip": "Species with protracted childhoods, high social tolerance, and dense social learning develop broader general intelligence across ontogeny, converting flexible general problem solving into specialized ecological skills.",
              "status": "v6"
            }
          ]
        },
        {
          "title": "Macro-Institutions & Gene-Environment Moderation",
          "accent": "gold",
          "rows": [
            {
              "label": "Scarr-Rowe Gene x SES interaction in the United States",
              "dir": "pos",
              "r": "strong in U.S. samples",
              "bar": 42,
              "tier": "strong",
              "cite": "Tucker-Drob & Bates (2016, Psychological Science, meta-analysis)",
              "tip": "In U.S. twin datasets, IQ heritability rises with family socioeconomic status because severe resource deprivation in lower-SES neighborhoods suppresses genetic expression.",
              "num": 0.28,
              "status": "v6"
            },
            {
              "label": "Scarr-Rowe Gene x SES interaction in Western Europe & Australia",
              "dir": "mix",
              "r": "r≈.00 (institutional floor)",
              "bar": 10,
              "tier": "strong",
              "cite": "Tucker-Drob & Bates (2016, Psychological Science, meta-analysis)",
              "tip": "Striking cross-national divergence: in countries with universal healthcare and standardized public schooling, Gene x SES suppression disappears completely, proving heritability interactions depend directly on public policy.",
              "num": 0,
              "status": "v6"
            }
          ]
        }
      ]
    },
    {
      "id": "neurodivergence",
      "num": "47",
      "domain": "health",
      "title": "Neurodivergence, Psychiatric Genetics & Sensory Pleiotropy",
      "qualifier": "Large-scale genome-wide association studies (GWAS) and national registries reveal surprising genetic paradoxes linking cognitive ability to autism, bipolar disorder, schizophrenia, cardiovascular health, and nearsightedness.",
      "cards": [
        {
          "title": "Psychiatric & Neurodevelopmental Paradoxes",
          "accent": "red",
          "rows": [
            {
              "label": "Autism polygenic score <-> educational attainment & cognition",
              "dir": "pos",
              "r": "rg=.20 (general population)",
              "bar": 36,
              "tier": "strong",
              "cite": "Grove, Børglum, Daly et al. (2019, Nature Genetics, N=46,350)",
              "tip": "The 'autism IQ paradox': while rare de novo mutations can cause intellectual disability, common polygenic variants for Autism Spectrum Disorder correlate positively with educational attainment (rg=.199) and general cognition in the broader population.",
              "num": 0.2,
              "status": "v6"
            },
            {
              "label": "Exceptional age-16 school achievement -> adult bipolar risk",
              "dir": "pos",
              "r": "HR≈3.8 (top vs. average)",
              "bar": 42,
              "tier": "strong",
              "cite": "MacCabe et al. (2010, British Journal of Psychiatry, N=713,876)",
              "tip": "Swedish national registry tracking 713,876 students found an unusual bimodal curve: males with exceptional scholastic achievement at age 16 had nearly fourfold higher odds of later bipolar hospitalization, contrasting sharply with schizophrenia's linear negative IQ slope.",
              "num": 0.24,
              "status": "v6"
            }
          ]
        },
        {
          "title": "Systemic Health & Sensory Pleiotropy (GWAS + MR)",
          "accent": "teal",
          "rows": [
            {
              "label": "General cognitive function GWAS (148 loci, 709 genes)",
              "dir": "pos",
              "r": "4.3% variance; systemic rg",
              "bar": 46,
              "tier": "strong",
              "cite": "Davies et al. (2018, Nature Communications, N=300,486)",
              "tip": "Pooled UK Biobank, COGENT, and CHARGE analysis (ages 16-102) uncovered 148 genome-wide loci showing broad genetic overlap between higher cognition, lower hypertension, longer lifespan, and neurodevelopmental pathways.",
              "num": 0.21,
              "status": "v6"
            },
            {
              "label": "Years of schooling causally increase myopia (nearsightedness)",
              "dir": "pos",
              "r": "-0.27 diopters per yr (MR)",
              "bar": 38,
              "tier": "causal",
              "cite": "Mountjoy et al. (2018, BMJ, bidirectional Mendelian randomization)",
              "tip": "Resolving a century-old puzzle of why smarter people wear glasses more often: bidirectional Mendelian randomization proves extended schooling and indoor near-work causally drive myopia, with little reverse causal effect from myopia to education.",
              "num": 0.27,
              "status": "v6"
            }
          ]
        }
      ]
    }
  ],
  "auditLog": [
    {
      "category": "Cognitive Reserve & Dementia",
      "v4Claim": "Observational claim that years of schooling independently prevent Alzheimer's disease regardless of baseline cognitive ability",
      "verdict": "UNTANGLED VIA MR",
      "v5Correction": "Anderson et al. (2020, Int J Epidemiol, IGAP N=54,162) used multivariable Mendelian randomization to separate both pathways: while education raises IQ, the direct causal protection against Alzheimer's (OR=0.65 per SD) runs primarily through intelligence itself.",
      "sectionId": "aging"
    },
    {
      "category": "Sensory Psychophysics",
      "v4Claim": "Melnick et al. (2013, Current Biology) headline claim that visual surround suppression predicts IQ at r=.71 across perceptual paradigms",
      "verdict": "PARTIALLY REPLICATED",
      "v5Correction": "Independent replication (PLOS ONE, 2018) reproduced the dynamic visual motion surround-suppression correlation at a more modest r=.43, while static spatial contrast surround suppression failed completely (r=-.09).",
      "sectionId": "neuroscience"
    },
    {
      "category": "Sleep Neuroscience",
      "v4Claim": "Small-sample polysomnography studies reporting massive correlations (r=.60 to .75) between NREM sleep spindles and fluid IQ",
      "verdict": "DEFLATED IN v6",
      "v5Correction": "Ujma (2018, k=22 studies, N=953) demonstrated severe small-sample inflation: true meta-analytic correlations are modest for fast spindle amplitude (r=.18) and slow spindle amplitude (r=.11), with spindle density near zero.",
      "sectionId": "neuroscience"
    },
    {
      "category": "Aging & Technology",
      "v4Claim": "Popular 'Digital Dementia' narrative warning that smartphones, computers, and internet use erode aging brains and accelerate cognitive decline",
      "verdict": "REFUTED IN v6",
      "v5Correction": "Benge & Scullin (2025, Nature Human Behaviour, N=411,430 adults aged 50+) found everyday digital technology use is linked to substantially lower risk of cognitive impairment (OR=0.42) and slower cognitive decline, supporting technological reserve rather than digital dementia.",
      "sectionId": "aging"
    },
    {
      "category": "Medical / Mental Health",
      "v4Claim": "High IQ → +213% allergies, +108% asthma, +84% autoimmune, 2× anxiety (Karpinski 2018 Mensa survey)",
      "verdict": "REFUTED",
      "v5Correction": "Williams et al. (2023, European Psychiatry, UK Biobank N=252,410) proved unselected IQ≥130 adults have 31% LOWER anxiety (OR=0.69), 33% LOWER PTSD (OR=0.67), NO excess asthma or psychiatric disorders, and only +13% eczema/allergy odds (OR=1.13). Karpinski's Mensa survey suffered severe ascertainment bias.",
      "sectionId": "health"
    },
    {
      "category": "Hallucinated Citation",
      "v4Claim": "Attributed 'On average, undergraduate students' intelligence is merely average' to 'Wai, J., & Kanaya, T. (2024)'",
      "verdict": "FIXED CITATION",
      "v5Correction": "Corrected to the real authors: Bob Uttl, Victoria Violo, & Lacey Gibson (2024, ScienceOpen Research).",
      "sectionId": "academic"
    },
    {
      "category": "Broken / Mismatched Tooltips",
      "v4Claim": "422 of 769 rows in v4 had either keyword-hijacked wrong tooltips (233 rows—e.g. 'Maternal DHA' showing spousal IQ; 'Breakfast in children' showing fertility dysgenics; 'Language learning' showing income; 'WWI recruits' showing GCSE grades) or empty/generic placeholders (189 rows), plus 11 labels corrupted by unescaped '>' characters.",
      "verdict": "100% REBUILT",
      "v5Correction": "Every single entry in v5 was rebuilt from scratch in clean structured JSON with bespoke, accurately cited annotations and zero HTML-escaping or tooltip-clipping bugs.",
      "sectionId": "cognitive"
    },
    {
      "category": "Genetics / Nutrition",
      "v4Claim": "Breastfeeding gives +6.8 IQ points to FADS2 C-allele carriers (Caspi et al., 2007)",
      "verdict": "FAILED REPLICATION",
      "v5Correction": "Failed to replicate in 335,650 UK Biobank individuals (2024) and Hartwig et al. (2019); likely a latent population-structure false positive.",
      "sectionId": "nutrition"
    },
    {
      "category": "Macro / Country Data",
      "v4Claim": "Uncritical use of Richard Lynn & Vanhanen (2002) 'National IQ' correlations (GDP r≈.70, fertility r=−.73, happiness inequality r=−.50)",
      "verdict": "DISCREDITED DATA",
      "v5Correction": "Audits (Wicherts et al., 2010; Sear, 2022) proved Lynn's country IQ tables rely on biased, unrepresentative samples. Replaced with validated international Harmonized Learning Outcomes across 164 countries (Angrist et al., 2021, Nature).",
      "sectionId": "policy"
    },
    {
      "category": "Physical / Evolution",
      "v4Claim": "Attractive vs. unattractive UK NCDS 12-point IQ gap (r=.38, Kanazawa 2011) featured in §03 stat banner",
      "verdict": "REFUTED",
      "v5Correction": "Mitchem et al. (2015) twin study with independent blinded photo ratings found ZERO phenotypic or genetic correlation; Kanazawa's NCDS ratings were biased because teachers/interviewers already knew subjects' intelligence.",
      "sectionId": "debunked"
    },
    {
      "category": "Biomarkers",
      "v4Claim": "Baseline pupil size correlates r≈.30 with fluid intelligence (Tsukahara 2016/2021)",
      "verdict": "FAILED REPLICATION",
      "v5Correction": "2024–2025 large preregistered replications (PMC11086595; PMC12325416) found no reliable association between resting pupil size and fluid IQ in either children or adults.",
      "sectionId": "body"
    },
    {
      "category": "Personality",
      "v4Claim": "Introversion [+] r≈.15–.20 and Conscientiousness [+] r≈.10–.20 (contradicting its own tooltip)",
      "verdict": "CORRECTED",
      "v5Correction": "Stanek & Ones (2023, PNAS, 60,690 relations) proved Introversion does NOT correlate positively with IQ (Extraversion's Activity facet is positive; Sociability ~0), and Conscientiousness overall is near-zero with g.",
      "sectionId": "personality"
    },
    {
      "category": "Humor Effect Size",
      "v4Claim": "Greengross & Miller (2011): humor production correlates r≈.50–.91 with IQ",
      "verdict": "CORRECTED",
      "v5Correction": "Actual correlation between vocabulary/intelligence and cartoon caption funniness is r≈.38 (Greengross & Miller, 2011) and r≈.37 (Christensen et al., 2018)—not .91.",
      "sectionId": "creativity-humor"
    },
    {
      "category": "Training & Enhancement",
      "v4Claim": "Music lessons at age 6 (+3 IQ pts) and bilingual executive-function boost listed as positive effects",
      "verdict": "DEBUNKED / NULL",
      "v5Correction": "Sala & Gobet (2020, Memory & Cognition) + Mosing et al. (2016, 10,500 twins) show zero causal far-transfer from music lessons to IQ; Lehtonen et al. (2018, Psych Bull, 152 studies) shows bilingual executive advantage shrinks to near zero after bias correction.",
      "sectionId": "debunked"
    },
    {
      "category": "Chronotype Spin",
      "v4Claim": "Night owls score '7–13% higher' on cognitive tests (West & Ma, 2024 UK Biobank)",
      "verdict": "CONTEXTUALIZED",
      "v5Correction": "Actual gap in West & Ma (2024, BMJ Public Health, N=26,820, aged 53–86) was only 0.075–0.135 SD (~1–2 IQ pts), intermediate types scored nearly identically, and models did not adjust for education.",
      "sectionId": "sleep"
    },
    {
      "category": "Internal Contradictions",
      "v4Claim": "Schooling listed as '+0.6–1 IQ pts' while tooltip said '+1–5 pts'; Savings rate listed as [+] while tooltip said '≈0'; Acceptance of homosexuality listed as 'r≈−.58'",
      "verdict": "CORRECTED",
      "v5Correction": "Aligned schooling to Ritchie & Tucker-Drob (2018) +1 to +5 IQ pts/year, savings rate to Zagorsky (2007) ≈0 controlling for income, and individual social tolerance to modest r≈.15–.25.",
      "sectionId": "environment"
    },
    {
      "category": "Unvetted Non-Academic Sources",
      "v4Claim": "Included Twitter polls (Kirkegaard N=584), self-selected blog surveys (Aella), Substack posts (InvestAnswers), and unsubstantiated 'exotic pets / motion sickness' rows",
      "verdict": "REMOVED",
      "v5Correction": "Removed unvetted social-media polls and speculative filler; replaced with peer-reviewed 2022–2026 studies in Nature, Science, PNAS, Nature Genetics, Nature Human Behaviour, JPSP, and European Psychiatry.",
      "sectionId": "meta"
    }
  ],
  "references": [
    {
      "group": "Neuroscience & Cognitive Architecture",
      "items": [
        "Pietschnig, J., et al. (2015, 2022). Meta-analysis & multiverse of human brain volume and intelligence. Neuroscience & Biobehavioral Reviews / Royal Society Open Science.",
        "Genç, E., et al. (2018). Diffusion markers of dendritic density and arborization in gray matter predict differences in intelligence. Nature Communications, 9, 1905.",
        "Jung, R. E., & Haier, R. J. (2007). The Parieto-Frontal Integration Theory (P-FIT) of intelligence. Behavioral and Brain Sciences, 30(2), 135–154.",
        "Marek, S., et al. (2022). Reproducible brain-wide association studies require thousands of individuals. Nature, 603, 654–660.",
        "Elliott, M. L., et al. (2021). Brain-age in midlife is associated with accelerated biological aging and cognitive decline. Molecular Psychiatry, 26, 3829–3838.",
        "Stanovich, K. E., West, R. F., & Toplak, M. E. (2013, 2016). Myside bias, rational thinking, and intelligence / The Rationality Quotient. MIT Press.",
        "Dawson, C. (2025). IQ, genes, and miscalibrated expectations. Journal of Personality and Social Psychology.",
        "Goriounova, N. A., et al. (2018). Large and fast human pyramidal neurons associate with intelligence. eLife, 7, e41714.",
        "Dubois, J., Galdi, P., Paul, L. K., & Adolphs, R. (2018). A distributed brain network predicts general intelligence from resting-state human neuroimaging data (HCP N=884). Philosophical Transactions of the Royal Society B, 373, 20170284.",
        "Melnick, M. D., Harrison, B. R., Park, S., Bennetto, L., & Tadin, D. (2013). A strong interactive link between sensory discriminations and intelligence. Current Biology, 23(11), 1013-1017.",
        "Ujma, P. P. (2018). Sleep spindles and general cognitive ability: A meta-analysis (k=22, N=953). Sleep Spindles & Cortical Up States, 2(1), 1-17.",
        "Kovacs, K., & Conway, A. R. A. (2016). Process overlap theory: A unified account of the general factor of intelligence. Psychological Inquiry, 27(3), 151-177.",
        "van der Maas, H. L. J., et al. (2006). A dynamical model of general intelligence: The positive manifold of intelligence by mutualism. Psychological Review, 113(4), 842-861.",
        "Blum, D., & Holling, H. (2017). Spearman's law of diminishing returns: A meta-analysis (106 articles, 408 studies). Intelligence, 65, 60-66.",
        "Gerwig, A., et al. (2021). The relationship between intelligence and divergent thinking: A meta-analytic update (N=34,610). Journal of Intelligence, 9(2), 23.",
        "Karama, S., Bastin, M. E., Murray, C., Deary, I. J., et al. (2014). Childhood cognitive ability accounts for associations between cognitive ability and brain cortical thickness in old age (LBC1936 N=588). Molecular Psychiatry, 19, 555-559."
      ]
    },
    {
      "group": "Behavioral Genetics, Development & Lifespan",
      "items": [
        "Savage, J. E., et al. (2018). Genome-wide association meta-analysis in 269,867 individuals identifies new genetic and functional links to intelligence. Nature Genetics, 50, 912–919.",
        "Okbay, A., et al. (2022). Polygenic prediction of educational attainment within and between families from genome-wide association analyses in 3 million individuals. Nature Genetics, 54, 437–449.",
        "Howe, L. J., et al. (2022). Within-sibship genome-wide association analyses decrease bias in estimates of direct genetic effects. Nature Genetics, 54, 581–592.",
        "Hill, W. D., & Deary, I. J. (2025). Shared genetic etiology between childhood cognitive function and longevity. Genomic Psychiatry, 1(5), 36.",
        "Procopio, F., et al. (2022). The genetics of specific cognitive abilities (747K twin pairs). Nature Human Behaviour.",
        "Breit, M., et al. (2024). The stability of cognitive abilities: A meta-analytic review of longitudinal studies. Psychological Bulletin, 150(4), 399–439.",
        "Gignac, G. E., & Zajenkowski, M. (2025). Humans peak in midlife: A combined cognitive and personality trait perspective. Intelligence, 113, 101961.",
        "Ritchie, S. J., & Tucker-Drob, E. M. (2018). How much does education improve intelligence? A meta-analysis. Psychological Science, 29(8), 1358–1369.",
        "Davies, G., et al. (2018). Study of 300,486 individuals identifies 148 independent genetic loci influencing general cognitive function. Nature Communications, 9, 2098.",
        "Tucker-Drob, E. M., & Bates, T. C. (2016). Large cross-national differences in gene x socioeconomic status interaction on intelligence. Psychological Science, 27(2), 138-149.",
        "Protzko, J. (2015). The environment in raising early intelligence: A meta-analysis of the fadeout effect (39 RCTs, N=7,584). Intelligence, 53, 202-210.",
        "Deary, I. J., Whalley, L. J., Lemmon, H., Crawford, J. R., & Starr, J. M. (2000). The stability of individual differences in mental ability from childhood to old age (age 11 to 77). Intelligence, 28(1), 49-55.",
        "Deary, I. J., Pattie, A., & Starr, J. M. (2013). The stability of intelligence from age 11 to age 90 years: The Lothian Birth Cohort of 1921. Psychological Science, 24(12), 2361-2368.",
        "Rohrer, J. M., Egloff, B., & Schmukle, S. C. (2015). Examining the effects of birth order on personality and intelligence (N>20,000). PNAS, 112(46), 14224-14229.",
        "Burkart, J. M., Schubiger, M. N., & van Schaik, C. P. (2017). The evolution of general intelligence. Behavioral and Brain Sciences, 40, e195.",
        "Kendler, K. S., Turkheimer, E., Ohlsson, H., Sundquist, J., & Sundquist, K. (2015). Family environment and the malleability of cognitive ability: A Swedish national home-reared and adopted-away cosibling control study. PNAS, 112(15), 4612-4617.",
        "Krapohl, E., Rimfeld, K., Shakeshaft, N. G., Plomin, R., et al. (2014). The high heritability of educational achievement reflects many genetically influenced traits, not just intelligence (TEDS N=13,306). PNAS, 111(42), 15273-15278.",
        "Ritchie, S. J., Bates, T. C., & Plomin, R. (2015). Does learning to read improve intelligence? A longitudinal multivariate analysis in identical twins from age 7 to 16 (1,890 MZ pairs). Child Development, 86(1), 23-36."
      ]
    },
    {
      "group": "Health, Personality & Psychopathology",
      "items": [
        "Williams, C. M., Peyre, H., Labouret, G., Gauvrit, N., & Ramus, F. (2023). High intelligence is not associated with a greater propensity for mental health disorders (UK Biobank N=252,410). European Psychiatry, 66(1), e3.",
        "Stanek, K. C., & Ones, D. S. (2023). Meta-analytic relations between personality and cognitive ability (60,690 relations). PNAS, 120(23), e2212794120.",
        "Calvin, C. M., et al. (2017). Childhood intelligence in relation to major causes of death in 68 year follow-up. BMJ, 357, j2708.",
        "Rasmussen, L. J. H., et al. (2019). Association of neurocognitive and physical function with gait speed in midlife (Dunedin Study). JAMA Network Open, 2(10), e1913123.",
        "Reuben, A., et al. (2017). Association of childhood blood lead levels with cognitive function and socioeconomic status at age 38. JAMA, 317(12), 1244–1251.",
        "West, R., Ma, D., et al. (2024). Sleep duration, chronotype, health and lifestyle factors affect cognition: a UK Biobank study. BMJ Public Health, 2(1), e001000.",
        "Calvin, C. M., Deary, I. J., et al. (2011). Intelligence in youth and all-cause mortality: Systematic review with meta-analysis (N=1,107,022). International Journal of Epidemiology, 40(3), 626-644.",
        "Anglim, J., et al. (2022). Personality and intelligence: A meta-analysis (k=272, N=162,636). Psychological Bulletin, 148(5-6), 301-336.",
        "Grove, J., et al. (2019). Identification of common genetic risk variants for autism spectrum disorder (N=46,350). Nature Genetics, 51, 431-444.",
        "MacCabe, J. H., et al. (2010). Excellent school performance at age 16 and risk of adult bipolar disorder: National cohort study (N=713,876). British Journal of Psychiatry, 196(1), 109-115.",
        "Anderson, E. L., et al. (2020). Education, intelligence and Alzheimer's disease: Evidence from a multivariable two-sample Mendelian randomization study. International Journal of Epidemiology, 49(4), 1163-1172.",
        "Hampshire, A., Elliott, P., et al. (2024). Cognition and memory after Covid-19 in a large community sample (REACT N=112,964). New England Journal of Medicine, 390, 806-818.",
        "Mountjoy, E., et al. (2018). Education and myopia: Assessing the direction of causality by Mendelian randomisation. BMJ, 361, k2022.",
        "Benge, J. F., & Scullin, M. K. (2025). A meta-analysis of technology use and cognitive aging (N=411,430). Nature Human Behaviour.",
        "Batty, G. D., Gale, C. R., Tynelius, P., Deary, I. J., & Rasmussen, F. (2009). IQ in early adulthood, socioeconomic position, and unintentional injury mortality by specific cause (N=1M Swedish men). American Journal of Epidemiology, 169(5), 606-615.",
        "Freund, P. A., & Kasten, N. (2012). How smart do you think you are? A meta-analysis on the validity of self-estimates of cognitive ability (k=41 studies, 154 effect sizes). Psychological Bulletin, 138(2), 296-321.",
        "Moutafi, J., Furnham, A., & Paltiel, L. (2004). Why is conscientiousness negatively correlated with intelligence? Personality and Individual Differences, 37(5), 1013-1022."
      ]
    },
    {
      "group": "Education, Work, Finance & Macro-Economics",
      "items": [
        "Deary, I. J., et al. (2007). Intelligence and educational achievement (N=70,000). Intelligence, 35(1), 13–21.",
        "Uttl, B., Violo, V., & Gibson, L. (2024). Meta-analysis: On average, undergraduate students' intelligence is merely average. ScienceOpen Research.",
        "Sackett, P. R., Zhang, C., Berry, C. M., & Lievens, F. (2022, 2024). Revisiting meta-analytic estimates of validity in personnel selection / Contemporary look at GMA and job performance. Journal of Applied Psychology.",
        "Hambrick, D. Z., et al. (2024). Validity of general cognitive ability predicting job-specific performance is stable across experience levels. Journal of Applied Psychology, 109(3), 437–455.",
        "Sjöberg, A., & Sjöberg, S. (2025). General cognitive ability and job performance in personnel selection in Sweden. Economic and Industrial Democracy, 46(3), 830–850.",
        "Grinblatt, M., Keloharju, M., & Linnainmaa, J. (2011, 2012). IQ and stock market participation / IQ, trading behavior, and performance. Journal of Finance / JFE.",
        "Zagorsky, J. L. (2007). Do you have to be smart to be rich? The impact of IQ on wealth, income and financial distress. Intelligence, 35(5), 489–501.",
        "Angrist, N., Djankov, S., Goldberg, P. K., & Patrinos, H. A. (2021). Measuring human capital using global learning data (164 countries). Nature, 592, 403–408.",
        "Strenze, T. (2007). Intelligence and socioeconomic success: A meta-analytic review of longitudinal research. Intelligence, 35(5), 401-426.",
        "Roth, B., et al. (2015). Intelligence and school grades: A meta-analysis (k=240, N=105,185). Intelligence, 53, 118-137.",
        "Adams, R. B., Keloharju, M., & Knüpfer, S. (2018). Are CEOs born leaders? Lessons from traits of a million individuals. Journal of Financial Economics, 130(2), 392-408.",
        "Lilleholt, L. (2019). Cognitive ability and risk aversion: A systematic review and meta-analysis. Judgment and Decision Making, 14(3), 234-279.",
        "Gill, D., & Prowse, V. (2016). Cognitive ability, character skills, and learning to play equilibrium: A level-k analysis. Journal of Political Economy, 124(6), 1619-1676.",
        "Park, R. J., Goodman, J., Hurwitz, M., & Smith, J. (2020). Heat and learning (N=10M PSAT students). American Economic Journal: Economic Policy, 12(2), 306-339.",
        "Zhang, X., Chen, X., & Zhang, X. (2018). The impact of exposure to air pollution on cognitive performance. PNAS, 115(37), 9193-9197.",
        "Marks, G. N. (2022). Cognitive ability has powerful, widespread and robust effects on social stratification: Evidence from the 1979 and 1997 US National Longitudinal Surveys of Youth. Intelligence, 94, 101686.",
        "Murray, C. (2002). IQ and income inequality in a sample of sibling pairs from advantaged family backgrounds. American Economic Review, 92(2), 339-343.",
        "Wai, J. (2013). Investigating America's elite: Cognitive ability, education, and sex differences. Intelligence, 41(4), 203-211."
      ]
    },
    {
      "group": "Social, Mating, Politics & Secular Trends",
      "items": [
        "Horwitz, T. B., et al. (2023). Evidence of correlations between human partners across 22 traits. Nature Human Behaviour, 7, 1169–1183.",
        "Abdellaoui, A., et al. (2025). Life without sex: Large-scale study links sexlessness to physical, cognitive, and personality traits, socioecological factors, and DNA. PNAS, 122(38), e2418257122.",
        "Proto, E., Rustichini, A., & Sofianos, A. (2019, 2022). Intelligence, personality, and gains from cooperation in repeated interactions. Journal of Political Economy / Management Science.",
        "Onraet, E., et al. (2015). Association of cognitive ability with right-wing ideological attitudes and prejudice (N>84K). European Journal of Personality, 29, 599–621.",
        "Edwards, T., et al. (2024). Predicting political beliefs with polygenic scores for cognitive performance and educational attainment (within-family). Intelligence.",
        "Bratsberg, B., & Rogeberg, O. (2018). Flynn effect and its reversal are both environmentally caused. PNAS, 115(26), 6674–6678.",
        "Dworak, E. M., Revelle, W., & Condon, D. M. (2023). Looking for Flynn effects in a recent online U.S. adult sample (N=394,378). Intelligence, 98, 101734.",
        "Oberleiter, S., et al. (2024, 2025). Decreasing positive manifold of intelligence 2005–2024. Intelligence, 107, 101867 / Frontiers in Psychology.",
        "Zuckerman, M., Li, C., Lin, S., & Hall, J. A. (2020). The negative intelligence-religiosity relation: New and confirming evidence (k=83, N>110,000). Personality and Social Psychology Bulletin, 46(6), 856-868.",
        "Mellers, B., Tetlock, P., et al. (2015). Identifying and cultivating superforecasters as a method of improving probabilistic predictions. Perspectives on Psychological Science, 10(3), 267-281.",
        "Pennycook, G., & Rand, D. G. (2019). Lazy, not biased: Susceptibility to partisan fake news is better explained by lack of reasoning than by motivated reasoning. Cognition, 188, 39-50.",
        "Burgoyne, A. P., et al. (2016). The relationship between cognitive ability and chess skill: A comprehensive meta-analysis. Intelligence, 59, 72-83.",
        "Zmigrod, L., Eisenberg, I. W., Bissett, P. G., Robbins, T. W., & Poldrack, R. A. (2021). The cognitive and perceptual correlates of ideological attitudes: A data-driven approach. Philosophical Transactions of the Royal Society B, 376(1822), 20200424.",
        "De keersmaecker, J., & Roets, A. (2017). 'Fake news': Incorrect, but hard to correct. The role of cognitive ability on the impact of false information on social impressions. Intelligence, 65, 107-110.",
        "Frisell, T., Pawitan, Y., & Långström, N. (2012). Is the association between general cognitive ability and violent crime caused by family-level confounders? (N=700,514 Swedish men). PLOS ONE, 7(7), e41783.",
        "te Nijenhuis, J., & van der Flier, H. (2013). Is the Flynn effect on g? A meta-analysis. Intelligence, 41(6), 802-807."
      ]
    },
    {
      "group": "AI Era, Replications & Myth-Busting",
      "items": [
        "Dell'Acqua, F., et al. (2023). Navigating the jagged technological frontier: Field experimental evidence of the effects of AI on knowledge worker productivity and quality. Organization Science.",
        "Noy, S., & Zhang, W. (2023). Experimental evidence on the productivity effects of generative artificial intelligence. Science, 381(6654), 187–192.",
        "Lee, H.-P., et al. (2025). The impact of generative AI on critical thinking: Self-reported reductions in cognitive effort (Microsoft / CMU). CHI / Technical Report.",
        "Gerlich, M. (2025). AI tools in society: Impacts on cognitive offloading and the future of critical thinking (N=666). Societies, 15(1), 6.",
        "Doshi, A. R., & Hauser, O. P. (2024). Generative AI enhances individual creativity but reduces the collective diversity of novel content. Science Advances, 10(28).",
        "Bastani, H., et al. (2024). Generative AI can harm learning (Wharton field experiment). PNAS / Working Paper.",
        "Sala, G., & Gobet, F. (2019, 2020). Cognitive training does not enhance general cognition / Cognitive and academic benefits of music training. Trends in Cognitive Sciences / Memory & Cognition.",
        "Lehtonen, M., et al. (2018). Is bilingualism associated with enhanced executive functioning in adults? (152 studies). Psychological Bulletin, 144(4), 394–425.",
        "Mitchem, D. G., et al. (2015). No relationship between intelligence and facial attractiveness in a large genetically informative sample. Evolution and Human Behavior, 36(3), 240–247.",
        "Pietschnig, J., Voracek, M., & Formann, A. K. (2010). Mozart effect–Shmozart effect: A meta-analysis. Intelligence, 38(3), 314–323.",
        "Wicherts, J. M., Borsboom, D., & Dolan, C. V. (2010); Sear, R. (2022). Methodological critiques of 'National IQ' datasets. Intelligence / Human Nature.",
        "Erceg, N., Greenberg, S., & Cobeta, B. (2024). What's really true about intelligence and IQ? Empirically testing 40 claims (N=3,691). ClearerThinking.org.",
        "Burnell, R., et al. (2023). Revealing the structure of language model capabilities (29 LLMs, 27 cognitive tasks). arXiv:2306.10062."
      ]
    }
  ],
  "dossiers": [
    {
      "id": "nature-of-g",
      "title": "What the general factor of intelligence is actually made of",
      "domain": "Cognition & Psychometrics",
      "summary": "For a century, psychometrics debated whether g represents a single biological engine inside the brain or a statistical shadow cast by interacting cognitive systems. Modern network models, process overlap theory, and century-long meta-analyses now converge on a richer structural picture.",
      "takeaways": [
        {
          "label": "Positive manifold stability",
          "value": "Universal across 62+ tasks",
          "detail": "People who perform above average on one cognitive task reliably score above average on unrelated mental tasks (Spearman, 1904; Carroll, 1993; ClearerThinking, 2024)."
        },
        {
          "label": "Mutualism across development",
          "value": "Reciprocal growth",
          "detail": "van der Maas et al. (2006) showed that distinct abilities like vocabulary and working memory amplify each other during childhood, generating a positive manifold without any single innate module."
        },
        {
          "label": "Process Overlap Theory",
          "value": "Executive bottleneck",
          "detail": "Kovacs and Conway (2016) demonstrated that complex tests correlate because they jointly depend on overlapping domain-general executive attention processes."
        },
        {
          "label": "High-IQ specialization (SLODR)",
          "value": "Lower g-load at upper tail",
          "detail": "Across 408 studies, Blum and Holling (2017) confirmed Spearman's Law of Diminishing Returns: high-ability individuals show wider gaps between verbal, mathematical, and spatial strengths."
        }
      ],
      "narrative": [
        "Early theorists treated general intelligence as a singular mental fuel analogous to clock speed in a processor. Yet two decades of network psychometrics and experimental cognitive science have shown that g behaves far more like an emergent index of interacting capacities than a lone organ in the cortex.",
        "Under Mutualism (van der Maas et al., 2006) and Process Overlap Theory (Kovacs & Conway, 2016), g captures both developmental feedback loops and shared executive bottlenecks. Simultaneously, Blum and Holling's (2017) meta-analysis of 408 studies confirms that g explains progressively less variance at higher IQ levels, where specialized talents diverge dramatically. Even non-human primates, rodents, and dogs display a replicable positive manifold across problem-solving tasks (Burkart et al., 2017), pointing to deep evolutionary roots in social learning and cognitive flexibility."
      ],
      "relatedSections": [
        "cognitive",
        "meta",
        "comparative"
      ]
    },
    {
      "id": "brain-to-neuron",
      "title": "From whole-brain volume to single living human neurons",
      "domain": "Neuroscience & Connectomics",
      "summary": "Macroscopic brain size explains only about 6% of IQ variance. Breakthroughs in diffusion imaging, whole-brain functional connectomics, and living human neurosurgical tissue reveal that intelligence tracks neural efficiency, dendritic wiring, and distributed network integration.",
      "takeaways": [
        {
          "label": "Total MRI brain volume",
          "value": "r = .24 (N > 8,000)",
          "detail": "Pietschnig et al. (2015, 2022) established a robust yet modest macro-structural correlation across 148 independent samples."
        },
        {
          "label": "Resting-state functional connectome",
          "value": "r = .46 on latent g",
          "detail": "Dubois et al. (2018, HCP N=884) predicted over 20% of g variance from distributed resting connectivity, nearly double single-test matrix accuracy."
        },
        {
          "label": "Living temporal pyramidal neurons",
          "value": "Larger trees, faster spikes",
          "detail": "Goriounova et al. (2018, eLife) recorded living human cortical neurons and found higher-IQ brains combine larger dendritic arbors with faster sustained action-potential kinetics."
        },
        {
          "label": "BWAS sample-size reality check",
          "value": "N > 2,000 needed",
          "detail": "Marek et al. (2022, Nature, N≈50,000) proved small neuroimaging studies massively inflate univariate brain-IQ correlations; reproducible effects require thousands of scans."
        }
      ],
      "narrative": [
        "The simplistic 'bigger brain equals smarter person' narrative has given way to a multi-scale efficiency architecture. At the macro level, parieto-frontal integration hubs and white-matter myelination accelerate signal routing across distant cortical zones. At the microstructural level, diffusion MRI reveals leaner, less noisy dendritic branching in gray matter (Genç et al., 2018), while direct recordings from living human temporal cortex neurons reveal bigger pyramidal cells capable of sustaining rapid, temporally precise firing without fatigue (Goriounova et al., 2018).",
        "Crucially, modern replication audits also curbed neuroimaging hype. Marek et al. (2022) showed that univariate brain-wide association studies below N=2,000 systematically overestimate effect sizes. Similarly, sleep-spindle correlations once touted above r=.65 shrank to r=.18 in Ujma's (2018) meta-analysis, and visual surround-suppression links replicated at r=.43 for motion while vanishing for static contrast."
      ],
      "relatedSections": [
        "neuroscience",
        "sleep"
      ]
    },
    {
      "id": "within-family-genetics",
      "title": "The within-family revolution in behavioral genetics",
      "domain": "Genetics & Policy",
      "summary": "Comparing biological siblings raised inside the same household separates direct genetic transmission from passive parental environment, assortative mating, and population structure. The results rewrite how we read heritability and polygenic scores.",
      "takeaways": [
        {
          "label": "Between-family vs. within-family PGS",
          "value": "~50% attenuation",
          "detail": "Howe et al. (2022, Nature Genetics, N=178,000 siblings) and Okbay et al. (2022, N=3M) showed half of educational polygenic prediction reflects indirect family environment and assortative mating."
        },
        {
          "label": "Cross-national Scarr-Rowe contrast",
          "value": "Strong in U.S., ~0 in Europe",
          "detail": "Tucker-Drob and Bates (2016) proved that poverty suppresses cognitive heritability in the U.S. but not in Western Europe or Australia, where welfare and public schooling floors equalize early inputs."
        },
        {
          "label": "Autism genetic paradox",
          "value": "rg = +.20 with cognition",
          "detail": "Grove et al. (2019, Nature Genetics) showed common polygenic variants for autism correlate positively with educational attainment and cognition, diverging from rare de novo mutations."
        },
        {
          "label": "Cognitive epidemiology pleiotropy",
          "value": "rg = .35 with longevity",
          "detail": "Davies et al. (2018, N=300,486) and Hill & Deary (2025) mapped shared genetic architecture linking childhood IQ to lower hypertension, lower Alzheimer's risk, and longer lifespan."
        }
      ],
      "narrative": [
        "High heritability is frequently misread as biological immutability. Within-family sibling GWAS (Howe et al., 2022) and cross-national twin meta-analyses (Tucker-Drob & Bates, 2016) dismantle that fallacy from two directions at once.",
        "First, polygenic scores measured across unrelated populations absorb massive indirect effects: parents pass down not only DNA, but books, neighborhoods, school districts, and partner sorting (assortative mating r≈.40+ for cognitive traits; Horwitz et al., 2023). Comparing full siblings cuts educational polygenic prediction roughly in half. Second, heritability itself responds to public policy. When societies guarantee universal healthcare and equitable schooling, the socioeconomic suppression of cognitive potential documented in U.S. samples disappears."
      ],
      "relatedSections": [
        "genetics",
        "comparative",
        "neurodivergence"
      ]
    },
    {
      "id": "rationality-wealth-paradox",
      "title": "Why high IQ neither eliminates bias nor guarantees wealth",
      "domain": "Rationality & Economics",
      "summary": "Intelligence strongly predicts educational credentials, job complexity, and probabilistic calibration, yet it leaves myside bias untouched and shows a near-zero independent link with accumulated net worth.",
      "takeaways": [
        {
          "label": "Myside bias immunity",
          "value": "r ≈ .00",
          "detail": "Stanovich, West, and Toplak (2013) proved high-IQ reasoners evaluate ideologically favorable evidence with no greater fairness than average scorers."
        },
        {
          "label": "Fake news discernment",
          "value": "CRT protects across aisles",
          "detail": "Pennycook and Rand (2019, 2021) found analytic reflection still helps readers spot outright fabrications even when aligned with their own party."
        },
        {
          "label": "Income vs. net worth split",
          "value": "Income +, Wealth ~0",
          "detail": "Zagorsky (2007, NLSY79) found IQ boosts annual earnings (+$234 to $616 per point in mid-2000s dollars) yet shows no reliable net advantage in total wealth or insulation from credit distress."
        },
        {
          "label": "Superforecasting edge",
          "value": "IQ + habits + updating",
          "detail": "Mellers et al. (2015) and Dawson (2025) showed cognitive ability sharply improves calibration only when paired with actively open-minded thinking and iterative updating."
        }
      ],
      "narrative": [
        "One of the most striking findings across the entire atlas is the dissociation between algorithmic computing power and real-world epistemic or financial wisdom. High cognitive ability excels at explicit probabilistic forecasting (Dawson, 2025), iterative game-theoretic reasoning (Gill & Prowse, 2016), and catching implausible fake news headlines when prompted to reflect (Pennycook & Rand, 2019).",
        "Yet when identity or ego is threatened, high intelligence simply builds more fluent post-hoc rationalizations (myside bias r≈.00). Likewise, earning a high salary does not automatically translate into household wealth (Zagorsky, 2007), and in experimental lotteries higher IQ reduces risk aversion only weakly in gain domains while vanishing entirely for losses (Lilleholt, 2019). Executive pay and long-term flourishing depend heavily on conscientiousness, savings discipline, and relationship warmth."
      ],
      "relatedSections": [
        "rationality",
        "financial",
        "income-wealth",
        "cooperation"
      ]
    },
    {
      "id": "causal-levers-vs-illusions",
      "title": "Causal levers that actually move IQ versus commercial illusions",
      "domain": "Causal Evidence & Public Health",
      "summary": "Separating randomized trials and natural experiments from commercial hype reveals a stark asymmetry: structural education and physical neuroprotection produce durable gains, while commercial brain-training games, music lessons, and digital-dementia scares fail rigorous tests.",
      "takeaways": [
        {
          "label": "Additional year of schooling",
          "value": "+1 to +5 IQ points (Causal)",
          "detail": "Ritchie and Tucker-Drob (2018, N>600,000) synthesized compulsory-schooling reforms and age-cutoff discontinuities, establishing education as the largest proven positive causal lever."
        },
        {
          "label": "Neurotoxins, heat & infection",
          "value": "Preventable lifelong losses",
          "detail": "Prenatal iodine deficiency (-12 to -15 pts), childhood lead (Reuben et al., 2017), uncooled hot classrooms (Park et al., 2020, N=10M), air pollution (Zhang et al., 2018), and severe COVID-19 (Hampshire et al., 2024, N=113K) measurably erode cognition."
        },
        {
          "label": "Commercial brain training & music",
          "value": "g ≈ .00 far transfer",
          "detail": "Sala and Gobet (2019, 2020) and Mosing et al. (2016, 10,500 twins) confirmed zero causal far transfer to general intelligence; practice improves only the practiced task."
        },
        {
          "label": "Early-intervention fadeout & digital reserve",
          "value": "Sustained inputs matter",
          "detail": "Protzko (2015, 39 RCTs) showed early IQ boosts fade once enrichment ends, while Benge and Scullin (2025, N=411,430) showed active digital tool use in older adults predicts 58% lower cognitive impairment odds."
        }
      ],
      "narrative": [
        "The public market for cognitive enhancement is upside down. Products marketed as shortcuts to raise fluid intelligence, including dual n-back apps, brain-training subscriptions, Mozart playlists, and childhood music classes, collapse to near-zero causal far transfer under active-control randomized trials.",
        "Meanwhile, unglamorous public-health and institutional levers deliver massive, replicated causal returns: eliminating lead pipes, iodizing salt, air-conditioning classrooms, curbing PM2.5 air pollution, preventing severe viral neuroinflammation, and extending rigorous formal schooling. And late in life, intellectual engagement with modern digital tools builds cognitive reserve rather than causing digital dementia."
      ],
      "relatedSections": [
        "environment",
        "aging",
        "health",
        "debunked"
      ]
    },
    {
      "id": "ai-jagged-frontier",
      "title": "Human intelligence inside the jagged frontier of generative AI",
      "domain": "AI Era & Work",
      "summary": "Randomized field experiments from 2023 to 2025 show generative AI compresses performance gaps on routine knowledge work while creating treacherous failure zones where cognitive offloading erodes critical vigilance.",
      "takeaways": [
        {
          "label": "The jagged technological frontier",
          "value": "+40% inside / -19 pp outside",
          "detail": "Dell'Acqua et al. (2023, Organization Science) showed consultants using AI excelled on frontier-inside tasks yet blindly accepted wrong outputs outside AI's reliability boundary."
        },
        {
          "label": "Skill compression across workers",
          "value": "Largest lift for lower baseline",
          "detail": "Noy and Zhang (2023, Science) and Brynjolfsson et al. (2025) documented that generative AI acts as a floor-raiser, narrowing gaps between novice and expert performers."
        },
        {
          "label": "Cognitive offloading & crutch risk",
          "value": "Reduced critical effort",
          "detail": "Bastani et al. (2024, Wharton), Lee et al. (2025, Microsoft/CMU), and Gerlich (2025) warn that unguided AI assistance lowers independent problem-solving retention when tools are removed."
        },
        {
          "label": "Psychometric structure of LLMs",
          "value": "3 separable AI factors",
          "detail": "Burnell et al. (2023) factor-analyzed 29 language models across 27 benchmarks, uncovering Reasoning, Comprehension, and Core Language factors that scale unevenly."
        }
      ],
      "narrative": [
        "Generative AI reshapes the economic return to human cognitive traits rather than rendering intelligence obsolete. Inside well-bounded drafting, coding, and support tasks, AI compresses productivity disparities by lifting lower-baseline performers fastest (Noy & Zhang, 2023). Outside the frontier, however, human judgment becomes decisive: users who treat model fluency as truth suffer a 19-percentage-point accuracy drop (Dell'Acqua et al., 2023).",
        "At the collective level, Doshi and Hauser (2024, Science Advances) showed AI boosts individual creative ratings while shrinking the diversity of ideas across a group. Pairing psychometric evaluation of models (Burnell et al., 2023) with human metacognitive verification is emerging as the central cognitive skill of the decade."
      ],
      "relatedSections": [
        "ai-cognition",
        "occupational",
        "rationality"
      ]
    }
  ]
};
