/* WCAG Audit — Dashboard: my audits + shared with me */

function fmtDate(iso) {
  const d = new Date(iso + "T00:00:00");
  return d.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
}
function relDays(iso) {
  const ms = Date.now() - new Date(iso + "T00:00:00").getTime();
  const days = Math.round(ms / 86400000);
  if (days <= 0) return "today";
  if (days === 1) return "yesterday";
  if (days < 30) return days + " days ago";
  const m = Math.round(days / 30);
  return m + (m === 1 ? " month ago" : " months ago");
}

function MiniBar({ a }) {
  const total = a.pass + a.fail + a.na + a.ai || 1;
  const seg = (n, c) => n > 0 && React.createElement("i", { key: c, style: { width: (n / total * 100) + "%", background: c } });
  return React.createElement("div", { className: "minibar", title: a.pass + " pass · " + a.fail + " fail · " + a.ai + " AI · " + a.na + " N/A" },
    seg(a.pass, "var(--pass)"), seg(a.fail, "var(--fail)"), seg(a.ai, "var(--ai)"), seg(a.na, "var(--na)"));
}

function AuditRow({ a, onOpen, mine }) {
  const total = a.pass + a.fail + a.na + a.ai;
  return React.createElement("button", { className: "audit-row", onClick: () => onOpen(a) },
    React.createElement("div", null,
      React.createElement("div", { className: "prod" }, a.product),
      React.createElement("div", { className: "sub" },
        React.createElement("span", { className: "badge lvl" }, a.standard),
        React.createElement("span", null, a.scope + " page" + (a.scope > 1 ? "s" : "") + " scanned"),
        !mine && a.sharedBy && React.createElement("span", { style: { display: "inline-flex", alignItems: "center", gap: 5 } },
          React.createElement(window.Icon, { name: "share", size: 12 }), "shared by " + a.sharedBy),
        mine && a.shared && a.shared.length > 0 && React.createElement("span", { style: { display: "inline-flex", alignItems: "center", gap: 5 } },
          React.createElement(window.Icon, { name: "users", size: 12 }), "shared with " + a.shared.length))),
    React.createElement("div", { className: "hide-sm" }, React.createElement(MiniBar, { a })),
    React.createElement("div", { className: "hide-sm", style: { fontSize: 13.5 } },
      a.status === "in-review"
        ? React.createElement("span", { className: "badge ai" }, React.createElement(window.Icon, { name: "spark", size: 11, stroke: 2.5 }), a.ai + " to review")
        : React.createElement("span", { className: "badge pass" }, React.createElement(window.Icon, { name: "check", size: 12, stroke: 3 }), "Report ready")),
    React.createElement("div", { className: "hide-sm", style: { textAlign: "left" } },
      React.createElement("div", { style: { fontSize: 14, fontWeight: 600 } }, fmtDate(a.date)),
      React.createElement("div", { style: { fontSize: 12.5, color: "var(--ink-3)" } }, relDays(a.date) + (mine ? "" : " · " + a.owner))),
    React.createElement(window.Icon, { name: "chevron", size: 18, style: { color: "var(--ink-3)", transform: "rotate(-90deg)", justifySelf: "end" } }));
}

function Dashboard({ go, openAudit, audits }) {
  const [tab, setTab] = React.useState("mine");
  const [q, setQ] = React.useState("");
  const mine = audits.filter((a) => a.owner === "You");
  const shared = audits.filter((a) => a.owner !== "You");
  const list = (tab === "mine" ? mine : shared).filter((a) => a.product.toLowerCase().includes(q.toLowerCase()));

  return React.createElement("main", { className: "page" },
    React.createElement("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: 16 } },
      React.createElement("div", null,
        React.createElement("div", { className: "eyebrow" }, "Accessibility Audit"),
        React.createElement("h1", { className: "title" }, "My audits"),
        React.createElement("p", { className: "lead", style: { margin: "10px 0 0", maxWidth: "52ch" } },
          "Run a WCAG audit on any Visma product, review the findings, and share the report with your team.")),
      React.createElement("button", { className: "btn btn-primary btn-lg", onClick: () => go("create") },
        React.createElement(window.Icon, { name: "plus", size: 18, stroke: 2.5 }), "New audit")),

    React.createElement("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", gap: 14, margin: "28px 0 16px", flexWrap: "wrap" } },
      React.createElement("div", { className: "tabbar", role: "tablist" },
        React.createElement("button", { role: "tab", "aria-selected": tab === "mine", className: tab === "mine" ? "on" : "", onClick: () => setTab("mine") }, "Created by me (" + mine.length + ")"),
        React.createElement("button", { role: "tab", "aria-selected": tab === "shared", className: tab === "shared" ? "on" : "", onClick: () => setTab("shared") }, "Shared with me (" + shared.length + ")")),
      React.createElement("div", { style: { position: "relative", minWidth: 240 } },
        React.createElement(window.Icon, { name: "search", size: 16, style: { position: "absolute", left: 13, top: 12, color: "var(--ink-3)" } }),
        React.createElement("input", { className: "input", style: { paddingLeft: 36 }, placeholder: "Search products…", value: q, onChange: (e) => setQ(e.target.value), "aria-label": "Search audits" }))),

    React.createElement("div", { style: { display: "flex", flexDirection: "column", gap: 10 } },
      list.length === 0
        ? React.createElement("div", { className: "card", style: { padding: 40, textAlign: "center", color: "var(--ink-2)" } }, "No audits found.")
        : list.map((a) => React.createElement(AuditRow, { key: a.id, a, mine: tab === "mine", onOpen: openAudit }))));
}

window.Dashboard = Dashboard;
window.fmtDate = fmtDate;
