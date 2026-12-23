"use strict";

const $ = (s, root = document) => root.querySelector(s);
const $$ = (s, root = document) => [...root.querySelectorAll(s)];
const el = (tag, props = {}, ...children) => {
  const node = Object.assign(document.createElement(tag), props);
  node.append(...children);
  return node;
};
const icon = name => el("span", { className: "ms", textContent: name });
const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));

// ---------- Storage (keeps working if the browser blocks it) ----------
function load(key, fallback, store = "localStorage") {
  try { return JSON.parse(window[store].getItem(key)) ?? fallback; } catch { return fallback; }
}
function save(key, value, store = "localStorage") {
  try { window[store].setItem(key, typeof value === "string" ? value : JSON.stringify(value)); } catch { /* storage unavailable */ }
}

// ---------- Color math ----------
const byte = v => clamp(Math.round(v), 0, 255).toString(16).padStart(2, "0");
const rgbToHex = (r, g, b, a = 1) => ("#" + byte(r) + byte(g) + byte(b) + (a < 1 ? byte(a * 255) : "")).toUpperCase();
function hexToRgb(hex) {
  const h = hex.slice(1);
  return { r: parseInt(h.slice(0, 2), 16), g: parseInt(h.slice(2, 4), 16), b: parseInt(h.slice(4, 6), 16),
           a: h.length === 8 ? Math.round(parseInt(h.slice(6), 16) / 255 * 100) / 100 : 1 };
}
function rgbString(hex) {
  const { r, g, b, a } = hexToRgb(hex);
  return a < 1 ? `rgba(${r}, ${g}, ${b}, ${a})` : `rgb(${r}, ${g}, ${b})`;
}
function hexToHslObject(hex) {
  let { r, g, b, a } = hexToRgb(hex);
  r /= 255; g /= 255; b /= 255;
  const max = Math.max(r, g, b), min = Math.min(r, g, b), d = max - min;
  const l = (max + min) / 2;
  let h = 0, s = 0;
  if (d) {
    s = d / (1 - Math.abs(2 * l - 1));
    h = max === r ? ((g - b) / d + 6) % 6 : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
    h *= 60;
  }
  return { h: Math.round(h) % 360, s: Math.round(s * 100), l: Math.round(l * 100), a };
}
function hslString(hex) {
  const { h, s, l, a } = hexToHslObject(hex);
  return a < 1 ? `hsla(${h}, ${s}%, ${l}%, ${a})` : `hsl(${h}, ${s}%, ${l}%)`;
}
function hslToHex({ h, s, l, a = 1 }) {
  const S = s / 100, L = l / 100;
  const f = n => {
    const k = (n + h / 30) % 12;
    return 255 * (L - S * Math.min(L, 1 - L) * Math.max(-1, Math.min(k - 3, 9 - k, 1)));
  };
  return rgbToHex(f(0), f(8), f(4), a);
}

const NAME_BY_HEX = new Map(NAMED_COLORS.map(([n, h]) => [h, n]));
const HEX_BY_NAME = new Map(NAMED_COLORS.map(([n, h]) => [n.toLowerCase(), h]));
const nameOf = hex => NAME_BY_HEX.get(hex) || "";

// Accepts a name, hex, rgb(), hsl() or "r, g, b". Returns "#RRGGBB(AA)" or null.
function parseColor(text) {
  const t = String(text).trim().toLowerCase();
  const named = HEX_BY_NAME.get(t.replace(/\s+/g, ""));
  if (named) return named;
  let m = t.match(/^#?([0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})$/);
  if (m) {
    const h = m[1].length < 6 ? [...m[1]].map(c => c + c).join("") : m[1];
    return "#" + h.toUpperCase();
  }
  m = t.match(/^(rgba?|hsla?)?\s*\(?\s*([\d.]+)\s*[, ]\s*([\d.]+)%?\s*[, ]\s*([\d.]+)%?\s*(?:[,/ ]\s*([\d.]+)\s*)?\)?$/);
  if (!m) return null;
  const [x, y, z] = [m[2], m[3], m[4]].map(Number);
  const a = m[5] === undefined ? 1 : Number(m[5]);
  if (![x, y, z, a].every(Number.isFinite) || a > 1) return null;
  if (m[1] && m[1].startsWith("hsl")) return (y <= 100 && z <= 100) ? hslToHex({ h: x % 360, s: y, l: z, a }) : null;
  return (x <= 255 && y <= 255 && z <= 255) ? rgbToHex(x, y, z, a) : null;
}

function textColor(hex) {
  const { r, g, b } = hexToRgb(hex);
  return (r * 299 + g * 587 + b * 114) / 1000 > 150 ? "#000" : "#FFF";
}
const linear = v => (v /= 255) <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
function luminance(hex) {
  const { r, g, b } = hexToRgb(hex);
  return 0.2126 * linear(r) + 0.7152 * linear(g) + 0.0722 * linear(b);
}
function toLab(hex) {
  const { r, g, b } = hexToRgb(hex);
  const R = linear(r), G = linear(g), B = linear(b);
  const f = v => v > 0.008856 ? Math.cbrt(v) : 7.787 * v + 16 / 116;
  const X = f((R * 0.4124 + G * 0.3576 + B * 0.1805) / 0.95047);
  const Y = f(R * 0.2126 + G * 0.7152 + B * 0.0722);
  const Z = f((R * 0.0193 + G * 0.1192 + B * 0.9505) / 1.08883);
  return { L: 116 * Y - 16, a: 500 * (X - Y), b: 200 * (Y - Z) };
}
function labToHex(L, a, b) {
  const fy = (L + 16) / 116;
  const inv = v => v ** 3 > 0.008856 ? v ** 3 : (v - 16 / 116) / 7.787;
  const X = inv(a / 500 + fy) * 0.95047, Y = inv(fy), Z = inv(fy - b / 200) * 1.08883;
  const gamma = v => 255 * clamp(v > 0.0031308 ? 1.055 * v ** (1 / 2.4) - 0.055 : 12.92 * v, 0, 1);
  return rgbToHex(gamma(X * 3.2406 - Y * 1.5372 - Z * 0.4986), gamma(-X * 0.9689 + Y * 1.8758 + Z * 0.0415), gamma(X * 0.0557 - Y * 0.204 + Z * 1.057));
}
const distance = (p, q) => Math.hypot(p.L - q.L, p.a - q.a, p.b - q.b);

// Colors within `radius` of the seed. Only the box around the seed is searched.
function similarColors(hex, radius, step, limit) {
  const seed = toLab(hex), found = new Map(), n = Math.floor(radius / step);
  for (let i = -n; i <= n; i++) for (let j = -n; j <= n; j++) for (let k = -n; k <= n; k++) {
    const L = seed.L + i * step, a = seed.a + j * step, b = seed.b + k * step;
    const d = Math.hypot(i, j, k) * step;
    if (d > radius || L < 0 || L > 100) continue;
    const h = labToHex(L, a, b);
    if (!found.has(h)) found.set(h, d);
  }
  return [...found].sort((x, y) => x[1] - y[1]).slice(0, limit).map(x => x[0]);
}

// ---------- Small helpers ----------
let toastTimer;
function toast(message) {
  const t = $("#toast");
  t.textContent = message;
  t.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove("show"), 1600);
}
function popEffect(node) {
  if (!node) return;
  node.classList.remove("copy-animation");
  void node.offsetWidth; // restart if tapped again
  node.classList.add("copy-animation");
  node.addEventListener("animationend", () => node.classList.remove("copy-animation"), { once: true });
}
async function copy(text) {
  if (!text) return;
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    const area = el("textarea", { value: text });
    document.body.append(area);
    area.select();
    const ok = document.execCommand("copy");
    area.remove();
    if (!ok) return toast("Couldn't copy");
  }
  toast("Copied " + (text.length > 30 ? "to clipboard" : text));
}
function paint(node, hex) {
  node.style.backgroundColor = hex;
  node.style.color = textColor(hex);
}
function chip(hex, onClick, label = hex) {
  const b = el("button", { className: "chip", textContent: label, type: "button", title: hex, onclick: onClick });
  paint(b, hex);
  return b;
}

document.addEventListener("click", e => {
  const node = e.target.closest('[title="Copy"], [title^="Copy "], [data-copy]');
  if (node) popEffect(node);
});

// ---------- Theme and color blindness ----------
let theme = "light";
try { theme = localStorage.getItem("theme") || (matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark"); } catch { /* storage unavailable */ }
function applyTheme() {
  document.documentElement.className = theme;
  $("#theme-btn .ms").textContent = theme === "light" ? "dark_mode" : "light_mode";
}
$("#theme-btn").onclick = () => { theme = theme === "light" ? "dark" : "light"; save("theme", theme); applyTheme(); applyPalette(current.slice(0, 7)); };
applyTheme();

const VISION = ["protanopia", "deuteranopia", "tritanopia", "achromatopsia"];
function applyVision(mode) {
  if (!VISION.includes(mode)) mode = "";
  // The filter goes on the root element so that fixed menus stay fixed.
  document.documentElement.style.filter = mode ? `url(#cb-${mode})` : "";
  $("#vision").value = mode;
  const c = $("#vision-chip");
  c.hidden = !mode;
  c.textContent = mode ? `Simulating ${mode} ✕` : "";
  save("vision", JSON.stringify(mode));
}
$("#vision").onchange = e => applyVision(e.target.value);
$("#vision-chip").onclick = () => applyVision("");
applyVision(load("vision", ""));

// ---------- Saved data ----------
const validList = v => Array.isArray(v) ? v.map(c => parseColor(c)).filter(Boolean) : [];
let bookmarks = validList(load("bookmarks", []));
let recent = validList(load("recent", []));
let draft = validList(load("draft", []));
let palettes = load("palettes", []);
if (!Array.isArray(palettes)) palettes = [];

function setBookmarkIcon(button, hex) {
  $(".ms", button).textContent = bookmarks.includes(hex) ? "bookmark_added" : "bookmark_add";
}
function toggleBookmark(hex) {
  bookmarks = bookmarks.includes(hex) ? bookmarks.filter(c => c !== hex) : [...bookmarks, hex];
  save("bookmarks", bookmarks);
  toast(bookmarks.includes(hex) ? "Bookmarked" : "Bookmark removed");
  setBookmarkIcon($("#output-bookmark"), current);
  setBookmarkIcon($("#modal-bookmark"), modalHex());
  if ($("#drawer").classList.contains("open")) renderBookmarks();
}
function remember(hex) {
  recent = [hex, ...recent.filter(c => c !== hex)].slice(0, 24);
  save("recent", recent);
  renderRecent();
}
function renderRecent() {
  $("#recent").replaceChildren(...recent.map(h => chip(h, () => openColor(h))));
  if (!recent.length) $("#recent").textContent = "Colors you open will appear here.";
}

// ---------- Palettes ----------
function addToDraft(hex) {
  if (draft.includes(hex)) return toast("Already in your palette");
  draft.push(hex);
  save("draft", draft);
  renderDraft();
  toast("Added to palette (see More)");
}
function renderDraft() {
  $("#draft").replaceChildren(...draft.map((h, i) => chip(h, () => { draft.splice(i, 1); save("draft", draft); renderDraft(); }, "✕ " + h)));
  if (!draft.length) $("#draft").textContent = "No colors added yet.";
}
function savePalette(name, colors) {
  palettes.unshift({ name, colors: [...colors] });
  save("palettes", palettes);
  renderPalettes();
  toast("Palette saved (see More)");
}
const paletteCss = p => ":root {\n" + p.colors.map((c, i) => `  --color-${i + 1}: ${c};`).join("\n") + "\n}\n";
function download(p) {
  const url = URL.createObjectURL(new Blob([paletteCss(p)], { type: "text/css" }));
  el("a", { href: url, download: (p.name.replace(/[^\w -]/g, "").trim() || "palette") + ".css" }).click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
function renderPalettes() {
  $("#palettes").replaceChildren(...palettes.map((p, i) => {
    const colors = validList(p.colors), item = { name: String(p.name), colors };
    const strip = el("div", { className: "strip" }, ...colors.map(h => {
      const b = el("button", { title: h, ariaLabel: h, onclick: () => openColor(h) });
      b.style.backgroundColor = h;
      return b;
    }));
    return el("div", { className: "palette-item" },
      el("strong", { textContent: item.name }), strip,
      el("div", { className: "row" },
        el("button", { className: "btn", textContent: "Copy", onclick: () => copy(colors.join(", ")) }),
        el("button", { className: "btn", textContent: "Download CSS", onclick: () => download(item) }),
        el("button", { className: "btn", textContent: "Delete", onclick: () => {
          if (!confirm(`Delete "${item.name}"?`)) return;
          palettes.splice(i, 1); save("palettes", palettes); renderPalettes();
        } })));
  }));
}
$("#palette-form").onsubmit = e => {
  e.preventDefault();
  if (!draft.length) return toast("Add some colors first");
  savePalette($("#palette-name").value.trim() || `Palette ${palettes.length + 1}`, draft);
  draft = []; save("draft", draft); renderDraft();
  e.target.reset();
};
$("#draft-clear").onclick = () => { draft = []; save("draft", draft); renderDraft(); };

// ---------- Bookmarks drawer ----------
function renderBookmarks() {
  const list = $("#bookmark-list");
  list.replaceChildren(...bookmarks.map(hex => {
    const swatch = el("button", { className: "swatch", ariaLabel: "Open " + hex, onclick: () => openColor(hex) });
    swatch.style.backgroundColor = hex;
    const line = text => el("button", { textContent: text, title: "Copy", onclick: () => copy(text) });
    const info = el("div", { className: "info" });
    if (nameOf(hex)) info.append(line(nameOf(hex)));
    info.append(line(hex), line(rgbString(hex)));
    const row = el("div", { className: "bookmark" });
    const remove = el("button", { className: "icon-btn", ariaLabel: "Remove bookmark", onclick: () => {
      remove.disabled = true;
      row.classList.add("leaving");
      setTimeout(() => row.classList.add("removing"), 300);
      setTimeout(() => toggleBookmark(hex), 600);
    } }, icon("bookmark_remove"));
    row.append(swatch, info, remove);
    return row;
  }));
  if (!bookmarks.length) list.textContent = "No bookmarks yet.";
}
function setDrawer(open) {
  if (open) renderBookmarks();
  $("#drawer").classList.toggle("open", open);
}
$("#bookmarks-btn").onclick = () => setDrawer(true);
$("#drawer-close").onclick = () => setDrawer(false);
$("#drawer").onclick = e => { if (e.target.id === "drawer") setDrawer(false); };

// ---------- Color popup ----------
let modalBase = "#000000", opacity = 100;
function modalHex() {
  return opacity >= 100 ? modalBase : modalBase + byte(opacity * 2.55).toUpperCase();
}
function renderModal() {
  const hex = modalHex(), swatch = $("#modal-swatch");
  swatch.style.backgroundColor = hex;
  // Mostly transparent colors take the text color of the page.
  swatch.style.color = opacity < 50 ? "var(--txt)" : textColor(modalBase);
  $("#modal-name").textContent = nameOf(hex);
  $("#modal-hex").textContent = hex;
  $("#modal-rgb").textContent = rgbString(hex);
  $("#opacity").value = opacity;
  if (document.activeElement !== $("#opacity-number")) $("#opacity-number").value = opacity;
  setBookmarkIcon($("#modal-bookmark"), hex);
}
function openColor(hex) {
  const { a } = hexToRgb(hex);
  modalBase = hex.slice(0, 7);
  opacity = Math.round(a * 100);
  $("#modal-nine").replaceChildren(...[1, 2, 3, 4, 5, 6, 7, 8, 9].map(i => {
    const d = el("div");
    d.style.backgroundColor = modalBase;
    d.style.opacity = i / 10;
    return d;
  }));
  setDrawer(false);
  $("#color-modal").hidden = false;
  renderModal();
  remember(hex);
  $("#modal-close").focus();
}
const closeModal = () => { $("#color-modal").hidden = true; };
$("#modal-close").onclick = closeModal;
$("#color-modal").onclick = e => { if (e.target.id === "color-modal") closeModal(); };
$("#opacity").oninput = e => { opacity = Number(e.target.value); renderModal(); };
$("#opacity-number").oninput = e => { opacity = clamp(Math.round(Number(e.target.value) || 0), 0, 100); renderModal(); };
$("#modal-hex").onclick = e => copy(e.target.textContent);
$("#modal-rgb").onclick = e => copy(e.target.textContent);
$("#modal-bookmark").onclick = () => toggleBookmark(modalHex());
$("#modal-palette").onclick = () => addToDraft(modalHex());

// ---------- Home: converter and harmonies ----------
let current = "#5F9EA0";
const fields = { "name-input": nameOf, "hex-input": h => h, "rgb-input": rgbString, "hsl-input": hslString };

const HARMONIES = [
  ["UI Theme Preview", c => themeFrom(c), ["Primary Text", "Secondary Text", "Highlight", "Border", "Accent"]],
  ["Monochrome", ({ h, s, l }) => [-40, -20, 0, 20, 40].map(d => ({ h, s, l: clamp(l + d, 0, 100) }))],
  ["Complementary", c => rotate(c, [0, 180])],
  ["Analogous", c => rotate(c, [-30, 0, 30])],
  ["Triadic", c => rotate(c, [0, 120, 240])],
  ["Tetradic", c => rotate(c, [0, 90, 180, 270])],
  ["Shades-Tints-Tones", ({ h, s, l }) => [...[-40, -20, 20, 40].map(d => ({ h, s, l: clamp(l + d, 0, 100) })), { h, s: Math.max(0, s - 20), l }]],
  ["Similar", c => aesthetic(c)],
];
function rotate({ h, s, l }, angles) { return angles.map(d => ({ h: (h + d + 360) % 360, s, l })); }
function aesthetic({ h, s, l }, count = 5) {
  const colors = [{ h, s, l }];
  for (let i = 1; i <= 2; i++) colors.push({ h, s: Math.max(0, s - i * 5), l: Math.min(100, l + i * 8) });
  for (let i = 1; colors.length < count; i++) colors.push({ h, s: Math.min(100, s + i * 5), l: Math.max(0, l - i * 8) });
  colors.push({ h, s: Math.max(0, s - 60), l: 95 }, { h, s: Math.max(0, s - 40), l: 20 });
  return colors.slice(0, count);
}
function themeFrom({ h, s, l }) {
  const light = textColor(hslToHex({ h, s, l })) === "#000";
  return [
    light ? { h: 0, s: 0, l: 7 } : { h: 0, s: 0, l: 100 },
    light ? { h: 0, s: 0, l: 0, a: 0.7 } : { h: 0, s: 0, l: 100, a: 0.7 },
    { h: (h + 180) % 360, s: Math.min(s + 10, 100), l },
    { h, s, l: clamp(l + (light ? -20 : 20), 0, 100) },
    { h: (h + 120) % 360, s, l },
  ];
}
function renderHarmonies() {
  const base = hexToHslObject(current);
  $("#harmonies").replaceChildren(...HARMONIES.map(([title, make, roles]) => {
    const colors = make(base).map(hslToHex);
    const strip = el("div", { className: "strip" }, ...colors.map((hex, i) => {
      const b = el("button", { title: "Copy " + hex, onclick: () => copy(hex) }, hex.slice(0, 7));
      paint(b, hex);
      if (roles) b.append(el("span", { className: "role", textContent: roles[i] }));
      return b;
    }));
    const saveBtn = el("button", { className: "icon-btn", title: "Save as palette", ariaLabel: `Save ${title} as palette`,
      onclick: () => savePalette(`${title} of ${current}`, colors) }, icon("library_add"));
    return el("div", { className: "harmony" }, el("header", {}, el("h3", { textContent: title }), saveBtn), strip);
  }));
}

// The whole page takes its shades from the current color.
function applyPalette(hex) {
  const { h, s } = hexToHslObject(hex);
  const root = document.documentElement.style;
  const shade = (sat, light) => `hsl(${h}, ${Math.min(s, sat)}%, ${light}%)`;
  const set = theme === "light"
    ? { bg: shade(35, 91), txt: shade(40, 10), muted: shade(30, 25), border: shade(30, 62), accent: shade(50, 25), "on-accent": "#fff", footer: shade(38, 40), menu: shade(38, 94), field: "#ffffffaa", glass: "#ffffff66", edge: "#ffffffaa" }
    : { bg: shade(28, 16), txt: shade(40, 94), muted: shade(25, 80), border: shade(25, 48), accent: shade(50, 76), "on-accent": shade(40, 10), footer: shade(35, 8), menu: shade(28, 22), field: "#00000040", glass: "#ffffff14", edge: "#ffffff26" };
  for (const [key, value] of Object.entries(set)) root.setProperty("--" + key, value);
  root.setProperty("--surface", set.glass);
  root.setProperty("--glow", hex);
}
function renderRelated() {
  const { h, s, l } = hexToHslObject(current);
  $("#related").replaceChildren(...[[-40, 0], [-20, 0], [0, 22], [30, 0], [180, 0]].map(([turn, lift]) => {
    const hex = hslToHex({ h: (h + turn + 360) % 360, s, l: Math.min(90, l + lift) });
    const b = el("button", { title: "Use " + hex, ariaLabel: "Use " + hex, onclick: () => setColor(hex) }, hex);
    paint(b, hex);
    return b;
  }));
}
$("#surprise").onclick = () => {
  let next;
  do next = NAMED_COLORS[Math.floor(Math.random() * NAMED_COLORS.length)][1]; while (next === current);
  setColor(next);
};
for (const id of ["hero-hex", "hero-rgb", "hero-hsl"]) $("#" + id).onclick = e => copy(e.currentTarget.textContent);
$("#quick-hex").addEventListener("input", e => { const hex = parseColor(e.target.value); if (hex) setColor(hex, "quick-hex"); });
$("#quick-hex").addEventListener("blur", e => { e.target.value = current; });

let harmonyFrame = 0;
function setColor(hex, source) {
  current = hex;
  const solid = hex.slice(0, 7), rgb = hexToRgb(solid);
  for (const [id, format] of Object.entries(fields)) if (id !== source) $("#" + id).value = format(hex);
  $("#color-input").value = solid.toLowerCase();
  for (const key of ["red", "green", "blue"]) $("#" + key).value = rgb[key[0]];
  paint($("#color-output"), hex);
  if (source !== "quick-hex") $("#quick-hex").value = hex;
  $("#hero-name").textContent = nameOf(hex) || hex;
  $("#hero-hex").textContent = hex;
  $("#hero-rgb").textContent = rgbString(hex);
  $("#hero-hsl").textContent = hslString(hex);
  applyPalette(solid);
  renderRelated();
  setBookmarkIcon($("#output-bookmark"), hex);
  cancelAnimationFrame(harmonyFrame);
  harmonyFrame = requestAnimationFrame(renderHarmonies);
}
for (const id of Object.keys(fields)) {
  const input = $("#" + id);
  input.addEventListener("input", () => { const hex = parseColor(input.value); if (hex) setColor(hex, id); });
  input.addEventListener("blur", () => { input.value = fields[id](current); });
}
$("#color-input").oninput = e => setColor(e.target.value.toUpperCase(), "color-input");
$$("[data-copy]").forEach(b => { b.onclick = () => copy($("#" + b.dataset.copy).value); });
$("#output-bookmark").onclick = () => toggleBookmark(current);
$("#output-palette").onclick = () => addToDraft(current);

// RGB sliders with press-and-hold step buttons
const fromSliders = () => setColor(rgbToHex($("#red").value, $("#green").value, $("#blue").value));
let holdTimer;
const stopHold = () => clearTimeout(holdTimer);
["Red", "Green", "Blue"].forEach(label => {
  const id = label.toLowerCase();
  const range = el("input", { type: "range", id, min: 0, max: 255, ariaLabel: label, oninput: fromSliders });
  const stepper = (delta, symbol) => {
    const step = () => { range.value = Number(range.value) + delta; fromSliders(); };
    const b = el("button", { className: "icon-btn", ariaLabel: `${delta > 0 ? "Increase" : "Decrease"} ${id}` }, icon(symbol));
    b.onpointerdown = e => {
      e.preventDefault();
      stopHold();
      step();
      let wait = 300;
      const repeat = () => { step(); wait = Math.max(50, wait - 25); holdTimer = setTimeout(repeat, wait); };
      holdTimer = setTimeout(repeat, wait);
    };
    b.onclick = e => { if (e.detail === 0) step(); }; // keyboard
    b.oncontextmenu = e => e.preventDefault();
    return b;
  };
  $("#sliders").append(el("div", { className: "slider-row" }, el("span", { textContent: label }), range, stepper(-1, "remove"), stepper(1, "add")));
});
addEventListener("pointerup", stopHold);
addEventListener("pointercancel", stopHold);
addEventListener("blur", stopHold);

// ---------- Home: pick from image ----------
const canvas = $("#image-canvas"), ctx = canvas.getContext("2d", { willReadFrequently: true });
const loupe = $("#loupe"), lctx = loupe.getContext("2d");

function loadImage(file) {
  if (!file || !file.type.startsWith("image/")) return toast("That is not an image");
  const url = URL.createObjectURL(file), img = new Image();
  img.onload = () => {
    const scale = Math.min(1, 1600 / Math.max(img.width || 800, img.height || 800));
    canvas.width = Math.max(1, Math.round((img.width || 800) * scale));
    canvas.height = Math.max(1, Math.round((img.height || 800) * scale));
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
    URL.revokeObjectURL(url);
    $("#drop-zone").hidden = true;
    $("#image-work").hidden = false;
    const main = mainColors(img);
    $("#image-colors").replaceChildren(...main.map(h => chip(h, () => { setColor(h); remember(h); })));
    if (!main.length) $("#image-colors").textContent = "This image is fully transparent.";
  };
  img.onerror = () => { URL.revokeObjectURL(url); toast("Couldn't open that image"); };
  img.src = url;
}

// Group similar pixels, then keep the most common groups that look different.
function mainColors(img, count = 6) {
  const small = el("canvas", { width: 120, height: 120 }), c = small.getContext("2d", { willReadFrequently: true });
  c.imageSmoothingEnabled = false;
  c.drawImage(img, 0, 0, 120, 120);
  const data = c.getImageData(0, 0, 120, 120).data, groups = new Map();
  for (let i = 0; i < data.length; i += 4) {
    if (data[i + 3] < 128) continue;
    const key = (data[i] >> 4 << 8) | (data[i + 1] >> 4 << 4) | (data[i + 2] >> 4);
    const g = groups.get(key) || [0, 0, 0, 0];
    g[0] += data[i]; g[1] += data[i + 1]; g[2] += data[i + 2]; g[3]++;
    groups.set(key, g);
  }
  const picked = [];
  for (const [r, g, b, n] of [...groups.values()].sort((x, y) => y[3] - x[3])) {
    const hex = rgbToHex(r / n, g / n, b / n), lab = toLab(hex);
    if (picked.every(p => distance(p.lab, lab) > 18)) picked.push({ hex, lab });
    if (picked.length === count) break;
  }
  return picked.map(p => p.hex);
}

function pixelAt(e) {
  const box = canvas.getBoundingClientRect();
  return {
    x: clamp(Math.floor((e.clientX - box.left) / box.width * canvas.width), 0, canvas.width - 1),
    y: clamp(Math.floor((e.clientY - box.top) / box.height * canvas.height), 0, canvas.height - 1),
  };
}
function showLoupe(e) {
  const { x, y } = pixelAt(e), wrap = $("#canvas-wrap").getBoundingClientRect();
  lctx.imageSmoothingEnabled = false;
  lctx.clearRect(0, 0, 110, 110);
  lctx.drawImage(canvas, x - 5, y - 5, 11, 11, 0, 0, 110, 110);
  lctx.strokeStyle = "#000"; lctx.lineWidth = 3; lctx.strokeRect(50, 50, 10, 10);
  lctx.strokeStyle = "#fff"; lctx.lineWidth = 1; lctx.strokeRect(50, 50, 10, 10);
  // Above the finger, or below it near the top edge
  const above = e.clientY - wrap.top - 140;
  loupe.style.left = clamp(e.clientX - wrap.left - 58, 0, wrap.width - 116) + "px";
  loupe.style.top = (above > 0 ? above : e.clientY - wrap.top + 30) + "px";
  loupe.hidden = false;
}
canvas.addEventListener("pointerdown", e => { canvas.setPointerCapture(e.pointerId); showLoupe(e); });
canvas.addEventListener("pointermove", e => { if (e.pointerType === "mouse" || canvas.hasPointerCapture(e.pointerId)) showLoupe(e); });
canvas.addEventListener("pointerup", e => {
  const { x, y } = pixelAt(e), [r, g, b, a] = ctx.getImageData(x, y, 1, 1).data;
  if (e.pointerType !== "mouse") loupe.hidden = true;
  if (!a) return toast("That spot is transparent");
  const hex = rgbToHex(r, g, b);
  setColor(hex);
  remember(hex);
  toast("Picked " + hex);
});
canvas.addEventListener("pointerleave", () => { loupe.hidden = true; });
canvas.addEventListener("pointercancel", () => { loupe.hidden = true; });

$("#image-file").onchange = e => { if (e.target.files[0]) loadImage(e.target.files[0]); e.target.value = ""; };
$("#image-remove").onclick = () => { $("#image-work").hidden = true; $("#drop-zone").hidden = false; };
addEventListener("paste", e => {
  const file = [...(e.clipboardData?.files || [])].find(f => f.type.startsWith("image/"));
  if (!file) return;
  e.preventDefault();
  show("home");
  loadImage(file);
});
const panel = $("#image-panel");
addEventListener("dragover", e => { if (e.dataTransfer?.types.includes("Files")) { e.preventDefault(); panel.classList.add("dragging"); } });
addEventListener("dragleave", e => { if (!e.relatedTarget) panel.classList.remove("dragging"); });
addEventListener("drop", e => {
  panel.classList.remove("dragging");
  if (!e.dataTransfer?.files.length) return;
  e.preventDefault();
  show("home");
  loadImage(e.dataTransfer.files[0]);
});

// ---------- Card lists with Sort and Similar ----------
function makeCard(hex, name = nameOf(hex)) {
  const b = el("button", { className: "card", onclick: () => openColor(hex) }, el("span", { textContent: name }), el("span", { textContent: hex }));
  paint(b, hex);
  return b;
}
function groupIndex(hex) {
  const { h, s, l } = hexToHslObject(hex);
  if (s < 10) return l <= 10 ? 0 : l >= 90 ? 2 : 1; // black, gray, white
  return 3 + Math.floor(((h + 22.5) % 360) / 45);    // red through pink
}
function createList(view) {
  const grid = $(".card-grid", view);
  const bar = $("#toolbar-template").content.firstElementChild.cloneNode(true);
  $(".toolbar-slot", view).append(bar);
  let base = [], items = [], shown = 0, sort = "default";
  const more = el("button", { className: "btn", textContent: "Show more", onclick: () => draw() });
  grid.after(more);

  function draw() {
    const next = items.slice(shown, shown + 240);
    grid.append(...next.map(h => makeCard(h)));
    shown += next.length;
    more.hidden = shown >= items.length;
  }
  function render(list) {
    items = [...list];
    const byName = (a, b) => (!nameOf(a) - !nameOf(b)) || (nameOf(a) || a).localeCompare(nameOf(b) || b);
    if (sort === "name") items.sort(byName);
    if (sort === "lightness") items.sort((a, b) => luminance(a) - luminance(b));
    if (sort === "group") items.sort((a, b) => groupIndex(a) - groupIndex(b));
    shown = 0;
    grid.replaceChildren();
    $(".count", bar).textContent = items.length + " colors";
    $$("[data-sort]", bar).forEach(b => b.setAttribute("aria-pressed", b.dataset.sort === sort));
    bar.hidden = !items.length;
    draw();
  }
  let visible = [];
  $$("[data-sort]", bar).forEach(b => {
    b.onclick = () => {
      sort = b.dataset.sort;
      if (sort === "default") visible = base;
      render(visible);
      closeMenus();
    };
  });
  $(".similar-form", bar).onsubmit = e => {
    e.preventDefault();
    const f = e.target.elements;
    const radius = clamp(Number(f.radius.value) || 20, 1, 60);
    const step = clamp(Number(f.step.value) || 5, 2, 30);
    const limit = clamp(Math.round(Number(f.limit.value)) || 50, 1, 100);
    closeMenus();
    toast("Generating…");
    setTimeout(() => {
      const result = new Set();
      for (const hex of base) similarColors(hex, radius, step, limit).forEach(h => result.add(h));
      visible = [...result];
      render(visible);
    }, 30);
  };
  return { set(list) { base = visible = [...list]; sort = "default"; render(base); } };
}
function closeMenus(except) {
  $$(".menu").forEach(m => {
    if (m === except) return;
    $(".menu-body", m).hidden = true;
    $(".menu-toggle", m).setAttribute("aria-expanded", "false");
  });
}
document.addEventListener("click", e => {
  const menu = e.target.closest(".menu");
  closeMenus(menu);
  const toggle = e.target.closest(".menu-toggle");
  if (!toggle) return;
  const body = $(".menu-body", menu);
  body.hidden = !body.hidden;
  toggle.setAttribute("aria-expanded", !body.hidden);
});

const namedList = createList($("#view-named"));
const searchList = createList($("#view-search"));
searchList.set([]);

// ---------- Search ----------
const searchBox = $("#search-box");
let history_ = load("history", [], "sessionStorage");
if (!Array.isArray(history_)) history_ = [];
const INDEX = NAMED_COLORS.map(([name, hex]) => ({
  name, hex,
  keys: [name, hex.slice(1), rgbString(hex), hslString(hex)].map(k => k.toLowerCase().replace(/\s+/g, "")),
}));

function matches(text) {
  const q = text.toLowerCase().replace(/\s+/g, "").replace(/^#/, "");
  if (!q) return [];
  const starts = INDEX.filter(c => c.keys.some(k => k.startsWith(q) || k.replace(/^(rgb|hsl)\(/, "").startsWith(q)));
  const includes = INDEX.filter(c => !starts.includes(c) && c.keys.some(k => k.includes(q)));
  return [...starts, ...includes];
}
function results(text) {
  const found = new Set();
  const exact = parseColor(text);
  if (exact) found.add(exact);
  matches(text).forEach(c => found.add(c.hex));
  // Also pick out every color written inside a longer phrase.
  const parts = text.match(/(rgba?|hsla?)\([^)]*\)|#[0-9a-f]+|[a-z0-9]+/gi) || [];
  if (parts.length > 1) parts.map(parseColor).filter(Boolean).forEach(h => found.add(h));
  return [...found];
}
function suggest() {
  const text = searchBox.value.trim();
  const list = text ? matches(text).slice(0, 8).map(c => c.name) : history_.slice(0, 8);
  $("#suggestions").replaceChildren(...list.map(value => el("div", { className: "suggestion" },
    el("button", { type: "button", textContent: value, onclick: () => runSearch(value) }),
    el("button", { type: "button", className: "icon-btn", ariaLabel: "Edit " + value, onclick: () => { searchBox.value = value; searchBox.focus(); suggest(); } }, icon("north_west")))));
}
function runSearch(value) {
  const text = value.trim();
  if (!text) return;
  searchBox.value = text;
  const found = results(text);
  searchList.set(found);
  $("#search-status").textContent = found.length ? "" : `No color found for “${text}”.`;
  $("#suggestions").replaceChildren();
  history_ = [text, ...history_.filter(h => h !== text)].slice(0, 20);
  save("history", history_, "sessionStorage");
  searchBox.blur();
}
searchBox.addEventListener("input", () => {
  if (!searchBox.value) { searchList.set([]); $("#search-status").textContent = ""; }
  suggest();
});
searchBox.addEventListener("focus", suggest);
$("#search-form").onsubmit = e => { e.preventDefault(); runSearch(searchBox.value); };

// ---------- Spectrum: its own scroller, so all 16,777,216 colors are reachable ----------
const TOTAL = 256 ** 3, ROW = 146, GAP = 10;
const win = $("#spectrum-window"), sbar = $("#spectrum-bar"), thumb = $("#spectrum-thumb");
let cols = 3, top_ = 0, cards = [], glide = 0;
const colorAt = i => "#" + i.toString(16).padStart(6, "0").toUpperCase();
const maxTop = () => Math.max(0, Math.ceil(TOTAL / cols) * ROW - win.clientHeight);

// The track shows the average color found at each height (red rises from top to bottom).
sbar.style.background = `linear-gradient(${Array.from({ length: 9 }, (_, i) => rgbToHex(i * 255 / 8, 128, 128)).join(",")})`;

function layout() {
  if (!win.clientHeight) return;
  const first = Math.floor(top_ / ROW) * cols;
  cols = Math.max(2, Math.floor((win.clientWidth + GAP) / 110));
  top_ = Math.floor(first / cols) * ROW;
  const needed = (Math.ceil(win.clientHeight / ROW) + 2) * cols;
  cards = Array.from({ length: needed }, () => {
    const b = el("button", { className: "card", tabIndex: -1 }, el("span"), el("span"));
    b.onclick = () => { if (!moved) openColor(b.lastChild.textContent); };
    return b;
  });
  win.replaceChildren(...cards);
  drawSpectrum();
}
function drawSpectrum() {
  top_ = clamp(top_, 0, maxTop());
  const row = Math.floor(top_ / ROW), offset = top_ - row * ROW;
  const width = (win.clientWidth - (cols - 1) * GAP) / cols;
  cards.forEach((b, i) => {
    const index = row * cols + i;
    b.hidden = index >= TOTAL;
    if (b.hidden) return;
    const hex = colorAt(index);
    b.style.width = width + "px";
    b.style.transform = `translate(${(i % cols) * (width + GAP)}px, ${Math.floor(i / cols) * ROW - offset}px)`;
    b.firstChild.textContent = nameOf(hex);
    b.lastChild.textContent = hex;
    paint(b, hex);
  });
  const share = maxTop() ? top_ / maxTop() : 0;
  thumb.style.top = `calc(${share * 100}% - ${share * 38}px)`;
  thumb.style.backgroundColor = colorAt(Math.min(TOTAL - 1, row * cols));
  sbar.setAttribute("aria-valuenow", Math.round(share * 100));
  sbar.setAttribute("aria-valuetext", colorAt(Math.min(TOTAL - 1, row * cols)));
  updateToTop();
}
function scrollSpectrum(delta) { top_ += delta; drawSpectrum(); }
const stopGlide = () => cancelAnimationFrame(glide);

win.addEventListener("wheel", e => {
  e.preventDefault();
  stopGlide();
  scrollSpectrum(e.deltaY * (e.deltaMode === 1 ? 32 : e.deltaMode === 2 ? win.clientHeight : 1));
}, { passive: false });

let dragY = null, startY = 0, moved = false, speed = 0, lastTime = 0;
win.addEventListener("pointerdown", e => { stopGlide(); dragY = startY = e.clientY; moved = false; speed = 0; lastTime = e.timeStamp; });
win.addEventListener("pointermove", e => {
  if (dragY === null) return;
  if (!moved && Math.abs(e.clientY - startY) < 6) return;
  if (!moved) win.setPointerCapture(e.pointerId);
  moved = true;
  const delta = dragY - e.clientY;
  speed = delta / Math.max(1, e.timeStamp - lastTime);
  dragY = e.clientY;
  lastTime = e.timeStamp;
  scrollSpectrum(delta);
});
function endDrag() {
  if (dragY === null) return;
  dragY = null;
  let v = speed * 16;
  const step = () => { if (Math.abs(v) < 0.5) return; scrollSpectrum(v); v *= 0.95; glide = requestAnimationFrame(step); };
  if (moved) step();
}
win.addEventListener("pointerup", endDrag);
win.addEventListener("pointercancel", endDrag);

function seek(e) {
  const box = sbar.getBoundingClientRect();
  top_ = clamp((e.clientY - box.top - 19) / (box.height - 38), 0, 1) * maxTop();
  drawSpectrum();
}
sbar.addEventListener("pointerdown", e => { stopGlide(); sbar.setPointerCapture(e.pointerId); seek(e); });
sbar.addEventListener("pointermove", e => { if (sbar.hasPointerCapture(e.pointerId)) seek(e); });
function spectrumKeys(e) {
  const page = win.clientHeight;
  const moves = { ArrowDown: ROW, ArrowUp: -ROW, PageDown: page, PageUp: -page, Home: -Infinity, End: Infinity };
  if (!(e.key in moves)) return;
  e.preventDefault();
  stopGlide();
  scrollSpectrum(moves[e.key]);
}
win.addEventListener("keydown", spectrumKeys);
sbar.addEventListener("keydown", spectrumKeys);
new ResizeObserver(layout).observe(win);
// Fill the screen without sliding under the bottom bar.
function fitSpectrum() {
  if (view !== "spectrum") return;
  const box = $("#spectrum"), reserve = matchMedia("(min-width: 900px)").matches ? 40 : 90;
  box.style.height = Math.max(240, innerHeight - (box.getBoundingClientRect().top + scrollY) - reserve) + "px";
}
addEventListener("resize", fitSpectrum);
document.fonts?.ready.then(fitSpectrum);

// ---------- Contrast checker ----------
function contrast() {
  const fg = $("#fg-color").value.toUpperCase(), bg = $("#bg-color").value.toUpperCase();
  const [hi, lo] = [luminance(fg), luminance(bg)].sort((a, b) => b - a);
  const ratio = (hi + 0.05) / (lo + 0.05);
  Object.assign($("#contrast-sample").style, { color: fg, backgroundColor: bg });
  // Rounded down so that a failing ratio never reads as a pass.
  $("#ratio").textContent = (Math.floor(ratio * 100) / 100).toFixed(2) + " : 1";
  $("#verdicts").replaceChildren(...[["AA normal text", 4.5], ["AA large text", 3], ["AAA normal text", 7], ["AAA large text", 4.5]]
    .map(([label, need]) => el("li", { textContent: `${ratio >= need ? "✅ Pass" : "❌ Fail"} — ${label}` })));
}
for (const side of ["fg", "bg"]) {
  const picker = $(`#${side}-color`), text = $(`#${side}-hex`);
  picker.value = side === "fg" ? "#102525" : "#c0e0e0";
  text.value = picker.value.toUpperCase();
  picker.oninput = () => { text.value = picker.value.toUpperCase(); contrast(); };
  text.oninput = () => { const h = parseColor(text.value); if (h) { picker.value = h.slice(0, 7).toLowerCase(); contrast(); } };
  text.onblur = () => { text.value = picker.value.toUpperCase(); };
}
$("#swap").onclick = () => {
  const a = $("#fg-color"), b = $("#bg-color");
  [a.value, b.value] = [b.value, a.value];
  $("#fg-hex").value = a.value.toUpperCase();
  $("#bg-hex").value = b.value.toUpperCase();
  contrast();
};

// ---------- Sidebar: on wide screens the title and actions live inside the menu ----------
const wide = matchMedia("(min-width: 900px)");
function arrange() {
  if (wide.matches) {
    $("#nav").prepend($("#title"));
    $("#nav").append($("#top-actions"));
  } else {
    $("#top-bar").append($("#title"), $("#top-actions"));
  }
}
wide.addEventListener("change", arrange);
arrange();

// ---------- Navigation ----------
const VIEWS = ["spectrum", "named", "home", "search", "more"];
let view = "";
function show(name) {
  if (name === view) return; // clicking the open section does nothing
  view = name;
  document.body.dataset.view = name;
  stopGlide();
  closeMenus();
  $$(".view").forEach(v => { v.hidden = v.id !== "view-" + name; });
  $$("#nav button[data-view]").forEach(b => b.dataset.view === name ? b.setAttribute("aria-current", "page") : b.removeAttribute("aria-current"));
  if (hashView() !== name) location.hash = "/" + name;
  scrollTo(0, 0);
  fitSpectrum();
  if (name === "search") searchBox.focus();
  updateToTop();
}
$$("#nav button[data-view]").forEach(b => { b.onclick = () => show(b.dataset.view); });
// "#/name" rather than "#name", so the browser never jumps to an element id.
const hashView = () => location.hash.slice(2);
const routeView = () => VIEWS.includes(hashView()) ? hashView() : "home";
addEventListener("hashchange", () => show(routeView()));

function updateToTop() {
  $("#to-top").hidden = !(view === "spectrum" ? top_ > 300 : scrollY > 300);
}
addEventListener("scroll", updateToTop, { passive: true });
$("#to-top").onclick = () => {
  if (view === "spectrum") { stopGlide(); top_ = 0; drawSpectrum(); }
  scrollTo({ top: 0, behavior: "smooth" });
};
addEventListener("keydown", e => {
  if (e.key !== "Escape") return;
  closeModal();
  setDrawer(false);
  closeMenus();
});

// ---------- Footer waves (only animate while on screen) ----------
const waves = [
  "M 0 250 C 600 450 650 100 1300 250", "M 0 250 C 600 100 650 450 1300 250",
  "M 0 250 C 950 350 950 150 1300 250", "M 0 250 C 350 150 350 350 1300 250",
].map(d => `path('${d} L 1300 550 L 0 550 L 0 250')`);
if (Element.prototype.animate) {
  const animations = $$(".wave-svg path").map((p, i) =>
    p.animate([{ d: waves[i] }, { d: waves[i ^ 1] }, { d: waves[i] }], { duration: 5000, iterations: Infinity, delay: [1000, 0, 2000, 0][i] }));
  new IntersectionObserver(([entry]) => animations.forEach(a => entry.isIntersecting ? a.play() : a.pause())).observe($("footer"));
}

// ---------- Start ----------
namedList.set(NAMED_COLORS.map(c => c[1]));
setColor(current);
renderRecent();
renderDraft();
renderPalettes();
contrast();
const first = routeView();
history.replaceState(null, "", "#/" + first); // so the Back button can leave the site
show(first);
