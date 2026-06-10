/* WCAG Audit — root app, routing & state */
const { useState, useEffect } = React;
const LS_AI = "wcag_ai_decisions";

function App() {
  const data = window.WCAG_DATA;
  const [route, setRoute] = useState("dashboard");
  const [audits, setAudits] = useState(data.AUDITS);
  const [active, setActive] = useState(null);
  const [aiByAudit, setAiByAudit] = useState(() => { try { return JSON.parse(localStorage.getItem(LS_AI) || "{}"); } catch (e) { return {}; } });
  const [modal, setModal] = useState(null); // {type, criterion}
  const [toast, setToast] = useState(null);

  useEffect(() => { localStorage.setItem(LS_AI, JSON.stringify(aiByAudit)); }, [aiByAudit]);
  useEffect(() => { if (!toast) return; const t = setTimeout(() => setToast(null), 3200); return () => clearTimeout(t); }, [toast]);
  useEffect(() => { window.scrollTo(0, 0); }, [route, active && active.id]);

  function seedAi(a) {
    if (aiByAudit[a.id]) return; // already have decisions
    const seed = {};
    if (a.status === "done") {
      // a completed report: all AI suggestions were accepted
      data.CRITERIA.forEach((c) => { if (c.method === "ai") seed[c.id] = { decision: "accept", comment: "", at: Date.now() }; });
    }
    setAiByAudit((m) => ({ ...m, [a.id]: seed }));
  }

  function openAudit(a) { seedAi(a); setActive(a); setRoute("report"); }

  function startReport(info) {
    const a = {
      id: "a-new-" + Date.now(), product: info.product, standard: info.standard,
      date: new Date().toISOString().slice(0, 10), owner: "You", scope: info.urls.length || 3,
      status: "in-review", urls: info.urls, shared: [],
    };
    setAudits((list) => [a, ...list]);
    setAiByAudit((m) => ({ ...m, [a.id]: {} }));
    setActive(a); setRoute("report");
  }

  const ai = (active && aiByAudit[active.id]) || {};
  function setAi(critId, val) {
    setAiByAudit((m) => {
      const cur = { ...(m[active.id] || {}) };
      if (val === null) delete cur[critId]; else cur[critId] = val;
      return { ...m, [active.id]: cur };
    });
  }

  function go(r) { if (r === "dashboard") setActive(null); if (r === "create") setActive(null); setRoute(r); }
  function openModal(type, criterion) { setModal({ type, criterion }); }

  return React.createElement(React.Fragment, null,
    React.createElement(window.TopBar, { route, go, onAccount: () => setToast("Signed in as erik.lund@visma.com") }),

    route === "dashboard" && React.createElement(window.Dashboard, { go, openAudit, audits }),
    route === "create" && React.createElement(window.CreateFlow, { go, startReport, standards: data.STANDARDS }),
    route === "report" && active && React.createElement(window.Report, { audit: active, criteria: data.CRITERIA, ai, setAi, openModal, go }),

    modal && modal.type === "export" && React.createElement(window.ExportModal, {
      audit: active, criteria: data.CRITERIA, ai, onClose: () => setModal(null),
      onToast: setToast, switchTo: (t) => setModal({ type: t }),
    }),
    modal && modal.type === "jira" && React.createElement(window.JiraModal, {
      audit: active, criterion: modal.criterion, criteria: data.CRITERIA, ai,
      onClose: () => setModal(null), onToast: setToast,
    }),
    modal && modal.type === "share" && React.createElement(window.ShareModal, {
      audit: active, onClose: () => setModal(null), onToast: setToast,
    }),

    toast && React.createElement("div", { className: "toast", role: "status" },
      React.createElement(window.Icon, { name: "check", size: 16, stroke: 3, style: { color: "var(--accent)" } }), toast));
}

ReactDOM.createRoot(document.getElementById("root")).render(React.createElement(App));
