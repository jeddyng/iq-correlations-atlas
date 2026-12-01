/* ==========================================================================
   IQ Correlations Atlas v5 — Interactive Monograph Engine
   Zero dependencies · Safe escaping · Viewport-clamped popovers · Forest Plot
   ========================================================================== */
(function () {
  "use strict";

  const DATA = window.ATLAS_DATA;
  if (!DATA) {
    console.error("ATLAS_DATA failed to load.");
    return;
  }

  // Build flat indexed catalog of every empirical row for fast search & Spectrum view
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
    view: "atlas", // 'atlas' | 'spectrum' | 'audit' | 'refs'
    query: "",
    dir: "all", // 'all' | 'pos' | 'neg' | 'mix'
    tier: "all", // 'all' | 'causal' | 'strong' | 'moderate' | 'contested' | 'weak' | 'debunked'
    status: "all", // 'all' | 'new' | 'corrected'
    spectrumSort: "abs", // 'abs' | 'pos' | 'neg' | 'domain'
    pinnedUid: null,
    openDomains: new Set(["cognition", "genetics", "health", "frontiers", "audit"]),
    theme: localStorage.getItem("iq-atlas-theme") || "dark",
  };

  // DOM References
  const $ = (id) => document.getElementById(id);
  const elRail = $("rail");
  const elRailBackdrop = $("rail-backdrop");
  const elDomainTree = $("domain-tree");
  const elSearch = $("search-input");
  const elSearchClear = $("search-clear");
  const elSearchKbd = $("search-kbd");
  const elContent = $("main-content");
  const elMatchCount = $("match-count");
  const elResetBtn = $("reset-filters");
  const elToolbar = $("filter-toolbar");
  const elPopover = $("popover");
  const elInspector = $("inspector");
  const elInspectorBackdrop = $("inspector-backdrop");
  const elInspectorBody = $("inspector-body");

  // Helpers
  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function highlight(text, q) {
    const safe = escapeHtml(text);
    if (!q || q.length < 2) return safe;
    const escapedQ = q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    return safe.replace(new RegExp(`(${escapedQ})`, "gi"), '<mark class="hl">$1</mark>');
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
      weak: "Weak / Prelim",
      debunked: "Debunked / Null",
    };
    return map[tier] || tier;
  }

  function dirSymbol(row) {
    if (row.tier === "debunked") return "✕";
    if (row.dir === "pos") return "+";
    if (row.dir === "neg") return "−";
    return "~";
  }

  function dirClass(row) {
    if (row.tier === "debunked") return "sign-debunked";
    return `sign-${row.dir}`;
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
    const widthStyle = row.dir === "mix" ? `${Math.max(12, Math.min(44, halfPct))}%` : `${halfPct}%`;
    return `<div class="div-bar" aria-hidden="true"><div class="div-fill ${fillClass}" style="width:${widthStyle}"></div></div>`;
  }

  // ========================================================================
  // THEME
  // ========================================================================
  function applyTheme() {
    document.documentElement.setAttribute("data-theme", state.theme);
    localStorage.setItem("iq-atlas-theme", state.theme);
    const icon = state.theme === "dark" ? "☀" : "☾";
    const label = state.theme === "dark" ? "Switch to Archival Vellum (light)" : "Switch to Obsidian Monograph (dark)";
    document.querySelectorAll(".theme-btn").forEach((b) => {
      b.textContent = icon;
      b.title = label;
      b.setAttribute("aria-label", label);
    });
  }

  // ========================================================================
  // LEFT RAIL — DOMAIN TREE & COUNTS
  // ========================================================================
  function renderDomainTree() {
    const html = DATA.domains
      .map((dom) => {
        const secs = DATA.sections.filter((s) => s.domain === dom.id);
        const isOpen = state.openDomains.has(dom.id);
        const links = secs
          .map(
            (s) =>
              `<a href="#sec-${s.id}" class="sec-link" data-sec="${s.id}">
                <span class="sec-link-num">${escapeHtml(s.num)}</span>
                <span>${escapeHtml(s.title)}</span>
              </a>`
          )
          .join("");
        return `
          <div class="domain-group ${isOpen ? "open" : ""}" data-domain="${dom.id}">
            <button type="button" class="domain-toggle" data-toggle-domain="${dom.id}">
              <span class="domain-roman">${escapeHtml(dom.num)}</span>
              <span class="domain-name">${escapeHtml(dom.short)}</span>
              <span class="domain-chevron">▸</span>
            </button>
            <div class="domain-links">${links}</div>
          </div>`;
      })
      .join("");
    elDomainTree.innerHTML = html;

    // Update rail view counts
    const cAtlas = $("cnt-atlas");
    const cSpec = $("cnt-spectrum");
    const cAudit = $("cnt-audit");
    const cRefs = $("cnt-refs");
    if (cAtlas) cAtlas.textContent = ALL_ROWS.length;
    if (cSpec) cSpec.textContent = ALL_ROWS.filter((r) => typeof r.num === "number").length;
    if (cAudit) cAudit.textContent = DATA.auditLog.length;
    if (cRefs) cRefs.textContent = DATA.meta.totalReferences;
  }

  // ========================================================================
  // VIEW 1: ATLAS MONOGRAPH VIEW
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
        let secMatchedCards = [];

        cards.forEach((card) => {
          const matchingRows = card.rows
            .map((r) => ROW_MAP.get(r._uid))
            .filter(rowMatches);
          if (matchingRows.length > 0) {
            matchedCount += matchingRows.length;
            secMatchedCards.push({ card, rows: matchingRows });
          }
        });

        // Prose / anecdote-only sections (e.g. §15 Giftedness, §16 Qualitative, §28 Zagorsky)
        const isProseOnly = cards.length === 0;
        let showProseSection = !filtering;
        if (filtering && isProseOnly && state.dir === "all" && state.tier === "all" && state.status === "all" && q) {
          const blob = JSON.stringify(sec).toLowerCase();
          showProseSection = q.toLowerCase().split(/\s+/).every((t) => blob.includes(t));
        }

        if (secMatchedCards.length === 0 && !showProseSection) return;

        // Build section HTML
        const badgeHtml = sec.badge
          ? `<span class="section-badge badge-${escapeHtml(sec.badge.tone || "gold")}">${escapeHtml(sec.badge.text)}</span>`
          : "";

        const qualHtml = sec.qualifier
          ? `<div class="qualifier">${highlight(sec.qualifier, q)}</div>`
          : "";

        const statsHtml =
          !filtering && sec.stats && sec.stats.length
            ? `<div class="stats-strip">${sec.stats
                .map(
                  (st) =>
                    `<div class="stat-cell">
                      <div class="stat-val ${escapeHtml(st.tone || "")}">${escapeHtml(st.num)}</div>
                      <div class="stat-lbl">${escapeHtml(st.label)}</div>
                    </div>`
                )
                .join("")}</div>`
            : "";

        const causalHtml =
          !filtering && sec.causalNote
            ? `<div class="causal-note">
                <h3>${escapeHtml(sec.causalNote.title)}</h3>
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
                    `<article class="anecdote-card">
                      <div class="anecdote-title">${highlight(an.title, q)}</div>
                      <p>${highlight(an.body, q)}</p>
                    </article>`
                )
                .join("")}</div>`
            : "";

        const cardsHtml =
          secMatchedCards.length > 0
            ? `<div class="cards-grid ${secMatchedCards.length === 1 ? "single-col" : ""}">${secMatchedCards
                .map(({ card, rows }) => {
                  const rowsHtml = rows
                    .map((row) => {
                      const isPinned = state.pinnedUid === row.uid;
                      const statusBadge =
                        row.status === "new"
                          ? `<span class="micro-tag status-new">New</span>`
                          : row.status === "corrected"
                          ? `<span class="micro-tag status-corrected">Fixed</span>`
                          : "";
                      const tierBadge =
                        row.tier !== "moderate"
                          ? `<span class="micro-tag tier-${row.tier}">${escapeHtml(tierLabel(row.tier))}</span>`
                          : "";
                      return `
                        <div class="finding-row ${isPinned ? "pinned" : ""}" data-uid="${row.uid}" tabindex="0" role="button" aria-label="Inspect ${escapeHtml(row.label)}">
                          <div class="row-left">
                            <div class="row-label">${highlight(row.label, q)}</div>
                            <div class="row-sub-line">
                              ${tierBadge}${statusBadge}
                              <span class="row-cite-mini">${highlight(row.cite, q)}</span>
                            </div>
                          </div>
                          <div class="row-right">
                            <span class="sign ${dirClass(row)}">${dirSymbol(row)}</span>
                            ${renderDivergingBar(row)}
                            <span class="r-val">${escapeHtml(row.r || "—")}</span>
                          </div>
                        </div>`;
                    })
                    .join("");
                  return `
                    <div class="card">
                      <div class="card-head">
                        <div class="card-title ${escapeHtml(card.accent || "")}">${escapeHtml(card.title)}</div>
                        <span class="card-count">${rows.length}</span>
                      </div>
                      ${rowsHtml}
                    </div>`;
                })
                .join("")}</div>`
            : "";

        secHtmlList.push(`
          <section class="section" id="sec-${sec.id}" data-section-id="${sec.id}" data-domain-id="${dom.id}">
            <div class="section-header">
              <span class="section-num">§${escapeHtml(sec.num)}</span>
              <h2>${highlight(sec.title, q)}</h2>
              ${badgeHtml}
            </div>
            ${qualHtml}
            ${statsHtml}
            ${causalHtml}
            ${cardsHtml}
            ${proseHtml}
            ${anecHtml}
          </section>`);
      });

      if (secHtmlList.length > 0) {
        chunks.push(`
          <div class="domain-banner" id="dom-${dom.id}">
            <span class="domain-banner-num">Part ${escapeHtml(dom.num)}</span>
            <span class="domain-banner-title">${escapeHtml(dom.title)}</span>
          </div>
          ${secHtmlList.join("")}`);
      }
    });

    if (chunks.length === 0) {
      elContent.innerHTML = `
        <div class="empty-state">
          <h3>No findings match the current filters</h3>
          <p>Try broadening your search query or clearing one of the evidence/direction filters.</p>
          <button type="button" class="action-btn" id="empty-reset">Reset all filters</button>
        </div>`;
      const btn = $("empty-reset");
      if (btn) btn.addEventListener("click", resetFilters);
    } else {
      elContent.innerHTML = chunks.join("");
    }

    elMatchCount.textContent = `${matchedCount} / ${ALL_ROWS.length} findings`;
  }

  // ========================================================================
  // VIEW 2: INTERACTIVE EFFECT-SIZE SPECTRUM (DIVERGING FOREST PLOT)
  // ========================================================================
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
    } else if (state.spectrumSort === "domain") {
      // preserve natural section order
    }

    elMatchCount.textContent = `${sorted.length} quantified findings`;

    const sortBtns = [
      { id: "abs", label: "Largest |r|" },
      { id: "pos", label: "Most Positive (+)" },
      { id: "neg", label: "Most Negative (−)" },
      { id: "domain", label: "By Domain" },
    ]
      .map(
        (b) =>
          `<button type="button" class="pill ${state.spectrumSort === b.id ? "active" : ""}" data-spec-sort="${b.id}">${b.label}</button>`
      )
      .join("");

    if (sorted.length === 0) {
      elContent.innerHTML = `
        <div class="spectrum-header">
          <div>
            <h2>Effect-Size Spectrum</h2>
            <p class="spectrum-sub">Diverging forest plot of every quantified correlation (−1.0 to +1.0).</p>
          </div>
          <div class="sort-controls">${sortBtns}</div>
        </div>
        <div class="empty-state">
          <h3>No quantified findings match these filters</h3>
          <p>Try clearing filters to explore all ${ALL_ROWS.filter((r) => typeof r.num === "number").length} plotted correlations.</p>
          <button type="button" class="action-btn" id="empty-reset">Reset all filters</button>
        </div>`;
      const btn = $("empty-reset");
      if (btn) btn.addEventListener("click", resetFilters);
      return;
    }

    const rowsHtml = sorted
      .map((row) => {
        const val = Math.max(-0.95, Math.min(0.95, row.num));
        const pct = Math.abs(val) * 50; // 0..47.5% from center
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
            <div class="spectrum-label">
              <span>${highlight(row.label, q)}</span>
              <span class="spectrum-sec">§${escapeHtml(row.secNum)} · ${escapeHtml(row.domainTitle)} · ${escapeHtml(tierLabel(row.tier))}</span>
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
            <div class="spectrum-val" style="color:${color}">${escapeHtml(row.r || (val >= 0 ? "+" + val.toFixed(2) : val.toFixed(2)))}</div>
          </div>`;
      })
      .join("");

    elContent.innerHTML = `
      <div class="spectrum-header">
        <div>
          <h2>Effect-Size Spectrum</h2>
          <p class="spectrum-sub">Every quantified correlation plotted on a unified diverging scale (−1.00 ← 0 → +1.00). Click any bar to inspect study details.</p>
        </div>
        <div class="sort-controls">${sortBtns}</div>
      </div>
      <div class="spectrum-board">
        <div class="spectrum-axis">
          <span>Correlate &amp; Section</span>
          <div class="axis-ticks">
            <span>−1.0</span><span>−.50</span><span>0</span><span>+.50</span><span>+1.0</span>
          </div>
          <span style="text-align:right">Effect Size</span>
        </div>
        ${rowsHtml}
      </div>`;
  }

  // ========================================================================
  // VIEW 3: FACT-CHECK & MYTH-BUSTER AUDIT LOG
  // ========================================================================
  function renderAuditView() {
    const q = state.query.trim().toLowerCase();
    const items = DATA.auditLog.filter((item) => {
      if (!q) return true;
      return `${item.category} ${item.v4Claim} ${item.verdict} ${item.v5Correction}`.toLowerCase().includes(q);
    });

    elMatchCount.textContent = `${items.length} audit corrections`;

    const cards = items
      .map((item) => {
        const isFixed = item.verdict.includes("FIXED") || item.verdict.includes("REBUILT") || item.verdict.includes("CORRECTED") || item.verdict.includes("CONTEXT");
        return `
          <article class="audit-card">
            <div>
              <div class="audit-meta">
                <span class="verdict-pill ${isFixed ? "fixed" : ""}">${escapeHtml(item.verdict)}</span>
                <span class="audit-cat">${escapeHtml(item.category)}</span>
              </div>
              <div class="audit-old">
                <strong>Previous v4 Claim / Error:</strong><br>
                ${highlight(item.v4Claim, state.query.trim())}
              </div>
            </div>
            <div class="audit-new">
              <strong>Verified v5 Evidence &amp; Action:</strong><br>
              ${highlight(item.v5Correction, state.query.trim())}
              <br>
              <button type="button" class="audit-jump" data-jump-sec="${escapeHtml(item.sectionId)}">View updated section in Atlas →</button>
            </div>
          </article>`;
      })
      .join("");

    elContent.innerHTML = `
      <div class="spectrum-header">
        <div>
          <h2>v4 → v5 Scientific Fact-Check &amp; Repair Log</h2>
          <p class="spectrum-sub">Every false claim, failed replication, hallucinated citation, discredited dataset, and corrupted tooltip audited and corrected in this fifth edition.</p>
        </div>
      </div>
      <div class="audit-list">${cards || '<div class="empty-state"><h3>No audit items match your search.</h3></div>'}</div>`;
  }

  // ========================================================================
  // VIEW 4: VERIFIED BIBLIOGRAPHY
  // ========================================================================
  function renderRefsView() {
    const q = state.query.trim().toLowerCase();
    let count = 0;

    const groupsHtml = DATA.references
      .map((grp) => {
        const filtered = grp.items.filter((it) => !q || it.toLowerCase().includes(q) || grp.group.toLowerCase().includes(q));
        if (!filtered.length) return "";
        count += filtered.length;
        return `
          <div class="ref-group">
            <h3>${escapeHtml(grp.group)}</h3>
            <ul class="ref-list">
              ${filtered.map((it) => `<li>${highlight(it, state.query.trim())}</li>`).join("")}
            </ul>
          </div>`;
      })
      .filter(Boolean)
      .join("");

    elMatchCount.textContent = `${count} anchor citations`;
    elContent.innerHTML = `
      <div class="spectrum-header">
        <div>
          <h2>Verified Peer-Reviewed Bibliography</h2>
          <p class="spectrum-sub">Key meta-analyses, longitudinal cohorts, GWAS, and randomized field experiments anchoring this atlas (hallucinated &amp; unvetted v4 entries removed).</p>
        </div>
      </div>
      <div class="refs-grid">${groupsHtml || '<div class="empty-state"><h3>No references match your search.</h3></div>'}</div>`;
  }

  // ========================================================================
  // MASTER RENDER
  // ========================================================================
  function render() {
    // Sync toolbar filter visibility
    const showRowFilters = state.view === "atlas" || state.view === "spectrum";
    elToolbar.style.display = showRowFilters ? "" : "none";

    // Sync view tabs in rail
    document.querySelectorAll(".rail-view-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.view === state.view);
    });

    // Sync filter pill states
    document.querySelectorAll("[data-dir]").forEach((p) => p.classList.toggle("active", p.dataset.dir === state.dir));
    document.querySelectorAll("[data-tier]").forEach((p) => p.classList.toggle("active", p.dataset.tier === state.tier));
    document.querySelectorAll("[data-status]").forEach((p) => p.classList.toggle("active", p.dataset.status === state.status));

    elResetBtn.classList.toggle("visible", hasActiveFilters());
    elSearchClear.classList.toggle("visible", state.query.length > 0);
    elSearchKbd.style.display = state.query.length > 0 ? "none" : "";

    hidePopover();

    if (state.view === "atlas") renderAtlasView();
    else if (state.view === "spectrum") renderSpectrumView();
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
  // VIEWPORT-CLAMPED FLOATING POPOVER (NEVER CLIPS!)
  // ========================================================================
  let activePopUid = null;

  function showPopover(uid, targetEl) {
    if (window.innerWidth <= 640) return;
    const row = ROW_MAP.get(uid);
    if (!row) return;
    activePopUid = uid;

    elPopover.innerHTML = `
      <div class="pop-head">
        <div class="pop-title">${escapeHtml(row.label)}</div>
        <div class="pop-r">${escapeHtml(row.r || "")}</div>
      </div>
      <div class="pop-body">${escapeHtml(row.tip)}</div>
      <div class="pop-cite">${escapeHtml(row.cite)}</div>
      <div class="pop-hint">Click row to pin &amp; copy citation</div>`;

    elPopover.classList.add("visible");

    // Measure and clamp inside viewport
    const rect = targetEl.getBoundingClientRect();
    const popRect = elPopover.getBoundingClientRect();
    const margin = 12;

    let top = rect.top - popRect.height - 10;
    if (top < margin) {
      top = rect.bottom + 10;
    }
    if (top + popRect.height > window.innerHeight - margin) {
      top = Math.max(margin, window.innerHeight - popRect.height - margin);
    }

    let left = rect.left + Math.min(40, rect.width * 0.15);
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
  }

  // ========================================================================
  // EVIDENCE INSPECTOR DRAWER (CLICK TO PIN — WORKS GREAT ON MOBILE & DESKTOP)
  // ========================================================================
  function openInspector(uid) {
    const row = ROW_MAP.get(uid);
    if (!row) return;
    state.pinnedUid = uid;
    hidePopover();

    const dirText =
      row.tier === "debunked"
        ? "Debunked / Failed Replication"
        : row.dir === "pos"
        ? "Positive association (+)"
        : row.dir === "neg"
        ? "Negative association (−)"
        : "Mixed / Nonlinear / Null (~)";

    const statusBadge =
      row.status === "new"
        ? `<span class="micro-tag status-new">New in v5</span>`
        : row.status === "corrected"
        ? `<span class="micro-tag status-corrected">Corrected from v4</span>`
        : row.status === "debunked"
        ? `<span class="micro-tag tier-debunked">Debunked in v5</span>`
        : "";

    elInspectorBody.innerHTML = `
      <div class="insp-badges">
        <span class="micro-tag tier-${row.tier}">${escapeHtml(tierLabel(row.tier))}</span>
        ${statusBadge}
        <span class="micro-tag tier-moderate">§${escapeHtml(row.secNum)} ${escapeHtml(row.domainTitle)}</span>
      </div>
      <h3 class="insp-title">${escapeHtml(row.label)}</h3>
      <div class="insp-metric-box">
        <div>
          <div class="insp-section-lbl" style="margin-bottom:2px">Direction &amp; Magnitude</div>
          <div style="font-size:0.8rem;color:var(--ink-secondary)">${escapeHtml(dirText)}</div>
        </div>
        <div class="insp-metric-val">${escapeHtml(row.r || "Qualitative")}</div>
      </div>
      <div class="insp-section-lbl">Evidence, Mechanism &amp; Nuance</div>
      <p class="insp-text">${escapeHtml(row.tip)}</p>
      <div class="insp-section-lbl">Primary Literature &amp; Dataset</div>
      <div class="insp-cite-box" id="insp-cite-text">${escapeHtml(row.cite)}</div>
      <div class="insp-actions">
        <button type="button" class="action-btn" id="copy-cite-btn">Copy citation</button>
        <button type="button" class="action-btn" id="jump-to-sec-btn">Jump to §${escapeHtml(row.secNum)} in Atlas</button>
      </div>`;

    elInspector.classList.add("open");
    elInspectorBackdrop.classList.add("open");

    $("copy-cite-btn").addEventListener("click", () => {
      const text = `${row.label} (${row.r || row.dir}): ${row.cite}`;
      navigator.clipboard?.writeText(text).then(() => {
        const b = $("copy-cite-btn");
        if (b) {
          b.textContent = "Copied ✓";
          setTimeout(() => (b.textContent = "Copy citation"), 1500);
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
  // EVENT DELEGATION & BINDINGS
  // ========================================================================
  // Search input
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

  // Theme toggles
  document.querySelectorAll(".theme-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.theme = state.theme === "dark" ? "light" : "dark";
      applyTheme();
    });
  });

  // Mobile rail toggle
  $("mobile-menu-btn")?.addEventListener("click", openMobileRail);
  elRailBackdrop.addEventListener("click", closeMobileRail);

  // Rail view switchers
  document.querySelectorAll(".rail-view-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.view = btn.dataset.view;
      closeMobileRail();
      render();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  });

  // Domain tree clicks
  elDomainTree.addEventListener("click", (e) => {
    const toggle = e.target.closest("[data-toggle-domain]");
    if (toggle) {
      const domId = toggle.dataset.toggleDomain;
      if (state.openDomains.has(domId)) state.openDomains.delete(domId);
      else state.openDomains.add(domId);
      toggle.closest(".domain-group").classList.toggle("open");
      return;
    }
    const link = e.target.closest(".sec-link");
    if (link) {
      e.preventDefault();
      jumpToSection(link.dataset.sec);
    }
  });

  // Filter toolbar clicks
  elToolbar.addEventListener("click", (e) => {
    const pill = e.target.closest(".pill");
    if (!pill) return;
    if (pill.dataset.dir) state.dir = pill.dataset.dir;
    if (pill.dataset.tier) state.tier = pill.dataset.tier;
    if (pill.dataset.status) state.status = state.status === pill.dataset.status ? "all" : pill.dataset.status;
    render();
  });

  elResetBtn.addEventListener("click", resetFilters);

  // Main content interactions (hover popover, click inspector, spectrum sort, audit jumps)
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

  // Inspector close
  $("inspector-close").addEventListener("click", closeInspector);
  elInspectorBackdrop.addEventListener("click", closeInspector);

  // Global keyboard shortcuts: '/' to focus search, 'Esc' to close drawers
  document.addEventListener("keydown", (e) => {
    if (e.key === "/" && document.activeElement !== elSearch && !e.metaKey && !e.ctrlKey) {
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

  // Hide popover on scroll so it never floats detached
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

  // ========================================================================
  // BOOTSTRAP
  // ========================================================================
  function populateMastheadLedger() {
    const m = DATA.meta;
    const set = (id, val) => {
      const el = $(id);
      if (el) el.textContent = val;
    };
    set("stat-findings", m.totalFindings);
    set("stat-sections", `${m.totalSections} / ${m.totalDomains}`);
    set("stat-updates", `+${m.totalNew} / ${m.totalCorrected}`);
    set("stat-debunked", m.totalDebunked);
  }

  applyTheme();
  populateMastheadLedger();
  renderDomainTree();
  render();
})();
