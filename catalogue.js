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
  impact: "Drums",
  console: "Console",
  "character-compressor": "Dynamics",
  align: "Phase",
  multiband: "Dynamics",
  replace: "Drums"
};

const icons = {
  utility: `<rect x="11" y="12" width="3.2" height="11" rx="1.2" fill="#8FA3B8"/><rect x="17.8" y="7" width="3.2" height="16" rx="1.2" fill="#8FA3B8"/>`,
  clip: `<path d="M6 23 H12 L14 12 H18 L20 23 H26" stroke="#FF5A52" stroke-width="1.75" stroke-linejoin="round" stroke-linecap="round"/>`,
  equaliser: `<path d="M4 22 C8 22 10 9 16 9 C22 9 24 22 28 22" stroke="#4C8DFF" stroke-width="1.75" fill="none"/>`,
  gate: `<path d="M5 11 H13 V23 H27" stroke="#3FCF7A" stroke-width="1.75" fill="none" stroke-linejoin="round"/>`,
  "fast-compressor": `<rect x="7" y="7" width="3.2" height="17" rx="1.2" fill="#FF8A3D"/><rect x="14.4" y="16" width="3.2" height="8" rx="1.2" fill="#FF8A3D"/><rect x="21.8" y="10" width="3.2" height="14" rx="1.2" fill="#FF8A3D"/>`,
  "smooth-compressor": `<rect x="7" y="10" width="3.2" height="14" rx="1.2" fill="#F5C542"/><rect x="14.4" y="13" width="3.2" height="11" rx="1.2" fill="#F5C542"/><rect x="21.8" y="11" width="3.2" height="13" rx="1.2" fill="#F5C542"/>`,
  "bus-compressor": `<rect x="6" y="12" width="3.2" height="12" rx="1.2" fill="#C9A06A"/><rect x="11.6" y="8" width="8.8" height="16" rx="1.4" fill="#C9A06A"/><rect x="22.8" y="12" width="3.2" height="12" rx="1.2" fill="#C9A06A"/>`,
  colour: `<path d="M6 22 C9 9 23 9 26 22" stroke="#FF6FA5" stroke-width="2.25" fill="none" stroke-linecap="round"/>`,
  transient: `<path d="M5 23 L13 8 L18 23 L27 15" stroke="#D4E157" stroke-width="1.75" fill="none" stroke-linejoin="round" stroke-linecap="round"/>`,
  "de-esser": `<path d="M4 12 H13 C17 12 17 22 23 22 H28" stroke="#A68CFF" stroke-width="1.75" fill="none" stroke-linecap="round"/>`,
  "dynamic-eq": `<path d="M4 11 H11 C14 11 14 22 16 22 C18 22 18 11 21 11 H28" stroke="#2ED3B7" stroke-width="1.75" fill="none"/>`,
  limiter: `<path d="M7 9 H25 M6 23 C10 23 11 16 16 16 C21 16 22 23 26 23" stroke="#E4E9EE" stroke-width="1.75" fill="none" stroke-linecap="round"/>`,
  echo: `<path d="M8 8 V24 M16 13 V24 M24 18 V24" stroke="#4FC3F7" stroke-width="1.75" stroke-linecap="round"/>`,
  modulation: `<path d="M3 16 C7 16 8 8 13 8 C18 8 18 24 23 24 C28 24 29 16 31 16" stroke="#D35FE6" stroke-width="1.75" fill="none" stroke-linecap="round"/>`,
  doubler: `<path d="M3 12 C7 12 8 7 13 7 C18 7 18 17 23 17 C28 17 29 12 31 12" stroke="#8BE86B" stroke-width="1.75" fill="none"/><path d="M3 20 C7 20 8 15 13 15 C18 15 18 25 23 25 C28 25 29 20 31 20" stroke="#8BE86B" stroke-width="1.75" fill="none" opacity="0.55"/>`,
  space: `<path d="M6 23 L9 9 C13 14 16 20 20 21 C24 22 26 22 28 23" stroke="#7C7FFF" stroke-width="1.75" fill="none" stroke-linecap="round"/>`,
  resonance: `<circle cx="16" cy="16" r="4" stroke="#FFB088" stroke-width="1.75" fill="none"/><circle cx="16" cy="16" r="9" stroke="#FFB088" stroke-width="1.75" fill="none" opacity="0.55"/>`,
  "drum-strip": `<path d="M5 23 H12 L16 7 L20 23 H27" stroke="#D8613F" stroke-width="1.75" fill="none" stroke-linejoin="round"/>`,
  "vocal-strip": `<path d="M4 18 C9 18 11 9 16 10 C21 11 23 8 28 17" stroke="#F5A3D0" stroke-width="1.75" fill="none" stroke-linecap="round"/>`,
  "bass-strip": `<path d="M4 16 C10 5 22 27 28 16" stroke="#B98444" stroke-width="2.25" fill="none" stroke-linecap="round"/>`,
  isolation: `<path d="M11 9 A7 7 0 0 0 11 23" stroke="#7AE0E8" stroke-width="1.75" fill="none" stroke-linecap="round"/><path d="M21 9 A7 7 0 0 1 21 23" stroke="#7AE0E8" stroke-width="1.75" fill="none" stroke-linecap="round"/>`,
  voice: `<path d="M4 18 C9 18 11 8 16 9 C22 10 24 7 28 16" stroke="#9FC4FF" stroke-width="1.75" fill="none" stroke-linecap="round"/>`,
  impact: `<path d="M5 24 H11 L16 6 L21 24 H27" stroke="#F04A6A" stroke-width="1.75" fill="none" stroke-linejoin="round"/>`,
  "character-compressor": `<path d="M5 20 C8 20 9 11 12 11 L20 11 C23 11 24 20 27 20 M9 25 H23" stroke="#A3E635" stroke-width="1.75" fill="none" stroke-linecap="round"/>`,
  console: `<path d="M22 15 A6 6 0 1 1 10 15 A6 6 0 1 1 22 15 M16 15 L19 10.5 M6 26 H26" stroke="#D8B4FE" stroke-width="1.75" fill="none" stroke-linecap="round"/>`,
  align: `<path d="M4 13 H10 L13 6 L16 13 H28 M4 24 H10 L13 17 L16 24 H28 M13 3.5 V27.5" stroke="#22D3EE" stroke-width="1.75" fill="none" stroke-linejoin="round" stroke-linecap="round"/>`,
  multiband: `<path d="M4 22 H10 V14 H16 V19 H22 V10 H28" stroke="#6EE7B7" stroke-width="1.75" fill="none" stroke-linejoin="round" stroke-linecap="round"/>`,
  replace: `<path d="M4 22 H8 L10 9 L12 22 H18 L20 9 L22 22 H28 M10 26 V27 M20 26 V27" stroke="#FF3EA5" stroke-width="1.75" fill="none" stroke-linejoin="round" stroke-linecap="round"/>`
};

function iconSvg(slug) {
  return `<svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${icons[slug] || ""}</svg>`;
}

function windowShot(plugin) {
  return `<img class="window" src="shots/${plugin.slug}.png?v=10" alt="${plugin.name} plugin window" loading="lazy">`;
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
      <div class="preview">${windowShot(plugin)}</div>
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
