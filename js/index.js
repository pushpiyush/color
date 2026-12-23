const colorNameArray = [
  ["AliceBlue","#F0F8FF","rgb(240,248,255)","hsl(208,100%,97%)"],
  ["AntiqueWhite","#FAEBD7","rgb(250,235,215)","hsl(34,78%,91%)"],
  ["Aqua","#00FFFF","rgb(0,255,255)","hsl(180,100%,50%)"],
  ["Aquamarine","#7FFFD4","rgb(127,255,212)","hsl(160,100%,75%)"],
  ["Azure","#F0FFFF","rgb(240,255,255)","hsl(180,100%,97%)"],
  ["Beige","#F5F5DC","rgb(245,245,220)","hsl(60,56%,91%)"],
  ["Bisque","#FFE4C4","rgb(255,228,196)","hsl(33,100%,88%)"],
  ["Black","#000000","rgb(0,0,0)","hsl(0,0%,0%)"],
  ["BlanchedAlmond","#FFEBCD","rgb(255,235,205)","hsl(36,100%,90%)"],
  ["Blue","#0000FF","rgb(0,0,255)","hsl(240,100%,50%)"],
  ["BlueViolet","#8A2BE2","rgb(138,43,226)","hsl(271,76%,53%)"],
  ["Brown","#A52A2A","rgb(165,42,42)","hsl(0,59%,41%)"],
  ["BurlyWood","#DEB887","rgb(222,184,135)","hsl(34,57%,70%)"],
  ["CadetBlue","#5F9EA0","rgb(95,158,160)","hsl(182,25%,50%)"],
  ["Chartreuse","#7FFF00","rgb(127,255,0)","hsl(90,100%,50%)"],
  ["Chocolate","#D2691E","rgb(210,105,30)","hsl(25,75%,47%)"],
  ["Coral","#FF7F50","rgb(255,127,80)","hsl(16,100%,66%)"],
  ["CornflowerBlue","#6495ED","rgb(100,149,237)","hsl(219,79%,66%)"],
  ["Cornsilk","#FFF8DC","rgb(255,248,220)","hsl(48,100%,93%)"],
  ["Crimson","#DC143C","rgb(220,20,60)","hsl(348,83%,47%)"],
  ["Cyan","#00FFFF","rgb(0,255,255)","hsl(180,100%,50%)"],
  ["DarkBlue","#00008B","rgb(0,0,139)","hsl(240,100%,27%)"],
  ["DarkCyan","#008B8B","rgb(0,139,139)","hsl(180,100%,27%)"],
  ["DarkGoldenRod","#B8860B","rgb(184,134,11)","hsl(43,89%,38%)"],
  ["DarkGray","#A9A9A9","rgb(169,169,169)","hsl(0,0%,66%)"],
  ["DarkGreen","#006400","rgb(0,100,0)","hsl(120,100%,20%)"],
  ["DarkKhaki","#BDB76B","rgb(189,183,107)","hsl(56,38%,58%)"],
  ["DarkMagenta","#8B008B","rgb(139,0,139)","hsl(300,100%,27%)"],
  ["DarkOliveGreen","#556B2F","rgb(85,107,47)","hsl(82,39%,30%)"],
  ["DarkOrange","#FF8C00","rgb(255,140,0)","hsl(32,100%,50%)"],
  ["DarkOrchid","#9932CC","rgb(153,50,204)","hsl(280,61%,50%)"],
  ["DarkRed","#8B0000","rgb(139,0,0)","hsl(0,100%,27%)"],
  ["DarkSalmon","#E9967A","rgb(233,150,122)","hsl(15,72%,70%)"],
  ["DarkSeaGreen","#8FBC8F","rgb(143,188,143)","hsl(120,25%,60%)"],
  ["DarkSlateBlue","#483D8B","rgb(72,61,139)","hsl(248,39%,39%)"],
  ["DarkSlateGray","#2F4F4F","rgb(47,79,79)","hsl(180,25%,25%)"],
  ["DarkTurquoise","#00CED1","rgb(0,206,209)","hsl(181,100%,41%)"],
  ["DarkViolet","#9400D3","rgb(148,0,211)","hsl(282,100%,41%)"],
  ["DeepPink","#FF1493","rgb(255,20,147)","hsl(328,100%,54%)"],
  ["DeepSkyBlue","#00BFFF","rgb(0,191,255)","hsl(195,100%,50%)"],
  ["DimGray","#696969","rgb(105,105,105)","hsl(0,0%,41%)"],
  ["DodgerBlue","#1E90FF","rgb(30,144,255)","hsl(210,100%,56%)"],
  ["FireBrick","#B22222","rgb(178,34,34)","hsl(0,68%,42%)"],
  ["FloralWhite","#FFFAF0","rgb(255,250,240)","hsl(40,100%,97%)"],
  ["ForestGreen","#228B22","rgb(34,139,34)","hsl(120,61%,34%)"],
  ["Fuchsia","#FF00FF","rgb(255,0,255)","hsl(300,100%,50%)"],
  ["Gainsboro","#DCDCDC","rgb(220,220,220)","hsl(0,0%,86%)"],
  ["GhostWhite","#F8F8FF","rgb(248,248,255)","hsl(240,100%,99%)"],
  ["Gold","#FFD700","rgb(255,215,0)","hsl(51,100%,50%)"],
  ["GoldenRod","#DAA520","rgb(218,165,32)","hsl(43,74%,49%)"],
  ["Gray","#808080","rgb(128,128,128)","hsl(0,0%,50%)"],
  ["Green","#008000","rgb(0,128,0)","hsl(120,100%,25%)"],
  ["GreenYellow","#ADFF2F","rgb(173,255,47)","hsl(84,100%,59%)"],
  ["HoneyDew","#F0FFF0","rgb(240,255,240)","hsl(120,100%,97%)"],
  ["HotPink","#FF69B4","rgb(255,105,180)","hsl(330,100%,71%)"],
  ["IndianRed","#CD5C5C","rgb(205,92,92)","hsl(0,53%,58%)"],
  ["Indigo","#4B0082","rgb(75,0,130)","hsl(275,100%,25%)"],
  ["Ivory","#FFFFF0","rgb(255,255,240)","hsl(60,100%,97%)"],
  ["Khaki","#F0E68C","rgb(240,230,140)","hsl(54,77%,75%)"],
  ["Lavender","#E6E6FA","rgb(230,230,250)","hsl(240,67%,94%)"],
  ["LavenderBlush","#FFF0F5","rgb(255,240,245)","hsl(340,100%,97%)"],
  ["LawnGreen","#7CFC00","rgb(124,252,0)","hsl(90,100%,49%)"],
  ["LemonChiffon","#FFFACD","rgb(255,250,205)","hsl(54,100%,90%)"],
  ["LightBlue","#ADD8E6","rgb(173,216,230)","hsl(195,53%,79%)"],
  ["LightCoral","#F08080","rgb(240,128,128)","hsl(0,79%,72%)"],
  ["LightCyan","#E0FFFF","rgb(224,255,255)","hsl(180,100%,94%)"],
  ["LightGoldenRodYellow","#FAFAD2","rgb(250,250,210)","hsl(60,80%,90%)"],
  ["LightGray","#D3D3D3","rgb(211,211,211)","hsl(0,0%,83%)"],
  ["LightGreen","#90EE90","rgb(144,238,144)","hsl(120,73%,75%)"],
  ["LightPink","#FFB6C1","rgb(255,182,193)","hsl(351,100%,86%)"],
  ["LightSalmon","#FFA07A","rgb(255,160,122)","hsl(17,100%,74%)"],
  ["LightSeaGreen","#20B2AA","rgb(32,178,170)","hsl(177,70%,41%)"],
  ["LightSkyBlue","#87CEFA","rgb(135,206,250)","hsl(203,92%,75%)"],
  ["LightSlateGray","#778899","rgb(119,136,153)","hsl(210,14%,53%)"],
  ["LightSteelBlue","#B0C4DE","rgb(176,196,222)","hsl(214,41%,78%)"],
  ["LightYellow","#FFFFE0","rgb(255,255,224)","hsl(60,100%,94%)"],
  ["Lime","#00FF00","rgb(0,255,0)","hsl(120,100%,50%)"],
  ["LimeGreen","#32CD32","rgb(50,205,50)","hsl(120,61%,50%)"],
  ["Linen","#FAF0E6","rgb(250,240,230)","hsl(30,67%,94%)"],
  ["Magenta","#FF00FF","rgb(255,0,255)","hsl(300,100%,50%)"],
  ["Maroon","#800000","rgb(128,0,0)","hsl(0,100%,25%)"],
  ["MediumAquaMarine","#66CDAA","rgb(102,205,170)","hsl(160,51%,60%)"],
  ["MediumBlue","#0000CD","rgb(0,0,205)","hsl(240,100%,40%)"],
  ["MediumOrchid","#BA55D3","rgb(186,85,211)","hsl(288,59%,58%)"],
  ["MediumPurple","#9370DB","rgb(147,112,219)","hsl(260,60%,65%)"],
  ["MediumSeaGreen","#3CB371","rgb(60,179,113)","hsl(147,50%,47%)"],
  ["MediumSlateBlue","#7B68EE","rgb(123,104,238)","hsl(249,80%,66%)"],
  ["MediumSpringGreen","#00FA9A","rgb(0,250,154)","hsl(157,100%,49%)"],
  ["MediumTurquoise","#48D1CC","rgb(72,209,204)","hsl(178,60%,55%)"],
  ["MediumVioletRed","#C71585","rgb(199,21,133)","hsl(322,81%,43%)"],
  ["MidnightBlue","#191970","rgb(25,25,112)","hsl(240,64%,27%)"],
  ["MintCream","#F5FFFA","rgb(245,255,250)","hsl(150,100%,98%)"],
  ["MistyRose","#FFE4E1","rgb(255,228,225)","hsl(6,100%,94%)"],
  ["Moccasin","#FFE4B5","rgb(255,228,181)","hsl(38,100%,85%)"],
  ["NavajoWhite","#FFDEAD","rgb(255,222,173)","hsl(36,100%,84%)"],
  ["Navy","#000080","rgb(0,0,128)","hsl(240,100%,25%)"],
  ["OldLace","#FDF5E6","rgb(253,245,230)","hsl(39,85%,94%)"],
  ["Olive","#808000","rgb(128,128,0)","hsl(60,100%,25%)"],
  ["OliveDrab","#6B8E23","rgb(107,142,35)","hsl(80,60%,35%)"],
  ["Orange","#FFA500","rgb(255,165,0)","hsl(39,100%,50%)"],
  ["OrangeRed","#FF4500","rgb(255,69,0)","hsl(16,100%,50%)"],
  ["Orchid","#DA70D6","rgb(218,112,214)","hsl(302,59%,65%)"],
  ["PaleGoldenRod","#EEE8AA","rgb(238,232,170)","hsl(55,67%,80%)"],
  ["PaleGreen","#98FB98","rgb(152,251,152)","hsl(120,93%,79%)"],
  ["PaleTurquoise","#AFEEEE","rgb(175,238,238)","hsl(180,65%,81%)"],
  ["PaleVioletRed","#DB7093","rgb(219,112,147)","hsl(340,59%,65%)"],
  ["PapayaWhip","#FFEFD5","rgb(255,239,213)","hsl(37,100%,92%)"],
  ["PeachPuff","#FFDAB9","rgb(255,218,185)","hsl(28,100%,86%)"],
  ["Peru","#CD853F","rgb(205,133,63)","hsl(30,59%,53%)"],
  ["Pink","#FFC0CB","rgb(255,192,203)","hsl(350,100%,88%)"],
  ["Plum","#DDA0DD","rgb(221,160,221)","hsl(300,47%,75%)"],
  ["PowderBlue","#B0E0E6","rgb(176,224,230)","hsl(187,52%,80%)"],
  ["Purple","#800080","rgb(128,0,128)","hsl(300,100%,25%)"],
  ["RebeccaPurple","#663399","rgb(102,51,153)","hsl(270,50%,40%)"],
  ["Red","#FF0000","rgb(255,0,0)","hsl(0,100%,50%)"],
  ["RosyBrown","#BC8F8F","rgb(188,143,143)","hsl(0,25%,65%)"],
  ["RoyalBlue","#4169E1","rgb(65,105,225)","hsl(225,73%,57%)"],
  ["SaddleBrown","#8B4513","rgb(139,69,19)","hsl(25,76%,31%)"],
  ["Salmon","#FA8072","rgb(250,128,114)","hsl(6,93%,71%)"],
  ["SandyBrown","#F4A460","rgb(244,164,96)","hsl(28,87%,67%)"],
  ["SeaGreen","#2E8B57","rgb(46,139,87)","hsl(146,50%,36%)"],
  ["SeaShell","#FFF5EE","rgb(255,245,238)","hsl(25,100%,96%)"],
  ["Sienna","#A0522D","rgb(160,82,45)","hsl(19,56%,40%)"],
  ["Silver","#C0C0C0","rgb(192,192,192)","hsl(0,0%,75%)"],
  ["SkyBlue","#87CEEB","rgb(135,206,235)","hsl(197,71%,73%)"],
  ["SlateBlue","#6A5ACD","rgb(106,90,205)","hsl(248,53%,58%)"],
  ["SlateGray","#708090","rgb(112,128,144)","hsl(210,13%,50%)"],
  ["Snow","#FFFAFA","rgb(255,250,250)","hsl(0,100%,99%)"],
  ["SpringGreen","#00FF7F","rgb(0,255,127)","hsl(150,100%,50%)"],
  ["SteelBlue","#4682B4","rgb(70,130,180)","hsl(207,44%,49%)"],
  ["Tan","#D2B48C","rgb(210,180,140)","hsl(34,44%,69%)"],
  ["Teal","#008080","rgb(0,128,128)","hsl(180,100%,25%)"],
  ["Thistle","#D8BFD8","rgb(216,191,216)","hsl(300,24%,79%)"],
  ["Tomato","#FF6347","rgb(255,99,71)","hsl(9,100%,64%)"],
  ["Turquoise","#40E0D0","rgb(64,224,208)","hsl(174,72%,56%)"],
  ["Violet","#EE82EE","rgb(238,130,238)","hsl(300,76%,72%)"],
  ["Wheat","#F5DEB3","rgb(245,222,179)","hsl(39,77%,83%)"],
  ["White","#FFFFFF","rgb(255,255,255)","hsl(0,0%,100%)"],
  ["WhiteSmoke","#F5F5F5","rgb(245,245,245)","hsl(0,0%,96%)"],
  ["Yellow","#FFFF00","rgb(255,255,0)","hsl(60,100%,50%)"],
  ["YellowGreen","#9ACD32","rgb(154,205,50)","hsl(80,60%,50%)"]
];
// In this Js, HEX value of color is main





// Storage --------
// Browsers can block storage, so read and write through these two
function loadStorage(key, fallback, storage="localStorage") {
  try {
    return JSON.parse(window[storage].getItem(key)) || fallback;
  } catch (err) {
    return fallback;
  }
}

function saveStorage(key, value, storage="localStorage") {
  try {
    window[storage].setItem(key, JSON.stringify(value));
  } catch (err) {
  }
}

function loadColors(key) {
  const array = loadStorage(key, []);
  if (!Array.isArray(array)) return [];
  return array.map(color => parseColor(color)).filter(Boolean);
}

let bookmarkArray = [];
let recentArray = [];
let draftArray = [];
let paletteArray = [];
let searchHistory = [];
let currentColor = "#5F9EA0";
// ---------------





// Theme --------
let systemTheme = "light";
try {
  systemTheme = localStorage.getItem("theme") || (window.matchMedia("(prefers-color-scheme:light)").matches ? "light":"dark");
} catch (err) {
}

function themeChange(systemTheme) {
  let themeIcon = document.querySelector("#theme-btn .ms");
  let html = document.documentElement;
  html.className = systemTheme;
  if (systemTheme === "light") {
    themeIcon.innerHTML = "dark_mode";
  } else {
    themeIcon.innerHTML = "light_mode";
  }
}

function toggleTheme() {
  if (systemTheme === "light") {
    systemTheme = "dark";
  } else {
    systemTheme = "light";
  }
  themeChange(systemTheme);
  try {
    localStorage.setItem("theme", systemTheme);
  } catch (err) {
  }
  applyPageColors(currentColor);
}

// The whole page takes its shades from the current color
function applyPageColors(color) {
  const { h, s } = hexToHslObject(color.slice(0, 7));
  const shade = (saturation, lightness) => `hsl(${h}, ${Math.min(s, saturation)}%, ${lightness}%)`;
  let pageColors;

  if (systemTheme === "light") {
    pageColors = {
      "bg": shade(35, 91), "txt": shade(40, 10), "muted": shade(30, 25), "border": shade(30, 62),
      "accent": shade(50, 25), "on-accent": "#fff", "footer": shade(38, 40), "menu": shade(38, 94),
      "field": "#ffffffaa", "surface": "#ffffff66", "edge": "#ffffffaa"
    };
  } else {
    pageColors = {
      "bg": shade(28, 16), "txt": shade(40, 94), "muted": shade(25, 80), "border": shade(25, 48),
      "accent": shade(50, 76), "on-accent": shade(40, 10), "footer": shade(35, 8), "menu": shade(28, 22),
      "field": "#00000040", "surface": "#ffffff14", "edge": "#ffffff26"
    };
  }
  pageColors["glow"] = color.slice(0, 7);

  for (let key in pageColors) {
    document.documentElement.style.setProperty("--" + key, pageColors[key]);
  }
}

themeChange(systemTheme);
// ---------------





// Color Blindness --------
const visionModes = ["protanopia", "deuteranopia", "tritanopia", "achromatopsia"];

function changeVision(mode) {
  const chip = document.getElementById("vision-chip");
  if (!visionModes.includes(mode)) mode = "";
  // Filter is on the root element so that fixed menus stay fixed
  document.documentElement.style.filter = mode ? `url(#cb-${mode})` : "";
  document.getElementById("vision").value = mode;
  chip.hidden = !mode;
  chip.textContent = mode ? `Simulating ${mode} ✕` : "";
  saveStorage("vision", mode);
}

document.getElementById("vision").addEventListener("change", function () { changeVision(this.value); });
document.getElementById("vision-chip").addEventListener("click", () => changeVision(""));
// ---------------





// Footer Animation --------
const waveShapes = [
  "path('M 0 250 C 600 450 650 100 1300 250 L 1300 550 L 0 550 L 0 250')",
  "path('M 0 250 C 600 100 650 450 1300 250 L 1300 550 L 0 550 L 0 250')",
  "path('M 0 250 C 950 350 950 150 1300 250 L 1300 550 L 0 550 L 0 250')",
  "path('M 0 250 C 350 150 350 350 1300 250 L 1300 550 L 0 550 L 0 250')"
];
const waveDelays = [1000, 0, 2000, 0];
const waveAnimations = [];

// Run animations
document.querySelectorAll(".wave-svg path").forEach((path, i) => {
  if (!path.animate) return;
  const other = i % 2 === 0 ? i + 1 : i - 1;
  const keyframes = [{ d: waveShapes[i] }, { d: waveShapes[other] }, { d: waveShapes[i] }];
  waveAnimations.push(path.animate(keyframes, { duration: 5000, iterations: Infinity, delay: waveDelays[i] }));
});

// Pause the waves when footer is not on screen
new IntersectionObserver((entries) => {
  waveAnimations.forEach(wave => entries[0].isIntersecting ? wave.play() : wave.pause());
}).observe(document.querySelector("footer"));
//---------------





// Colors --------
function colorAtIndex(index) {
  const r = Math.floor(index / (256 * 256));
  const g = Math.floor((index / 256) % 256);
  const b = index % 256;
  const hex  = "#" +
    r.toString(16).padStart(2, "0").toUpperCase() +
    g.toString(16).padStart(2, "0").toUpperCase() +
    b.toString(16).padStart(2, "0").toUpperCase();
  const name = hexToName(hex, "");
  return [hex, name];
}

function getTextColor(bgHex) {
  const r = parseInt(bgHex.substr(1, 2), 16);
  const g = parseInt(bgHex.substr(3, 2), 16);
  const b = parseInt(bgHex.substr(5, 2), 16);
  const brightness = (r * 299 + g * 587 + b * 114) / 1000;
  return brightness > 150 ? '#000' : '#FFF';
}

function hexToHexa(hex, opacity=1) {
  hex = hex.replace(/^#/, '');
  if (opacity == 1) {
    return "#" + hex;
  } else {
    hex = hex.slice(0,6);
    const hexa = "#" + hex + Math.round(opacity * 255).toString(16).padStart(2, "0").toUpperCase();
    return hexa;
  }
}

function hexToRgba(hex, opacity=1) {
  hex = hex.replace(/^#/, '');
  const r = parseInt(hex.substring(0, 2), 16);
  const g = parseInt(hex.substring(2, 4), 16);
  const b = parseInt(hex.substring(4, 6), 16);
  let a = opacity;
  if (hex.length > 7) {
    a = Math.round(parseInt(hex.substring(6, 8), 16)/255 * 100)/100;
  }
  if (a == 1) {
    return `rgb(${r}, ${g}, ${b})`;
  } else {
    return `rgba(${r}, ${g}, ${b}, ${a})`;
  }
}

function hexToRgbaArray(hex, a=1) {
  hex = hex.replace(/^#/, '');
  const r = parseInt(hex.substring(0, 2), 16);
  const g = parseInt(hex.substring(2, 4), 16);
  const b = parseInt(hex.substring(4, 6), 16);

  if (hex.length > 7) {
    a = Math.round(parseInt(hex.substring(6, 8), 16)/255 *100)/100;
  }
  return [r,g,b,a];
}

function rgbaToHexa(rgb) {
  const [r, g, b, a = 1] = rgb.match(/\d+(\.\d+)?/g).map(Number);
  const toHex = v => Math.round(v).toString(16).padStart(2, "0");

  if (a === 1) {
    return "#" + [r, g, b].map(toHex).join("");
  } else {
    return "#" + [r, g, b, Math.round(a * 255)].map(toHex).join("");
  }
}

function hexToName(hex, other=null) {
  const found = colorNameArray.findLast(array => { return array[1].toUpperCase() == hex.toUpperCase(); });
  return found ? found[0] : other;
}

function nameToHex(name, other=null) {
  const found = colorNameArray.find(array => {
    return array[0].toLowerCase() == name.toLowerCase();
  });
  return found ? found[1] : other;
}

function hexToHsl(hex) {
  const { h, s, l, a } = hexToHslObject(hex);
  return a !== undefined && a < 1
    ? `hsla(${h}, ${s}%, ${l}%, ${a})`
    : `hsl(${h}, ${s}%, ${l}%)`;
}

function hexToHslObject(hex) {
  hex = hex.replace(/^#/, '');

  if (hex.length === 3) {
    hex = hex.split('').map(x => x + x).join('');
  }

  let r = parseInt(hex.substring(0, 2), 16) / 255;
  let g = parseInt(hex.substring(2, 4), 16) / 255;
  let b = parseInt(hex.substring(4, 6), 16) / 255;

  let max = Math.max(r, g, b);
  let min = Math.min(r, g, b);
  let h, s, l = (max + min) / 2;

  if (max === min) {
    h = s = 0; // achromatic
  } else {
    let d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);

    switch (max) {
      case r: h = (g - b) / d + (g < b ? 6 : 0); break;
      case g: h = (b - r) / d + 2; break;
      case b: h = (r - g) / d + 4; break;
    }

    h *= 60;
  }
  const hsl = {
    h: Math.round(h) % 360,
    s: Math.round(s * 100),
    l: Math.round(l * 100)
  };
  if (hex.length > 7) {
    hsl.a = Math.round(parseInt(hex.substring(6, 8), 16)/255 * 100)/100;
  }
  return hsl;
}

function hslToHex(hslStr) {
  let str = hslStr.toLowerCase().replace(/\s+/g, '');


  const parts = str.match(/[\d.]+/g).map(Number);
  let [h, s, l, a] = parts;

  h = (h % 360 + 360) % 360; // normalize hue
  let S = s / 100;
  let L = l / 100;

  const channel = n => {
    const k = (n + h / 30) % 12;
    const value = L - S * Math.min(L, 1 - L) * Math.max(-1, Math.min(k - 3, 9 - k, 1));
    return Math.min(255, Math.max(0, Math.round(255 * value)));
  };

  const r = channel(0);
  const g = channel(8);
  const b = channel(4);

  let hex =
    "#" +
    r.toString(16).padStart(2, "0") +
    g.toString(16).padStart(2, "0") +
    b.toString(16).padStart(2, "0");

  if (a !== undefined && a < 1) {
    let alpha = Math.round(a * 255);
    hex += alpha.toString(16).padStart(2, "0");
  }
  return hex;
}

// Takes name, hex, rgb(), hsl() or "r, g, b" and gives HEX, or null if it is not a color
function parseColor(text) {
  const value = String(text).trim().toLowerCase();
  const named = nameToHex(value.replace(/\s+/g, ""));
  if (named) return named.toUpperCase();

  let match = value.match(/^#?([0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})$/);
  if (match) {
    let hex = match[1];
    if (hex.length < 6) hex = hex.split("").map(c => c + c).join("");
    return "#" + hex.toUpperCase();
  }

  match = value.match(/^(rgba?|hsla?)?\s*\(?\s*([\d.]+)\s*[, ]\s*([\d.]+)%?\s*[, ]\s*([\d.]+)%?\s*(?:[,/ ]\s*([\d.]+)\s*)?\)?$/);
  if (!match) return null;
  const [x, y, z] = [match[2], match[3], match[4]].map(Number);
  const a = match[5] === undefined ? 1 : Number(match[5]);
  if (![x, y, z, a].every(Number.isFinite) || a > 1) return null;

  if (match[1] && match[1].startsWith("hsl")) {
    if (y > 100 || z > 100) return null;
    return hslToHex(`hsla(${x % 360},${y}%,${z}%,${a})`).toUpperCase();
  }
  if (x > 255 || y > 255 || z > 255) return null;
  return rgbaToHexa(`rgba(${x},${y},${z},${a})`).toUpperCase();
}
// ---------------





// Filter ----------
// --- Sort Color by Lightness
function srgbToLinear(c) {
  c = c / 255; // convert 0–255 to 0–1
  return (c <= 0.04045) ? (c / 12.92) : Math.pow((c + 0.055) / 1.055, 2.4);
}

function rgbToXyz(r, g, b) {
  const R = srgbToLinear(r);
  const G = srgbToLinear(g);
  const B = srgbToLinear(b);

  const X = 0.4124564*R + 0.3575761*G + 0.1804375*B;
  const Y = 0.2126729*R + 0.7151522*G + 0.0721750*B;
  const Z = 0.0193339*R + 0.1191920*G + 0.9503041*B;
  return [X, Y, Z];
}

function xyzToLstar(X, Y, Z) {
  const Xn = 0.95047, Yn = 1.00000, Zn = 1.08883;
  const delta = 6 / 29;
  const f = t => (t > Math.pow(delta, 3)) ? Math.cbrt(t) : (t / (3*delta*delta) + 4/29);
  const fy = f(Y / Yn);
  return 116 * fy - 16; // L* value 0–100
}

// --- Master function ---
function sortColorsByLightness(colors) {
  //colors = [[hex, name], [hex, name]..]
  let list = [];
  colors.forEach((c) => {
    const [r, g, b, a] = hexToRgbaArray(c[0]);
    const [X, Y, Z] = rgbToXyz(r, g, b);
    const L = xyzToLstar(X, Y, Z);
    list.push([c[0], c[1], +L.toFixed(4)]);
  });

  list.sort((a, b) => a[2] - b[2]);
  return list;
  // list = [[hex, name, L]....]
}
// ---



// --- Group Similar Colors
function getGroup(hex) {
  const { h, s, l } = hexToHslObject(hex);

  // Handle neutrals first
  if (s < 10) {
    if (l >= 90) return "White";
    if (l <= 10) return "Black";
    return "Gray";
  }

  // Otherwise classify by hue
  const groups = [
    "Red", "Orange", "Yellow",
    "Green", "Cyan", "Blue",
    "Purple", "Pink"
  ];
  // Shift hue so reds center at 0°
  const index = Math.floor(((h + 22.5) % 360) / 45);
  return groups[index];
}
// ---



// --- Generate Colors similar to given color
function hexToRgb(hex) {
  hex = hex.replace(/^#/, "");
  if (hex.length === 3) {
    hex = hex.split("").map(c => c + c).join("");
  }
  const bigint = parseInt(hex.slice(0, 6), 16);
  return {
    r: (bigint >> 16) & 255,
    g: (bigint >> 8) & 255,
    b: bigint & 255
  };
}

function rgbToLab({ r, g, b }) {
  let [R, G, B] = [r/255, g/255, b/255];

  [R, G, B] = [R, G, B].map(v =>
    v > 0.04045 ? Math.pow((v + 0.055)/1.055, 2.4) : v/12.92
  );

  let X = (R*0.4124 + G*0.3576 + B*0.1805) / 0.95047;
  let Y = (R*0.2126 + G*0.7152 + B*0.0722) / 1.00000;
  let Z = (R*0.0193 + G*0.1192 + B*0.9505) / 1.08883;

  [X, Y, Z] = [X, Y, Z].map(v =>
    v > 0.008856 ? Math.pow(v, 1/3) : (7.787*v) + 16/116
  );

  return {
    L: (116*Y) - 16,
    a: 500*(X - Y),
    b: 200*(Y - Z)
  };
}

function deltaE(lab1, lab2) {
  return Math.sqrt(
    Math.pow(lab1.L - lab2.L, 2) +
    Math.pow(lab1.a - lab2.a, 2) +
    Math.pow(lab1.b - lab2.b, 2)
  );
}

function labToHex(L, a, b) {
  let Y = (L + 16) / 116;
  let X = a / 500 + Y;
  let Z = Y - b / 200;

  [X, Y, Z] = [X, Y, Z].map((v, i) => {
    let val = v*v*v;
    if (val <= 0.008856) val = (v - 16/116) / 7.787;
    return val * [0.95047, 1.00000, 1.08883][i];
  });

  let R = X* 3.2406 + Y*-1.5372 + Z*-0.4986;
  let G = X*-0.9689 + Y* 1.8758 + Z* 0.0415;
  let B = X* 0.0557 + Y*-0.2040 + Z* 1.0570;

  [R, G, B] = [R, G, B].map(v =>
    v > 0.0031308
      ? 1.055*Math.pow(v, 1/2.4) - 0.055
      : 12.92*v
  );

  R = Math.min(Math.max(0, R), 1);
  G = Math.min(Math.max(0, G), 1);
  B = Math.min(Math.max(0, B), 1);

  let toHex = x => Math.round(x*255).toString(16).padStart(2, "0");
  return `#${toHex(R)}${toHex(G)}${toHex(B)}`;
}

// --- Master Function ---
function generateSimilarColorsLab(hex, radius = 20, step = 5, limit = 50) {
  const seedLab = rgbToLab(hexToRgb(hex));
  const seen = new Set();
  let results = [];
  // Only search around the given color, searching every color was very slow
  const reach = Math.floor(radius / step);

  for (let i = -reach; i <= reach; i++) {
    for (let j = -reach; j <= reach; j++) {
      for (let k = -reach; k <= reach; k++) {
        const L = seedLab.L + i * step;
        const a = seedLab.a + j * step;
        const b = seedLab.b + k * step;
        const d = Math.hypot(i, j, k) * step;
        if (d <= radius && L >= 0 && L <= 100) {
          const hexColor = labToHex(L, a, b).toUpperCase();
          if (!seen.has(hexColor)) {
            seen.add(hexColor);
            results.push({ hex: hexColor, dist: d });
          }
        }
      }
    }
  }

  // Sort by closeness
  results.sort((c1, c2) => c1.dist - c2.dist);
  return results.slice(0, limit);
}
//---





// Cards with Sort and Similar --------
const cardsAtOnce = 240;

function createCard(color) {
  // color = [hex, name]
  const card = document.createElement("button");
  const nameSpan = document.createElement("span");
  const hexSpan = document.createElement("span");
  card.className = "card";
  nameSpan.textContent = color[1] || "";
  hexSpan.textContent = color[0];
  card.style.backgroundColor = color[0];
  card.style.color = getTextColor(color[0]);
  card.appendChild(nameSpan);
  card.appendChild(hexSpan);
  card.addEventListener("click", () => cardDetail(color[0]));
  return card;
}

// One card list for Named Colors and one for Search
function createCardList(sectionId) {
  const section = document.getElementById(sectionId);
  const toolbar = document.getElementById("toolbar-template").content.firstElementChild.cloneNode(true);
  const list = {
    grid: section.querySelector(".card-grid"),
    toolbar: toolbar,
    moreButton: document.createElement("button"),
    original: [],   // colors as they were given
    current: [],    // original or similar colors
    sorted: [],
    shown: 0,
    sort: "default"
  };
  section.querySelector(".toolbar-slot").appendChild(toolbar);

  list.moreButton.className = "btn";
  list.moreButton.textContent = "Show more";
  list.moreButton.addEventListener("click", () => drawCards(list));
  list.grid.after(list.moreButton);

  toolbar.querySelectorAll("[data-sort]").forEach((el) => {
    el.addEventListener("click", () => {
      list.sort = el.dataset.sort;
      if (list.sort === "default") list.current = list.original;
      displayCards(list);
      closeMenus();
    });
  });

  toolbar.querySelector(".similar-form").addEventListener("submit", function (e) {
    e.preventDefault();
    const radius = Math.min(60, Math.max(1, Number(this.elements.radius.value) || 20));
    const step = Math.min(30, Math.max(2, Number(this.elements.step.value) || 5));
    const limit = Math.min(100, Math.max(1, Math.round(Number(this.elements.limit.value)) || 50));
    closeMenus();
    showToast("Generating…");
    setTimeout(() => showSimilar(list, radius, step, limit), 30);
  });

  return list;
}

function setCards(list, colors) {
  list.original = colors;
  list.current = colors;
  list.sort = "default";
  displayCards(list);
}

function showSimilar(list, radius, step, limit) {
  const similar = new Set();
  list.original.forEach(color => {
    generateSimilarColorsLab(color[0], radius, step, limit).forEach(obj => similar.add(obj.hex));
  });
  list.current = [...similar].map(hex => [hex, hexToName(hex, "")]);
  displayCards(list);
}

function filter(colors, type) {
  // colors = [[hex, name], [hex, name]..]
  switch (type) {
    case "name": {
      const named = colors.filter(color => color[1]);
      const unnamed = colors.filter(color => !color[1]);
      named.sort((a, b) => a[1].localeCompare(b[1]));
      unnamed.sort((a, b) => a[0].localeCompare(b[0]));
      return [...named, ...unnamed];
    }
    case "lightness":
      return sortColorsByLightness(colors);
    case "group": {
      const grouped = {};
      colors.forEach(color => {
        const group = getGroup(color[0]);
        if (!grouped[group]) grouped[group] = [];
        grouped[group].push(color);
      });

      const order = ["Black", "Gray", "White", "Red", "Orange", "Yellow", "Green", "Cyan", "Blue", "Purple", "Pink"];
      const result = [];
      order.forEach(g => {
        if (grouped[g]) {
          grouped[g].forEach(c => result.push(c));
        }
      });
      return result;
    }
    default:
      return colors;
  }
}

function displayCards(list) {
  list.sorted = filter(list.current, list.sort);
  list.shown = 0;
  list.grid.innerHTML = "";
  list.toolbar.hidden = list.sorted.length === 0;
  list.toolbar.querySelector(".count").textContent = list.sorted.length + " colors";
  list.toolbar.querySelectorAll("[data-sort]").forEach(el => el.setAttribute("aria-pressed", el.dataset.sort === list.sort));
  drawCards(list);
}

// Draws cards in parts so that big lists don't hang the page
function drawCards(list) {
  const next = list.sorted.slice(list.shown, list.shown + cardsAtOnce);
  next.forEach(color => list.grid.appendChild(createCard(color)));
  list.shown += next.length;
  list.moreButton.hidden = list.shown >= list.sorted.length;
}

function closeMenus(except) {
  document.querySelectorAll(".menu").forEach(menu => {
    if (menu === except) return;
    menu.querySelector(".menu-body").hidden = true;
    menu.querySelector(".menu-toggle").setAttribute("aria-expanded", "false");
  });
}

document.addEventListener("click", function (e) {
  const menu = e.target.closest(".menu");
  closeMenus(menu);
  if (!e.target.closest(".menu-toggle")) return;
  const body = menu.querySelector(".menu-body");
  body.hidden = !body.hidden;
  menu.querySelector(".menu-toggle").setAttribute("aria-expanded", !body.hidden);
});

let namedList = createCardList("view-named");
let searchList = createCardList("view-search");
// ---------------





// Copy --------
let toastTimeout;
function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => toast.classList.remove("show"), 1600);
}

function copyTextFallback(text) {
  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.style.position = "fixed";
  textarea.style.left = "-9999px";
  document.body.appendChild(textarea);
  textarea.select();
  let copied = false;
  try {
    copied = document.execCommand("copy");
  } catch (err) {
  }
  document.body.removeChild(textarea);
  return copied;
}

function copyText(text) {
  if (!text) return;
  const done = () => showToast("Copied " + (text.length > 30 ? "to clipboard" : text));
  const fallback = () => copyTextFallback(text) ? done() : showToast("Couldn't copy");

  if (navigator.clipboard && window.isSecureContext) {
    navigator.clipboard.writeText(text).then(done).catch(fallback);
  } else {
    fallback();
  }
}

// "pop" animation on whatever was clicked to copy
document.addEventListener("click", function (e) {
  const node = e.target.closest('[title="Copy"], [title^="Copy "], [data-copy]');
  if (!node) return;
  node.classList.remove("copy-animation");
  void node.offsetWidth; // restart if clicked again
  node.classList.add("copy-animation");
  node.addEventListener("animationend", () => {
    node.classList.remove("copy-animation");
  }, {once: true});
});
// ---------------





// Card Modal --------
let modalColor = "#000000";
let modalOpacity = 100;
const colorModal = document.getElementById("color-modal");
const modalSwatch = document.getElementById("modal-swatch");
const modalName = document.getElementById("modal-name");
const modalHexText = document.getElementById("modal-hex");
const modalRgbText = document.getElementById("modal-rgb");
const modalBookmark = document.getElementById("modal-bookmark");
const slider = document.getElementById("opacity");
const sliderDisplay = document.getElementById("opacity-number");

function getModalHex() {
  return hexToHexa(modalColor, modalOpacity/100).toUpperCase();
}

function updateModal() {
  const hex = getModalHex();
  modalSwatch.style.backgroundColor = hex;
  // Mostly transparent colors take the text color of the page
  modalSwatch.style.color = modalOpacity < 50 ? "var(--txt)" : getTextColor(modalColor);
  modalName.textContent = hexToName(hex, "");
  modalHexText.textContent = hex;
  modalRgbText.textContent = hexToRgba(hex);
  slider.value = modalOpacity;
  if (document.activeElement !== sliderDisplay) sliderDisplay.value = modalOpacity;
  updateBookmarkIcon(modalBookmark, hex);
}

function cardDetail(color) {
  // here color is in Hex e.g, #01ACD7
  modalColor = color.slice(0, 7);
  modalOpacity = Math.round(hexToRgbaArray(color)[3] * 100);

  const otherCard = document.getElementById("modal-nine");
  otherCard.innerHTML = "";
  for (let i = 1; i<10; i++) {
    const div = document.createElement("div");
    div.style.backgroundColor = modalColor;
    div.style.opacity = `0.${i}`;
    otherCard.appendChild(div);
  }

  closeBookmark();
  colorModal.hidden = false;
  updateModal();
  addRecent(color);
  document.getElementById("modal-close").focus();
}

function modalclose() {
  colorModal.hidden = true;
}

slider.addEventListener("input", () => {
  modalOpacity = Number(slider.value);
  updateModal();
});
sliderDisplay.addEventListener("input", () => {
  modalOpacity = Math.max(0, Math.min(100, Math.round(Number(sliderDisplay.value) || 0)));
  updateModal();
});
modalHexText.addEventListener("click", function () { copyText(this.textContent); });
modalRgbText.addEventListener("click", function () { copyText(this.textContent); });
modalBookmark.addEventListener("click", () => updateBookmarkArray(getModalHex()));
document.getElementById("modal-palette").addEventListener("click", () => addToDraft(getModalHex()));
document.getElementById("modal-close").addEventListener("click", modalclose);
colorModal.addEventListener("click", function (e) {
  if (e.target.id === "color-modal") modalclose();
});
// ---------------





// Bookmark --------
const bookmarkModal = document.getElementById("drawer");

function updateBookmarkIcon(button, hex) {
  const iconNode = button.querySelector(".ms");
  if (bookmarkArray.includes(hex)) {
    iconNode.innerHTML = "bookmark_added";
  } else {
    iconNode.innerHTML = "bookmark_add";
  }
}

function updateBookmarkArray(hex) {
  const index = bookmarkArray.indexOf(hex);
  if (index >= 0) {
    bookmarkArray.splice(index, 1);
    showToast("Bookmark removed");
  } else {
    bookmarkArray.push(hex);
    showToast("Bookmarked");
  }
  saveStorage("bookmarks", bookmarkArray);
  updateBookmarkIcon(document.getElementById("output-bookmark"), currentColor);
  updateBookmarkIcon(modalBookmark, getModalHex());
  if (bookmarkModal.classList.contains("open")) createBookmarkDiv();
}

function removeBookmark(div, color) {
  div.classList.add("leaving");
  setTimeout(() => {
    div.classList.add("removing");
  }, 300);
  setTimeout(() => {
    if (bookmarkArray.includes(color)) updateBookmarkArray(color);
  }, 600);
}

function createBookmarkLine(text) {
  const line = document.createElement("button");
  line.textContent = text;
  line.title = "Copy";
  line.addEventListener("click", function () { copyText(this.textContent); });
  return line;
}

function createBookmarkDiv(array=bookmarkArray) {
  const bookmarkDiv = document.getElementById("bookmark-list");
  bookmarkDiv.innerHTML = "";
  array.forEach(color => {
    const div = document.createElement("div");
    const colorDiv = document.createElement("button");
    const infoDiv = document.createElement("div");
    const removeButton = document.createElement("button");
    const removeIcon = document.createElement("span");

    div.className = "bookmark";
    colorDiv.className = "swatch";
    colorDiv.style.backgroundColor = color;
    colorDiv.setAttribute("aria-label", "Open " + color);
    colorDiv.addEventListener("click", () => cardDetail(color));
    infoDiv.className = "info";
    if (hexToName(color)) infoDiv.appendChild(createBookmarkLine(hexToName(color)));
    infoDiv.appendChild(createBookmarkLine(color));
    infoDiv.appendChild(createBookmarkLine(hexToRgba(color)));

    removeIcon.className = "ms";
    removeIcon.textContent = "bookmark_remove";
    removeButton.className = "icon-btn";
    removeButton.setAttribute("aria-label", "Remove bookmark");
    removeButton.appendChild(removeIcon);
    removeButton.addEventListener("click", () => {
      removeButton.disabled = true;
      removeBookmark(div, color);
    });

    div.appendChild(colorDiv);
    div.appendChild(infoDiv);
    div.appendChild(removeButton);
    bookmarkDiv.appendChild(div);
  });
  if (array.length === 0) bookmarkDiv.textContent = "No bookmarks yet.";
}

function openBookmark() {
  createBookmarkDiv();
  bookmarkModal.classList.add("open");
}

function closeBookmark() {
  bookmarkModal.classList.remove("open");
}

document.getElementById("bookmarks-btn").addEventListener("click", openBookmark);
document.getElementById("drawer-close").addEventListener("click", closeBookmark);
bookmarkModal.addEventListener("click", function (e) {
  if (e.target.id === "drawer") closeBookmark();
});
// ---------------





// Recently Viewed and Palettes --------
function createChip(color, text, onClick) {
  const chip = document.createElement("button");
  chip.type = "button";
  chip.className = "chip";
  chip.title = color;
  chip.textContent = text;
  chip.style.backgroundColor = color;
  chip.style.color = getTextColor(color);
  chip.addEventListener("click", onClick);
  return chip;
}

function showRecent() {
  const recentDiv = document.getElementById("recent");
  recentDiv.innerHTML = "";
  recentArray.forEach(color => recentDiv.appendChild(createChip(color, color, () => cardDetail(color))));
  if (recentArray.length === 0) recentDiv.textContent = "Colors you open will appear here.";
}

function addRecent(color) {
  recentArray = [color, ...recentArray.filter(c => c !== color)].slice(0, 24);
  saveStorage("recent", recentArray);
  showRecent();
}

function showDraft() {
  const draftDiv = document.getElementById("draft");
  draftDiv.innerHTML = "";
  draftArray.forEach((color, index) => {
    draftDiv.appendChild(createChip(color, "✕ " + color, () => {
      draftArray.splice(index, 1);
      saveStorage("draft", draftArray);
      showDraft();
    }));
  });
  if (draftArray.length === 0) draftDiv.textContent = "No colors added yet.";
}

function addToDraft(color) {
  if (draftArray.includes(color)) {
    showToast("Already in your palette");
    return;
  }
  draftArray.push(color);
  saveStorage("draft", draftArray);
  showDraft();
  showToast("Added to palette (see More)");
}

function clearDraft() {
  draftArray = [];
  saveStorage("draft", draftArray);
  showDraft();
}

function savePalette(title, colors) {
  paletteArray.unshift({ name: title, colors: [...colors] });
  saveStorage("palettes", paletteArray);
  showPalettes();
  showToast("Palette saved (see More)");
}

function downloadPalette(title, colors) {
  const lines = colors.map((color, i) => `  --color-${i + 1}: ${color};`).join("\n");
  const url = URL.createObjectURL(new Blob([`:root {\n${lines}\n}\n`], { type: "text/css" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = (title.replace(/[^\w -]/g, "").trim() || "palette") + ".css";
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function createPaletteButton(text, onClick) {
  const button = document.createElement("button");
  button.className = "btn";
  button.textContent = text;
  button.addEventListener("click", onClick);
  return button;
}

function showPalettes() {
  const palettesDiv = document.getElementById("palettes");
  palettesDiv.innerHTML = "";
  paletteArray.forEach((palette, index) => {
    const title = String(palette.name);
    const colors = (Array.isArray(palette.colors) ? palette.colors : []).map(c => parseColor(c)).filter(Boolean);
    const div = document.createElement("div");
    const heading = document.createElement("strong");
    const strip = document.createElement("div");
    const row = document.createElement("div");

    div.className = "palette-item";
    heading.textContent = title;
    strip.className = "strip";
    colors.forEach(color => {
      const swatch = document.createElement("button");
      swatch.title = color;
      swatch.setAttribute("aria-label", color);
      swatch.style.backgroundColor = color;
      swatch.addEventListener("click", () => cardDetail(color));
      strip.appendChild(swatch);
    });

    row.className = "row";
    row.appendChild(createPaletteButton("Copy", () => copyText(colors.join(", "))));
    row.appendChild(createPaletteButton("Download CSS", () => downloadPalette(title, colors)));
    row.appendChild(createPaletteButton("Delete", () => {
      if (!confirm(`Delete "${title}"?`)) return;
      paletteArray.splice(index, 1);
      saveStorage("palettes", paletteArray);
      showPalettes();
    }));

    div.appendChild(heading);
    div.appendChild(strip);
    div.appendChild(row);
    palettesDiv.appendChild(div);
  });
}

document.getElementById("palette-form").addEventListener("submit", function (e) {
  e.preventDefault();
  if (draftArray.length === 0) {
    showToast("Add some colors first");
    return;
  }
  const title = document.getElementById("palette-name").value.trim() || `Palette ${paletteArray.length + 1}`;
  savePalette(title, draftArray);
  clearDraft();
  this.reset();
});
document.getElementById("draft-clear").addEventListener("click", clearDraft);
// ---------------





// Search --------
let searchBox = document.getElementById("search-box");
let searchSuggestionBox = document.getElementById("suggestions");
let searchStatus = document.getElementById("search-status");

// Gives named colors matching the text, "starts with" first and then "includes"
function searchNamed(text) {
  const query = text.toLowerCase().replace(/\s+/g, "").replace(/^#/, "");
  if (!query) return [];
  const starts = [];
  const includes = [];
  colorNameArray.forEach(([name, hex]) => {
    const values = [name, hex.slice(1), hexToRgba(hex), hexToHsl(hex)].map(v => v.toLowerCase().replace(/\s+/g, ""));
    if (values.some(v => v.startsWith(query) || v.replace(/^(rgb|hsl)\(/, "").startsWith(query))) {
      starts.push([hex, name]);
    } else if (values.some(v => v.includes(query))) {
      includes.push([hex, name]);
    }
  });
  return [...starts, ...includes];
}

function searchColors(text) {
  const found = new Set();
  const exact = parseColor(text);
  if (exact) found.add(exact);
  searchNamed(text).forEach(color => found.add(color[0]));

  // Also pick out every color written inside a longer text
  const parts = text.match(/(rgba?|hsla?)\([^)]*\)|#[0-9a-f]+|[a-z0-9]+/gi) || [];
  if (parts.length > 1) {
    parts.map(part => parseColor(part)).filter(Boolean).forEach(hex => found.add(hex));
  }
  return [...found].map(hex => [hex, hexToName(hex, "")]);
}

function displaySearchSuggestionText() {
  const text = searchBox.value.trim();
  const suggestionText = text ? searchNamed(text).map(color => color[1]) : searchHistory;
  searchSuggestionBox.innerHTML = "";

  suggestionText.slice(0, 8).forEach(value => {
    const div = document.createElement("div");
    const textButton = document.createElement("button");
    const editButton = document.createElement("button");
    const editIcon = document.createElement("span");

    div.className = "suggestion";
    textButton.type = "button";
    textButton.textContent = value;
    textButton.addEventListener("click", () => search(value));
    editIcon.className = "ms";
    editIcon.textContent = "north_west";
    editButton.type = "button";
    editButton.className = "icon-btn";
    editButton.setAttribute("aria-label", "Edit " + value);
    editButton.appendChild(editIcon);
    editButton.addEventListener("click", () => suggestionToSearchText(value));

    div.appendChild(textButton);
    div.appendChild(editButton);
    searchSuggestionBox.appendChild(div);
  });
}

function suggestionToSearchText(text) {
  searchBox.value = text;
  searchBox.focus();
  displaySearchSuggestionText();
}

function search(value) {
  const text = value.trim();
  if (!text) return;
  searchBox.value = text;
  const colors = searchColors(text);
  setCards(searchList, colors); // To display cards
  searchStatus.textContent = colors.length ? "" : `No color found for “${text}”.`;
  searchSuggestionBox.innerHTML = "";

  searchHistory = [text, ...searchHistory.filter(h => h !== text)].slice(0, 20);
  saveStorage("history", searchHistory, "sessionStorage");
  searchBox.blur();
}

searchBox.addEventListener("input", () => {
  if (!searchBox.value) {
    setCards(searchList, []);
    searchStatus.textContent = "";
  }
  displaySearchSuggestionText();
});
searchBox.addEventListener("focus", displaySearchSuggestionText);
document.getElementById("search-form").addEventListener("submit", function (e) {
  e.preventDefault();
  search(searchBox.value);
});
//---------------





// Virtual Scrolling (Entire Spectrum) --------
// Browsers can't make a page tall enough for all colors, so this box scrolls by itself
let container = document.getElementById("spectrum-window");
let spectrumBar = document.getElementById("spectrum-bar");
let spectrumThumb = document.getElementById("spectrum-thumb");
const totalCards = 256 * 256 * 256;
let minCardWidth = 100; //px
let gapX = 10; //px
let gapY = 16; //px
let cardHeight = 130; //px
let totalColumns = 3;
let scrollPosition = 0; //px
let items = [];

function maxScroll() {
  return Math.max(0, Math.ceil(totalCards / totalColumns) * (cardHeight + gapY) - container.clientHeight);
}

// Generating Cards DOM
function createSpectrumCards() {
  if (!container.clientHeight) return;
  const rowHeight = cardHeight + gapY;
  const firstIndex = Math.floor(scrollPosition / rowHeight) * totalColumns;
  totalColumns = Math.max(2, Math.floor((container.clientWidth + gapX) / (minCardWidth + gapX)));
  scrollPosition = Math.floor(firstIndex / totalColumns) * rowHeight;

  const visibleCardRows = Math.ceil(container.clientHeight / rowHeight) + 2;
  items = [];
  container.innerHTML = "";
  for (let i=0; i<visibleCardRows * totalColumns; i++) {
    const card = document.createElement("button");
    card.className = "card";
    card.tabIndex = -1;
    card.appendChild(document.createElement("span"));
    card.appendChild(document.createElement("span"));
    card.addEventListener("click", () => {
      if (!dragged) cardDetail(card.children[1].textContent);
    });
    container.appendChild(card);
    items.push(card);
  }
  update();
}

//Updating Cards on Scroll -
function update() {
  scrollPosition = Math.min(Math.max(0, scrollPosition), maxScroll());
  const rowHeight = cardHeight + gapY;
  const startRow = Math.floor(scrollPosition / rowHeight);
  const offset = scrollPosition - startRow * rowHeight;
  const startIndex = startRow * totalColumns;
  const cardWidth = (container.clientWidth - (totalColumns - 1) * gapX) / totalColumns;

  for (let i=0; i<items.length; i++) {
    const itemIndex = startIndex + i;
    items[i].hidden = itemIndex >= totalCards;
    if (items[i].hidden) continue;

    const color = colorAtIndex(itemIndex);
    //color = [hex, name]
    const row = Math.floor(i / totalColumns);
    const col = i % totalColumns;

    items[i].style.backgroundColor = color[0];
    items[i].style.color = getTextColor(color[0]);
    items[i].style.width = cardWidth + "px";
    items[i].style.transform = `translate(${col * (cardWidth + gapX)}px, ${row * rowHeight - offset}px)`;
    items[i].children[0].textContent = color[1];
    items[i].children[1].textContent = color[0];
  }
  updateScrollBar(colorAtIndex(Math.min(totalCards - 1, startIndex))[0]);
}

function updateScrollBar(color) {
  const share = maxScroll() ? scrollPosition / maxScroll() : 0;
  spectrumThumb.style.top = `calc(${share * 100}% - ${share * 38}px)`;
  spectrumThumb.style.backgroundColor = color;
  spectrumBar.setAttribute("aria-valuenow", Math.round(share * 100));
  spectrumBar.setAttribute("aria-valuetext", color);
  updateBackToTop();
}

// The bar shows the average color found at each height
const barColors = [];
for (let i=0; i<=8; i++) {
  barColors.push(rgbaToHexa(`rgb(${i * 255 / 8},128,128)`));
}
spectrumBar.style.background = `linear-gradient(${barColors.join(",")})`;

// Mouse wheel
let glideFrame = 0;
function stopGlide() {
  cancelAnimationFrame(glideFrame);
}
function scrollSpectrum(distance) {
  scrollPosition += distance;
  update();
}
container.addEventListener("wheel", function (e) {
  e.preventDefault();
  stopGlide();
  const size = e.deltaMode === 1 ? 32 : (e.deltaMode === 2 ? container.clientHeight : 1);
  scrollSpectrum(e.deltaY * size);
}, { passive: false });

// Dragging with finger or mouse
let dragY = null, dragStartY = 0, dragged = false, dragSpeed = 0, lastTime = 0;
container.addEventListener("pointerdown", function (e) {
  stopGlide();
  dragY = dragStartY = e.clientY;
  dragged = false;
  dragSpeed = 0;
  lastTime = e.timeStamp;
});
container.addEventListener("pointermove", function (e) {
  if (dragY === null) return;
  if (!dragged && Math.abs(e.clientY - dragStartY) < 6) return;
  if (!dragged) container.setPointerCapture(e.pointerId);
  dragged = true;
  const distance = dragY - e.clientY;
  dragSpeed = distance / Math.max(1, e.timeStamp - lastTime);
  dragY = e.clientY;
  lastTime = e.timeStamp;
  scrollSpectrum(distance);
});
function endDrag() {
  if (dragY === null) return;
  dragY = null;
  let speed = dragSpeed * 16;
  function glide() {
    if (Math.abs(speed) < 0.5) return;
    scrollSpectrum(speed);
    speed *= 0.95;
    glideFrame = requestAnimationFrame(glide);
  }
  if (dragged) glide();
}
container.addEventListener("pointerup", endDrag);
container.addEventListener("pointercancel", endDrag);

// Colored scroll bar
function seek(e) {
  const box = spectrumBar.getBoundingClientRect();
  const share = Math.min(1, Math.max(0, (e.clientY - box.top - 19) / (box.height - 38)));
  scrollPosition = share * maxScroll();
  update();
}
spectrumBar.addEventListener("pointerdown", function (e) {
  stopGlide();
  spectrumBar.setPointerCapture(e.pointerId);
  seek(e);
});
spectrumBar.addEventListener("pointermove", function (e) {
  if (spectrumBar.hasPointerCapture(e.pointerId)) seek(e);
});

// Keyboard
function spectrumKeys(e) {
  const page = container.clientHeight;
  const rowHeight = cardHeight + gapY;
  const moves = { ArrowDown: rowHeight, ArrowUp: -rowHeight, PageDown: page, PageUp: -page, Home: -Infinity, End: Infinity };
  if (!(e.key in moves)) return;
  e.preventDefault();
  stopGlide();
  scrollSpectrum(moves[e.key]);
}
container.addEventListener("keydown", spectrumKeys);
spectrumBar.addEventListener("keydown", spectrumKeys);
new ResizeObserver(createSpectrumCards).observe(container);

// Fill the screen without going under the bottom bar
function fitSpectrum() {
  if (openSection !== "spectrum") return;
  const box = document.getElementById("spectrum");
  const reserve = window.matchMedia("(min-width: 900px)").matches ? 40 : 90;
  box.style.height = Math.max(240, window.innerHeight - (box.getBoundingClientRect().top + window.scrollY) - reserve) + "px";
}
window.addEventListener("resize", fitSpectrum);
if (document.fonts) document.fonts.ready.then(fitSpectrum);
//---------------





// Main Page ----------
let nameNode = document.getElementById("name-input");
let hexNode = document.getElementById("hex-input");
let rgbNode = document.getElementById("rgb-input");
let hslNode = document.getElementById("hsl-input");
let colorNode = document.getElementById("color-input");
let quickHexNode = document.getElementById("quick-hex");
let output = document.getElementById("color-output");
let rNode, gNode, bNode;
let paletteType = {theme: "UI Theme Preview", monochrome: "Monochrome", complementary: "Complementary", analogous: "Analogous", triadic: "Triadic", tetradic: "Tetradic", stt: "Shades-Tints-Tones", aesthetic: "Similar"};
let themeText = ["Primary Text", "Secondary Text", "Highlight", "Border", "Accent"];

function convert(id, text) {
  let hex;
  switch (id) {
    case "red":
    case "green":
    case "blue":
      hex = rgbaToHexa(`rgb(${rNode.value},${gNode.value},${bNode.value})`).toUpperCase();
      break;
    default:
      hex = parseColor(text);
  }
  if (hex) showColor(hex, id);
}

// Shows the color everywhere on main page, except the input which is being typed in
let paletteFrame = 0;
function showColor(hex, source) {
  currentColor = hex;
  if (source !== "name-input") nameNode.value = hexToName(hex, "");
  if (source !== "hex-input") hexNode.value = hex;
  if (source !== "rgb-input") rgbNode.value = hexToRgba(hex);
  if (source !== "hsl-input") hslNode.value = hexToHsl(hex);
  if (source !== "quick-hex") quickHexNode.value = hex;
  colorNode.value = hex.slice(0, 7).toLowerCase();
  [rNode.value, gNode.value, bNode.value] = hexToRgbaArray(hex);

  output.style.backgroundColor = hex;
  output.style.color = getTextColor(hex);
  document.getElementById("hero-name").textContent = hexToName(hex, "") || hex;
  document.getElementById("hero-hex").textContent = hex;
  document.getElementById("hero-rgb").textContent = hexToRgba(hex);
  document.getElementById("hero-hsl").textContent = hexToHsl(hex);

  applyPageColors(hex);
  showRelated();
  updateBookmarkIcon(document.getElementById("output-bookmark"), hex);
  cancelAnimationFrame(paletteFrame);
  paletteFrame = requestAnimationFrame(() => updatePalette(currentColor));
}

// "Goes well with"
function showRelated() {
  const { h, s, l } = hexToHslObject(currentColor);
  const related = document.getElementById("related");
  related.innerHTML = "";
  [[-40, 0], [-20, 0], [0, 22], [30, 0], [180, 0]].forEach(([turn, lift]) => {
    const hex = hslToHex(`hsl(${(h + turn + 360) % 360}, ${s}%, ${Math.min(90, l + lift)}%)`).toUpperCase();
    const button = document.createElement("button");
    button.textContent = hex;
    button.title = "Use " + hex;
    button.setAttribute("aria-label", "Use " + hex);
    button.style.backgroundColor = hex;
    button.style.color = getTextColor(hex);
    button.addEventListener("click", () => showColor(hex));
    related.appendChild(button);
  });
}

function surpriseMe() {
  let next;
  do {
    next = colorNameArray[Math.floor(Math.random() * colorNameArray.length)][1];
  } while (next === currentColor);
  showColor(next);
}

function updatePalette(hex) {
  const hsl = hexToHslObject(hex);
  const harmonies = document.getElementById("harmonies");
  harmonies.innerHTML = "";

  for (let type in paletteType) {
    const colors = generatePalette(hsl, type).map(color => hslToHex(color).toUpperCase());
    const harmony = document.createElement("div");
    const header = document.createElement("header");
    const heading = document.createElement("h3");
    const saveButton = document.createElement("button");
    const saveIcon = document.createElement("span");
    const strip = document.createElement("div");

    harmony.className = "harmony";
    heading.textContent = paletteType[type];
    saveIcon.className = "ms";
    saveIcon.textContent = "library_add";
    saveButton.className = "icon-btn";
    saveButton.title = "Save as palette";
    saveButton.setAttribute("aria-label", `Save ${paletteType[type]} as palette`);
    saveButton.appendChild(saveIcon);
    saveButton.addEventListener("click", () => savePalette(`${paletteType[type]} of ${currentColor}`, colors));
    strip.className = "strip";

    colors.forEach((color, count) => {
      const swatch = document.createElement("button");
      swatch.style.backgroundColor = color;
      swatch.style.color = getTextColor(color);
      swatch.textContent = color.slice(0, 7);
      swatch.title = "Copy " + color;
      swatch.addEventListener("click", () => copyText(color));
      if (type === "theme") {
        const role = document.createElement("span");
        role.className = "role";
        role.textContent = themeText[count];
        swatch.appendChild(role);
      }
      strip.appendChild(swatch);
    });

    header.appendChild(heading);
    header.appendChild(saveButton);
    harmony.appendChild(header);
    harmony.appendChild(strip);
    harmonies.appendChild(harmony);
  }
}

function generatePalette(hsl, type) {
  let { h, s, l } = hsl;
  let colors = [];

  switch(type) {
    case "complementary":
      colors = [
        {h, s, l},
        {h: (h + 180) % 360, s, l}
      ];
      break;
    case "analogous":
      colors = [
        {h: (h - 30 + 360) % 360, s, l},
        {h, s, l},
        {h: (h + 30) % 360, s, l}
      ];
      break;
    case "triadic":
      colors = [
        {h, s, l},
        {h: (h + 120) % 360, s, l},
        {h: (h + 240) % 360, s, l}
      ];
      break;
    case "tetradic":
      colors = [
        {h, s, l},
        {h: (h + 90) % 360, s, l},
        {h: (h + 180) % 360, s, l},
        {h: (h + 270) % 360, s, l}
      ];
      break;
    case "monochrome":
      colors = [
        {h, s, l: Math.max(0, l - 40)},
        {h, s, l: Math.max(0, l - 20)},
        {h, s, l},
        {h, s, l: Math.min(100, l + 20)},
        {h, s, l: Math.min(100, l + 40)}
      ];
      break;
    case "stt":
      colors = [
        {h, s, l: Math.max(0, l - 40)},
        {h, s, l: Math.max(0, l - 20)},
        {h, s, l: Math.min(100, l + 20)},
        {h, s, l: Math.min(100, l + 40)},
        {h, s: Math.max(0, s - 20), l}
      ];
      break;
    case "aesthetic":
      colors = generateAestheticPalette(hsl);
      break;
    case "theme":
      colors = generateThemeFromBg(hsl);
      break;
  }
  return colors.map(c => {
    if (c.a !== undefined && c.a < 1) return `hsla(${c.h}, ${c.s}%, ${c.l}%, ${c.a})`;
    return `hsl(${c.h}, ${c.s}%, ${c.l}%)`;
  });
}

function generateAestheticPalette(hsl, count = 5) {
  let { h, s, l } = hsl;
  let colors = [];
  colors.push({ h, s, l });

  // lighter tints (soft)
  for (let i = 1; i <= Math.floor((count - 1) / 2); i++) {
    colors.push({
      h,
      s: Math.max(0, s - i * 5), // desaturate slightly
      l: Math.min(100, l + i * (20 / count) * 2) // lighten in small steps
    });
  }

  // darker shades (rich)
  for (let i = 1; colors.length < count; i++) {
    colors.push({
      h,
      s: Math.min(100, s + i * 5),
      l: Math.max(0, l - i * (20 / count) * 2)
    });
  }

  // Step 4: Shuffle neutrals & accents
  let neutrals = [
    { h, s: Math.max(0, s - 60), l: 95 },
    { h, s: Math.max(0, s - 40), l: 20 }
  ];

  colors = colors.concat(neutrals);

  let step = Math.max(1, Math.floor(colors.length / count));
  let finalColors = colors.filter((_, i) => i % step === 0).slice(0, count);

  return finalColors
}

function generateThemeFromBg(hsl) {
  const hex = hslToHex(`hsl(${hsl.h}, ${hsl.s}, ${hsl.l})`);
  const light = (getTextColor(hex) == "#000");

  const primaryText = light ? {h:0,s:0,l:7} : {h:0,s:0,l:100};
  const secondaryText = light ? {h:0, s:0, l:0, a:0.7} : {h:0, s:0, l:100, a:0.7};

  // Highlight = complementary
  const highlight = {
    h: (hsl.h+180)%360,
    s: Math.min((hsl.s+10),100),
    l: hsl.l
  };

  // Border = adjust lightness
  const border = {
    h: hsl.h,
    s: hsl.s,
    l: light ? Math.max((hsl.l-20),0) : Math.min((hsl.l+20),100)
  };

  // Accent = triadic
  const accent = {
    h: (hsl.h+120)%360,
    s: hsl.s,
    l: hsl.l
  };

  return [primaryText, secondaryText, highlight, border, accent];
}


// RGB sliders
let holdInterval;
let holdSpeed = 300;
let acceleration = 20;
let minInterval = 50;
function startSliderHold(sliderNode, step) {
  stopSliderHold();
  sliderNode.value = parseInt(sliderNode.value) + step;
  convert(sliderNode.id, sliderNode.value);
  let speed = holdSpeed;

  function repeat() {
    sliderNode.value = parseInt(sliderNode.value) + step;
    convert(sliderNode.id, sliderNode.value);
    speed = Math.max(minInterval, speed - acceleration);
    clearInterval(holdInterval);
    holdInterval = setInterval(repeat, speed);
  }
  holdInterval = setInterval(repeat, speed);
}

function stopSliderHold() {
  clearInterval(holdInterval);
}

function createSliderButton(sliderNode, step, iconName) {
  const button = document.createElement("button");
  const iconNode = document.createElement("span");
  iconNode.className = "ms";
  iconNode.textContent = iconName;
  button.className = "icon-btn";
  button.setAttribute("aria-label", (step > 0 ? "Increase " : "Decrease ") + sliderNode.id);
  button.appendChild(iconNode);

  button.addEventListener("pointerdown", e => {
    e.preventDefault();
    startSliderHold(sliderNode, step);
  });
  button.addEventListener("click", e => {
    if (e.detail !== 0) return; // only for keyboard
    sliderNode.value = parseInt(sliderNode.value) + step;
    convert(sliderNode.id, sliderNode.value);
  });
  button.addEventListener("contextmenu", e => e.preventDefault());
  return button;
}

function createSlider(label) {
  const row = document.createElement("div");
  const text = document.createElement("span");
  const range = document.createElement("input");
  row.className = "slider-row";
  text.textContent = label;
  range.type = "range";
  range.id = label.toLowerCase();
  range.min = 0;
  range.max = 255;
  range.setAttribute("aria-label", label);
  range.addEventListener("input", () => convert(range.id, range.value));

  row.appendChild(text);
  row.appendChild(range);
  row.appendChild(createSliderButton(range, -1, "remove"));
  row.appendChild(createSliderButton(range, 1, "add"));
  document.getElementById("sliders").appendChild(row);
  return range;
}

rNode = createSlider("Red");
gNode = createSlider("Green");
bNode = createSlider("Blue");
window.addEventListener("pointerup", stopSliderHold);
window.addEventListener("pointercancel", stopSliderHold);
window.addEventListener("blur", stopSliderHold);

// Inputs
[nameNode, hexNode, rgbNode, hslNode, quickHexNode].forEach(node => {
  node.addEventListener("input", () => convert(node.id, node.value));
});
// Tidy up what was typed when leaving an input
nameNode.addEventListener("blur", () => nameNode.value = hexToName(currentColor, ""));
hexNode.addEventListener("blur", () => hexNode.value = currentColor);
quickHexNode.addEventListener("blur", () => quickHexNode.value = currentColor);
rgbNode.addEventListener("blur", () => rgbNode.value = hexToRgba(currentColor));
hslNode.addEventListener("blur", () => hslNode.value = hexToHsl(currentColor));
colorNode.addEventListener("input", () => convert(colorNode.id, colorNode.value));

document.querySelectorAll("[data-copy]").forEach(btn => {
  btn.addEventListener("click", () => copyText(document.getElementById(btn.dataset.copy).value));
});
["hero-hex", "hero-rgb", "hero-hsl"].forEach(id => {
  document.getElementById(id).addEventListener("click", function () { copyText(this.textContent); });
});
document.getElementById("output-bookmark").addEventListener("click", () => updateBookmarkArray(currentColor));
document.getElementById("output-palette").addEventListener("click", () => addToDraft(currentColor));
document.getElementById("surprise").addEventListener("click", surpriseMe);
// ---------------





// Pick Color from Image --------
const canvas = document.getElementById("image-canvas");
const ctx = canvas.getContext("2d", { willReadFrequently: true });
const loupe = document.getElementById("loupe");
const loupeCtx = loupe.getContext("2d");
const imagePanel = document.getElementById("image-panel");

function loadImage(file) {
  if (!file || !file.type.startsWith("image/")) {
    showToast("That is not an image");
    return;
  }
  const url = URL.createObjectURL(file);
  const img = new Image();
  img.onload = () => {
    const width = img.width || 800;
    const height = img.height || 800;
    const scale = Math.min(1, 1600 / Math.max(width, height));
    canvas.width = Math.max(1, Math.round(width * scale));
    canvas.height = Math.max(1, Math.round(height * scale));
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
    URL.revokeObjectURL(url);
    document.getElementById("drop-zone").hidden = true;
    document.getElementById("image-work").hidden = false;
    showMainColors(getMainColors(img));
  };
  img.onerror = () => {
    URL.revokeObjectURL(url);
    showToast("Couldn't open that image");
  };
  img.src = url;
}

function showMainColors(colors) {
  const colorsDiv = document.getElementById("image-colors");
  colorsDiv.innerHTML = "";
  colors.forEach(color => colorsDiv.appendChild(createChip(color, color, () => {
    showColor(color);
    addRecent(color);
  })));
  if (colors.length === 0) colorsDiv.textContent = "This image is fully transparent.";
}

// Group similar pixels, then keep the most common groups which look different
function getMainColors(img, count = 6) {
  const small = document.createElement("canvas");
  small.width = small.height = 120;
  const smallCtx = small.getContext("2d", { willReadFrequently: true });
  smallCtx.imageSmoothingEnabled = false;
  smallCtx.drawImage(img, 0, 0, 120, 120);
  const data = smallCtx.getImageData(0, 0, 120, 120).data;
  const groups = new Map();

  for (let i=0; i<data.length; i+=4) {
    if (data[i+3] < 128) continue;
    const key = (data[i] >> 4 << 8) | (data[i+1] >> 4 << 4) | (data[i+2] >> 4);
    const group = groups.get(key) || [0, 0, 0, 0];
    group[0] += data[i];
    group[1] += data[i+1];
    group[2] += data[i+2];
    group[3] += 1;
    groups.set(key, group);
  }

  const picked = [];
  const sorted = [...groups.values()].sort((x, y) => y[3] - x[3]);
  for (const [r, g, b, total] of sorted) {
    const hex = rgbaToHexa(`rgb(${r / total},${g / total},${b / total})`).toUpperCase();
    const lab = rgbToLab(hexToRgb(hex));
    if (picked.every(p => deltaE(p.lab, lab) > 18)) picked.push({ hex, lab });
    if (picked.length === count) break;
  }
  return picked.map(p => p.hex);
}

function pixelAt(e) {
  const box = canvas.getBoundingClientRect();
  const x = Math.floor((e.clientX - box.left) / box.width * canvas.width);
  const y = Math.floor((e.clientY - box.top) / box.height * canvas.height);
  return [
    Math.min(canvas.width - 1, Math.max(0, x)),
    Math.min(canvas.height - 1, Math.max(0, y))
  ];
}

// Zoomed circle above the finger
function showLoupe(e) {
  const [x, y] = pixelAt(e);
  const wrap = document.getElementById("canvas-wrap").getBoundingClientRect();
  loupeCtx.imageSmoothingEnabled = false;
  loupeCtx.clearRect(0, 0, 110, 110);
  loupeCtx.drawImage(canvas, x - 5, y - 5, 11, 11, 0, 0, 110, 110);
  loupeCtx.strokeStyle = "#000";
  loupeCtx.lineWidth = 3;
  loupeCtx.strokeRect(50, 50, 10, 10);
  loupeCtx.strokeStyle = "#fff";
  loupeCtx.lineWidth = 1;
  loupeCtx.strokeRect(50, 50, 10, 10);

  const above = e.clientY - wrap.top - 140;
  loupe.style.left = Math.min(wrap.width - 116, Math.max(0, e.clientX - wrap.left - 58)) + "px";
  loupe.style.top = (above > 0 ? above : e.clientY - wrap.top + 30) + "px";
  loupe.hidden = false;
}

function hideLoupe() {
  loupe.hidden = true;
}

function pickColor(e) {
  const [x, y] = pixelAt(e);
  const [r, g, b, a] = ctx.getImageData(x, y, 1, 1).data;
  if (e.pointerType !== "mouse") hideLoupe();
  if (!a) {
    showToast("That spot is transparent");
    return;
  }
  const hex = rgbaToHexa(`rgb(${r},${g},${b})`).toUpperCase();
  showColor(hex);
  addRecent(hex);
  showToast("Picked " + hex);
}

canvas.addEventListener("pointerdown", e => {
  canvas.setPointerCapture(e.pointerId);
  showLoupe(e);
});
canvas.addEventListener("pointermove", e => {
  if (e.pointerType === "mouse" || canvas.hasPointerCapture(e.pointerId)) showLoupe(e);
});
canvas.addEventListener("pointerup", pickColor);
canvas.addEventListener("pointerleave", hideLoupe);
canvas.addEventListener("pointercancel", hideLoupe);

document.getElementById("image-file").addEventListener("change", function () {
  if (this.files[0]) loadImage(this.files[0]);
  this.value = "";
});
document.getElementById("image-remove").addEventListener("click", () => {
  document.getElementById("image-work").hidden = true;
  document.getElementById("drop-zone").hidden = false;
});

// Paste
window.addEventListener("paste", e => {
  const files = [...((e.clipboardData && e.clipboardData.files) || [])];
  const file = files.find(f => f.type.startsWith("image/"));
  if (!file) return;
  e.preventDefault();
  bottomIcon("home");
  loadImage(file);
});

// Drag and Drop
window.addEventListener("dragover", e => {
  if (!e.dataTransfer || !e.dataTransfer.types.includes("Files")) return;
  e.preventDefault();
  imagePanel.classList.add("dragging");
});
window.addEventListener("dragleave", e => {
  if (!e.relatedTarget) imagePanel.classList.remove("dragging");
});
window.addEventListener("drop", e => {
  imagePanel.classList.remove("dragging");
  if (!e.dataTransfer || !e.dataTransfer.files.length) return;
  e.preventDefault();
  bottomIcon("home");
  loadImage(e.dataTransfer.files[0]);
});
// ---------------





// Contrast Checker --------
const fgColor = document.getElementById("fg-color");
const bgColor = document.getElementById("bg-color");
const fgHex = document.getElementById("fg-hex");
const bgHex = document.getElementById("bg-hex");

function getLuminance(hex) {
  const [r, g, b] = hexToRgbaArray(hex);
  return 0.2126 * srgbToLinear(r) + 0.7152 * srgbToLinear(g) + 0.0722 * srgbToLinear(b);
}

function checkContrast() {
  const [high, low] = [getLuminance(fgColor.value), getLuminance(bgColor.value)].sort((a, b) => b - a);
  const ratio = (high + 0.05) / (low + 0.05);
  const sample = document.getElementById("contrast-sample");
  const verdicts = document.getElementById("verdicts");

  sample.style.color = fgColor.value;
  sample.style.backgroundColor = bgColor.value;
  // Rounded down so that a failing ratio never looks like a pass
  document.getElementById("ratio").textContent = (Math.floor(ratio * 100) / 100).toFixed(2) + " : 1";

  verdicts.innerHTML = "";
  [["AA normal text", 4.5], ["AA large text", 3], ["AAA normal text", 7], ["AAA large text", 4.5]].forEach(([label, need]) => {
    const li = document.createElement("li");
    li.textContent = `${ratio >= need ? "✅ Pass" : "❌ Fail"} — ${label}`;
    verdicts.appendChild(li);
  });
}

function connectInputs(picker, textBox, startColor) {
  picker.value = startColor;
  textBox.value = startColor.toUpperCase();
  picker.addEventListener("input", () => {
    textBox.value = picker.value.toUpperCase();
    checkContrast();
  });
  textBox.addEventListener("input", () => {
    const hex = parseColor(textBox.value);
    if (!hex) return;
    picker.value = hex.slice(0, 7).toLowerCase();
    checkContrast();
  });
  textBox.addEventListener("blur", () => textBox.value = picker.value.toUpperCase());
}

connectInputs(fgColor, fgHex, "#102525");
connectInputs(bgColor, bgHex, "#c0e0e0");
document.getElementById("swap").addEventListener("click", () => {
  [fgColor.value, bgColor.value] = [bgColor.value, fgColor.value];
  fgHex.value = fgColor.value.toUpperCase();
  bgHex.value = bgColor.value.toUpperCase();
  checkContrast();
});
// ---------------





// Back to Top --------
const backToTop = document.getElementById("to-top");

function updateBackToTop() {
  const scrolled = openSection === "spectrum" ? scrollPosition > 300 : window.scrollY > 300;
  backToTop.hidden = !scrolled;
}

window.addEventListener("scroll", updateBackToTop, { passive: true });
backToTop.addEventListener("click", () => {
  if (openSection === "spectrum") {
    stopGlide();
    scrollPosition = 0;
    update();
  }
  window.scrollTo({ top: 0, behavior: 'smooth' });
});
//---------------





// Sidebar ----------
// On wide screens the title and top buttons move inside the menu
const wideScreen = window.matchMedia("(min-width: 900px)");

function arrangeSidebar() {
  const nav = document.getElementById("nav");
  const title = document.getElementById("title");
  const actions = document.getElementById("top-actions");
  if (wideScreen.matches) {
    nav.prepend(title);
    nav.append(actions);
  } else {
    document.getElementById("top-bar").append(title, actions);
  }
}
wideScreen.addEventListener("change", arrangeSidebar);
// ---------------





// Bottom Icons ----------
const sections = ["spectrum", "named", "home", "search", "more"];
let openSection = "";

function bottomIcon(section) {
  if (section === openSection) return; // clicking the open section does nothing
  openSection = section;
  document.body.dataset.view = section;
  stopGlide();
  closeMenus();

  document.querySelectorAll(".view").forEach(el => el.hidden = el.id !== "view-" + section);
  document.querySelectorAll("#nav button[data-view]").forEach(icon => {
    if (icon.dataset.view === section) {
      icon.setAttribute("aria-current", "page");
    } else {
      icon.removeAttribute("aria-current");
    }
  });

  if (sectionInAddress() !== section) location.hash = "/" + section;
  window.scrollTo(0,0);
  fitSpectrum();
  if (section === "search") searchBox.focus();
  updateBackToTop();
}

// "#/name" instead of "#name", so the browser never jumps to an element with that id
function sectionInAddress() {
  return location.hash.slice(2);
}
function sectionToOpen() {
  return sections.includes(sectionInAddress()) ? sectionInAddress() : "home";
}

document.querySelectorAll("#nav button[data-view]").forEach(icon => {
  icon.addEventListener("click", () => bottomIcon(icon.dataset.view));
});
window.addEventListener("hashchange", () => bottomIcon(sectionToOpen()));
window.addEventListener("keydown", e => {
  if (e.key !== "Escape") return;
  modalclose();
  closeBookmark();
  closeMenus();
});
document.getElementById("theme-btn").addEventListener("click", toggleTheme);
// ---------------





// Start ----------
bookmarkArray = loadColors("bookmarks");
recentArray = loadColors("recent");
draftArray = loadColors("draft");
paletteArray = loadStorage("palettes", []);
if (!Array.isArray(paletteArray)) paletteArray = [];
searchHistory = loadStorage("history", [], "sessionStorage");
if (!Array.isArray(searchHistory)) searchHistory = [];

arrangeSidebar();
changeVision(loadStorage("vision", ""));
setCards(namedList, colorNameArray.map(array => [array[1], hexToName(array[1])]));
setCards(searchList, []);
showColor(currentColor);
showRecent();
showDraft();
showPalettes();
checkContrast();

const firstSection = sectionToOpen();
history.replaceState(null, "", "#/" + firstSection); // so the Back button can leave the site
bottomIcon(firstSection);
// ---------------
