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
  resonance: "Later",
  "drum-strip": "Drums",
  "vocal-strip": "Vocal",
  "bass-strip": "Bass",
  isolation: "Later"
};

function megabytes(bytes) {
  if (!bytes) return "";
  return ` · ${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

const onGitHub = location.hostname.endsWith("github.io");
const releaseBase = "https://github.com/arronleishman/plugin-catalogue/releases/download/catalogue/";

function downloadHref(file) {
  return onGitHub ? releaseBase + file : "downloads/" + file;
}

function initials(name) {
  return name.split(/\s+/).map((word) => word[0]).join("").slice(0, 2).toUpperCase();
}

function tileColor(index) {
  return `hsl(${(index * 47) % 360} 42% 46%)`;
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
  marks.innerHTML = catalogue.map((plugin, index) => `
    <a class="mark" href="#${plugin.slug}">
      <span class="tile" style="--tile:${tileColor(index)}">${initials(plugin.name)}</span>
      <span class="mark-name">${plugin.name}</span>
    </a>`).join("");
}

function renderList() {
  list.innerHTML = catalogue.map((plugin, index) => {
    const installer = `${plugin.slug}-installers.zip`;
    let actions = `<span class="quiet">Not built</span>`;
    if (plugin.built && manifest.files[installer]) {
      actions = downloadLink(installer, "Download", true);
    } else if (plugin.built) {
      actions = `<span class="quiet">Not packaged</span>`;
    }
    return `<article id="${plugin.slug}">
      <div class="card-kicker"><span>${plugin.id}</span><span>${kinds[plugin.slug] || "Plugin"}</span></div>
      <div class="preview"><span class="tile" style="--tile:${tileColor(index)}">${initials(plugin.name)}</span></div>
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
