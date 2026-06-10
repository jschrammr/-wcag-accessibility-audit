/* WCAG Audit — Report screen (the core).
   Summary header · filters · fails-first accordion · AI accept/override. */

function flip(r) { return r === "fail" ? "pass" : r === "pass" ? "fail" : r; }

/* two-tone conformance ring: solid green = confirmed passes,
   soft green = AI suggestions still pending but expected to pass. */
function ConformanceRing({ confirmed, provisional, size = 92, stroke = 11, children }) {
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const cx = size / 2;
  const seg = (frac, startFrac, color, key) => frac > 0 && React.createElement("circle", {
    key, cx, cy: cx, r, fill: "none", stroke: color, strokeWidth: stroke, strokeLinecap: "round",
    strokeDasharray: c, strokeDashoffset: c * (1 - frac),
    style: { transformOrigin: cx + "px " + cx + "px", transform: "rotate(" + (-90 + startFrac * 360) + "deg)", transition: "stroke-dashoffset .6s ease" },
  });
  return React.createElement("div", { style: { position: "relative", width: size, height: size, flex: "none" } },
    React.createElement("svg", { width: size, height: size },
      React.createElement("circle", { cx, cy: cx, r, fill: "none", stroke: "var(--na-bg)", strokeWidth: stroke }),
      seg(confirmed, 0, "var(--pass)", "c"),
      seg(provisional, confirmed, "var(--pass-soft)", "p")),
    React.createElement("div", { style: { position: "absolute", inset: 0, display: "grid", placeItems: "center" } }, children));
}

/* effective status for a criterion given AI decisions */
function effStatus(c, ai) {
  if (c.method === "auto") return { status: c.result, resolved: true };
  const d = ai[c.id];
  if (!d) return { status: "ai", resolved: false, suggested: c.result };
  const status = d.decision === "accept" ? c.result : flip(c.result);
  return { status, resolved: true, suggested: c.result, decision: d };
}

function computeCounts(criteria, ai) {
  const c = { pass: 0, fail: 0, na: 0, aiPending: 0 };
  criteria.forEach((cr) => {
    const e = effStatus(cr, ai);
    if (!e.resolved) c.aiPending++;
    else c[e.status]++;
  });
  return c;
}

/* ---------------- one criterion row ---------------- */

/* Why each criterion matters — short, human framing for the description area.
   Keyed by criterion id; only populated for criteria that can fail in scope. */
const IMPORTANCE = {
  "1.1.1": "Text alternatives let people who can't see an image — screen-reader users, or anyone when an image fails to load — still get the information it carries.",
  "1.3.1": "When structure is conveyed only visually, assistive technology can't relay it. Programmatic structure lets screen readers announce tables, headings and labelled fields correctly.",
  "1.3.3": "Instructions that depend on shape, colour or position exclude people who can't perceive those cues. A clear text reference works for everyone.",
  "1.4.1": "Around 1 in 12 men have some colour-vision deficiency. Conveying meaning by colour alone hides that information from them.",
  "1.4.3": "Sufficient contrast keeps text legible for people with low vision, ageing eyes, or anyone reading in bright light.",
  "1.4.5": "Real text can be resized, recoloured and read aloud. Text baked into an image breaks for people who zoom, customise colours or use a screen reader.",
  "1.4.10": "Reflowing to a single column lets people who zoom to 400%, or use small screens, read without scrolling in two directions.",
  "1.4.11": "Controls and meaningful graphics need enough contrast so people with low vision can find form fields, buttons and focus indicators.",
  "1.4.13": "Pop-ups that vanish or can't be reached trap people who magnify the screen or need extra time to read.",
  "2.1.1": "Many people — screen-reader, switch-device and motor-impaired users — operate everything by keyboard. Mouse-only controls lock them out.",
  "2.2.1": "Time limits disadvantage people who read slowly, use assistive technology, or step away. They must be able to extend or turn them off.",
  "2.4.1": "A skip link and landmarks let keyboard and screen-reader users jump past repeated navigation instead of tabbing through it on every page.",
  "2.4.4": "Screen-reader users often browse a list of links out of context. Vague text like \u201cRead more\u201d gives them nothing to act on.",
  "2.4.7": "A visible focus indicator tells keyboard users where they are on the page. Without it, navigating becomes guesswork.",
  "2.5.3": "When a control's accessible name matches its visible label, voice-control users can activate it by speaking what they see.",
  "3.1.2": "Marking the language of a phrase lets screen readers switch pronunciation, so foreign terms are spoken correctly instead of garbled.",
  "3.3.1": "Errors described in text — not colour alone — let everyone, including screen-reader users, understand what went wrong and fix it.",
  "3.3.2": "Persistent labels and clear instructions help everyone complete forms correctly, especially people using assistive technology or with cognitive differences.",
  "3.3.3": "Suggesting a correction, not just flagging an error, helps people recover — particularly those with cognitive disabilities.",
  "3.3.4": "Legally or financially binding actions should be reversible or confirmed, protecting people from costly mistakes they can't undo.",
  "4.1.2": "Custom controls need a programmatic name, role and state so assistive technology can announce and operate them like native components.",
};

function wcagRef() { return "https://www.w3.org/WAI/WCAG21/Understanding/"; }

/* Specific, instance-level fix for each failing area — keyed by its location.
   Distinct from the criterion-level "How to fix" (which is the general guidance). */
const AREA_FIX = {
  "Cash-flow chart <img>": "Replace alt=\"chart\" with a sentence that states the trend and key figures, e.g. alt=\"Cash flow, last 6 months: rising from €4k to €11k\".",
  "Status icons in invoice table": "Give each icon a meaningful alt or aria-label (\"Paid\", \"Overdue\"), or add visually-hidden text next to it.",
  "Logo upload preview": "Set the alt to describe the uploaded logo — e.g. the company name — instead of the file name.",
  "Line-items grid": "Rebuild the grid as a real <table> with <th scope=\"col\"> headers, or add role=\"table\"/\"row\"/\"columnheader\"/\"cell\".",
  "\"Due date\" field": "Add <label for=\"due-date\">Due date</label> bound to the input, or an aria-label if the label must stay visually hidden.",
  "Send-help text": "Reword to name the control: \"Select the Send invoice button\" instead of \"the green button on the right\".",
  "Invoice status column": "Add a text label (\"Paid\" / \"Overdue\") or a distinct icon shape beside the coloured dot so colour isn't the only cue.",
  "Input placeholder text": "Darken the placeholder from #A9B0B3 to at least #6A7174 on white to reach the 4.5:1 minimum.",
  "\"Filter\" secondary button": "Darken the #8C9498 label (or the #EEF4F0 background) until the pair reaches at least 4.5:1.",
  "Helper text under fields": "Darken the helper text from #9AA0A3 to around #6A7174 so it clears 4.5:1 on white.",
  "Promo banner headline": "Rebuild the headline and price as live HTML text styled with CSS; keep the image for decoration only.",
  "Line-items table": "Remove the fixed 920px min-width and let the table stack into cards or wrap to a single column at 320px.",
  "Text input border": "Change the border from #E2E6E8 to at least #8E9598 (≈ 3:1 on white) so the field boundary is perceivable.",
  "KPI card tooltips": "Keep the tooltip visible while hovered, dismissable with Escape, and persistent until the trigger loses hover/focus.",
  "Date-picker widget": "Add tabindex=\"0\", a role and Enter/Space keydown handling — or rebuild it from a native control — so it works by keyboard.",
  "\"Add line\" button": "Use a real <button>, or add tabindex + role=\"button\" + key handling, so it can be focused and activated by keyboard.",
  "Session timeout": "Show a \"Stay signed in\" prompt at least 20 seconds before logout, and let users extend or lengthen the limit.",
  "Document start": "Add a visible-on-focus \"Skip to main content\" link as the first focusable element, and wrap regions in <main>/<nav> landmarks.",
  "Report cards": "Rewrite each link to name its destination (\"Read the Q2 VAT report\"), or add visually-hidden context to the \"Read more\" text.",
  "Global stylesheet": "Replace *:focus { outline: none } with a visible focus style — e.g. outline: 2px solid with an offset — on every focusable element.",
  "\"Send invoice\" button": "Remove the aria-label=\"submit\" (or change it to include \"Send invoice\") so the accessible name matches the visible label.",
  "Norwegian field labels": "Wrap each Norwegian term in <span lang=\"nb\">…</span> so screen readers pronounce it correctly.",
  "Email field validation": "Add a text error beside the field, link it with aria-describedby, and announce it through an aria-live region.",
  "Fields using placeholder-as-label": "Add a persistent visible <label> to each of the 3 fields instead of relying on placeholder text.",
  "VAT number field": "State the required format as instructional text (e.g. NO999999999MVA) associated via aria-describedby.",
  "VAT number error": "Change \"Invalid value\" to a suggestion, e.g. \"VAT number should look like NO999999999MVA\".",
  "\"Send invoice\" action": "Add a review/confirm step before sending, or let the send be undone within a short window.",
  "Notification toggles": "Add role=\"switch\" and aria-checked to each toggle (or use a native checkbox) and keep the state updated.",
  "Period tabs": "Add role=\"tablist\"/\"tab\" with aria-selected, or use a native control, so the tabs expose their role and state.",
};

/* one collapsible failure instance inside the "Where it failed" area */
function FailureItem({ ar }) {
  const [open, setOpen] = React.useState(false);
  const afix = AREA_FIX[ar.loc];
  return React.createElement("div", { className: "fail-item" + (open ? " open" : "") },
    React.createElement("button", { className: "fail-head", onClick: () => setOpen((o) => !o), "aria-expanded": open },
      React.createElement(window.Icon, { name: "chevron", size: 16, className: "fi-chev" }),
      React.createElement("span", { className: "fi-loc" }, ar.loc)),
    open && React.createElement("div", { className: "fail-body" },
      ar.detail && React.createElement("p", { className: "fi-detail" }, ar.detail),
      ar.shot && React.createElement(window.ScreenshotMock, { shot: ar.shot, url: ar.shot.url }),
      afix && React.createElement("div", { className: "fi-fix" },
        React.createElement("div", { className: "fi-fix-h" }, React.createElement(window.Icon, { name: "check", size: 12, stroke: 3 }), "Suggested fix"),
        React.createElement("p", null, afix))));
}

function CriterionRow({ c, ai, setAi, openJira, open, toggle }) {
  const e = effStatus(c, ai);
  const [overriding, setOverriding] = React.useState(false);
  const [comment, setComment] = React.useState("");

  const pending = c.method === "ai" && !e.resolved;
  const showWhy = (e.status === "fail") || (!e.resolved && c.result === "fail") || (!e.resolved && c.result === "pass" && c.why);
  const isFail = e.status === "fail";
  const flagCls = !e.resolved ? "flagged-ai" : isFail ? "flagged" : "flagged-pass";
  const distinctPages = [...new Set((c.areas || []).map((a) => a.page))];

  const badge = !e.resolved
    ? React.createElement(window.Badge, { status: "ai" })
    : React.createElement(window.Badge, { status: e.status });

  function decide(decision) {
    if (decision === "override") { setOverriding(true); return; }
    setAi(c.id, { decision: "accept", comment: "", at: Date.now() });
  }
  function confirmOverride() {
    if (!comment.trim()) return;
    setAi(c.id, { decision: "override", comment: comment.trim(), at: Date.now() });
    setOverriding(false);
  }

  return React.createElement("div", { className: "crit " + (open ? "open " : "") + flagCls + (pending ? " pending" : ""), id: "c-" + c.id },
    React.createElement("button", { className: "row-head", onClick: toggle, "aria-expanded": open },
      React.createElement("span", { className: "stwrap" + (pending ? " pulse" : "") }, React.createElement(window.StatusMark, { status: e.status, size: 22, hint: c.result })),
      React.createElement("span", { className: "cid" }, c.id),
      React.createElement("span", null,
        React.createElement("span", { className: "cname" }, c.name),
        React.createElement("span", { style: { fontSize: 12.5, color: "var(--ink-3)", marginLeft: 9 } }, c.principle)),
      React.createElement("span", { className: "cmeta" },
        React.createElement("span", { className: "m-pages" },
          distinctPages.length > 0 && React.createElement("span", { className: "pgcount", title: "Affected pages: " + distinctPages.join(", ") },
            React.createElement(window.Icon, { name: "globe", size: 12 }), distinctPages.length + (distinctPages.length === 1 ? " page" : " pages"))),
        React.createElement("span", { className: "m-status" }, pending
          ? React.createElement("span", { className: "badge ai pending-pill", title: "Awaiting your review" }, "Needs review")
          : badge),
        React.createElement("span", { className: "badge lvl m-lvl", title: "WCAG level " + c.level }, c.level),
        React.createElement(window.Icon, { name: "chevron", size: 18, className: "chev" }))),

    open && React.createElement("div", { className: "row-body" },

      /* 1 — WCAG criteria description */
      React.createElement("div", { className: "rb-area" },
        React.createElement("div", { className: "rb-head" },
          React.createElement("span", { className: "rb-title" }, "WCAG criteria description")),
        React.createElement("p", { className: "desc" }, c.desc),
        IMPORTANCE[c.id] && React.createElement("p", { className: "desc why-it" },
          React.createElement("b", null, "Why it matters — "), IMPORTANCE[c.id]),
        React.createElement("a", { className: "btn btn-ghost btn-sm", href: wcagRef(), target: "_blank", rel: "noopener", style: { marginTop: 16 } },
          "WCAG reference", React.createElement(window.Icon, { name: "ext", size: 13 }))),

      /* 2 — Where it failed */
      (isFail || (!e.resolved && c.result === "fail")) && c.areas && c.areas.length > 0 && React.createElement("div", { className: "rb-area" },
        React.createElement("div", { className: "rb-head" },
          React.createElement("span", { className: "rb-title" }, "Where it failed"),
          React.createElement("span", { className: "rb-aside" },
            React.createElement("b", null, distinctPages.length), distinctPages.length > 1 ? " pages" : " page",
            React.createElement("span", { className: "rb-dot" }),
            React.createElement("b", null, c.areas.length), c.areas.length > 1 ? " instances" : " instance")),
        c.why && React.createElement("p", { className: "desc", style: { marginTop: 0 } }, c.why),
        distinctPages.map((p) => {
          const items = (c.areas || []).filter((a) => a.page === p);
          return React.createElement("div", { className: "fail-page", key: p },
            React.createElement("div", { className: "fail-page-head" },
              React.createElement(window.Icon, { name: "globe", size: 14 }),
              React.createElement("span", { className: "fp-name" }, p),
              React.createElement("span", { className: "fp-count" }, items.length + " failure" + (items.length > 1 ? "s" : ""))),
            items.map((ar, i) => React.createElement(FailureItem, { key: i, ar })));
        })),

      /* 3 — How to fix */
      c.fix && React.createElement("div", { className: "rb-area" },
        React.createElement("div", { className: "rb-head" },
          React.createElement("span", { className: "rb-title" }, e.status === "na" ? "Note" : "How to fix"),
          e.status !== "na" && React.createElement("button", { className: "copy-ic", title: "Copy fix", "aria-label": "Copy fix",
            onClick: () => { navigator.clipboard && navigator.clipboard.writeText(c.id + " " + c.name + " — " + c.fix); } },
            React.createElement(window.Icon, { name: "copy", size: 14 }), "Copy")),
        React.createElement("div", { className: "fix", style: e.status === "na" ? { background: "var(--na-bg)", borderColor: "var(--na-line)" } : null },
          React.createElement("p", null, c.fix)),
        (isFail || (!e.resolved && c.result === "fail")) && !(c.method === "ai" && !e.resolved) && React.createElement("div", { className: "fix-actions" },
          React.createElement("button", { className: "btn btn-subtle btn-sm", onClick: () => openJira(c) }, React.createElement(window.Icon, { name: "jira", size: 15 }), "Create Jira ticket"))),

      /* 4 — Your review (AI suggestions only) */
      c.method === "ai" && React.createElement("div", { className: "rb-area" },
        React.createElement("div", { className: "rb-head" },
          React.createElement("span", { className: "rb-title" }, "Your review")),

        !e.resolved && React.createElement("div", { className: "ai-decide" },
          React.createElement("div", { className: "ad-head" },
            React.createElement(window.Icon, { name: "spark", size: 17, style: { color: "var(--ai)" } }),
            React.createElement("span", { className: "t" }, "AI suggests this criterion ", React.createElement("b", { style: { color: c.result === "fail" ? "var(--fail)" : "var(--pass)" } }, c.result === "fail" ? "fails" : "passes"))),
          React.createElement("p", { className: "ad-sub" }, "This needs your judgement. Accept the suggestion, or override it with a comment explaining your decision."),
          !overriding
            ? React.createElement("div", { className: "ad-btns" },
                React.createElement("button", { className: "btn btn-accept", onClick: () => decide("accept") }, React.createElement(window.Icon, { name: "check", size: 16, stroke: 3 }), "Accept"),
                React.createElement("button", { className: "btn btn-override", onClick: () => decide("override") }, React.createElement(window.Icon, { name: "pencil", size: 15 }), "Override"),
                (isFail || c.result === "fail") && React.createElement("button", { className: "btn btn-subtle btn-sm", style: { marginLeft: "auto" }, onClick: () => openJira(c) }, React.createElement(window.Icon, { name: "jira", size: 15 }), "Create Jira ticket"))
            : React.createElement("div", { className: "ai-comment" },
                React.createElement("label", { htmlFor: "cmt-" + c.id, style: { fontSize: 13, fontWeight: 600, display: "block", marginBottom: 6 } }, "Comment ", React.createElement("span", { style: { color: "var(--fail)" } }, "(required)")),
                React.createElement("textarea", { id: "cmt-" + c.id, className: "input", placeholder: "Explain why you're overriding the AI suggestion…", value: comment, onChange: (ev) => setComment(ev.target.value), autoFocus: true }),
                React.createElement("div", { style: { display: "flex", gap: 9, marginTop: 10 } },
                  React.createElement("button", { className: "btn btn-primary btn-sm", disabled: !comment.trim(), onClick: confirmOverride }, c.result === "fail" ? "Save as pass" : "Save as fail"),
                  React.createElement("button", { className: "btn btn-ghost btn-sm", onClick: () => { setOverriding(false); setComment(""); } }, "Cancel")))),

        e.resolved && React.createElement("div", { className: "ai-resolved" },
          e.decision.decision === "accept"
            ? React.createElement("span", { className: "pill accepted" }, React.createElement(window.Icon, { name: "check", size: 13, stroke: 3 }), "AI suggestion accepted")
            : React.createElement("span", { className: "pill overridden" }, React.createElement(window.Icon, { name: "pencil", size: 12 }), "Overridden to " + e.status),
          React.createElement("button", { className: "btn btn-ghost btn-sm", onClick: () => { setAi(c.id, null); setComment(""); setOverriding(false); } }, "Change decision")),

        e.resolved && e.decision.decision === "override" && e.decision.comment &&
          React.createElement("div", { className: "ai-comment" },
            React.createElement("div", { style: { fontSize: 12, fontWeight: 700, color: "var(--ink-3)", letterSpacing: ".06em", textTransform: "uppercase" } }, "Your comment"),
            React.createElement("div", { className: "cmt-shown" }, e.decision.comment)))));
}

/* ---------------- report screen ---------------- */
function Report({ audit, criteria, ai, setAi, openModal, go }) {
  const [filter, setFilter] = React.useState("all");
  const [sort, setSort] = React.useState("ai");
  const [q, setQ] = React.useState("");
  const [openIds, setOpenIds] = React.useState({});
  const counts = computeCounts(criteria, ai);
  const aiExpectedPass = criteria.filter((c) => { const e = effStatus(c, ai); return !e.resolved && c.result === "pass"; }).length;
  const applicable = counts.pass + counts.fail + counts.aiPending; // everything except N/A
  const confirmedFrac = applicable ? counts.pass / applicable : 0;
  const provisionalFrac = applicable ? aiExpectedPass / applicable : 0;
  const expectedPct = Math.round((confirmedFrac + provisionalFrac) * 100);
  const allResolved = counts.aiPending === 0;

  const filters = [
    { id: "all", label: "All", n: criteria.length },
    { id: "fail", label: "Failed", n: counts.fail },
    { id: "ai", label: "AI to review", n: counts.aiPending },
    { id: "pass", label: "Passed", n: counts.pass },
    { id: "na", label: "Not applicable", n: counts.na },
  ];

  // sort: status-key for each criterion, then a per-mode ordering
  const skey = (c) => { const e = effStatus(c, ai); return e.resolved ? e.status : "aip"; };
  const ORDERS = {
    ai:   { aip: 0, fail: 1, pass: 2, na: 3 },
    fail: { fail: 0, aip: 1, pass: 2, na: 3 },
    pass: { pass: 0, fail: 1, aip: 2, na: 3 },
    num:  { aip: 0, fail: 0, pass: 0, na: 0 },
  };
  const ord = ORDERS[sort];
  const byNum = (a, b) => a.id.localeCompare(b.id, undefined, { numeric: true });
  let shown = criteria.slice().sort((a, b) => (ord[skey(a)] - ord[skey(b)]) || byNum(a, b));
  shown = shown.filter((c) => {
    const e = effStatus(c, ai);
    if (filter !== "all") {
      if (filter === "ai") { if (c.method !== "ai") return false; }
      else if ((e.resolved ? e.status : "ai") !== filter) return false;
    }
    if (q) { const s = (c.id + " " + c.name + " " + c.principle).toLowerCase(); if (!s.includes(q.toLowerCase())) return false; }
    return true;
  });

  const toggle = (id) => setOpenIds((o) => ({ ...o, [id]: !o[id] }));
  const expandAll = () => setOpenIds(Object.fromEntries(shown.map((c) => [c.id, true])));
  const collapseAll = () => setOpenIds({});

  return React.createElement("main", { className: "page page-wide" },
    React.createElement("button", { className: "btn btn-ghost btn-sm", onClick: () => go("dashboard"), style: { marginBottom: 14 } },
      React.createElement(window.Icon, { name: "back", size: 15 }), "All audits"),

    /* summary */
    React.createElement("div", { className: "summary" },
      React.createElement("div", { className: "card sum-main" },
        React.createElement("div", { className: "eyebrow" }, "Accessibility report"),
        React.createElement("div", { className: "product" }, audit.product),
        React.createElement("div", { className: "sum-meta" },
          React.createElement("span", { className: "mi" }, React.createElement(window.Icon, { name: "shield", size: 15 }), audit.standard),
          React.createElement("span", { className: "mi" }, React.createElement(window.Icon, { name: "calendar", size: 15 }), window.fmtDate(audit.date)),
          React.createElement("span", { className: "mi" }, React.createElement(window.Icon, { name: "globe", size: 15 }), (audit.urls ? audit.urls.length : audit.scope) + " pages scanned"),
          React.createElement("span", { className: "mi" }, React.createElement(window.Icon, { name: "users", size: 15 }), "Owner: " + (audit.owner || "You"))),
        React.createElement("div", { className: "stat-grid" },
          [["pass", counts.pass, "Passed"], ["fail", counts.fail, "Failed"], ["ai", counts.aiPending, "AI to review"], ["na", counts.na, "N/A"]].map(([st, v, l]) =>
            React.createElement("div", { className: "st", key: st },
              React.createElement("div", { className: "v", style: { color: v ? "var(--" + st + ")" : "var(--ink-3)" } }, v),
              React.createElement("div", { className: "l" }, React.createElement("span", { className: "statusdot", style: { background: "var(--" + st + ")" } }), l))))),

      React.createElement("div", { className: "card sum-side" },
        React.createElement("div", { className: "ring-wrap" },
          React.createElement(ConformanceRing, { confirmed: confirmedFrac, provisional: provisionalFrac, size: 96, stroke: 11 },
            React.createElement("span", { style: { fontWeight: 800, fontSize: 22, letterSpacing: "-0.02em" } }, expectedPct + "%")),
          React.createElement("div", null,
            React.createElement("div", { style: { fontWeight: 700, fontSize: 16 } }, "Conformance"),
            React.createElement("div", { style: { fontSize: 13, color: "var(--ink-2)", lineHeight: 1.45, marginTop: 2 } }, (counts.pass + aiExpectedPass) + " of " + applicable + " criteria pass" + (aiExpectedPass > 0 ? " or are expected to" : "")))),
        React.createElement("div", { className: "conf-legend" },
          React.createElement("span", { className: "lg" }, React.createElement("span", { className: "sw", style: { background: "var(--pass)" } }), "Passing\u00a0", React.createElement("b", null, counts.pass)),
          aiExpectedPass > 0 && React.createElement("span", { className: "lg" }, React.createElement("span", { className: "sw", style: { background: "var(--pass-soft)" } }), "AI expected to pass\u00a0", React.createElement("b", null, aiExpectedPass))),
        React.createElement("div", { className: "conf-note" }, allResolved
          ? React.createElement(React.Fragment, null, React.createElement(window.Icon, { name: "check", size: 14, stroke: 3, style: { color: "var(--pass)" } }), "All AI suggestions reviewed — ready to export")
          : React.createElement(React.Fragment, null, React.createElement(window.Icon, { name: "spark", size: 14, style: { color: "var(--ai)" } }), counts.aiPending + " AI suggestion" + (counts.aiPending > 1 ? "s" : "") + " still to review")))),

    /* toolbar */
    React.createElement("div", { className: "report-toolbar" },
      React.createElement("div", { className: "inner" },
        React.createElement(window.Icon, { name: "filter", size: 16, style: { color: "var(--ink-3)" } }),
        filters.map((f) => React.createElement("button", { key: f.id, className: "fchip" + (filter === f.id ? " on" : ""), onClick: () => setFilter(f.id), "aria-pressed": filter === f.id },
          f.id === "fail" && React.createElement("span", { className: "statusdot", style: { background: "var(--fail)" } }),
          f.id === "ai" && React.createElement(window.Icon, { name: "spark", size: 12, stroke: 2.5, style: { color: filter === f.id ? "#fff" : "var(--ai)" } }),
          f.id === "pass" && React.createElement("span", { className: "statusdot", style: { background: "var(--pass)" } }),
          f.id === "na" && React.createElement("span", { className: "statusdot", style: { background: "var(--na)" } }),
          f.label, React.createElement("span", { className: "n" }, f.n)),
        ),
        React.createElement("span", { className: "grow" }),
        React.createElement("label", { className: "sortwrap" },
          React.createElement("span", { className: "sortlab" }, "Sort"),
          React.createElement("select", { className: "sortsel", value: sort, onChange: (e) => setSort(e.target.value), "aria-label": "Sort criteria" },
            React.createElement("option", { value: "ai" }, "AI suggestions first"),
            React.createElement("option", { value: "fail" }, "Failures first"),
            React.createElement("option", { value: "pass" }, "Passes first"),
            React.createElement("option", { value: "num" }, "Numerical order"))),
        React.createElement("button", { className: "btn btn-ghost btn-sm", onClick: openIds && Object.values(openIds).some(Boolean) ? collapseAll : expandAll },
          Object.values(openIds).some(Boolean) ? "Collapse all" : "Expand all"),
        React.createElement("button", { className: "btn btn-subtle btn-sm", onClick: () => openModal("share") }, React.createElement(window.Icon, { name: "share", size: 15 }), "Share"),
        React.createElement("span", { className: "tip-wrap" + (allResolved ? "" : " tip-on"), tabIndex: allResolved ? -1 : 0 },
          React.createElement("button", { className: "btn btn-primary btn-sm", onClick: () => openModal("export"), disabled: !allResolved, "aria-disabled": !allResolved },
            React.createElement(window.Icon, { name: "download", size: 15 }), "Export"),
          !allResolved && React.createElement("span", { className: "tip", role: "tooltip" },
            "Export is available once every AI suggestion has been reviewed. " + counts.aiPending + " suggestion" + (counts.aiPending > 1 ? "s are" : " is") + " still pending.")))),

    /* list */
    React.createElement("div", { className: "crit-list", style: { marginTop: 14 } },
      shown.length === 0
        ? React.createElement("div", { className: "card", style: { padding: 36, textAlign: "center", color: "var(--ink-2)" } }, "Nothing matches this filter.")
        : shown.map((c) => React.createElement(CriterionRow, { key: c.id, c, ai, setAi, openJira: (cr) => openModal("jira", cr), open: !!openIds[c.id], toggle: () => toggle(c.id) }))));
}

window.Report = Report;
window.effStatus = effStatus;
window.computeCounts = computeCounts;
