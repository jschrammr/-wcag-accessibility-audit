/* WCAG Audit — shared UI primitives. Exposed on window. */

const ICONS = {
  arrow: "M5 12h14M13 5l7 7-7 7",
  check: "M20 6 9 17l-5-5",
  checkBold: "M20 6 9 17l-5-5",
  x: "M18 6 6 18M6 6l12 12",
  chevron: "M6 9l6 6 6-6",
  plus: "M12 5v14M5 12h14",
  trash: "M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14",
  alert: "M12 9v4M12 17h.01M10.3 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.7 3.86a2 2 0 0 0-3.42 0z",
  spark: "M12 3l1.6 5.4L19 10l-5.4 1.6L12 17l-1.6-5.4L5 10l5.4-1.6z",
  share: "M4 12v8a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-8M16 6l-4-4-4 4M12 2v13",
  download: "M12 3v12M7 10l5 5 5-5M5 21h14",
  clock: "M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM12 7v5l3 2",
  users: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75",
  globe: "M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM2 12h20M12 2a15 15 0 0 1 0 20 15 15 0 0 1 0-20z",
  file: "M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8zM14 2v6h6",
  sheet: "M4 3h16a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1zM3 9h18M3 15h18M9 3v18M15 3v18",
  jira: "M12 2 3 11l9 9 9-9zM12 8l3 3-3 3-3-3z",
  search: "M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16zM21 21l-4.3-4.3",
  filter: "M3 5h18M6 12h12M10 19h4",
  pencil: "M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z",
  link: "M10 13a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1 1M14 11a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1-1",
  ext: "M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6M15 3h6v6M10 14 21 3",
  shield: "M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z",
  copy: "M9 9h10a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H9a1 1 0 0 1-1-1V10a1 1 0 0 1 1-1zM5 15H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1",
  back: "M19 12H5M12 19l-7-7 7-7",
  eye: "M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z",
  doc: "M9 12h6M9 16h6M9 8h2M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z",
  calendar: "M3 5h18v16H3zM3 9h18M8 3v4M16 3v4",
};

function Icon({ name, size = 18, stroke = 2, style, className }) {
  const d = ICONS[name] || "";
  return React.createElement("svg", {
    width: size, height: size, viewBox: "0 0 24 24", fill: "none",
    stroke: "currentColor", strokeWidth: stroke, strokeLinecap: "round",
    strokeLinejoin: "round", style, className, "aria-hidden": "true",
  }, d.split("M").filter(Boolean).map((seg, i) =>
    React.createElement("path", { key: i, d: "M" + seg })));
}

/* solid status mark in a coloured circle.
   For an AI suggestion (status "ai"), `hint` (the recommended result)
   swaps the spark for a check / X so the recommendation reads at a glance. */
function StatusMark({ status, size = 22, hint }) {
  const map = {
    pass: { bg: "var(--pass)", icon: "check" },
    fail: { bg: "var(--fail)", icon: "x" },
    na: { bg: "var(--na)", icon: null },
    ai: { bg: "var(--ai)", icon: hint === "pass" ? "check" : hint === "fail" ? "x" : "spark" },
  };
  const m = map[status] || map.na;
  const label = status === "ai" && hint
    ? "AI suggestion — recommends " + (hint === "pass" ? "pass" : "fail") + ", needs review"
    : LABELS[status];
  return React.createElement("span", {
    style: {
      width: size, height: size, borderRadius: 999, background: m.bg, color: "#fff",
      display: "grid", placeItems: "center", flex: "none",
    },
    role: "img", "aria-label": label,
  }, m.icon
    ? React.createElement(Icon, { name: m.icon, size: size * 0.6, stroke: 3 })
    : React.createElement("span", { style: { width: size * 0.42, height: 2.5, background: "#fff", borderRadius: 2 } }));
}

const LABELS = { pass: "Passed", fail: "Failed", na: "Not applicable", ai: "AI suggestion — needs review" };

function Badge({ status, children }) {
  const label = children || ({
    pass: "Passed", fail: "Failed", na: "N/A", ai: "AI suggestion",
  })[status];
  return React.createElement("span", { className: "badge " + status }, label);
}

function ProgressRing({ value, size = 64, stroke = 8, color = "var(--accent-deep)", track = "var(--na-bg)", children }) {
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  return React.createElement("div", { style: { position: "relative", width: size, height: size, flex: "none" } },
    React.createElement("svg", { width: size, height: size, style: { transform: "rotate(-90deg)" } },
      React.createElement("circle", { cx: size / 2, cy: size / 2, r, fill: "none", stroke: track, strokeWidth: stroke }),
      React.createElement("circle", {
        cx: size / 2, cy: size / 2, r, fill: "none", stroke: color, strokeWidth: stroke,
        strokeLinecap: "round", strokeDasharray: c, strokeDashoffset: c * (1 - value),
        style: { transition: "stroke-dashoffset .6s ease" },
      })),
    React.createElement("div", { style: { position: "absolute", inset: 0, display: "grid", placeItems: "center" } }, children));
}

function TopBar({ route, go, onAccount }) {
  const link = (id, label) => React.createElement("a", {
    href: "#", className: route === id ? "active" : "",
    onClick: (e) => { e.preventDefault(); go(id); },
  }, label);
  return React.createElement("header", { className: "topbar" },
    React.createElement("button", {
      className: "brand", style: { border: "none", background: "none", cursor: "pointer", padding: 0 },
      onClick: () => go("dashboard"), "aria-label": "Visma — go to dashboard",
    },
      React.createElement("img", { src: "assets/Visma_Black.svg", alt: "Visma" }),
      React.createElement("span", { className: "sep" }),
      React.createElement("span", { className: "app-name" }, "Accessibility Audit")),
    React.createElement("nav", { "aria-label": "Primary" },
      link("dashboard", "My audits"),
      link("create", "New audit")),
    React.createElement("div", { className: "spacer" }),
    React.createElement("button", { className: "btn btn-accent btn-sm", onClick: () => go("create") },
      React.createElement(Icon, { name: "plus", size: 16, stroke: 2.5 }), "New audit"),
    React.createElement("button", { className: "avatar", onClick: onAccount, title: "Erik Lund — erik.lund@visma.com", "aria-label": "Account" }, "EL"));
}

function Modal({ title, sub, onClose, children, footer, wide }) {
  React.useEffect(() => {
    const h = (e) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  }, [onClose]);
  return React.createElement("div", { className: "overlay", onMouseDown: (e) => { if (e.target === e.currentTarget) onClose(); } },
    React.createElement("div", { className: "modal" + (wide ? " wide" : ""), role: "dialog", "aria-modal": "true", "aria-label": title },
      React.createElement("div", { className: "modal-head" },
        React.createElement("div", null,
          React.createElement("h2", null, title),
          sub && React.createElement("p", null, sub)),
        React.createElement("button", { className: "x-btn", onClick: onClose, "aria-label": "Close" },
          React.createElement(Icon, { name: "x", size: 17 }))),
      React.createElement("div", { className: "modal-body" }, children),
      footer && React.createElement("div", { className: "modal-foot" }, footer)));
}

/* ------- mock "captured screenshot" of a failing area ------- */
function ScreenshotMock({ shot, url }) {
  const HL = (props) => React.createElement("div", { className: "highlight-box", ...props },
    React.createElement("span", { className: "flag-tag" }, "Fail"), props.children);
  let body;
  const s = shot.type;
  if (s === "contrast") {
    body = React.createElement("div", null,
      React.createElement("div", { style: { fontSize: 12, color: "var(--ink-3)", marginBottom: 6 } }, shot.label),
      React.createElement(HL, {},
        React.createElement("div", { style: { padding: "9px 12px", border: "1px solid #E2E6E8", borderRadius: 8 } },
          React.createElement("span", { style: { color: "#A9B0B3", fontSize: 13 } }, "you@example.com"))),
      React.createElement("div", { style: { marginTop: 10, fontSize: 12, fontWeight: 700, color: "var(--fail)" } }, "Measured " + shot.ratio + "  ·  needs ≥ 4.5:1"));
  } else if (s === "border") {
    body = React.createElement("div", null,
      React.createElement(HL, {},
        React.createElement("div", { style: { padding: "10px 12px", border: "1px solid #E2E6E8", borderRadius: 8, color: "var(--ink)", fontSize: 13 } }, "Password")),
      React.createElement("div", { style: { marginTop: 10, fontSize: 12, fontWeight: 700, color: "var(--fail)" } }, "Border " + shot.ratio + "  ·  needs ≥ 3:1"));
  } else if (s === "image") {
    body = React.createElement(HL, {},
      React.createElement("div", { style: { height: 78, borderRadius: 8, background: "linear-gradient(120deg,#EAF0EC,#DCE6E0)", display: "grid", placeItems: "center", color: "var(--ink-3)", fontSize: 12 } },
        "▱ " + shot.label),
      shot.alt && React.createElement("code", { style: { display: "block", marginTop: 6, fontSize: 11, color: "var(--fail)" } }, shot.alt));
  } else if (s === "icons") {
    body = React.createElement("div", { style: { display: "flex", gap: 16, alignItems: "center" } },
      React.createElement(HL, {}, React.createElement("span", { style: { width: 16, height: 16, borderRadius: 999, background: "var(--pass)", display: "block" } })),
      React.createElement(HL, {}, React.createElement("span", { style: { width: 16, height: 16, borderRadius: 999, background: "var(--fail)", display: "block" } })),
      React.createElement("span", { style: { fontSize: 12, color: "var(--ink-3)" } }, "no text / empty alt"));
  } else if (s === "colordot") {
    body = React.createElement("div", { style: { display: "flex", flexDirection: "column", gap: 8 } },
      ["Invoice #4012", "Invoice #4013"].map((t, i) => React.createElement("div", { key: i, style: { display: "flex", gap: 10, alignItems: "center", fontSize: 13 } },
        React.createElement(i === 0 ? HL : "div", i === 0 ? {} : {}, React.createElement("span", { style: { width: 12, height: 12, borderRadius: 999, background: i === 0 ? "var(--pass)" : "var(--fail)", display: "block" } })),
        React.createElement("span", null, t))),
      React.createElement("div", { style: { marginTop: 4, fontSize: 12, color: "var(--fail)", fontWeight: 700 } }, "Status by colour only — no label"));
  } else if (s === "button") {
    body = React.createElement("div", null,
      React.createElement(HL, { style: { display: "inline-block" } },
        React.createElement("span", { style: { display: "inline-block", padding: "9px 18px", borderRadius: 999, background: "var(--ink)", color: "#fff", fontSize: 13, fontWeight: 600 } }, "Send invoice")),
      React.createElement("code", { style: { display: "block", marginTop: 8, fontSize: 11, color: "var(--fail)" } }, "aria-label=\"submit\""));
  } else if (s === "link") {
    body = React.createElement("div", { style: { display: "flex", flexDirection: "column", gap: 7, fontSize: 13 } },
      ["VAT report — Q2", "Payroll summary"].map((t, i) => React.createElement("div", { key: i },
        React.createElement("span", { style: { color: "var(--ink)" } }, t + "  "),
        React.createElement(HL, { style: { display: "inline-block" } }, React.createElement("a", { href: "#", onClick: (e) => e.preventDefault(), style: { color: "var(--ai)", textDecoration: "underline", fontWeight: 600 } }, "Read more")))));
  } else if (s === "focus") {
    body = React.createElement("div", null,
      React.createElement("div", { style: { display: "flex", gap: 8 } },
        React.createElement("span", { style: { padding: "8px 16px", borderRadius: 999, background: "var(--ink)", color: "#fff", fontSize: 13 } }, "Save"),
        React.createElement("span", { style: { padding: "8px 16px", borderRadius: 999, border: "1.5px solid var(--line-2)", fontSize: 13 } }, "Cancel")),
      React.createElement("code", { style: { display: "block", marginTop: 10, fontSize: 11, color: "var(--fail)" } }, "*:focus { outline: none }  — no visible focus"));
  } else if (s === "skiplink") {
    body = React.createElement("div", null,
      React.createElement("div", { style: { display: "flex", gap: 14, fontSize: 12, color: "var(--ink-3)", borderBottom: "1px solid var(--line)", paddingBottom: 8 } }, ["Home", "Invoices", "Reports", "Settings"].map((t, i) => React.createElement("span", { key: i }, t))),
      React.createElement("div", { style: { marginTop: 10, fontSize: 12, color: "var(--fail)", fontWeight: 700, display: "flex", gap: 6, alignItems: "center" } }, React.createElement(Icon, { name: "alert", size: 13 }), "No skip link · no <main> landmark"));
  } else if (s === "table" || s === "reflow") {
    body = React.createElement(HL, {},
      React.createElement("div", { style: { fontSize: 11 } },
        ["Description    Qty   Price", "Consulting     10    €900", "Hosting         1    €120"].map((r, i) =>
          React.createElement("div", { key: i, style: { display: "flex", justifyContent: "space-between", padding: "5px 6px", background: i === 0 ? "var(--canvas-2)" : "transparent", borderRadius: 4, fontFamily: "monospace", color: i === 0 ? "var(--ink)" : "var(--ink-2)" } }, r))),
      React.createElement("code", { style: { display: "block", marginTop: 6, fontSize: 10.5, color: "var(--fail)" } }, s === "reflow" ? "min-width:920px → scrolls @320px" : "<div> grid — not a real <table>"));
  } else if (s === "form" || s === "error") {
    body = React.createElement("div", null,
      React.createElement(HL, {},
        React.createElement("div", { style: { padding: "10px 12px", border: s === "error" ? "1.5px solid var(--fail)" : "1px solid var(--line-2)", borderRadius: 8, color: "var(--ink-3)", fontSize: 13 } }, shot.label)),
      React.createElement("code", { style: { display: "block", marginTop: 8, fontSize: 11, color: "var(--fail)" } }, s === "error" ? "red border only — no text error, no aria" : "no <label for> / placeholder-as-label"));
  } else if (s === "toggle") {
    body = React.createElement("div", { style: { display: "flex", gap: 10, alignItems: "center" } },
      React.createElement(HL, { style: { display: "inline-block" } },
        React.createElement("span", { style: { width: 40, height: 22, borderRadius: 999, background: "var(--accent-deep)", display: "inline-flex", alignItems: "center", padding: 2, justifyContent: "flex-end" } },
          React.createElement("span", { style: { width: 18, height: 18, borderRadius: 999, background: "#fff", display: "block" } }))),
      React.createElement("code", { style: { fontSize: 11, color: "var(--fail)" } }, "<div> — no role=\"switch\""));
  } else if (s === "tabs") {
    body = React.createElement(HL, {},
      React.createElement("div", { style: { display: "flex", gap: 6, fontSize: 12 } }, ["Week", "Month", "Year"].map((t, i) =>
        React.createElement("span", { key: i, style: { padding: "5px 12px", borderRadius: 999, background: i === 1 ? "var(--ink)" : "var(--canvas-2)", color: i === 1 ? "#fff" : "var(--ink-2)" } }, t))));
  } else {
    body = React.createElement("div", { style: { fontSize: 12, color: "var(--ink-3)" } }, shot.label);
  }
  return React.createElement("div", { className: "shot" },
    React.createElement("div", { className: "browser" },
      React.createElement("div", { className: "bbar" },
        React.createElement("span", { className: "tl" }), React.createElement("span", { className: "tl" }), React.createElement("span", { className: "tl" }),
        React.createElement("span", { className: "url" }, url || "app.eaccounting.visma.com")),
      React.createElement("div", { className: "bcanvas" }, body)),
    React.createElement("div", { className: "cap" },
      React.createElement(Icon, { name: "eye", size: 13 }),
      "Captured during scan — ", shot.label));
}

Object.assign(window, { Icon, StatusMark, Badge, ProgressRing, TopBar, Modal, ScreenshotMock, STATUS_LABELS: LABELS });
