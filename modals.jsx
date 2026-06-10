/* WCAG Audit — Export · Jira · Share modals */

const LS_JIRA = "wcag_jira_connected";

function ExportModal({ audit, criteria, ai, onClose, onToast, switchTo }) {
  const counts = window.computeCounts(criteria, ai);
  const pending = counts.aiPending;
  const opts = [
    { id: "sheets", icon: "sheet", title: "Google Sheets", desc: "One row per criterion with status, level, areas and fixes. Opens in your Visma Google Workspace.", cta: "Export" },
    { id: "ai", icon: "spark", title: "AI-friendly format", desc: "Structured Markdown + JSON optimised for pasting into an LLM to draft fixes or summaries.", cta: "Preview" },
    { id: "pdf", icon: "doc", title: "PDF report", desc: "Formatted, dated report for stakeholders and compliance records.", cta: "Download" },
    { id: "jira", icon: "jira", title: "Jira tickets", desc: counts.fail + " failed criteria → create issues in your connected project, or export a CSV.", cta: "Open" },
  ];
  const [preview, setPreview] = React.useState(null);

  function run(id) {
    if (id === "jira") { switchTo("jira"); return; }
    if (id === "ai") { setPreview(buildAiExport(audit, criteria, ai)); return; }
    if (id === "sheets") { onClose(); onToast("Exported to Google Sheets — opening in a new tab"); return; }
    if (id === "pdf") { onClose(); onToast("Generating PDF report…"); return; }
  }

  if (preview) {
    return React.createElement(window.Modal, { title: "AI-friendly export", sub: "Copy this into your assistant to draft fixes or a summary.", wide: true, onClose,
      footer: React.createElement(React.Fragment, null,
        React.createElement("button", { className: "btn btn-ghost", onClick: () => setPreview(null) }, "Back"),
        React.createElement("button", { className: "btn btn-primary", onClick: () => { navigator.clipboard && navigator.clipboard.writeText(preview); onToast("Copied to clipboard"); } }, React.createElement(window.Icon, { name: "copy", size: 15 }), "Copy")) },
      React.createElement("pre", { style: { background: "var(--canvas)", border: "1px solid var(--line)", borderRadius: 10, padding: 14, fontSize: 12, lineHeight: 1.5, maxHeight: 360, overflow: "auto", whiteSpace: "pre-wrap", fontFamily: "var(--font-mono, monospace)", color: "var(--ink)" } }, preview));
  }

  return React.createElement(window.Modal, { title: "Export report", sub: audit.product + " · " + audit.standard, onClose },
    pending > 0 && React.createElement("div", { className: "banner warn", style: { marginTop: 0, marginBottom: 16 } },
      React.createElement(window.Icon, { name: "alert", size: 17, style: { color: "var(--ai)" } }),
      React.createElement("span", null, pending + " AI suggestion" + (pending > 1 ? "s are" : " is") + " still unreviewed — exports will mark " + (pending > 1 ? "them" : "it") + " as pending.")),
    opts.map((o) => React.createElement("div", { className: "opt-row", key: o.id },
      React.createElement("span", { className: "oicon", style: o.id === "ai" ? { background: "var(--ai-bg)", color: "var(--ai)" } : o.id === "jira" ? { background: "#EAF0FB", color: "#2A6FDB" } : o.id === "sheets" ? { background: "var(--pass-bg)", color: "var(--pass)" } : null },
        React.createElement(window.Icon, { name: o.icon, size: 20 })),
      React.createElement("span", { className: "otext" },
        React.createElement("span", { className: "ot" }, o.title),
        React.createElement("span", { className: "od" }, o.desc)),
      React.createElement("button", { className: "btn btn-subtle btn-sm", onClick: () => run(o.id) }, o.cta))));
}

function buildAiExport(audit, criteria, ai) {
  const lines = [];
  lines.push("# Accessibility audit — " + audit.product);
  lines.push("Standard: " + audit.standard + "  |  Date: " + audit.date);
  const cn = window.computeCounts(criteria, ai);
  lines.push("Summary: " + cn.pass + " pass, " + cn.fail + " fail, " + cn.aiPending + " AI-pending, " + cn.na + " N/A");
  lines.push("");
  criteria.forEach((c) => {
    const e = window.effStatus(c, ai);
    const st = e.resolved ? e.status : "ai-pending";
    if (st === "pass" || st === "na") return;
    lines.push("## " + c.id + " " + c.name + "  [" + st.toUpperCase() + ", Level " + c.level + ", " + c.principle + "]");
    lines.push("Criterion: " + c.desc);
    if (c.why) lines.push("Issue: " + c.why);
    if (c.areas && c.areas.length) c.areas.forEach((a) => lines.push("  - [" + a.page + "] " + a.loc + " — " + a.detail));
    lines.push("Fix: " + c.fix);
    if (e.decision && e.decision.decision === "override") lines.push("Reviewer override: " + e.decision.comment);
    lines.push("");
  });
  return lines.join("\n");
}

function JiraModal({ audit, criterion, criteria, ai, onClose, onToast }) {
  const [connected, setConnected] = React.useState(() => localStorage.getItem(LS_JIRA) === "1");
  const [connecting, setConnecting] = React.useState(false);
  const [project, setProject] = React.useState("VISA");
  const fails = criteria.filter((c) => { const e = window.effStatus(c, ai); return (e.resolved ? e.status : c.result) === "fail"; });
  const [summary, setSummary] = React.useState(criterion ? "[a11y] " + criterion.id + " " + criterion.name : "");
  const single = !!criterion;

  function connect() {
    setConnecting(true);
    setTimeout(() => { localStorage.setItem(LS_JIRA, "1"); setConnected(true); setConnecting(false); }, 1100);
  }

  if (!connected) {
    return React.createElement(window.Modal, { title: "Connect to Jira", sub: "Create tickets straight from your audit. Connect your Visma Atlassian workspace once.", onClose },
      React.createElement("div", { style: { display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", padding: "12px 8px 4px" } },
        React.createElement("span", { style: { width: 56, height: 56, borderRadius: 14, background: "#EAF0FB", color: "#2A6FDB", display: "grid", placeItems: "center", marginBottom: 16 } }, React.createElement(window.Icon, { name: "jira", size: 28 })),
        React.createElement("p", { style: { fontSize: 14.5, color: "var(--ink-2)", lineHeight: 1.55, maxWidth: "44ch", margin: "0 0 18px" } },
          "You'll be redirected to Atlassian to authorise access. Tickets are created in the project you choose — this tool never reads or writes your product code."),
        React.createElement("button", { className: "btn btn-primary btn-lg", disabled: connecting, onClick: connect },
          connecting ? "Connecting…" : React.createElement(React.Fragment, null, React.createElement(window.Icon, { name: "link", size: 17 }), "Connect Atlassian workspace")),
        React.createElement("div", { style: { marginTop: 16, fontSize: 13, color: "var(--ink-3)" } }, "or ",
          React.createElement("button", { className: "btn btn-ghost btn-sm", onClick: () => { onClose(); onToast("Jira CSV downloaded — import via Jira › Filters › Import"); } }, "export a Jira-importable CSV"))));
  }

  return React.createElement(window.Modal, { title: single ? "Create Jira ticket" : "Create Jira tickets", sub: React.createElement("span", { style: { display: "inline-flex", alignItems: "center", gap: 6 } }, React.createElement("span", { style: { width: 7, height: 7, borderRadius: 999, background: "var(--pass)", display: "inline-block" } }), "Connected to Visma Atlassian"), onClose,
    footer: React.createElement(React.Fragment, null,
      React.createElement("button", { className: "btn btn-ghost", onClick: onClose }, "Cancel"),
      React.createElement("button", { className: "btn btn-primary", onClick: () => { onClose(); onToast(single ? "Created " + project + "-481 in Jira" : "Created " + fails.length + " issues in " + project); } },
        React.createElement(window.Icon, { name: "jira", size: 15 }), single ? "Create issue" : "Create " + fails.length + " issues")) },
    React.createElement("div", { className: "field", style: { marginBottom: 16 } },
      React.createElement("label", null, "Project"),
      React.createElement("select", { className: "input", value: project, onChange: (e) => setProject(e.target.value) },
        React.createElement("option", { value: "VISA" }, "eAccounting (VISA)"),
        React.createElement("option", { value: "A11Y" }, "Accessibility backlog (A11Y)"),
        React.createElement("option", { value: "WEB" }, "Web platform (WEB)"))),
    single
      ? React.createElement("div", null,
          React.createElement("div", { className: "field", style: { marginBottom: 14 } },
            React.createElement("label", null, "Summary"),
            React.createElement("input", { className: "input", value: summary, onChange: (e) => setSummary(e.target.value) })),
          React.createElement("div", { className: "field" },
            React.createElement("label", null, "Description"),
            React.createElement("textarea", { className: "input", style: { minHeight: 140 }, defaultValue: jiraDesc(criterion) })),
          React.createElement("div", { style: { display: "flex", gap: 8, marginTop: 12, flexWrap: "wrap" } },
            React.createElement("span", { className: "badge fail" }, React.createElement("span", { className: "dot", style: { background: "currentColor" } }), "Bug"),
            React.createElement("span", { className: "badge lvl" }, "Label: accessibility"),
            React.createElement("span", { className: "badge lvl" }, "Label: wcag-" + criterion.id)))
      : React.createElement("div", null,
          React.createElement("p", { style: { fontSize: 14, color: "var(--ink-2)", margin: "0 0 12px" } }, "One bug will be created for each failed criterion, pre-filled with the issue, affected areas and recommended fix."),
          React.createElement("div", { style: { display: "flex", flexDirection: "column", gap: 8, maxHeight: 280, overflow: "auto" } },
            fails.map((c) => React.createElement("div", { key: c.id, style: { display: "flex", gap: 10, alignItems: "center", padding: "9px 12px", border: "1px solid var(--line)", borderRadius: 9 } },
              React.createElement("span", { className: "statusdot", style: { background: "var(--fail)" } }),
              React.createElement("span", { style: { fontSize: 13, fontWeight: 700, color: "var(--ink-3)", minWidth: 42 } }, c.id),
              React.createElement("span", { style: { fontSize: 13.5, fontWeight: 600 } }, c.name),
              React.createElement("span", { style: { marginLeft: "auto", fontSize: 12, color: "var(--ink-3)" } }, "Level " + c.level))))));
}

function jiraDesc(c) {
  let s = "WCAG " + c.id + " — " + c.name + " (Level " + c.level + ", " + c.principle + ")\n\n";
  s += "Issue:\n" + c.why + "\n\n";
  if (c.areas && c.areas.length) { s += "Affected areas:\n"; c.areas.forEach((a) => { s += "• [" + a.page + "] " + a.loc + " — " + a.detail + "\n"; }); s += "\n"; }
  s += "Recommended fix:\n" + c.fix;
  return s;
}

function ShareModal({ audit, onClose, onToast }) {
  const [members, setMembers] = React.useState((audit.shared || []).map((n) => ({ name: n, role: typeof n === "string" ? "Viewer" : n.role })));
  const [val, setVal] = React.useState("");
  function add() {
    const v = val.trim(); if (!v) return;
    setMembers((m) => [...m, { name: v, role: "Viewer" }]); setVal("");
    onToast("Invited " + v + " — it'll appear in their “Shared with me”");
  }
  return React.createElement(window.Modal, { title: "Share report", sub: "Share with anyone at Visma. They'll find it under “Shared with me” on their dashboard.", onClose,
    footer: React.createElement(React.Fragment, null,
      React.createElement("button", { className: "btn btn-ghost", onClick: () => { navigator.clipboard && navigator.clipboard.writeText("https://a11y.visma.com/audit/" + audit.id); onToast("Link copied"); } }, React.createElement(window.Icon, { name: "link", size: 15 }), "Copy link"),
      React.createElement("button", { className: "btn btn-primary", onClick: onClose }, "Done")) },
    React.createElement("div", { style: { display: "flex", gap: 9, marginBottom: 8 } },
      React.createElement("input", { className: "input", placeholder: "Name or visma.com email…", value: val, onChange: (e) => setVal(e.target.value), onKeyDown: (e) => { if (e.key === "Enter") add(); }, "aria-label": "Invite by name or email" }),
      React.createElement("button", { className: "btn btn-accent", onClick: add }, "Invite")),
    React.createElement("div", { style: { fontSize: 12.5, color: "var(--ink-3)", marginBottom: 6 } }, "Only people with a @visma.com account can be added."),
    React.createElement("div", { style: { marginTop: 8, borderTop: "1px solid var(--line)", paddingTop: 6 } },
      React.createElement("div", { className: "member" },
        React.createElement("span", { className: "mav", style: { background: "var(--ink)", color: "#fff" } }, "EL"),
        React.createElement("span", { style: { flex: 1 } }, React.createElement("div", { className: "mn" }, "Erik Lund ", React.createElement("span", { style: { fontWeight: 400, color: "var(--ink-3)" } }, "(you)")), React.createElement("div", { className: "mr" }, "erik.lund@visma.com")),
        React.createElement("span", { className: "badge lvl" }, "Owner")),
      members.map((m, i) => {
        const name = typeof m === "string" ? m : m.name;
        const init = name.split(" ").map((w) => w[0]).slice(0, 2).join("").toUpperCase();
        return React.createElement("div", { className: "member", key: i },
          React.createElement("span", { className: "mav" }, init),
          React.createElement("span", { style: { flex: 1 } }, React.createElement("div", { className: "mn" }, name), React.createElement("div", { className: "mr" }, name.toLowerCase().replace(/[^a-z]+/g, ".") + "@visma.com")),
          React.createElement("select", { className: "input", style: { width: "auto", padding: "6px 10px", fontSize: 13 }, defaultValue: m.role || "Viewer" },
            React.createElement("option", null, "Viewer"),
            React.createElement("option", null, "Editor")),
          React.createElement("button", { className: "x-btn", onClick: () => setMembers((mm) => mm.filter((_, j) => j !== i)), "aria-label": "Remove " + name }, React.createElement(window.Icon, { name: "x", size: 15 })));
      })));
}

Object.assign(window, { ExportModal, JiraModal, ShareModal });
