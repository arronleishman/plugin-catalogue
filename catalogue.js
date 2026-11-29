const list = document.querySelector("#list");
const packs = document.querySelector("#packs");
const marks = document.querySelector("#marks");
let catalogue = [];
let manifest = { files: {} };

const kinds = {
  utility: "Trim",
  clip: "Clip",
  equaliser: "EQ",
  gate: "Gate",
  "fast-compressor": "Dynamics",
  "smooth-compressor": "Dynamics",
  "bus-compressor": "Dynamics",
  colour: "Colour",
  transient: "Transient",
  "de-esser": "De-ess",
  "dynamic-eq": "Dynamic EQ",
  limiter: "Limiter",
  echo: "Delay",
  modulation: "Modulation",
  doubler: "Width",
  space: "Space",
  resonance: "Experimental",
  "drum-strip": "Drums",
  "vocal-strip": "Vocal",
  "bass-strip": "Bass",
  isolation: "Experimental",
  voice: "Vocal",
  impact: "Drums"
};

const icons = {
  utility: `<rect x="11" y="12" width="3.2" height="11" rx="1.2" fill="#D7D4CC"/><rect x="17.8" y="7" width="3.2" height="16" rx="1.2" fill="#D7D4CC"/>`,
  clip: `<path d="M6 23 H12 L14 12 H18 L20 23 H26" stroke="#E08A55" stroke-width="1.75" stroke-linejoin="round" stroke-linecap="round"/>`,
  equaliser: `<path d="M4 22 C8 22 10 9 16 9 C22 9 24 22 28 22" stroke="#7EB0E8" stroke-width="1.75" fill="none"/>`,
  gate: `<path d="M5 11 H13 V23 H27" stroke="#5CB87A" stroke-width="1.75" fill="none" stroke-linejoin="round"/>`,
  "fast-compressor": `<rect x="7" y="7" width="3.2" height="17" rx="1.2" fill="#E07A4A"/><rect x="14.4" y="16" width="3.2" height="8" rx="1.2" fill="#E07A4A"/><rect x="21.8" y="10" width="3.2" height="14" rx="1.2" fill="#E07A4A"/>`,
  "smooth-compressor": `<rect x="7" y="10" width="3.2" height="14" rx="1.2" fill="#E0B15A"/><rect x="14.4" y="13" width="3.2" height="11" rx="1.2" fill="#E0B15A"/><rect x="21.8" y="11" width="3.2" height="13" rx="1.2" fill="#E0B15A"/>`,
  "bus-compressor": `<rect x="6" y="12" width="3.2" height="12" rx="1.2" fill="#D4A056"/><rect x="11.6" y="8" width="8.8" height="16" rx="1.4" fill="#D4A056"/><rect x="22.8" y="12" width="3.2" height="12" rx="1.2" fill="#D4A056"/>`,
  colour: `<path d="M6 22 C9 9 23 9 26 22" stroke="#E08A3A" stroke-width="2.25" fill="none" stroke-linecap="round"/>`,
  transient: `<path d="M5 23 L13 8 L18 23 L27 15" stroke="#E2C15A" stroke-width="1.75" fill="none" stroke-linejoin="round" stroke-linecap="round"/>`,
  "de-esser": `<path d="M4 12 H13 C17 12 17 22 23 22 H28" stroke="#B49CFF" stroke-width="1.75" fill="none" stroke-linecap="round"/>`,
  "dynamic-eq": `<path d="M4 11 H11 C14 11 14 22 16 22 C18 22 18 11 21 11 H28" stroke="#3ECFB2" stroke-width="1.75" fill="none"/>`,
  limiter: `<path d="M7 9 H25 M6 23 C10 23 11 16 16 16 C21 16 22 23 26 23" stroke="#E8E4DC" stroke-width="1.75" fill="none" stroke-linecap="round"/>`,
  echo: `<path d="M8 8 V24 M16 13 V24 M24 18 V24" stroke="#7EB0E8" stroke-width="1.75" stroke-linecap="round"/>`,
  modulation: `<path d="M3 16 C7 16 8 8 13 8 C18 8 18 24 23 24 C28 24 29 16 31 16" stroke="#E67AD4" stroke-width="1.75" fill="none" stroke-linecap="round"/>`,
  doubler: `<path d="M3 12 C7 12 8 7 13 7 C18 7 18 17 23 17 C28 17 29 12 31 12" stroke="#5DCFE0" stroke-width="1.75" fill="none"/><path d="M3 20 C7 20 8 15 13 15 C18 15 18 25 23 25 C28 25 29 20 31 20" stroke="#5DCFE0" stroke-width="1.75" fill="none" opacity="0.55"/>`,
  space: `<path d="M6 23 L9 9 C13 14 16 20 20 21 C24 22 26 22 28 23" stroke="#8B93FF" stroke-width="1.75" fill="none" stroke-linecap="round"/>`,
  resonance: `<circle cx="16" cy="16" r="4" stroke="#C8C4BC" stroke-width="1.75" fill="none"/><circle cx="16" cy="16" r="9" stroke="#C8C4BC" stroke-width="1.75" fill="none" opacity="0.55"/>`,
  "drum-strip": `<path d="M5 23 H12 L16 7 L20 23 H27" stroke="#D16648" stroke-width="1.75" fill="none" stroke-linejoin="round"/>`,
  "vocal-strip": `<path d="M4 18 C9 18 11 9 16 10 C21 11 23 8 28 17" stroke="#E67A9E" stroke-width="1.75" fill="none" stroke-linecap="round"/>`,
  "bass-strip": `<path d="M4 16 C10 5 22 27 28 16" stroke="#C7853D" stroke-width="2.25" fill="none" stroke-linecap="round"/>`,
  isolation: `<path d="M11 9 A7 7 0 0 0 11 23" stroke="#C8C4BC" stroke-width="1.75" fill="none" stroke-linecap="round"/><path d="M21 9 A7 7 0 0 1 21 23" stroke="#C8C4BC" stroke-width="1.75" fill="none" stroke-linecap="round"/>`,
  voice: `<path d="M4 18 C9 18 11 8 16 9 C22 10 24 7 28 16" stroke="#7EB6FF" stroke-width="1.75" fill="none" stroke-linecap="round"/>`,
  impact: `<path d="M5 24 H11 L16 6 L21 24 H27" stroke="#E07A4A" stroke-width="1.75" fill="none" stroke-linejoin="round"/>`
};

const pictures = {
  utility: `<rect x="250" y="118" width="10" height="70" rx="3" fill="#D7D4CC"/><rect x="300" y="96" width="10" height="92" rx="3" fill="#D7D4CC"/>`,
  clip: `<path d="M80 160 H180 L220 110 H360 L400 160 H560" stroke="#E08A55" stroke-width="3" fill="none" stroke-linejoin="round"/>`,
  equaliser: `<path d="M80 170 C160 170 200 100 320 100 C440 100 480 170 560 170" stroke="#7EB0E8" stroke-width="3" fill="none"/>`,
  gate: `<path d="M90 120 H250 V180 H550" stroke="#5CB87A" stroke-width="3" fill="none"/>`,
  "fast-compressor": `<rect x="150" y="110" width="16" height="80" rx="3" fill="#E07A4A"/><rect x="300" y="150" width="16" height="40" rx="3" fill="#E07A4A"/><rect x="450" y="124" width="16" height="66" rx="3" fill="#E07A4A"/>`,
  "smooth-compressor": `<rect x="150" y="124" width="16" height="66" rx="3" fill="#E0B15A"/><rect x="300" y="138" width="16" height="52" rx="3" fill="#E0B15A"/><rect x="450" y="130" width="16" height="60" rx="3" fill="#E0B15A"/>`,
  "bus-compressor": `<rect x="150" y="132" width="16" height="58" rx="3" fill="#D4A056"/><rect x="286" y="112" width="44" height="78" rx="4" fill="#D4A056"/><rect x="450" y="132" width="16" height="58" rx="3" fill="#D4A056"/>`,
  colour: `<path d="M120 175 C180 100 460 100 520 175" stroke="#E08A3A" stroke-width="4" fill="none" stroke-linecap="round"/>`,
  transient: `<path d="M100 175 L220 95 L300 175 L500 130" stroke="#E2C15A" stroke-width="3" fill="none" stroke-linejoin="round"/>`,
  "de-esser": `<path d="M80 130 H250 C320 130 330 180 430 180 H560" stroke="#B49CFF" stroke-width="3" fill="none"/>`,
  "dynamic-eq": `<path d="M80 120 H220 C270 120 280 185 320 185 C360 185 370 120 420 120 H560" stroke="#3ECFB2" stroke-width="3" fill="none"/>`,
  limiter: `<path d="M90 105 H550" stroke="#E8E4DC" stroke-width="2"/><path d="M100 175 C180 175 220 125 320 125 C420 125 460 175 540 175" stroke="#E8E4DC" stroke-width="3" fill="none"/>`,
  echo: `<path d="M160 100 V190 M280 130 V190 M400 155 V190" stroke="#7EB0E8" stroke-width="4" stroke-linecap="round"/>`,
  modulation: `<path d="M80 150 C140 150 160 100 230 100 C300 100 310 190 390 190 C470 190 490 150 560 150" stroke="#E67AD4" stroke-width="3" fill="none"/>`,
  doubler: `<path d="M80 135 C140 135 160 100 240 100 C320 100 330 165 410 165 C490 165 510 135 560 135" stroke="#5DCFE0" stroke-width="3" fill="none"/><path d="M80 170 C140 170 160 135 240 135 C320 135 330 200 410 200 C490 200 510 170 560 170" stroke="#5DCFE0" stroke-width="3" fill="none" opacity="0.55"/>`,
  space: `<path d="M90 175 L140 100 C200 130 250 165 320 170 C420 178 500 175 560 180" stroke="#8B93FF" stroke-width="3" fill="none"/>`,
  resonance: `<circle cx="320" cy="150" r="22" stroke="#C8C4BC" stroke-width="2" fill="none"/><circle cx="320" cy="150" r="48" stroke="#C8C4BC" stroke-width="2" fill="none" opacity="0.55"/>`,
  "drum-strip": `<path d="M120 180 H250 L320 90 L390 180 H520" stroke="#D16648" stroke-width="3" fill="none" stroke-linejoin="round"/>`,
  "vocal-strip": `<path d="M90 155 C160 155 190 100 280 105 C380 112 420 95 550 150" stroke="#E67A9E" stroke-width="3" fill="none"/>`,
  "bass-strip": `<path d="M90 150 C180 80 420 210 550 140" stroke="#C7853D" stroke-width="4" fill="none" stroke-linecap="round"/>`,
  isolation: `<path d="M250 110 A50 50 0 0 0 250 190" stroke="#C8C4BC" stroke-width="3" fill="none"/><path d="M390 110 A50 50 0 0 1 390 190" stroke="#C8C4BC" stroke-width="3" fill="none"/>`,
  voice: `<path d="M90 155 C170 155 200 95 300 102 C410 110 450 90 560 150" stroke="#7EB6FF" stroke-width="3" fill="none"/>`,
  impact: `<path d="M110 185 H240 L320 85 L400 185 H530" stroke="#E07A4A" stroke-width="3" fill="none" stroke-linejoin="round"/>`
};

function iconSvg(slug) {
  return `<svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${icons[slug] || ""}</svg>`;
}

function windowSvg(slug) {
  const picture = pictures[slug] || "";
  return `<svg class="window" viewBox="0 0 640 400" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect width="640" height="400" fill="#11151C"/>
    <rect width="640" height="64" fill="#181A1C"/>
    <path d="M24 64 H616" stroke="#4E5255" stroke-opacity="0.35"/>
    <rect x="24" y="84" width="592" height="156" rx="10" fill="#0E1014"/>
    ${picture}
    <g fill="none" stroke="#2F78FF" stroke-width="3" stroke-linecap="round">
      <circle cx="180" cy="300" r="28" stroke="#1A2127"/>
      <path d="M160 312 A28 28 0 1 1 198 286"/>
      <circle cx="320" cy="300" r="28" stroke="#1A2127"/>
      <path d="M300 312 A28 28 0 1 1 338 286"/>
      <circle cx="460" cy="300" r="28" stroke="#1A2127"/>
      <path d="M440 312 A28 28 0 1 1 470 292"/>
    </g>
    <circle cx="192" cy="292" r="3.5" fill="#2F78FF"/>
    <circle cx="332" cy="292" r="3.5" fill="#2F78FF"/>
    <circle cx="468" cy="296" r="3.5" fill="#2F78FF"/>
  </svg>`;
}

function megabytes(bytes) {
  if (!bytes) return "";
  return ` · ${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

const onGitHub = location.hostname.endsWith("github.io");
const releaseBase = "https://github.com/arronleishman/plugin-catalogue/releases/download/catalogue/";

function downloadHref(file) {
  return onGitHub ? releaseBase + file : "downloads/" + file;
}

function downloadLink(file, label, primary) {
  const info = manifest.files[file];
  const size = primary ? "" : " small";
  if (!info) {
    return `<span class="button${size}" aria-disabled="true">${label} not packaged</span>`;
  }
  const tone = primary ? " primary" : "";
  return `<a class="button${tone}${size}" href="${downloadHref(file)}" download>${label}${megabytes(info.bytes)}</a>`;
}

function renderPacks() {
  packs.innerHTML = manifest.files["all-installers.zip"]
    ? downloadLink("all-installers.zip", "Download every plugin", true)
    : "";
}

function renderMarks() {
  marks.innerHTML = catalogue.map((plugin) => `
    <a class="mark" href="#${plugin.slug}">
      <span class="tile" style="--tile:#171c22">${iconSvg(plugin.slug)}</span>
      <span class="mark-name">${plugin.name}</span>
    </a>`).join("");
}

function renderList() {
  list.innerHTML = catalogue.map((plugin) => {
    const installer = `${plugin.slug}-installers.zip`;
    let actions = `<span class="quiet">Not built</span>`;
    if (plugin.built && manifest.files[installer]) {
      actions = downloadLink(installer, "Download", true);
    } else if (plugin.built) {
      actions = `<span class="quiet">Not packaged</span>`;
    }
    return `<article id="${plugin.slug}">
      <div class="card-kicker"><span>${plugin.id}</span><span>${kinds[plugin.slug] || "Plugin"}</span></div>
      <div class="preview">${windowSvg(plugin.slug)}<span class="thumb-icon">${iconSvg(plugin.slug)}</span></div>
      <div class="card-body">
        <h3>${plugin.name}</h3>
        <p class="summary">${plugin.summary}</p>
        <div class="actions">${actions}</div>
      </div>
    </article>`;
  }).join("");
}

Promise.all([
  fetch("catalogue.json").then((response) => response.json()),
  fetch(onGitHub ? "manifest.json" : "downloads/manifest.json").then((response) => response.ok ? response.json() : { files: {} })
]).then(([loaded, files]) => {
  catalogue = loaded.plugins;
  manifest = files;
  renderMarks();
  renderPacks();
  renderList();
}).catch((error) => {
  list.textContent = `The catalogue could not be read (${error.message}).`;
});
