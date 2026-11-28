const list = document.querySelector("#list");
const packs = document.querySelector("#packs");
const marks = document.querySelector("#marks");
const windowsButton = document.querySelector("#show-windows");
const macButton = document.querySelector("#show-mac");
let platform = "windows";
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
  if (manifest.files["all-installers.zip"]) {
    packs.innerHTML = downloadLink("all-installers.zip", "Download every plugin", true);
    return;
  }
  const files = platform === "windows"
    ? [
        ["all-windows-apps.zip", "Download Windows apps", true],
        ["all-windows-vst3.zip", "Windows VST3", false]
      ]
    : [
        ["all-macos-apps.zip", "Download Mac apps", true],
        ["all-macos-vst3.zip", "Mac VST3", false],
        ["all-macos-au.zip", "Audio Units", false],
        ["mac-build-kit.zip", "Build kit", false]
      ];
  packs.innerHTML = files.map(([file, label, primary]) => downloadLink(file, label, primary)).join("");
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
    } else if (platform === "windows" && plugin.built) {
      actions = `${downloadLink(`${plugin.slug}-windows-app.zip`, "Windows app", false)}${downloadLink(`${plugin.slug}-windows-vst3.zip`, "VST3", false)}`;
    } else if (platform !== "windows" && plugin.built && manifest.files[`${plugin.slug}-macos-app.zip`]) {
      actions = `${downloadLink(`${plugin.slug}-macos-app.zip`, "Mac app", false)}${downloadLink(`${plugin.slug}-macos-vst3.zip`, "VST3", false)}${downloadLink(`${plugin.slug}-macos-au.zip`, "Audio Unit", false)}`;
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

function setPlatform(next) {
  platform = next;
  windowsButton.setAttribute("aria-pressed", String(next === "windows"));
  macButton.setAttribute("aria-pressed", String(next === "mac"));
  document.querySelector("#mac-note").classList.toggle("hidden", next !== "mac");
  renderPacks();
  renderList();
}

windowsButton.addEventListener("click", () => setPlatform("windows"));
macButton.addEventListener("click", () => setPlatform("mac"));

Promise.all([
  fetch("catalogue.json").then((response) => response.json()),
  fetch(onGitHub ? "manifest.json" : "downloads/manifest.json").then((response) => response.ok ? response.json() : { files: {} })
]).then(([loaded, files]) => {
  catalogue = loaded.plugins;
  manifest = files;
  renderMarks();
  setPlatform("windows");
}).catch((error) => {
  list.textContent = `The catalogue could not be read (${error.message}).`;
});
