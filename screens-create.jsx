/* WCAG Audit — Create flow: choose standard → enter URLs → scan */

function Stepper({ step }) {
  const steps = ["Standard", "Pages to scan", "Scan"];
  return React.createElement("div", { className: "stepper" },
    steps.map((s, i) => {
      const state = i < step ? "done" : i === step ? "on" : "future";
      return React.createElement(React.Fragment, { key: s },
        React.createElement("div", { className: "step " + state },
          React.createElement("div", { className: "bub" }, state === "done" ? React.createElement(window.Icon, { name: "check", size: 20, stroke: 3 }) : (i + 1)),
          React.createElement("div", { className: "lab" }, s)),
        i < steps.length - 1 && React.createElement("div", { className: "conn" }));
    }));
}

function CreateFlow({ go, startReport, standards }) {
  const [step, setStep] = React.useState(0);
  const [std, setStd] = React.useState("wcag21-aa");
  const [product, setProduct] = React.useState("");
  const [urls, setUrls] = React.useState([""]);
  const [scanIdx, setScanIdx] = React.useState(0);

  const stdObj = standards.find((s) => s.id === std);
  const validUrls = urls.map((u) => u.trim()).filter(Boolean);

  // scanning animation
  React.useEffect(() => {
    if (step !== 2) return;
    const pages = validUrls.length || 3;
    const stepsTotal = pages + 2;
    if (scanIdx >= stepsTotal) {
      const t = setTimeout(() => startReport({ product: product || "Visma eAccounting", standard: stdObj.label + " " + stdObj.level, urls: validUrls }), 700);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => setScanIdx((i) => i + 1), 850);
    return () => clearTimeout(t);
  }, [step, scanIdx]);

  const updateUrl = (i, v) => setUrls((u) => u.map((x, j) => (j === i ? v : x)));
  const addUrl = () => setUrls((u) => [...u, ""]);
  const rmUrl = (i) => setUrls((u) => u.length === 1 ? [""] : u.filter((_, j) => j !== i));

  return React.createElement("main", { className: "page", style: { maxWidth: 880 } },
    React.createElement("button", { className: "btn btn-ghost btn-sm", onClick: () => go("dashboard"), style: { marginBottom: 18 } },
      React.createElement(window.Icon, { name: "back", size: 15 }), "Cancel"),
    React.createElement(Stepper, { step }),

    /* STEP 0 — standard */
    step === 0 && React.createElement("div", null,
      React.createElement("h1", { className: "title" }, "Which standard should we check against?"),
      React.createElement("p", { className: "lead", style: { margin: "10px 0 22px", maxWidth: "60ch" } },
        "Pick the WCAG version and conformance level your product must meet. AA is the most common target for Visma products."),
      React.createElement("div", { className: "field", style: { maxWidth: 420, marginBottom: 26 } },
        React.createElement("label", { htmlFor: "prod" }, "Product or app name"),
        React.createElement("input", { id: "prod", className: "input", placeholder: "e.g. Visma eAccounting", value: product, onChange: (e) => setProduct(e.target.value) })),
      React.createElement("div", { className: "field" },
        React.createElement("label", null, "WCAG standard"),
        React.createElement("div", { style: { display: "flex", flexWrap: "wrap", gap: 10, marginTop: 4 } },
          standards.map((s) => React.createElement("button", {
            key: s.id, className: "chip" + (std === s.id ? " on" : ""), onClick: () => setStd(s.id),
            "aria-pressed": std === s.id,
          },
            React.createElement("span", null, s.label + " "), React.createElement("b", null, s.level),
            React.createElement("span", { className: "count" }, "· " + s.count))))),
      React.createElement("div", { className: "card", style: { padding: "14px 16px", marginTop: 20, display: "flex", gap: 11, alignItems: "center", background: "var(--surface)" } },
        React.createElement(window.Icon, { name: "shield", size: 20, style: { color: "var(--ai)", flex: "none" } }),
        React.createElement("p", { style: { margin: 0, fontSize: 13.5, color: "var(--ink-2)", lineHeight: 1.5 } },
          React.createElement("b", { style: { color: "var(--ink)" } }, stdObj.label + " " + stdObj.level), " checks ", stdObj.count, " success criteria. Anything machine-detectable is scored automatically; the rest is flagged as an ", React.createElement("b", { style: { color: "var(--ai)" } }, "AI suggestion"), " for you to confirm.")),
      React.createElement("div", { style: { marginTop: 28 } },
        React.createElement("button", { className: "btn btn-primary btn-lg", onClick: () => setStep(1) },
          "Continue", React.createElement(window.Icon, { name: "arrow", size: 18 })))),

    /* STEP 1 — urls */
    step === 1 && React.createElement("div", null,
      React.createElement("h1", { className: "title" }, "Which pages should we scan?"),
      React.createElement("p", { className: "lead", style: { margin: "10px 0 24px", maxWidth: "60ch" } },
        "Add the URLs of the screens to audit. Include the key flows — sign-in, the main dashboard, and any form-heavy pages give the most representative results."),
      React.createElement("div", { style: { maxWidth: 620 } },
        urls.map((u, i) => React.createElement("div", { className: "url-item", key: i },
          React.createElement("input", { className: "input", placeholder: "https://app.example.visma.com/…", value: u, onChange: (e) => updateUrl(i, e.target.value), "aria-label": "URL " + (i + 1) }),
          React.createElement("button", { className: "icon-btn", onClick: () => rmUrl(i), "aria-label": "Remove URL " + (i + 1) },
            React.createElement(window.Icon, { name: "trash", size: 17 })))),
        React.createElement("button", { className: "btn btn-ghost btn-sm", onClick: addUrl, style: { marginTop: 4 } },
          React.createElement(window.Icon, { name: "plus", size: 15, stroke: 2.5 }), "Add another page"),
        React.createElement("div", { style: { marginTop: 14 } },
          React.createElement("button", { className: "btn btn-subtle btn-sm", onClick: () => setUrls(["app.eaccounting.visma.com/login", "app.eaccounting.visma.com/dashboard", "app.eaccounting.visma.com/invoice/new"]) },
            "Use eAccounting demo URLs"))),
      React.createElement("div", { style: { marginTop: 30, display: "flex", gap: 10 } },
        React.createElement("button", { className: "btn btn-ghost btn-lg", onClick: () => setStep(0) }, "Back"),
        React.createElement("button", { className: "btn btn-primary btn-lg", disabled: validUrls.length === 0, onClick: () => { setStep(2); setScanIdx(0); } },
          "Start scan", React.createElement(window.Icon, { name: "arrow", size: 18 })))),

    /* STEP 2 — scanning */
    step === 2 && React.createElement(ScanView, { product: product || "Visma eAccounting", std: stdObj, urls: validUrls.length ? validUrls : ["app.eaccounting.visma.com/login", "app.eaccounting.visma.com/dashboard", "app.eaccounting.visma.com/invoice/new"], scanIdx }));
}

function ScanView({ product, std, urls, scanIdx }) {
  const log = [
    "Launching headless browser…",
    ...urls.map((u) => "Scanning " + u),
    "Running automated checks · evaluating " + std.count + " criteria",
    "Flagging items that need human judgement…",
  ];
  const total = log.length;
  const pct = Math.min(1, (scanIdx + 0.5) / total);
  return React.createElement("div", { className: "scan-wrap" },
    React.createElement("div", { className: "scan-ring" },
      React.createElement(window.ProgressRing, { value: pct, size: 92, stroke: 9, color: "var(--accent-deep)" },
        React.createElement("span", { style: { fontWeight: 800, fontSize: 19 } }, Math.round(pct * 100) + "%"))),
    React.createElement("h1", { className: "title", style: { fontSize: 30 } }, scanIdx >= total ? "Compiling your report…" : "Scanning " + product),
    React.createElement("p", { className: "lead scan-line" }, "Checking against " + std.label + " " + std.level + ". This usually takes under a minute."),
    React.createElement("div", { className: "scan-log" },
      log.slice(0, scanIdx + 1).map((l, i) => React.createElement("div", { className: "sl", key: i, style: { animationDelay: "0s" } },
        i < scanIdx
          ? React.createElement(window.StatusMark, { status: "pass", size: 18 })
          : React.createElement("span", { className: "scan-spin", style: { width: 18, height: 18, border: "2.5px solid var(--line-2)", borderTopColor: "var(--ink)", borderRadius: 999, display: "block", animation: "spin .7s linear infinite" } }),
        React.createElement("span", null, l)))));
}

window.CreateFlow = CreateFlow;
