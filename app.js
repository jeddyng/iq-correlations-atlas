/* ==========================================================================
   IQ Correlations Atlas (6th Edition)
   Interactive monograph engine: Empirical Atlas, Effect-Size Spectrum with
   interactive SVG distribution strip, Deep Research Dossiers, Fact-Check Log,
   and Verified Bibliography with direct Google Scholar lookup.
   ========================================================================== */
(function () {
  "use strict";

  const DATA = window.ATLAS_DATA;
  if (!DATA) {
    console.error("ATLAS_DATA failed to load.");
    return;
  }

  const ALL_ROWS = [];
  const SECTION_MAP = new Map();
  const DOMAIN_MAP = new Map(DATA.domains.map((d) => [d.id, d]));

  DATA.sections.forEach((sec) => {
    SECTION_MAP.set(sec.id, sec);
    (sec.cards || []).forEach((card, cIdx) => {
      card.rows.forEach((r, rIdx) => {
        const uid = `${sec.id}__${cIdx}__${rIdx}`;
        const enriched = {
          ...r,
          uid,
          secId: sec.id,
          secNum: sec.num,
          secTitle: sec.title,
          domainId: sec.domain,
          domainTitle: DOMAIN_MAP.get(sec.domain)?.short || sec.domain,
          cardTitle: card.title,
          _search: `${r.label} ${r.r || ""} ${r.cite} ${r.tip} ${sec.title} ${card.title}`.toLowerCase(),
        };
        r._uid = uid;
        ALL_ROWS.push(enriched);
      });
    });
  });

  const ROW_MAP = new Map(ALL_ROWS.map((r) => [r.uid, r]));

  // Application State
  const state = {
    view: "atlas", // 'atlas' | 'spectrum' | 'dossiers' | 'audit' | 'refs'
    query: "",
    dir: "all", // 'all' | 'pos' | 'neg' | 'mix'
    tier: "all",
    status: "all",
    spectrumSort: "abs", // 'abs' | 'pos' | 'neg' | 'domain'
    activeDossier: (DATA.dossiers && DATA.dossiers[0]?.id) || "",
    pinnedUid: null,
    openDomains: new Set(["cognition", "genetics", "health", "frontiers"]),
    theme: localStorage.getItem("iq-atlas-theme-v6") || "light",
  };

  // DOM References
  const $ = (id) => document.getElementById(id);
  const elRail = $("rail");
  const elRailBackdrop = $("rail-backdrop");
  const elDomainTree = $("domain-tree");
  const elSearch = $("search-input");
  const elSearchClear = $("search-clear");
  const elSearchKbd = $("search-kbd");
  const elTierSelect = $("tier-select");
  const elStatusSelect = $("status-select");
  const elContent = $("main-content");
  const elMatchCount = $("match-count");
  const elResetBtn = $("reset-filters");
  const elToolbar = $("filter-toolbar");
  const elPopover = $("popover");
  const elInspector = $("inspector");
  const elInspectorBackdrop = $("inspector-backdrop");
  const elInspectorBody = $("inspector-body");

  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function cleanDisplay(str) {
    return String(str ?? "").replace(/\s*\u2014\s*/g, ": ");
  }

  function highlight(text, q) {
    const safe = escapeHtml(cleanDisplay(text));
    if (!q || q.length < 2) return safe;
    const escapedQ = q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    return safe.replace(new RegExp(`(${escapedQ})`, "gi"), '<mark class="hl">$1</mark>');
  }

  function scholarUrl(queryText) {
    return `https://scholar.google.com/scholar?q=${encodeURIComponent(queryText)}`;
  }

  function hasActiveFilters() {
    return (
      state.query.trim() !== "" ||
      state.dir !== "all" ||
      state.tier !== "all" ||
      state.status !== "all"
    );
  }

  function rowMatches(row) {
    if (state.dir !== "all" && row.dir !== state.dir) return false;
    if (state.tier !== "all" && row.tier !== state.tier) return false;
    if (state.status !== "all" && row.status !== state.status) return false;
    if (state.query.trim()) {
      const terms = state.query.trim().toLowerCase().split(/\s+/);
      for (const t of terms) {
        if (!row._search.includes(t)) return false;
      }
    }
    return true;
  }

  function tierLabel(tier) {
    const map = {
      causal: "Causal",
      strong: "Strong",
      moderate: "Moderate",
      contested: "Contested",
      weak: "Preliminary",
      debunked: "Debunked",
    };
    return map[tier] || tier;
  }

  function statusLabel(status) {
    if (status === "v6") return "New in 6th ed.";
    if (status === "new") return "New in 5th ed.";
    if (status === "corrected") return "Corrected";
    return "";
  }

  function rValClass(row) {
    if (row.tier === "debunked") return "val-debunked";
    if (row.tier === "causal") return "val-causal";
    if (row.dir === "pos") return "val-pos";
    if (row.dir === "neg") return "val-neg";
    return "";
  }

  function renderDivergingBar(row) {
    if (row.tier === "debunked") {
      return `<div class="div-bar" aria-hidden="true"><div class="div-fill debunked"></div></div>`;
    }
    const halfPct = Math.max(6, Math.min(50, Math.round((row.bar || 35) * 0.5)));
    let fillClass = row.dir;
    if (row.tier === "causal" && (row.dir === "pos" || row.dir === "neg")) {
      fillClass = `causal-${row.dir}`;
    }
    const widthStyle =
      row.dir === "mix" ? `${Math.max(12, Math.min(44, halfPct))}%` : `${halfPct}%`;
    return `<div class="div-bar" aria-hidden="true"><div class="div-fill ${fillClass}" style="width:${widthStyle}"></div></div>`;
  }

  // ========================================================================
  // THEME
  // ========================================================================
  function applyTheme() {
    document.documentElement.setAttribute("data-theme", state.theme);
    localStorage.setItem("iq-atlas-theme-v6", state.theme);
    const label =
      state.theme === "dark"
        ? "Switch to Archival Light theme"
        : "Switch to Marine Observatory dark theme";
    document.querySelectorAll(".theme-btn").forEach((b) => {
      b.title = label;
      b.setAttribute("aria-label", label);
    });
  }

  // ========================================================================
  // LEFT RAIL: DOMAIN TREE & COUNTS
  // ========================================================================
  function renderDomainTree() {
    const html = DATA.domains
      .map((dom) => {
        const secs = DATA.sections.filter((s) => s.domain === dom.id);
        const isOpen = state.openDomains.has(dom.id);
        const links = secs
          .map(
            (s) =>
              `<a href="#sec-${s.id}" class="sec-link" data-sec="${s.id}">${escapeHtml(cleanDisplay(s.title))}</a>`
          )
          .join("");
        return `
          <div class="domain-group ${isOpen ? "open" : ""}" data-domain="${dom.id}">
            <button type="button" class="domain-toggle" data-toggle-domain="${dom.id}" aria-expanded="${isOpen}">
              <span>${escapeHtml(dom.short)}</span>
              <span class="domain-chevron" aria-hidden="true">&#9656;</span>
            </button>
            <div class="domain-links">${links}</div>
          </div>`;
      })
      .join("");
    elDomainTree.innerHTML = html;

    const set = (id, val) => {
      const el = $(id);
      if (el) el.textContent = val;
    };
    set("cnt-atlas", ALL_ROWS.length);
    set("cnt-spectrum", ALL_ROWS.filter((r) => typeof r.num === "number").length);
    set("cnt-debates", (DATA.debates || []).length);
    set("cnt-dossiers", (DATA.dossiers || []).length);
    set("cnt-audit", (DATA.auditLog || []).length);
    set("cnt-refs", DATA.meta.totalReferences);
  }

  // ========================================================================
  // VIEW 1: EMPIRICAL ATLAS
  // ========================================================================
  function renderAtlasView() {
    const q = state.query.trim();
    const filtering = hasActiveFilters();
    let matchedCount = 0;
    const chunks = [];

    DATA.domains.forEach((dom) => {
      const domSections = DATA.sections.filter((s) => s.domain === dom.id);
      const secHtmlList = [];

      domSections.forEach((sec) => {
        const cards = sec.cards || [];
        const secMatchedCards = [];
        let secRowCount = 0;

        cards.forEach((card) => {
          const matchingRows = card.rows
            .map((r) => ROW_MAP.get(r._uid))
            .filter(rowMatches);
          if (matchingRows.length > 0) {
            matchedCount += matchingRows.length;
            secRowCount += matchingRows.length;
            secMatchedCards.push({ card, rows: matchingRows });
          }
        });

        const isProseOnly = cards.length === 0;
        let showProseSection = !filtering;
        if (
          filtering &&
          isProseOnly &&
          state.dir === "all" &&
          state.tier === "all" &&
          state.status === "all" &&
          q
        ) {
          const blob = JSON.stringify(sec).toLowerCase();
          showProseSection = q
            .toLowerCase()
            .split(/\s+/)
            .every((t) => blob.includes(t));
        }

        if (secMatchedCards.length === 0 && !showProseSection) return;

        const qualHtml = sec.qualifier
          ? `<p class="qualifier">${highlight(sec.qualifier, q)}</p>`
          : "";

        const statsHtml =
          !filtering && sec.stats && sec.stats.length
            ? `<div class="stats-row">${sec.stats
                .map(
                  (st) =>
                    `<div>
                      <div class="stat-val">${escapeHtml(st.num)}</div>
                      <div class="stat-lbl">${escapeHtml(st.label)}</div>
                    </div>`
                )
                .join("")}</div>`
            : "";

        const causalHtml =
          !filtering && sec.causalNote
            ? `<div class="causal-note">
                <h3>${escapeHtml(cleanDisplay(sec.causalNote.title))}</h3>
                ${sec.causalNote.paragraphs.map((p) => `<p>${highlight(p, q)}</p>`).join("")}
              </div>`
            : "";

        const proseHtml =
          sec.prose && sec.prose.length
            ? `<div class="prose-stack">${sec.prose
                .map(
                  (pr) =>
                    `<article class="prose-block">
                      <h3>${highlight(pr.heading, q)}</h3>
                      <p>${highlight(pr.body, q)}</p>
                    </article>`
                )
                .join("")}</div>`
            : "";

        const anecHtml =
          sec.anecdotes && sec.anecdotes.length
            ? `<div class="anecdote-grid">${sec.anecdotes
                .map(
                  (an) =>
                    `<article class="anecdote-item">
                      <div class="anecdote-title">${highlight(an.title, q)}</div>
                      <p>${highlight(an.body, q)}</p>
                    </article>`
                )
                .join("")}</div>`
            : "";

        const groupsHtml =
          secMatchedCards.length > 0
            ? `<div class="groups-grid ${secMatchedCards.length === 1 ? "single-col" : ""}">${secMatchedCards
                .map(({ card, rows }) => {
                  const rowsHtml = rows
                    .map((row) => {
                      const isPinned = state.pinnedUid === row.uid;
                      const metaParts = [];
                      if (row.tier && row.tier !== "moderate") {
                        metaParts.push(
                          `<span class="tier-inline tier-${row.tier}">${escapeHtml(tierLabel(row.tier))}</span>`
                        );
                      }
                      const stLbl = statusLabel(row.status);
                      if (stLbl) {
                        metaParts.push(`<span class="status-inline">${escapeHtml(stLbl)}</span>`);
                      }
                      metaParts.push(`<span>${highlight(row.cite, q)}</span>`);

                      return `
                        <div class="finding-row ${isPinned ? "pinned" : ""}" data-uid="${row.uid}" tabindex="0" role="button" aria-label="Inspect ${escapeHtml(row.label)}">
                          <div class="row-left">
                            <div class="row-label">${highlight(row.label, q)}</div>
                            <div class="row-meta">${metaParts.join('<span class="meta-sep">·</span>')}</div>
                          </div>
                          <div class="row-right">
                            ${renderDivergingBar(row)}
                            <span class="r-val ${rValClass(row)}">${escapeHtml(cleanDisplay(row.r || "Qualitative"))}</span>
                          </div>
                        </div>`;
                    })
                    .join("");

                  return `
                    <div class="finding-group">
                      <div class="group-head">
                        <h3 class="group-title">${escapeHtml(cleanDisplay(card.title))}</h3>
                        <span class="group-count">${rows.length}</span>
                      </div>
                      ${rowsHtml}
                    </div>`;
                })
                .join("")}</div>`
            : "";

        const countMeta =
          secRowCount > 0 ? `<span class="section-meta-count">${secRowCount} findings</span>` : "";

        secHtmlList.push(`
          <section class="section" id="sec-${sec.id}" data-section-id="${sec.id}" data-domain-id="${dom.id}">
            <div class="section-header">
              <h2>${highlight(sec.title, q)}</h2>
              ${countMeta}
            </div>
            ${qualHtml}
            ${statsHtml}
            ${causalHtml}
            ${groupsHtml}
            ${proseHtml}
            ${anecHtml}
          </section>`);
      });

      if (secHtmlList.length > 0) {
        chunks.push(`
          <div class="domain-divider" id="dom-${dom.id}">
            <h2>${escapeHtml(cleanDisplay(dom.title))}</h2>
          </div>
          ${secHtmlList.join("")}`);
      }
    });

    if (chunks.length === 0) {
      elContent.innerHTML = `
        <div class="empty-state">
          <h3>No findings match the current filters</h3>
          <p>Broaden your search query or clear one of the evidence filters to view more studies.</p>
          <button type="button" class="primary-btn" id="empty-reset">Reset all filters</button>
        </div>`;
      const btn = $("empty-reset");
      if (btn) btn.addEventListener("click", resetFilters);
    } else {
      elContent.innerHTML = chunks.join("");
    }

    elMatchCount.textContent = `${matchedCount} of ${ALL_ROWS.length} findings`;
  }

  // ========================================================================
  // VIEW 2: EFFECT-SIZE SPECTRUM (INTERACTIVE SVG DISTRIBUTION + FOREST PLOT)
  // ========================================================================
  function buildBeeswarmSvg(rows) {
    const W = 960;
    const H = 112;
    const padX = 26;
    const plotW = W - padX * 2;
    const bins = new Map();

    const dots = rows.map((row) => {
      const val = Math.max(-0.95, Math.min(0.95, row.num));
      const x = padX + ((val + 1) / 2) * plotW;
      const binKey = Math.round(x / 8);
      const count = bins.get(binKey) || 0;
      bins.set(binKey, count + 1);
      const offsetDir = count % 2 === 0 ? -1 : 1;
      const layer = Math.ceil(count / 2);
      const y = Math.max(14, Math.min(82, 48 + offsetDir * layer * 6.5));
      const color =
        row.tier === "debunked"
          ? "var(--debunked)"
          : row.tier === "causal"
          ? "var(--causal)"
          : val > 0.03
          ? "var(--pos)"
          : val < -0.03
          ? "var(--neg)"
          : "var(--mix)";
      return `<circle class="swarm-dot" data-uid="${row.uid}" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="3.6" fill="${color}" opacity="0.78"><title>${escapeHtml(row.label)} (${escapeHtml(row.r || val.toFixed(2))})</title></circle>`;
    });

    const ticks = [-1, -0.5, 0, 0.5, 1];
    const gridHtml = ticks
      .map((t) => {
        const x = padX + ((t + 1) / 2) * plotW;
        const label = t === 0 ? "0" : t > 0 ? `+${t.toFixed(1)}` : t.toFixed(1);
        const stroke = t === 0 ? "var(--border-strong)" : "var(--border)";
        return `
          <line x1="${x}" y1="8" x2="${x}" y2="88" stroke="${stroke}" stroke-width="${t === 0 ? 1.5 : 1}" />
          <text x="${x}" y="105" text-anchor="middle" fill="var(--ink-muted)" font-size="11.5" font-family="Plus Jakarta Sans, sans-serif">${label}</text>`;
      })
      .join("");

    return `
      <div class="spectrum-overview">
        <div class="overview-head">
          <div class="overview-title">Distribution across ${rows.length} quantified correlations</div>
          <div class="overview-hint">Click any dot to open the Evidence inspector</div>
        </div>
        <svg class="overview-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Distribution of quantified IQ correlations from minus 1 to plus 1">
          ${gridHtml}
          ${dots.join("")}
        </svg>
      </div>`;
  }

  function renderSpectrumView() {
    const q = state.query.trim();
    const numericRows = ALL_ROWS.filter((r) => typeof r.num === "number" && rowMatches(r));

    const sorted = [...numericRows];
    if (state.spectrumSort === "abs") {
      sorted.sort((a, b) => Math.abs(b.num) - Math.abs(a.num));
    } else if (state.spectrumSort === "pos") {
      sorted.sort((a, b) => b.num - a.num);
    } else if (state.spectrumSort === "neg") {
      sorted.sort((a, b) => a.num - b.num);
    }

    elMatchCount.textContent = `${sorted.length} quantified findings`;

    const sortOptions = [
      { id: "abs", label: "Largest |r|" },
      { id: "pos", label: "Most positive" },
      { id: "neg", label: "Most negative" },
      { id: "domain", label: "By domain" },
    ];
    const sortControl = `
      <div class="segmented" role="radiogroup" aria-label="Sort spectrum">
        ${sortOptions
          .map(
            (b) =>
              `<button type="button" class="seg-btn ${state.spectrumSort === b.id ? "active" : ""}" role="radio" aria-checked="${state.spectrumSort === b.id}" data-spec-sort="${b.id}">${b.label}</button>`
          )
          .join("")}
      </div>`;

    if (sorted.length === 0) {
      elContent.innerHTML = `
        <div class="view-header">
          <div>
            <h2>Effect-size spectrum</h2>
            <p class="view-sub">Unified diverging forest plot of every quantified correlation from -1.0 to +1.0.</p>
          </div>
          ${sortControl}
        </div>
        <div class="empty-state">
          <h3>No quantified findings match these filters</h3>
          <p>Clear one or more filters to explore all plotted effect sizes.</p>
          <button type="button" class="primary-btn" id="empty-reset">Reset all filters</button>
        </div>`;
      const btn = $("empty-reset");
      if (btn) btn.addEventListener("click", resetFilters);
      return;
    }

    const rowsHtml = sorted
      .map((row) => {
        const val = Math.max(-0.95, Math.min(0.95, row.num));
        const pct = Math.abs(val) * 50;
        const isNeg = val < 0;
        const color =
          row.tier === "debunked"
            ? "var(--debunked)"
            : row.tier === "causal"
            ? "var(--causal)"
            : val > 0.03
            ? "var(--pos)"
            : val < -0.03
            ? "var(--neg)"
            : "var(--mix)";
        const barStyle = isNeg
          ? `right:50%; width:${pct}%; background:${color};`
          : `left:50%; width:${pct}%; background:${color};`;
        const dotLeft = 50 + val * 50;

        return `
          <div class="spectrum-row" data-uid="${row.uid}" tabindex="0" role="button">
            <div>
              <div class="spectrum-label-main">${highlight(row.label, q)}</div>
              <div class="spectrum-label-sub">${escapeHtml(row.domainTitle)} · ${escapeHtml(tierLabel(row.tier))}</div>
            </div>
            <div class="spectrum-track" aria-hidden="true">
              <div class="spectrum-gridline" style="left:12.5%"></div>
              <div class="spectrum-gridline" style="left:25%"></div>
              <div class="spectrum-gridline" style="left:37.5%"></div>
              <div class="spectrum-gridline zero"></div>
              <div class="spectrum-gridline" style="left:62.5%"></div>
              <div class="spectrum-gridline" style="left:75%"></div>
              <div class="spectrum-gridline" style="left:87.5%"></div>
              <div class="spectrum-bar" style="${barStyle}"></div>
              <div class="spectrum-dot" style="left:${dotLeft}%; background:${color};"></div>
            </div>
            <div class="spectrum-val" style="color:${color}">${escapeHtml(cleanDisplay(row.r || (val >= 0 ? "+" + val.toFixed(2) : val.toFixed(2))))}</div>
          </div>`;
      })
      .join("");

    elContent.innerHTML = `
      <div class="view-header">
        <div>
          <h2>Effect-size spectrum</h2>
          <p class="view-sub">Every quantified correlation plotted on a shared scale from -1.0 to +1.0. Select any dot or row to inspect study details.</p>
        </div>
        ${sortControl}
      </div>
      ${buildBeeswarmSvg(sorted)}
      <div class="spectrum-axis">
        <span>Correlate and domain</span>
        <div class="axis-ticks">
          <span>-1.0</span><span>-0.5</span><span>0</span><span>+0.5</span><span>+1.0</span>
        </div>
        <span style="text-align:right">Effect size</span>
      </div>
      ${rowsHtml}`;
  }

  // ========================================================================
  // VIEW 3: DEEP RESEARCH DOSSIERS
  // ========================================================================
  function renderDossiersView() {
    const dossiers = DATA.dossiers || [];
    const active = dossiers.find((d) => d.id === state.activeDossier) || dossiers[0];
    elMatchCount.textContent = `${dossiers.length} research dossiers`;

    if (!active) {
      elContent.innerHTML = `<div class="empty-state"><h3>No dossiers available</h3></div>`;
      return;
    }

    const tabShort = {
      "nature-of-g": "Nature of g",
      "brain-to-neuron": "Brain to neurons",
      "within-family-genetics": "Within-family genetics",
      "rationality-wealth-paradox": "Bias and wealth",
      "causal-levers-vs-illusions": "Causal levers",
      "ai-jagged-frontier": "AI jagged frontier",
    };

    const tabsHtml = dossiers
      .map(
        (d) =>
          `<button type="button" class="dossier-tab ${d.id === active.id ? "active" : ""}" data-dossier-id="${d.id}">${escapeHtml(tabShort[d.id] || d.domain)}</button>`
      )
      .join("");

    const takeawaysHtml = active.takeaways
      .map(
        (t) => `
          <div class="takeaway-item">
            <h3>${escapeHtml(t.label)}</h3>
            <div class="takeaway-val">${escapeHtml(t.value)}</div>
            <p>${escapeHtml(t.detail)}</p>
          </div>`
      )
      .join("");

    const relatedHtml = (active.relatedSections || [])
      .map((secId) => {
        const sec = SECTION_MAP.get(secId);
        if (!sec) return "";
        return `<button type="button" class="inline-jump-btn" data-jump-sec="${sec.id}">${escapeHtml(cleanDisplay(sec.title))}</button>`;
      })
      .filter(Boolean)
      .join(" · ");

    elContent.innerHTML = `
      <div class="view-header">
        <div>
          <h2>Deep research dossiers</h2>
          <p class="view-sub">Cross-study scientific syntheses connecting cellular neuroscience, within-family genetics, causal policy trials, and AI-era cognition.</p>
        </div>
      </div>
      <div class="dossier-nav" role="tablist" aria-label="Research dossiers">${tabsHtml}</div>
      <article class="dossier-article">
        <h2>${escapeHtml(active.title)}</h2>
        <p class="dossier-summary">${escapeHtml(active.summary)}</p>
        <div class="dossier-takeaways">${takeawaysHtml}</div>
        <div class="dossier-prose">
          ${active.narrative.map((p) => `<p>${escapeHtml(p)}</p>`).join("")}
        </div>
        ${relatedHtml ? `<div class="dossier-links"><span>Related atlas sections:</span> ${relatedHtml}</div>` : ""}
      </article>`;
  }

  // ========================================================================
  // VIEW 3B: MAJOR IQ DEBATES (SUBSTACK, REDDIT, TWITTER & GOOGLE SCHOLAR)
  // ========================================================================
  function renderDebatesView() {
    const q = state.query.trim().toLowerCase();
    const rawQ = state.query.trim();
    const debates = (DATA.debates || []).filter((d) => {
      if (!q) return true;
      return JSON.stringify(d).toLowerCase().includes(q);
    });

    elMatchCount.textContent = `${debates.length} major IQ debates`;

    const itemsHtml = debates
      .map((d) => {
        const relatedHtml = (d.relatedSections || [])
          .map((secId) => {
            const sec = SECTION_MAP.get(secId);
            if (!sec) return "";
            return `<button type="button" class="inline-jump-btn" data-jump-sec="${sec.id}">${escapeHtml(cleanDisplay(sec.title))}</button>`;
          })
          .filter(Boolean)
          .join(" · ");

        return `
          <article class="debate-item" id="debate-${d.id}">
            <div class="debate-header">
              <h3>${highlight(d.question, rawQ)}</h3>
              <div class="debate-where">Debated across: ${highlight(d.where, rawQ)}</div>
              <p class="debate-hook">${highlight(d.hook, rawQ)}</p>
            </div>
            <div class="debate-sides">
              <div class="debate-side side-a">
                <h4>${highlight(d.sideA.title, rawQ)}</h4>
                <div class="debate-lead">${highlight(d.sideA.lead, rawQ)}</div>
                <ul class="debate-points">
                  ${d.sideA.points.map((pt) => `<li>${highlight(pt, rawQ)}</li>`).join("")}
                </ul>
                <a class="inline-jump-btn" href="${scholarUrl(d.sideA.scholarQuery)}" target="_blank" rel="noopener">Read papers for this side on Scholar</a>
              </div>
              <div class="debate-side side-b">
                <h4>${highlight(d.sideB.title, rawQ)}</h4>
                <div class="debate-lead">${highlight(d.sideB.lead, rawQ)}</div>
                <ul class="debate-points">
                  ${d.sideB.points.map((pt) => `<li>${highlight(pt, rawQ)}</li>`).join("")}
                </ul>
                <a class="inline-jump-btn" href="${scholarUrl(d.sideB.scholarQuery)}" target="_blank" rel="noopener">Read papers for this side on Scholar</a>
              </div>
            </div>
            <div class="debate-verdict">
              <strong>Where the evidence lands:</strong> ${highlight(d.verdict, rawQ)}
            </div>
            ${relatedHtml ? `<div class="dossier-links"><span>Related atlas sections:</span> ${relatedHtml}</div>` : ""}
          </article>`;
      })
      .join("");

    elContent.innerHTML = `
      <div class="view-header">
        <div>
          <h2>Major IQ debates</h2>
          <p class="view-sub">The fiercest, strangest, and most-argued intelligence debates from Substack, Reddit, X, and academic journals, explained in plain English with both sides' primary evidence.</p>
        </div>
      </div>
      <div class="debate-list">${itemsHtml || '<div class="empty-state"><h3>No debates match your search</h3></div>'}</div>`;
  }

  // ========================================================================
  // VIEW 4: FACT-CHECK & AUDIT LOG
  // ========================================================================
  function renderAuditView() {
    const q = state.query.trim().toLowerCase();
    const items = DATA.auditLog.filter((item) => {
      if (!q) return true;
      return `${item.category} ${item.v4Claim} ${item.verdict} ${item.v5Correction}`
        .toLowerCase()
        .includes(q);
    });

    elMatchCount.textContent = `${items.length} audit corrections`;

    const rowsHtml = items
      .map((item) => {
        const isFixed =
          item.verdict.includes("FIXED") ||
          item.verdict.includes("REBUILT") ||
          item.verdict.includes("CORRECTED") ||
          item.verdict.includes("CONTEXT") ||
          item.verdict.includes("UNTANGLED") ||
          item.verdict.includes("PARTIALLY");
        const verdictClean =
          item.verdict.charAt(0) + item.verdict.slice(1).toLowerCase();
        return `
          <article class="audit-row">
            <div>
              <div class="audit-verdict-line ${isFixed ? "fixed" : ""}">
                ${escapeHtml(verdictClean)} <span class="audit-cat">· ${escapeHtml(item.category)}</span>
              </div>
              <div class="audit-heading">Claim audited</div>
              <p class="audit-text">${highlight(item.v4Claim, state.query.trim())}</p>
            </div>
            <div>
              <div class="audit-heading">Verified evidence and resolution</div>
              <p class="audit-text">${highlight(item.v5Correction, state.query.trim())}</p>
              <button type="button" class="inline-jump-btn audit-jump" data-jump-sec="${escapeHtml(item.sectionId)}">View updated section in Atlas</button>
            </div>
          </article>`;
      })
      .join("");

    elContent.innerHTML = `
      <div class="view-header">
        <div>
          <h2>Fact-check and replication audit log</h2>
          <p class="view-sub">Every refuted claim, failed replication, deflated small-sample effect, and corrected citation documented transparently across the fifth and sixth editions.</p>
        </div>
      </div>
      <div class="audit-list">${rowsHtml || '<div class="empty-state"><h3>No audit items match your search</h3></div>'}</div>`;
  }

  // ========================================================================
  // VIEW 5: VERIFIED BIBLIOGRAPHY
  // ========================================================================
  function renderRefsView() {
    const q = state.query.trim().toLowerCase();
    let count = 0;

    const groupsHtml = DATA.references
      .map((grp) => {
        const filtered = grp.items.filter(
          (it) =>
            !q ||
            it.toLowerCase().includes(q) ||
            grp.group.toLowerCase().includes(q)
        );
        if (!filtered.length) return "";
        count += filtered.length;
        return `
          <section class="ref-group">
            <h3>${escapeHtml(grp.group)}</h3>
            <ul class="ref-list">
              ${filtered
                .map(
                  (it) =>
                    `<li>${highlight(it, state.query.trim())}<a class="scholar-link" href="${scholarUrl(it)}" target="_blank" rel="noopener">Scholar</a></li>`
                )
                .join("")}
            </ul>
          </section>`;
      })
      .filter(Boolean)
      .join("");

    elMatchCount.textContent = `${count} verified sources`;
    elContent.innerHTML = `
      <div class="view-header">
        <div>
          <h2>Verified peer-reviewed bibliography</h2>
          <p class="view-sub">Meta-analyses, longitudinal cohorts, Mendelian randomization studies, and randomized trials anchoring the Sixth Edition. Click Scholar on any source to verify the primary paper.</p>
        </div>
      </div>
      <div class="refs-grid">${groupsHtml || '<div class="empty-state"><h3>No references match your search</h3></div>'}</div>`;
  }

  // ========================================================================
  // MASTER RENDER
  // ========================================================================
  function render() {
    const showRowFilters = state.view === "atlas" || state.view === "spectrum";
    elToolbar.style.display = showRowFilters ? "" : "none";

    document.querySelectorAll(".rail-view-btn").forEach((btn) => {
      const isActive = btn.dataset.view === state.view;
      btn.classList.toggle("active", isActive);
      btn.setAttribute("aria-selected", String(isActive));
    });

    document.querySelectorAll("[data-dir]").forEach((btn) => {
      const active = btn.dataset.dir === state.dir;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-checked", String(active));
    });

    if (elTierSelect) elTierSelect.value = state.tier;
    if (elStatusSelect) elStatusSelect.value = state.status;

    elResetBtn.classList.toggle("visible", hasActiveFilters());
    elSearchClear.classList.toggle("visible", state.query.length > 0);
    elSearchKbd.style.display = state.query.length > 0 ? "none" : "";

    hidePopover();

    if (state.view === "atlas") renderAtlasView();
    else if (state.view === "spectrum") renderSpectrumView();
    else if (state.view === "debates") renderDebatesView();
    else if (state.view === "dossiers") renderDossiersView();
    else if (state.view === "audit") renderAuditView();
    else if (state.view === "refs") renderRefsView();
  }

  function resetFilters() {
    state.query = "";
    state.dir = "all";
    state.tier = "all";
    state.status = "all";
    elSearch.value = "";
    render();
  }

  // ========================================================================
  // VIEWPORT-CLAMPED FLOATING POPOVER (DESKTOP HOVER)
  // ========================================================================
  let activePopUid = null;

  function showPopover(uid, targetEl) {
    if (window.innerWidth <= 768) return;
    const row = ROW_MAP.get(uid);
    if (!row) return;
    activePopUid = uid;

    elPopover.innerHTML = `
      <div class="pop-head">
        <div class="pop-title">${escapeHtml(cleanDisplay(row.label))}</div>
        <div class="pop-r">${escapeHtml(cleanDisplay(row.r || ""))}</div>
      </div>
      <div class="pop-body">${escapeHtml(cleanDisplay(row.tip))}</div>
      <div class="pop-cite">${escapeHtml(cleanDisplay(row.cite))}</div>`;

    elPopover.classList.add("visible");
    elPopover.setAttribute("aria-hidden", "false");

    const rect = targetEl.getBoundingClientRect();
    const popRect = elPopover.getBoundingClientRect();
    const margin = 12;

    let top = rect.top - popRect.height - 10;
    if (top < margin) top = rect.bottom + 10;
    if (top + popRect.height > window.innerHeight - margin) {
      top = Math.max(margin, window.innerHeight - popRect.height - margin);
    }

    let left = rect.left + Math.min(36, rect.width * 0.12);
    if (left + popRect.width > window.innerWidth - margin) {
      left = window.innerWidth - popRect.width - margin;
    }
    if (left < margin) left = margin;

    elPopover.style.top = `${Math.round(top)}px`;
    elPopover.style.left = `${Math.round(left)}px`;
  }

  function hidePopover() {
    activePopUid = null;
    elPopover.classList.remove("visible");
    elPopover.setAttribute("aria-hidden", "true");
  }

  // ========================================================================
  // EVIDENCE INSPECTOR DRAWER
  // ========================================================================
  function openInspector(uid) {
    const row = ROW_MAP.get(uid);
    if (!row) return;
    state.pinnedUid = uid;
    hidePopover();

    const dirText =
      row.tier === "debunked"
        ? "Debunked or failed replication"
        : row.dir === "pos"
        ? "Positive association with higher IQ"
        : row.dir === "neg"
        ? "Negative association with higher IQ"
        : "Mixed, nonlinear, or null association";

    const metaParts = [tierLabel(row.tier), row.domainTitle];
    const stLbl = statusLabel(row.status);
    if (stLbl) metaParts.push(stLbl);

    elInspectorBody.innerHTML = `
      <div class="insp-meta-line">${escapeHtml(metaParts.join(" · "))}</div>
      <h3 class="insp-title">${escapeHtml(cleanDisplay(row.label))}</h3>
      <div class="insp-metric">
        <div class="insp-dir">${escapeHtml(dirText)}</div>
        <div class="insp-val">${escapeHtml(cleanDisplay(row.r || "Qualitative"))}</div>
      </div>
      <div class="insp-label">Evidence, mechanism, and nuance</div>
      <p class="insp-text">${escapeHtml(cleanDisplay(row.tip))}</p>
      <div class="insp-label">Primary literature and dataset</div>
      <div class="insp-cite">${escapeHtml(cleanDisplay(row.cite))}</div>
      <div class="insp-actions">
        <button type="button" class="primary-btn" id="copy-cite-btn">Copy citation</button>
        <a class="inline-jump-btn" href="${scholarUrl(row.cite)}" target="_blank" rel="noopener">Find paper on Scholar</a>
        <button type="button" class="inline-jump-btn" id="jump-to-sec-btn">Jump to section</button>
      </div>`;

    elInspector.classList.add("open");
    elInspectorBackdrop.classList.add("open");

    $("copy-cite-btn").addEventListener("click", () => {
      const text = `${row.label} (${row.r || row.dir}): ${row.cite}`;
      navigator.clipboard?.writeText(text).then(() => {
        const b = $("copy-cite-btn");
        if (b) {
          b.textContent = "Copied";
          setTimeout(() => (b.textContent = "Copy citation"), 1400);
        }
      });
    });

    $("jump-to-sec-btn").addEventListener("click", () => {
      closeInspector();
      jumpToSection(row.secId);
    });
  }

  function closeInspector() {
    state.pinnedUid = null;
    elInspector.classList.remove("open");
    elInspectorBackdrop.classList.remove("open");
  }

  function jumpToSection(secId) {
    if (state.view !== "atlas") {
      state.view = "atlas";
      render();
    }
    const sec = SECTION_MAP.get(secId);
    if (sec) {
      state.openDomains.add(sec.domain);
      renderDomainTree();
    }
    closeMobileRail();
    requestAnimationFrame(() => {
      const target = document.getElementById(`sec-${secId}`);
      if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }

  function openMobileRail() {
    elRail.classList.add("mobile-open");
    elRailBackdrop.classList.add("open");
  }

  function closeMobileRail() {
    elRail.classList.remove("mobile-open");
    elRailBackdrop.classList.remove("open");
  }

  // ========================================================================
  // EVENT BINDINGS
  // ========================================================================
  let searchTimer = null;
  elSearch.addEventListener("input", () => {
    clearTimeout(searchTimer);
    searchTimer = setTimeout(() => {
      state.query = elSearch.value;
      render();
    }, 90);
  });

  elSearchClear.addEventListener("click", () => {
    state.query = "";
    elSearch.value = "";
    render();
    elSearch.focus();
  });

  document.querySelectorAll(".theme-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.theme = state.theme === "dark" ? "light" : "dark";
      applyTheme();
    });
  });

  $("mobile-menu-btn")?.addEventListener("click", openMobileRail);
  elRailBackdrop.addEventListener("click", closeMobileRail);

  document.querySelectorAll(".rail-view-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.view = btn.dataset.view;
      closeMobileRail();
      render();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  });

  elDomainTree.addEventListener("click", (e) => {
    const toggle = e.target.closest("[data-toggle-domain]");
    if (toggle) {
      const domId = toggle.dataset.toggleDomain;
      if (state.openDomains.has(domId)) state.openDomains.delete(domId);
      else state.openDomains.add(domId);
      const grp = toggle.closest(".domain-group");
      grp.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(grp.classList.contains("open")));
      return;
    }
    const link = e.target.closest(".sec-link");
    if (link) {
      e.preventDefault();
      jumpToSection(link.dataset.sec);
    }
  });

  elToolbar.addEventListener("click", (e) => {
    const dirBtn = e.target.closest("[data-dir]");
    if (dirBtn) {
      state.dir = dirBtn.dataset.dir;
      render();
    }
  });

  elTierSelect?.addEventListener("change", () => {
    state.tier = elTierSelect.value;
    render();
  });

  elStatusSelect?.addEventListener("change", () => {
    state.status = elStatusSelect.value;
    render();
  });

  elResetBtn.addEventListener("click", resetFilters);

  elContent.addEventListener("mouseover", (e) => {
    const rowEl = e.target.closest("[data-uid]");
    if (rowEl && rowEl.dataset.uid !== activePopUid) {
      showPopover(rowEl.dataset.uid, rowEl);
    } else if (!rowEl && activePopUid) {
      hidePopover();
    }
  });

  elContent.addEventListener("mouseleave", hidePopover);

  elContent.addEventListener("click", (e) => {
    const rowEl = e.target.closest("[data-uid]");
    if (rowEl) {
      openInspector(rowEl.dataset.uid);
      return;
    }
    const sortBtn = e.target.closest("[data-spec-sort]");
    if (sortBtn) {
      state.spectrumSort = sortBtn.dataset.specSort;
      renderSpectrumView();
      return;
    }
    const dosBtn = e.target.closest("[data-dossier-id]");
    if (dosBtn) {
      state.activeDossier = dosBtn.dataset.dossierId;
      renderDossiersView();
      return;
    }
    const jumpBtn = e.target.closest("[data-jump-sec]");
    if (jumpBtn) {
      jumpToSection(jumpBtn.dataset.jumpSec);
    }
  });

  elContent.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      const rowEl = e.target.closest("[data-uid]");
      if (rowEl) {
        e.preventDefault();
        openInspector(rowEl.dataset.uid);
      }
    }
  });

  $("inspector-close").addEventListener("click", closeInspector);
  elInspectorBackdrop.addEventListener("click", closeInspector);

  document.addEventListener("keydown", (e) => {
    if (
      e.key === "/" &&
      document.activeElement !== elSearch &&
      !e.metaKey &&
      !e.ctrlKey
    ) {
      e.preventDefault();
      elSearch.focus();
      elSearch.select();
    } else if (e.key === "Escape") {
      closeInspector();
      closeMobileRail();
      hidePopover();
      if (document.activeElement === elSearch) elSearch.blur();
    }
  });

  window.addEventListener("scroll", hidePopover, { passive: true });

  // ScrollSpy for Atlas View
  let spyTick = false;
  window.addEventListener(
    "scroll",
    () => {
      if (state.view !== "atlas" || spyTick) return;
      spyTick = true;
      requestAnimationFrame(() => {
        spyTick = false;
        const sections = elContent.querySelectorAll("section.section[data-section-id]");
        let currentId = null;
        for (const sec of sections) {
          const rect = sec.getBoundingClientRect();
          if (rect.top <= 140) currentId = sec.dataset.sectionId;
          else break;
        }
        if (currentId) {
          elDomainTree.querySelectorAll(".sec-link").forEach((l) => {
            l.classList.toggle("active", l.dataset.sec === currentId);
          });
        }
      });
    },
    { passive: true }
  );

  applyTheme();
  renderDomainTree();
  render();
})();
