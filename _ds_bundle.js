/* @ds-bundle: {"format":3,"namespace":"VismaDesignSystem_019dd8","components":[],"sourceHashes":{"ui_kits/marketing/components.jsx":"c2f46ddfebee","ui_kits/marketing/sections.jsx":"a5eb352adb06"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.VismaDesignSystem_019dd8 = window.VismaDesignSystem_019dd8 || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// ui_kits/marketing/components.jsx
try { (() => {
/* Visma Marketing UI Kit — atoms, icons, nav, footer
   Lucide-style inline icons (substitute set — flagged in README).
   All components exported to window for cross-file use. */

const I = {
  arrow: "M5 12h14M13 5l7 7-7 7",
  check: "M20 6 9 17l-5-5",
  menu: "M4 6h16M4 12h16M4 18h16",
  x: "M18 6 6 18M6 6l12 12",
  chart: "M3 3v18h18 M7 14l4-4 3 3 5-6",
  users: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2 M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8 M22 21v-2a4 4 0 0 0-3-3.87 M16 3.13a4 4 0 0 1 0 7.75",
  shield: "M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z",
  zap: "M13 2 3 14h9l-1 8 10-12h-9l1-8z",
  receipt: "M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1z M8 7h8 M8 11h8 M8 15h5",
  globe: "M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20z M2 12h20 M12 2a15 15 0 0 1 0 20 15 15 0 0 1 0-20z",
  spark: "M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2 2M16 16l2 2M18 6l-2 2M8 16l-2 2"
};
function Icon({
  name,
  size = 20,
  stroke = 2,
  style
}) {
  return /*#__PURE__*/React.createElement("svg", {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: stroke,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    style: style
  }, I[name].split(" M").map((seg, i) => /*#__PURE__*/React.createElement("path", {
    key: i,
    d: i === 0 ? seg : "M" + seg
  })));
}
function Button({
  variant = "primary",
  children,
  onClick,
  icon,
  size = "md"
}) {
  const base = {
    fontFamily: "var(--font-sans)",
    fontWeight: 600,
    border: "1.5px solid transparent",
    borderRadius: 999,
    cursor: "pointer",
    letterSpacing: "-0.01em",
    display: "inline-flex",
    alignItems: "center",
    gap: 8,
    transition: "all .18s ease",
    fontSize: size === "lg" ? 17 : 15,
    padding: size === "lg" ? "14px 26px" : "11px 22px",
    whiteSpace: "nowrap"
  };
  const variants = {
    primary: {
      background: "var(--visma-purple)",
      color: "#fff"
    },
    secondary: {
      background: "#fff",
      color: "var(--visma-black)",
      borderColor: "var(--visma-black)"
    },
    ghost: {
      background: "transparent",
      color: "var(--visma-purple)",
      padding: "8px 6px"
    },
    onDark: {
      background: "#fff",
      color: "var(--visma-black)"
    }
  };
  const [hover, setHover] = React.useState(false);
  const hoverStyle = hover ? {
    primary: {
      background: "#6D45E6"
    },
    secondary: {
      background: "var(--visma-black)",
      color: "#fff"
    },
    ghost: {
      transform: "translateX(2px)"
    },
    onDark: {
      background: "var(--creme)"
    }
  }[variant] : {};
  return /*#__PURE__*/React.createElement("button", {
    style: {
      ...base,
      ...variants[variant],
      ...hoverStyle
    },
    onClick: onClick,
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false)
  }, children, icon && /*#__PURE__*/React.createElement(Icon, {
    name: icon,
    size: size === "lg" ? 20 : 18
  }));
}
function Overline({
  children,
  light
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      fontWeight: 600,
      textTransform: "uppercase",
      letterSpacing: "0.14em",
      color: light ? "rgba(255,255,255,.75)" : "var(--visma-purple)",
      marginBottom: 16
    }
  }, children);
}
function Container({
  children,
  style
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 1160,
      margin: "0 auto",
      padding: "0 40px",
      ...style
    }
  }, children);
}
function NavBar({
  onGetStarted
}) {
  const [open, setOpen] = React.useState(false);
  const [scrolled, setScrolled] = React.useState(false);
  const links = ["Solutions", "Industries", "Pricing", "Insights", "About"];
  const [active, setActive] = React.useState("Solutions");
  React.useEffect(() => {
    const el = document.querySelector("[data-scroll-root]") || window;
    const onScroll = () => setScrolled((el.scrollTop || window.scrollY || 0) > 8);
    el.addEventListener("scroll", onScroll);
    return () => el.removeEventListener("scroll", onScroll);
  }, []);
  return /*#__PURE__*/React.createElement("header", {
    style: {
      position: "sticky",
      top: 0,
      zIndex: 50,
      background: scrolled ? "rgba(254,254,254,.82)" : "rgba(254,254,254,0)",
      backdropFilter: scrolled ? "blur(12px)" : "none",
      borderBottom: scrolled ? "1px solid var(--line-1)" : "1px solid transparent",
      transition: "all .25s ease"
    }
  }, /*#__PURE__*/React.createElement(Container, {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 32,
      height: 72
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/Visma_Black.svg",
    alt: "Visma",
    style: {
      height: 22
    }
  }), /*#__PURE__*/React.createElement("nav", {
    style: {
      display: "flex",
      gap: 26,
      marginLeft: 8
    },
    className: "vk-desktop-nav"
  }, links.map(l => /*#__PURE__*/React.createElement("span", {
    key: l,
    onClick: () => setActive(l),
    style: {
      fontSize: 15,
      fontWeight: active === l ? 600 : 500,
      color: active === l ? "var(--visma-purple)" : "var(--fg-1)",
      cursor: "pointer"
    }
  }, l))), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }), /*#__PURE__*/React.createElement("div", {
    className: "vk-desktop-nav",
    style: {
      display: "flex",
      alignItems: "center",
      gap: 14
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 15,
      fontWeight: 500,
      cursor: "pointer"
    }
  }, "Log in"), /*#__PURE__*/React.createElement(Button, {
    onClick: onGetStarted,
    icon: "arrow"
  }, "Get started")), /*#__PURE__*/React.createElement("button", {
    onClick: () => setOpen(!open),
    className: "vk-mobile-toggle",
    style: {
      display: "none",
      background: "none",
      border: "none",
      cursor: "pointer",
      color: "var(--visma-black)"
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: open ? "x" : "menu",
    size: 26
  }))), open && /*#__PURE__*/React.createElement("div", {
    style: {
      borderTop: "1px solid var(--line-1)",
      background: "#fff",
      padding: "16px 40px 24px"
    }
  }, links.map(l => /*#__PURE__*/React.createElement("div", {
    key: l,
    style: {
      padding: "12px 0",
      fontSize: 18,
      fontWeight: 500,
      borderBottom: "1px solid var(--line-1)"
    }
  }, l)), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 18
    }
  }, /*#__PURE__*/React.createElement(Button, {
    onClick: onGetStarted,
    icon: "arrow"
  }, "Get started"))));
}
function Footer() {
  const cols = {
    Solutions: ["Accounting", "Payroll", "HR & people", "Invoicing", "Reporting"],
    Industries: ["Retail", "Construction", "Public sector", "Accountants"],
    Company: ["About Visma", "Careers", "Investors", "Newsroom"],
    Support: ["Help centre", "Contact", "Status", "Security"]
  };
  return /*#__PURE__*/React.createElement("footer", {
    style: {
      background: "var(--visma-black)",
      color: "#fff",
      padding: "72px 0 40px"
    }
  }, /*#__PURE__*/React.createElement(Container, null, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "1.4fr repeat(4, 1fr)",
      gap: 32
    },
    className: "vk-footer-grid"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/Visma_White.svg",
    alt: "Visma",
    style: {
      height: 26,
      marginBottom: 18
    }
  }), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 14,
      lineHeight: 1.6,
      color: "rgba(255,255,255,.6)",
      maxWidth: 240,
      margin: 0
    }
  }, "Software that makes a difference \u2014 for the people who use it every day.")), Object.entries(cols).map(([head, items]) => /*#__PURE__*/React.createElement("div", {
    key: head
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      fontWeight: 600,
      textTransform: "uppercase",
      letterSpacing: "0.12em",
      color: "rgba(255,255,255,.5)",
      marginBottom: 16
    }
  }, head), items.map(it => /*#__PURE__*/React.createElement("div", {
    key: it,
    style: {
      fontSize: 14,
      color: "rgba(255,255,255,.82)",
      padding: "6px 0",
      cursor: "pointer"
    }
  }, it))))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      marginTop: 56,
      paddingTop: 24,
      borderTop: "1px solid rgba(255,255,255,.14)",
      fontSize: 13,
      color: "rgba(255,255,255,.5)"
    }
  }, /*#__PURE__*/React.createElement("span", null, "\xA9 Visma ", new Date().getFullYear(), ". All rights reserved."), /*#__PURE__*/React.createElement("span", {
    style: {
      display: "flex",
      gap: 22
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      cursor: "pointer"
    }
  }, "Privacy"), /*#__PURE__*/React.createElement("span", {
    style: {
      cursor: "pointer"
    }
  }, "Terms"), /*#__PURE__*/React.createElement("span", {
    style: {
      cursor: "pointer",
      display: "inline-flex",
      alignItems: "center",
      gap: 6
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "globe",
    size: 15
  }), " English")))));
}
Object.assign(window, {
  Icon,
  Button,
  Overline,
  Container,
  NavBar,
  Footer
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/marketing/components.jsx", error: String((e && e.message) || e) }); }

// ui_kits/marketing/sections.jsx
try { (() => {
/* Visma Marketing UI Kit — page sections. Depends on components.jsx. */

function Hero({
  onGetStarted
}) {
  return /*#__PURE__*/React.createElement("section", {
    style: {
      position: "relative",
      overflow: "hidden",
      background: "var(--amplify-organic)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      inset: 0,
      backgroundImage: "radial-gradient(rgba(255,255,255,.18) 1.5px, transparent 1.5px)",
      backgroundSize: "16px 16px",
      maskImage: "linear-gradient(120deg, transparent 45%, #000 105%)",
      WebkitMaskImage: "linear-gradient(120deg, transparent 45%, #000 105%)"
    }
  }), /*#__PURE__*/React.createElement(Container, {
    style: {
      position: "relative",
      padding: "96px 40px 110px"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 760
    }
  }, /*#__PURE__*/React.createElement(Overline, {
    light: true
  }, "Business software \xB7 Built for people"), /*#__PURE__*/React.createElement("h1", {
    style: {
      margin: 0,
      color: "#fff",
      fontSize: 72,
      fontWeight: 800,
      lineHeight: 1.0,
      letterSpacing: "-0.035em"
    }
  }, "Software that makes a difference"), /*#__PURE__*/React.createElement("p", {
    style: {
      color: "rgba(255,255,255,.92)",
      fontSize: 21,
      lineHeight: 1.5,
      margin: "26px 0 0",
      maxWidth: 560
    }
  }, "Visma takes the admin out of running a business \u2014 accounting, payroll and people, all in one place. Less busywork, more of what matters."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 14,
      marginTop: 36
    }
  }, /*#__PURE__*/React.createElement(Button, {
    variant: "onDark",
    size: "lg",
    icon: "arrow",
    onClick: onGetStarted
  }, "Get started free"), /*#__PURE__*/React.createElement(Button, {
    variant: "ghost",
    size: "lg",
    onClick: onGetStarted
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      color: "#fff"
    }
  }, "Book a demo"))))));
}
function LogoBar() {
  const names = ["Tripletex", "eAccounting", "Visma.net", "Severa", "Yuki", "Nmbrs"];
  return /*#__PURE__*/React.createElement("div", {
    style: {
      background: "var(--visma-white)",
      borderBottom: "1px solid var(--line-1)"
    }
  }, /*#__PURE__*/React.createElement(Container, {
    style: {
      padding: "28px 40px",
      display: "flex",
      alignItems: "center",
      gap: 38,
      flexWrap: "wrap",
      justifyContent: "center"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 13,
      fontWeight: 600,
      color: "var(--fg-3)",
      textTransform: "uppercase",
      letterSpacing: "0.12em"
    }
  }, "Part of the Visma family"), names.map(n => /*#__PURE__*/React.createElement("span", {
    key: n,
    style: {
      fontSize: 19,
      fontWeight: 700,
      color: "var(--fg-2)",
      letterSpacing: "-0.02em",
      opacity: .65
    }
  }, n))));
}
function Solutions() {
  const tabs = [{
    key: "Accounting",
    icon: "receipt",
    title: "Accounting that runs itself",
    body: "Automated bookkeeping, bank reconciliation and VAT returns. Your numbers stay right without the late nights.",
    points: ["Auto bank reconciliation", "Real-time VAT & reporting", "Send invoices in seconds"]
  }, {
    key: "Payroll",
    icon: "users",
    title: "Payroll people trust",
    body: "Run payroll in minutes with the right tax and pension handling built in for every market you operate in.",
    points: ["Compliant in every market", "Self-service payslips", "Automatic tax filing"]
  }, {
    key: "HR & people",
    icon: "shield",
    title: "People management, simplified",
    body: "Contracts, absence, onboarding and reviews in one place — so HR can spend time with people, not paperwork.",
    points: ["Digital onboarding", "Absence & leave tracking", "Performance reviews"]
  }];
  const [active, setActive] = React.useState(0);
  const t = tabs[active];
  return /*#__PURE__*/React.createElement("section", {
    style: {
      background: "var(--bg-2)",
      padding: "100px 0"
    }
  }, /*#__PURE__*/React.createElement(Container, null, /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: "center",
      maxWidth: 640,
      margin: "0 auto 48px"
    }
  }, /*#__PURE__*/React.createElement(Overline, null, "One platform"), /*#__PURE__*/React.createElement("h2", {
    style: {
      margin: 0,
      fontSize: 46,
      fontWeight: 700,
      letterSpacing: "-0.025em",
      lineHeight: 1.1
    }
  }, "Everything your business runs on")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 10,
      justifyContent: "center",
      marginBottom: 40,
      flexWrap: "wrap"
    }
  }, tabs.map((tab, i) => /*#__PURE__*/React.createElement("button", {
    key: tab.key,
    onClick: () => setActive(i),
    style: {
      fontFamily: "var(--font-sans)",
      fontSize: 15,
      fontWeight: 600,
      cursor: "pointer",
      padding: "10px 20px",
      borderRadius: 999,
      border: "1.5px solid " + (active === i ? "var(--visma-purple)" : "var(--line-2)"),
      background: active === i ? "var(--visma-purple)" : "transparent",
      color: active === i ? "#fff" : "var(--fg-2)",
      transition: "all .18s ease",
      display: "inline-flex",
      alignItems: "center",
      gap: 8
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: tab.icon,
    size: 17
  }), tab.key))), /*#__PURE__*/React.createElement("div", {
    style: {
      background: "#fff",
      borderRadius: 24,
      border: "1px solid var(--line-1)",
      boxShadow: "var(--shadow-2)",
      padding: 48,
      display: "grid",
      gridTemplateColumns: "1fr 1fr",
      gap: 48,
      alignItems: "center"
    },
    className: "vk-solutions-card"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h3", {
    style: {
      margin: "0 0 14px",
      fontSize: 32,
      fontWeight: 700,
      letterSpacing: "-0.02em",
      lineHeight: 1.15
    }
  }, t.title), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: "0 0 24px",
      fontSize: 17,
      lineHeight: 1.55,
      color: "var(--fg-2)"
    }
  }, t.body), t.points.map(p => /*#__PURE__*/React.createElement("div", {
    key: p,
    style: {
      display: "flex",
      alignItems: "center",
      gap: 12,
      padding: "8px 0"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 26,
      height: 26,
      borderRadius: 999,
      background: "var(--purple-100)",
      color: "var(--visma-purple)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "check",
    size: 15
  })), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 16,
      fontWeight: 500
    }
  }, p)))), /*#__PURE__*/React.createElement("div", {
    style: {
      background: "var(--amplify)",
      borderRadius: 18,
      height: 280,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      color: "#fff"
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: t.icon,
    size: 92,
    stroke: 1.4
  })))));
}
function Features() {
  const items = [{
    icon: "zap",
    title: "Automate the admin",
    body: "Invoicing, reminders and reconciliation run quietly in the background."
  }, {
    icon: "chart",
    title: "See the full picture",
    body: "Live dashboards turn your numbers into decisions you can act on."
  }, {
    icon: "shield",
    title: "Secure & compliant",
    body: "Local tax rules, GDPR and bank-grade security handled for you."
  }, {
    icon: "globe",
    title: "Built for every market",
    body: "One platform, localised across the Nordics, Benelux and beyond."
  }];
  return /*#__PURE__*/React.createElement("section", {
    style: {
      background: "#fff",
      padding: "100px 0"
    }
  }, /*#__PURE__*/React.createElement(Container, null, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 620,
      marginBottom: 56
    }
  }, /*#__PURE__*/React.createElement(Overline, null, "Why Visma"), /*#__PURE__*/React.createElement("h2", {
    style: {
      margin: 0,
      fontSize: 46,
      fontWeight: 700,
      letterSpacing: "-0.025em",
      lineHeight: 1.1
    }
  }, "Less busywork, by design")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "repeat(4, 1fr)",
      gap: 20
    },
    className: "vk-feature-grid"
  }, items.map(it => /*#__PURE__*/React.createElement("div", {
    key: it.title,
    style: {
      border: "1px solid var(--line-1)",
      borderRadius: 16,
      padding: 26,
      background: "#fff"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 44,
      height: 44,
      borderRadius: 12,
      background: "var(--purple-100)",
      color: "var(--visma-purple)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      marginBottom: 18
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: it.icon,
    size: 22
  })), /*#__PURE__*/React.createElement("h4", {
    style: {
      margin: "0 0 8px",
      fontSize: 19,
      fontWeight: 700,
      letterSpacing: "-0.01em"
    }
  }, it.title), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      fontSize: 15,
      lineHeight: 1.55,
      color: "var(--fg-2)"
    }
  }, it.body))))));
}
function Stats() {
  const stats = [["1M+", "businesses run on Visma"], ["15,000", "people across Europe"], ["30+", "countries served"]];
  return /*#__PURE__*/React.createElement("section", {
    style: {
      background: "var(--visma-purple)",
      padding: "72px 0"
    }
  }, /*#__PURE__*/React.createElement(Container, {
    style: {
      display: "grid",
      gridTemplateColumns: "repeat(3, 1fr)",
      gap: 24
    }
  }, stats.map(([big, small]) => /*#__PURE__*/React.createElement("div", {
    key: small,
    style: {
      textAlign: "center",
      color: "#fff"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 60,
      fontWeight: 800,
      letterSpacing: "-0.03em",
      lineHeight: 1
    }
  }, big), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 16,
      color: "rgba(255,255,255,.82)",
      marginTop: 10
    }
  }, small)))));
}
function Testimonial() {
  return /*#__PURE__*/React.createElement("section", {
    style: {
      background: "var(--creme)",
      padding: "100px 0"
    }
  }, /*#__PURE__*/React.createElement(Container, {
    style: {
      maxWidth: 880,
      textAlign: "center"
    }
  }, /*#__PURE__*/React.createElement(Overline, null, "Customer story"), /*#__PURE__*/React.createElement("blockquote", {
    style: {
      margin: 0,
      fontSize: 34,
      fontWeight: 700,
      lineHeight: 1.28,
      letterSpacing: "-0.02em",
      textWrap: "balance"
    }
  }, "\u201CWe closed the books in two days instead of two weeks. Visma gave us back our month-ends.\u201D"), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 28,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      gap: 14
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 46,
      height: 46,
      borderRadius: 999,
      background: "var(--visma-purple)",
      color: "#fff",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontWeight: 700
    }
  }, "MH"), /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: "left"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontWeight: 700,
      fontSize: 16
    }
  }, "Marit Hansen"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 14,
      color: "var(--fg-3)"
    }
  }, "CFO, Nordvik Retail")))));
}
function CTA({
  onGetStarted
}) {
  return /*#__PURE__*/React.createElement("section", {
    style: {
      background: "#fff",
      padding: "0 0 100px"
    }
  }, /*#__PURE__*/React.createElement(Container, null, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      overflow: "hidden",
      borderRadius: 28,
      background: "var(--visma-black)",
      padding: "72px 56px"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      inset: 0,
      background: "var(--amplify)",
      opacity: .9,
      maskImage: "linear-gradient(90deg, transparent 30%, #000 100%)",
      WebkitMaskImage: "linear-gradient(90deg, transparent 30%, #000 100%)"
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      maxWidth: 560
    }
  }, /*#__PURE__*/React.createElement("h2", {
    style: {
      margin: 0,
      color: "#fff",
      fontSize: 48,
      fontWeight: 800,
      letterSpacing: "-0.03em",
      lineHeight: 1.04
    }
  }, "Ready when you are"), /*#__PURE__*/React.createElement("p", {
    style: {
      color: "rgba(255,255,255,.9)",
      fontSize: 19,
      lineHeight: 1.5,
      margin: "18px 0 32px"
    }
  }, "Start free in minutes. No card, no commitment \u2014 just less admin."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 14
    }
  }, /*#__PURE__*/React.createElement(Button, {
    variant: "onDark",
    size: "lg",
    icon: "arrow",
    onClick: onGetStarted
  }, "Get started free"), /*#__PURE__*/React.createElement(Button, {
    variant: "ghost",
    size: "lg",
    onClick: onGetStarted
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      color: "#fff"
    }
  }, "Talk to sales")))))));
}
Object.assign(window, {
  Hero,
  LogoBar,
  Solutions,
  Features,
  Stats,
  Testimonial,
  CTA
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/marketing/sections.jsx", error: String((e && e.message) || e) }); }

})();
