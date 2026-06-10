/* WCAG Audit — data layer
   Realistic sample: audit of "Visma eAccounting" against the full
   WCAG 2.1 Level AA success-criteria set (30 Level A + 20 Level AA = 50).
   Exposed on window.WCAG_DATA. */

const STANDARDS = [
  { id: "wcag20-aa",  ver: "2.0", level: "AA",  label: "WCAG 2.0", count: 38 },
  { id: "wcag20-aaa", ver: "2.0", level: "AAA", label: "WCAG 2.0", count: 61 },
  { id: "wcag21-aa",  ver: "2.1", level: "AA",  label: "WCAG 2.1", count: 50 },
  { id: "wcag21-aaa", ver: "2.1", level: "AAA", label: "WCAG 2.1", count: 78 },
  { id: "wcag22-aa",  ver: "2.2", level: "AA",  label: "WCAG 2.2", count: 55 },
  { id: "wcag22-aaa", ver: "2.2", level: "AAA", label: "WCAG 2.2", count: 86 },
];

const PRINCIPLES = ["Perceivable", "Operable", "Understandable", "Robust"];

/* shot: descriptor the ScreenshotMock component renders into a believable
   captured snippet with the offending area highlighted. */

const CRITERIA = [
  /* ============== 1 · PERCEIVABLE ============== */
  {
    id: "1.1.1", name: "Non-text Content", level: "A", principle: "Perceivable",
    guideline: "1.1 Text Alternatives", method: "ai", result: "fail",
    desc: "All non-text content (images, icons, charts) has a text alternative that serves an equivalent purpose.",
    why: "12 images expose alt text, but several are non-descriptive or duplicate the file name (\"img_4471.png\"). A screen-reader user would not learn what the chart or the status icons convey. This needs human judgement — the alt is present, but may not be meaningful.",
    areas: [
      { page: "Dashboard", loc: "Cash-flow chart <img>", detail: "alt=\"chart\" — does not describe the trend or values shown.", shot: { type: "image", label: "Cash-flow chart", alt: "alt=\"chart\"" } },
      { page: "Dashboard", loc: "Status icons in invoice table", detail: "Paid / overdue icons have empty alt and no adjacent text.", shot: { type: "icons", label: "Invoice status icons" } },
      { page: "Invoice form", loc: "Logo upload preview", detail: "alt=\"img_4471.png\" — file name used as alternative text." },
    ],
    fix: "Write alt text that conveys the same information as the image. For the chart, summarise the trend (e.g. \"Cash flow, last 6 months: rising from €4k to €11k\"). For status icons, add a visually-hidden text label or aria-label. Decorative images should use alt=\"\".",
  },
  {
    id: "1.2.1", name: "Audio-only and Video-only (Prerecorded)", level: "A", principle: "Perceivable",
    guideline: "1.2 Time-based Media", method: "auto", result: "na",
    desc: "An alternative is provided for prerecorded audio-only and video-only content.",
    why: "", areas: [],
    fix: "No prerecorded audio-only or video-only media was found on the scanned pages, so this criterion does not apply to the current scope.",
  },
  {
    id: "1.2.2", name: "Captions (Prerecorded)", level: "A", principle: "Perceivable",
    guideline: "1.2 Time-based Media", method: "auto", result: "na",
    desc: "Captions are provided for all prerecorded audio in synchronised media.",
    why: "", areas: [],
    fix: "No prerecorded synchronised media was found on the scanned pages, so this criterion does not apply to the current scope.",
  },
  {
    id: "1.2.3", name: "Audio Description or Media Alternative (Prerecorded)", level: "A", principle: "Perceivable",
    guideline: "1.2 Time-based Media", method: "auto", result: "na",
    desc: "An audio description or full text alternative is provided for prerecorded video.",
    why: "", areas: [],
    fix: "No prerecorded video was found on the scanned pages, so this criterion does not apply.",
  },
  {
    id: "1.2.4", name: "Captions (Live)", level: "AA", principle: "Perceivable",
    guideline: "1.2 Time-based Media", method: "auto", result: "na",
    desc: "Captions are provided for all live audio content in synchronised media.",
    why: "", areas: [],
    fix: "No live media was found on the scanned pages, so this criterion does not apply.",
  },
  {
    id: "1.2.5", name: "Audio Description (Prerecorded)", level: "AA", principle: "Perceivable",
    guideline: "1.2 Time-based Media", method: "auto", result: "na",
    desc: "Audio description is provided for all prerecorded video content.",
    why: "", areas: [],
    fix: "No prerecorded video was found on the scanned pages, so this criterion does not apply.",
  },
  {
    id: "1.3.1", name: "Info and Relationships", level: "A", principle: "Perceivable",
    guideline: "1.3 Adaptable", method: "auto", result: "fail",
    desc: "Information, structure and relationships conveyed through presentation can be programmatically determined.",
    why: "The invoice line-items are built with <div> elements styled to look like a table, so the row/column relationship is lost to assistive technology. Form fields on the invoice page are also not associated with their <label>.",
    areas: [
      { page: "Invoice form", loc: "Line-items grid", detail: "Visual table built from <div>s — no <table>, <th> or role markup.", shot: { type: "table", label: "Line-items grid" } },
      { page: "Invoice form", loc: "\"Due date\" field", detail: "<input> has no associated <label for> or aria-label.", shot: { type: "form", label: "Due date field" } },
    ],
    fix: "Use semantic HTML: real <table> with <th scope> for tabular data, and associate every input with a <label for=\"…\"> or an aria-label. Where layout requires divs, add the appropriate ARIA roles (role=\"table\"/\"row\"/\"cell\").",
  },
  {
    id: "1.3.2", name: "Meaningful Sequence", level: "A", principle: "Perceivable",
    guideline: "1.3 Adaptable", method: "auto", result: "pass",
    desc: "When the sequence of content affects meaning, a correct reading order can be programmatically determined.",
    why: "", areas: [],
    fix: "The DOM order matches the visual reading order on all scanned pages; no CSS positioning reorders meaningful content.",
  },
  {
    id: "1.3.3", name: "Sensory Characteristics", level: "A", principle: "Perceivable",
    guideline: "1.3 Adaptable", method: "ai", result: "fail",
    desc: "Instructions don't rely solely on sensory characteristics such as shape, colour, size or location.",
    why: "Help text on the invoice form reads \"press the green button on the right to send\". This relies on colour and position alone — a screen-reader or low-vision user can't follow it. AI flagged the phrasing; confirm whether the button is also named in the instruction.",
    areas: [
      { page: "Invoice form", loc: "Send-help text", detail: "\"Press the green button on the right\" — relies on colour + position.", shot: { type: "link", label: "Instruction text" } },
    ],
    fix: "Refer to controls by their visible text label as well as any sensory cue, e.g. \"select the Send invoice button\".",
  },
  {
    id: "1.3.4", name: "Orientation", level: "AA", principle: "Perceivable",
    guideline: "1.3 Adaptable", method: "auto", result: "pass",
    desc: "Content does not restrict its view to a single display orientation, such as portrait or landscape.",
    why: "", areas: [],
    fix: "No orientation lock detected; layout works in both portrait and landscape.",
  },
  {
    id: "1.3.5", name: "Identify Input Purpose", level: "AA", principle: "Perceivable",
    guideline: "1.3 Adaptable", method: "auto", result: "pass",
    desc: "The purpose of input fields collecting user information can be programmatically determined (autocomplete).",
    why: "", areas: [],
    fix: "Name, email and address fields correctly use HTML autocomplete tokens.",
  },
  {
    id: "1.4.1", name: "Use of Color", level: "A", principle: "Perceivable",
    guideline: "1.4 Distinguishable", method: "ai", result: "fail",
    desc: "Colour is not used as the only visual means of conveying information.",
    why: "Invoice status is shown by colour alone — green dot for paid, red dot for overdue, with no text or shape difference. Users with colour-vision deficiency cannot tell them apart. AI flagged this; confirm whether a text label is present elsewhere in the row.",
    areas: [
      { page: "Dashboard", loc: "Invoice status column", detail: "Paid / overdue communicated only by a coloured dot.", shot: { type: "colordot", label: "Status column" } },
    ],
    fix: "Add a text label (\"Paid\", \"Overdue\") or a distinct icon shape next to the colour, so status does not rely on colour perception alone.",
  },
  {
    id: "1.4.2", name: "Audio Control", level: "A", principle: "Perceivable",
    guideline: "1.4 Distinguishable", method: "auto", result: "na",
    desc: "A mechanism is available to pause or stop audio that plays automatically for more than 3 seconds.",
    why: "", areas: [],
    fix: "No auto-playing audio was found on the scanned pages, so this criterion does not apply.",
  },
  {
    id: "1.4.3", name: "Contrast (Minimum)", level: "AA", principle: "Perceivable",
    guideline: "1.4 Distinguishable", method: "auto", result: "fail",
    desc: "Text has a contrast ratio of at least 4.5:1 (3:1 for large text) against its background.",
    why: "7 elements fall below the 4.5:1 minimum. The most severe is the placeholder text and the secondary buttons, measured at 2.1:1 — well under the AA threshold.",
    areas: [
      { page: "Login", loc: "Input placeholder text", detail: "#A9B0B3 on #FFFFFF = 2.1:1 (needs ≥ 4.5:1).", shot: { type: "contrast", label: "Placeholder", ratio: "2.1:1" } },
      { page: "Dashboard", loc: "\"Filter\" secondary button", detail: "#8C9498 on #EEF4F0 = 2.6:1 (needs ≥ 4.5:1).", shot: { type: "contrast", label: "Secondary button", ratio: "2.6:1" } },
      { page: "Invoice form", loc: "Helper text under fields", detail: "#9AA0A3 on #FFFFFF = 2.9:1.", shot: { type: "contrast", label: "Helper text", ratio: "2.9:1" } },
    ],
    fix: "Darken the foreground colours until they reach at least 4.5:1. For #A9B0B3 placeholders on white, use #6A7174 or darker. Use a contrast checker to verify each pairing before shipping.",
  },
  {
    id: "1.4.4", name: "Resize Text", level: "AA", principle: "Perceivable",
    guideline: "1.4 Distinguishable", method: "auto", result: "pass",
    desc: "Text can be resized up to 200% without loss of content or functionality.",
    why: "", areas: [],
    fix: "Layout uses relative units and reflows correctly at 200% zoom.",
  },
  {
    id: "1.4.5", name: "Images of Text", level: "AA", principle: "Perceivable",
    guideline: "1.4 Distinguishable", method: "ai", result: "fail",
    desc: "Real text is used instead of images of text, except where essential (e.g. logos).",
    why: "The promotional banner on the dashboard renders its headline and price as a flat image (\"banner_summer.png\"). The text can't be resized, recoloured or read by assistive technology. AI flagged it; confirm it isn't a logo or otherwise essential.",
    areas: [
      { page: "Dashboard", loc: "Promo banner headline", detail: "Headline + price baked into banner_summer.png — not live text.", shot: { type: "image", label: "Promo banner", alt: "banner_summer.png" } },
    ],
    fix: "Recreate the banner text as real HTML text styled with CSS. Reserve images of text for logos or cases where a specific presentation is essential.",
  },
  {
    id: "1.4.10", name: "Reflow", level: "AA", principle: "Perceivable",
    guideline: "1.4 Distinguishable", method: "auto", result: "fail",
    desc: "Content reflows to a single column at 320 CSS px width without two-dimensional scrolling.",
    why: "At 320px width the invoice table forces horizontal scrolling and the sidebar overlaps the main content.",
    areas: [
      { page: "Invoice form", loc: "Line-items table", detail: "Fixed 920px min-width causes horizontal scroll at 320px.", shot: { type: "reflow", label: "Invoice table @320px" } },
    ],
    fix: "Use responsive layout techniques (CSS grid/flex with wrapping, or a stacked card layout for tables on narrow viewports) so content reflows to one column without horizontal scrolling.",
  },
  {
    id: "1.4.11", name: "Non-text Contrast", level: "AA", principle: "Perceivable",
    guideline: "1.4 Distinguishable", method: "auto", result: "fail",
    desc: "UI components and meaningful graphics have a contrast ratio of at least 3:1 against adjacent colours.",
    why: "Input field borders and the unchecked checkbox outlines are #E2E6E8 on white = 1.3:1, far below the 3:1 needed to perceive the control boundary.",
    areas: [
      { page: "Login", loc: "Text input border", detail: "#E2E6E8 on #FFFFFF = 1.3:1 (needs ≥ 3:1).", shot: { type: "border", label: "Input border", ratio: "1.3:1" } },
    ],
    fix: "Use a border colour of at least #8E9598 (≈ 3:1 on white) for input and control outlines so their boundaries are perceivable.",
  },
  {
    id: "1.4.12", name: "Text Spacing", level: "AA", principle: "Perceivable",
    guideline: "1.4 Distinguishable", method: "auto", result: "pass",
    desc: "No loss of content when users override line height, paragraph, letter and word spacing.",
    why: "", areas: [],
    fix: "Content survives the WCAG text-spacing bookmarklet test without clipping.",
  },
  {
    id: "1.4.13", name: "Content on Hover or Focus", level: "AA", principle: "Perceivable",
    guideline: "1.4 Distinguishable", method: "ai", result: "fail",
    desc: "Additional content shown on hover/focus is dismissable, hoverable and persistent.",
    why: "The tooltips on the dashboard KPI cards disappear as soon as the pointer moves and can't be hovered to read longer text. They also can't be dismissed with Escape while leaving the trigger. AI suggests fail; verify the interaction manually.",
    areas: [
      { page: "Dashboard", loc: "KPI card tooltips", detail: "Tooltip not hoverable and not dismissable without moving focus.", shot: { type: "tabs", label: "KPI tooltip" } },
    ],
    fix: "Make hover/focus content hoverable (pointer can move onto it), dismissable with Escape, and persistent until dismissed or the trigger loses hover/focus.",
  },

  /* ============== 2 · OPERABLE ============== */
  {
    id: "2.1.1", name: "Keyboard", level: "A", principle: "Operable",
    guideline: "2.1 Keyboard Accessible", method: "ai", result: "fail",
    desc: "All functionality is operable through a keyboard interface.",
    why: "The custom date-picker and the \"Add line\" control respond only to mouse clicks (onClick on a <div> with no key handler / tabindex). AI could reach them by tabbing but could not activate with Enter/Space — confirm with manual keyboard testing.",
    areas: [
      { page: "Invoice form", loc: "Date-picker widget", detail: "<div onclick> with no tabindex or keydown handler.", shot: { type: "form", label: "Date-picker" } },
      { page: "Invoice form", loc: "\"Add line\" button", detail: "Clickable <span> — not focusable, not keyboard-operable." },
    ],
    fix: "Build interactive controls from native <button>/<a>, or add tabindex=\"0\", role and keydown handling (Enter & Space) to custom widgets. Ensure the date-picker is fully operable by keyboard.",
  },
  {
    id: "2.1.2", name: "No Keyboard Trap", level: "A", principle: "Operable",
    guideline: "2.1 Keyboard Accessible", method: "auto", result: "pass",
    desc: "Keyboard focus can be moved away from any component using only the keyboard.",
    why: "", areas: [],
    fix: "No focus traps detected. The cookie dialog correctly returns focus on close.",
  },
  {
    id: "2.1.4", name: "Character Key Shortcuts", level: "A", principle: "Operable",
    guideline: "2.1 Keyboard Accessible", method: "auto", result: "na",
    desc: "Single-character key shortcuts can be turned off, remapped, or are only active on focus.",
    why: "", areas: [],
    fix: "No single-character key shortcuts were detected on the scanned pages, so this criterion does not apply.",
  },
  {
    id: "2.2.1", name: "Timing Adjustable", level: "A", principle: "Operable",
    guideline: "2.2 Enough Time", method: "auto", result: "fail",
    desc: "Users can turn off, adjust or extend any time limit, with limited exceptions.",
    why: "The session expires after 15 minutes of inactivity and logs the user out with no warning and no way to extend. Users who need more time (or who rely on assistive technology) can lose unsaved invoice data.",
    areas: [
      { page: "All pages", loc: "Session timeout", detail: "15-min idle logout, no warning prompt, no extend option.", shot: { type: "skiplink", label: "Session timeout" } },
    ],
    fix: "Warn the user before the session ends and offer a simple way to extend it (e.g. a \"Stay signed in\" prompt with at least 20 seconds to respond), or let users disable/lengthen the limit.",
  },
  {
    id: "2.2.2", name: "Pause, Stop, Hide", level: "A", principle: "Operable",
    guideline: "2.2 Enough Time", method: "auto", result: "na",
    desc: "Moving, blinking or auto-updating content can be paused, stopped or hidden.",
    why: "", areas: [],
    fix: "No automatically moving, blinking or auto-updating content was found on the scanned pages, so this criterion does not apply.",
  },
  {
    id: "2.3.1", name: "Three Flashes or Below Threshold", level: "A", principle: "Operable",
    guideline: "2.3 Seizures and Physical Reactions", method: "auto", result: "pass",
    desc: "Content does not flash more than three times per second, or stays below the flash threshold.",
    why: "", areas: [],
    fix: "No flashing content was detected on the scanned pages.",
  },
  {
    id: "2.4.1", name: "Bypass Blocks", level: "A", principle: "Operable",
    guideline: "2.4 Navigable", method: "auto", result: "fail",
    desc: "A mechanism is available to bypass blocks of content repeated on multiple pages.",
    why: "No \"skip to main content\" link and no landmark regions (<main>, <nav>) were found, so keyboard users must tab through the full navigation on every page.",
    areas: [
      { page: "All pages", loc: "Document start", detail: "No skip link; no <main> / <nav> landmarks.", shot: { type: "skiplink", label: "Page start" } },
    ],
    fix: "Add a visible-on-focus \"Skip to main content\" link as the first focusable element, and wrap regions in landmark elements (<header>, <nav>, <main>, <footer>).",
  },
  {
    id: "2.4.2", name: "Page Titled", level: "A", principle: "Operable",
    guideline: "2.4 Navigable", method: "auto", result: "pass",
    desc: "Pages have titles that describe topic or purpose.",
    why: "", areas: [],
    fix: "Each scanned page has a unique, descriptive <title>.",
  },
  {
    id: "2.4.3", name: "Focus Order", level: "A", principle: "Operable",
    guideline: "2.4 Navigable", method: "ai", result: "pass",
    desc: "Focusable components receive focus in an order that preserves meaning and operability.",
    why: "AI traversed the tab order and found it follows the visual reading order on all pages. No positive tabindex values were detected. Confirm the modal focus sequence feels logical.",
    areas: [],
    fix: "Tab order matches reading order. Keep avoiding positive tabindex values.",
  },
  {
    id: "2.4.4", name: "Link Purpose (In Context)", level: "A", principle: "Operable",
    guideline: "2.4 Navigable", method: "ai", result: "fail",
    desc: "The purpose of each link can be determined from the link text alone or with its context.",
    why: "Multiple \"Read more\" and \"Click here\" links appear on the dashboard. Out of context (e.g. in a screen-reader links list) their destination is ambiguous. AI suggests fail; verify the surrounding context does not already disambiguate them.",
    areas: [
      { page: "Dashboard", loc: "Report cards", detail: "5× \"Read more\" links with identical, non-descriptive text.", shot: { type: "link", label: "Read more links" } },
    ],
    fix: "Make link text describe the destination (\"Read the Q2 VAT report\"), or add visually-hidden context. Avoid repeated generic phrases like \"Read more\" / \"Click here\".",
  },
  {
    id: "2.4.5", name: "Multiple Ways", level: "AA", principle: "Operable",
    guideline: "2.4 Navigable", method: "auto", result: "pass",
    desc: "More than one way is available to locate a page within a set of pages.",
    why: "", areas: [],
    fix: "Pages can be reached via both the primary navigation and a site search.",
  },
  {
    id: "2.4.6", name: "Headings and Labels", level: "AA", principle: "Operable",
    guideline: "2.4 Navigable", method: "ai", result: "pass",
    desc: "Headings and labels describe topic or purpose.",
    why: "AI reviewed the heading outline and form labels — they are descriptive and the heading hierarchy is logical (no skipped levels). Worth a quick human read for tone consistency.",
    areas: [],
    fix: "Headings and labels are clear and descriptive. No action required.",
  },
  {
    id: "2.4.7", name: "Focus Visible", level: "AA", principle: "Operable",
    guideline: "2.4 Navigable", method: "auto", result: "fail",
    desc: "Any keyboard-operable interface has a visible focus indicator.",
    why: "A global CSS rule sets outline: none on all interactive elements with no replacement, so keyboard focus is invisible across the app.",
    areas: [
      { page: "All pages", loc: "Global stylesheet", detail: "*:focus { outline: none } with no alternative focus style.", shot: { type: "focus", label: "Focus indicator removed" } },
    ],
    fix: "Remove the blanket outline: none, or replace it with a clearly visible focus style (e.g. a 2px solid outline with sufficient contrast and an offset) on every focusable element.",
  },
  {
    id: "2.5.1", name: "Pointer Gestures", level: "A", principle: "Operable",
    guideline: "2.5 Input Modalities", method: "auto", result: "pass",
    desc: "Functionality using multipoint or path-based gestures has a single-pointer alternative.",
    why: "", areas: [],
    fix: "No multipoint or path-based gestures are required to operate any feature.",
  },
  {
    id: "2.5.2", name: "Pointer Cancellation", level: "A", principle: "Operable",
    guideline: "2.5 Input Modalities", method: "auto", result: "pass",
    desc: "Functions triggered by a single pointer can be cancelled (no down-event activation).",
    why: "", areas: [],
    fix: "Actions complete on the up-event, allowing users to abort by moving away before releasing.",
  },
  {
    id: "2.5.3", name: "Label in Name", level: "A", principle: "Operable",
    guideline: "2.5 Input Modalities", method: "ai", result: "fail",
    desc: "For controls with visible text labels, the accessible name contains that visible text.",
    why: "The \"Send invoice\" button has aria-label=\"submit\", which does not contain its visible text. Voice-control users saying \"click Send invoice\" cannot activate it. AI flagged the mismatch.",
    areas: [
      { page: "Invoice form", loc: "\"Send invoice\" button", detail: "Visible text \"Send invoice\" but aria-label=\"submit\".", shot: { type: "button", label: "Send invoice button" } },
    ],
    fix: "Ensure the accessible name starts with or contains the visible label. Either remove the conflicting aria-label or set it to include \"Send invoice\".",
  },
  {
    id: "2.5.4", name: "Motion Actuation", level: "A", principle: "Operable",
    guideline: "2.5 Input Modalities", method: "auto", result: "na",
    desc: "Functionality triggered by device motion can also be operated by UI components and can be disabled.",
    why: "", areas: [],
    fix: "No motion-actuated functionality (shake, tilt) was found, so this criterion does not apply.",
  },

  /* ============== 3 · UNDERSTANDABLE ============== */
  {
    id: "3.1.1", name: "Language of Page", level: "A", principle: "Understandable",
    guideline: "3.1 Readable", method: "auto", result: "pass",
    desc: "The default human language of each page can be programmatically determined.",
    why: "", areas: [],
    fix: "Every page sets a valid lang attribute on <html>.",
  },
  {
    id: "3.1.2", name: "Language of Parts", level: "AA", principle: "Understandable",
    guideline: "3.1 Readable", method: "auto", result: "fail",
    desc: "The human language of each passage or phrase is programmatically determinable.",
    why: "The English-language interface includes Norwegian terms (\"Merverdiavgift\", \"Kontonummer\") with no lang attribute on those phrases, so a screen reader pronounces them with English phonetics.",
    areas: [
      { page: "Invoice form", loc: "Norwegian field labels", detail: "Inline Norwegian terms have no lang=\"nb\" on the element.", shot: { type: "form", label: "Mixed-language label" } },
    ],
    fix: "Wrap passages in a different language with an element carrying the correct lang attribute, e.g. <span lang=\"nb\">Merverdiavgift</span>.",
  },
  {
    id: "3.2.1", name: "On Focus", level: "A", principle: "Understandable",
    guideline: "3.2 Predictable", method: "auto", result: "pass",
    desc: "Receiving focus does not trigger an unexpected change of context.",
    why: "", areas: [],
    fix: "No component initiates a context change merely on receiving focus.",
  },
  {
    id: "3.2.2", name: "On Input", level: "A", principle: "Understandable",
    guideline: "3.2 Predictable", method: "ai", result: "pass",
    desc: "Changing a setting does not automatically cause an unexpected change of context.",
    why: "AI checked the form selects and toggles — none auto-submit or navigate on change. The country dropdown updates the VAT field inline, which is expected. A quick human confirm is worthwhile.",
    areas: [],
    fix: "Inputs do not cause unexpected context changes. No action required.",
  },
  {
    id: "3.2.3", name: "Consistent Navigation", level: "AA", principle: "Understandable",
    guideline: "3.2 Predictable", method: "auto", result: "pass",
    desc: "Navigation repeated across pages occurs in the same relative order.",
    why: "", areas: [],
    fix: "The primary navigation is consistent across all scanned pages.",
  },
  {
    id: "3.2.4", name: "Consistent Identification", level: "AA", principle: "Understandable",
    guideline: "3.2 Predictable", method: "auto", result: "pass",
    desc: "Components with the same functionality are identified consistently across pages.",
    why: "", areas: [],
    fix: "Icons and controls with the same function share consistent names and labels across the scanned pages.",
  },
  {
    id: "3.3.1", name: "Error Identification", level: "A", principle: "Understandable",
    guideline: "3.3 Input Assistance", method: "auto", result: "fail",
    desc: "Input errors are identified and described to the user in text.",
    why: "On the login form, an invalid email only turns the field border red. No text error message is rendered, and nothing is announced to assistive technology.",
    areas: [
      { page: "Login", loc: "Email field validation", detail: "Error shown by red border only — no text message, no aria.", shot: { type: "error", label: "Email validation" } },
    ],
    fix: "Render a text error message next to the field describing the problem, associate it with the input via aria-describedby, and expose it through an aria-live region.",
  },
  {
    id: "3.3.2", name: "Labels or Instructions", level: "A", principle: "Understandable",
    guideline: "3.3 Input Assistance", method: "ai", result: "fail",
    desc: "Labels or instructions are provided when content requires user input.",
    why: "Several fields rely on placeholder text as their only label, which disappears on input. The \"VAT number\" field has a specific format requirement that is never communicated. AI suggests fail.",
    areas: [
      { page: "Invoice form", loc: "Fields using placeholder-as-label", detail: "3 fields have no persistent <label>, only placeholder text.", shot: { type: "form", label: "Placeholder as label" } },
      { page: "Invoice form", loc: "VAT number field", detail: "Required format (e.g. NO999999999MVA) is never stated." },
    ],
    fix: "Provide a persistent visible <label> for every field, and surface format hints as instructional text (not just a placeholder) associated via aria-describedby.",
  },
  {
    id: "3.3.3", name: "Error Suggestion", level: "AA", principle: "Understandable",
    guideline: "3.3 Input Assistance", method: "ai", result: "fail",
    desc: "When an input error is detected and a correction is known, the suggestion is provided to the user.",
    why: "When the VAT number format is wrong, the form says only \"Invalid value\" without suggesting the correct format. AI suggests fail — a known correction exists but is not offered.",
    areas: [
      { page: "Invoice form", loc: "VAT number error", detail: "Message \"Invalid value\" gives no correction guidance." },
    ],
    fix: "When a correction is known, suggest it in the error text, e.g. \"VAT number should look like NO999999999MVA\".",
  },
  {
    id: "3.3.4", name: "Error Prevention (Legal, Financial, Data)", level: "AA", principle: "Understandable",
    guideline: "3.3 Input Assistance", method: "ai", result: "fail",
    desc: "Submissions with legal/financial consequences are reversible, checked, or confirmed.",
    why: "Sending an invoice is a financial, legally-binding action, but the \"Send invoice\" button fires immediately with no confirmation step, no review screen and no undo. AI suggests fail; confirm there is no confirmation elsewhere in the flow.",
    areas: [
      { page: "Invoice form", loc: "\"Send invoice\" action", detail: "No confirm / review / undo before a binding financial submission.", shot: { type: "button", label: "Send invoice button" } },
    ],
    fix: "Add a confirmation or review step before sending, allow the action to be reversed within a window, or check the entered data and let the user correct it before final submission.",
  },

  /* ============== 4 · ROBUST ============== */
  {
    id: "4.1.1", name: "Parsing", level: "A", principle: "Robust",
    guideline: "4.1 Compatible", method: "auto", result: "pass",
    desc: "Markup has complete start/end tags, no duplicate attributes, and unique IDs.",
    why: "", areas: [],
    fix: "No duplicate IDs or malformed nesting were detected in the scanned markup.",
  },
  {
    id: "4.1.2", name: "Name, Role, Value", level: "A", principle: "Robust",
    guideline: "4.1 Compatible", method: "auto", result: "fail",
    desc: "For all UI components, name, role and value can be programmatically determined and set.",
    why: "The custom toggle switches and the tab control are built from <div>s with no role, state or accessible name. Assistive technology announces them as plain text.",
    areas: [
      { page: "Settings", loc: "Notification toggles", detail: "<div> toggles with no role=\"switch\" or aria-checked.", shot: { type: "toggle", label: "Notification toggle" } },
      { page: "Dashboard", loc: "Period tabs", detail: "Tabs lack role=\"tab\"/\"tablist\" and aria-selected.", shot: { type: "tabs", label: "Period tabs" } },
    ],
    fix: "Use native controls where possible, or add the correct ARIA role, accessible name and state (aria-checked, aria-selected) to custom widgets and keep them updated.",
  },
  {
    id: "4.1.3", name: "Status Messages", level: "AA", principle: "Robust",
    guideline: "4.1 Compatible", method: "auto", result: "pass",
    desc: "Status messages can be programmatically determined through role or properties.",
    why: "", areas: [],
    fix: "The \"Invoice saved\" toast uses role=\"status\" and is announced correctly.",
  },
];

/* ---- Sample audits for the dashboard ---- */
const AUDITS = [
  {
    id: "a-eacc", product: "Visma eAccounting", standard: "WCAG 2.1 AA",
    date: "2026-06-08", owner: "You", scope: 3, status: "in-review",
    pass: 17, fail: 10, na: 9, ai: 14, urls: ["app.eaccounting.visma.com/login", "app.eaccounting.visma.com/dashboard", "app.eaccounting.visma.com/invoice/new"],
    shared: ["Marta Olsen", "Henrik Aas"],
  },
  { id: "a-payroll", product: "Visma Lønn (Payroll)", standard: "WCAG 2.2 AA", date: "2026-05-22", owner: "You", scope: 5, status: "done", pass: 41, fail: 11, na: 3, ai: 0, urls: [], shared: [] },
  { id: "a-expense", product: "Visma.net Expense", standard: "WCAG 2.1 AA", date: "2026-04-30", owner: "You", scope: 2, status: "done", pass: 38, fail: 9, na: 3, ai: 0, urls: [], shared: ["Design Systems guild"] },
  { id: "a-tripletex", product: "Tripletex Timesheet", standard: "WCAG 2.1 AA", date: "2026-06-02", owner: "Marta Olsen", scope: 4, status: "in-review", pass: 30, fail: 14, na: 6, ai: 3, urls: [], shared: ["You"], sharedBy: "Marta Olsen" },
  { id: "a-severa", product: "Severa PSA", standard: "WCAG 2.2 AAA", date: "2026-05-14", owner: "Jonas Kveld", scope: 6, status: "done", pass: 58, fail: 24, na: 4, ai: 0, urls: [], shared: ["You"], sharedBy: "Jonas Kveld" },
];

window.WCAG_DATA = { STANDARDS, PRINCIPLES, CRITERIA, AUDITS };
