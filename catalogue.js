const list = document.querySelector("#list");
const packs = document.querySelector("#packs");
const windowsButton = document.querySelector("#show-windows");
const macButton = document.querySelector("#show-mac");
let platform = "windows";
let catalogue = [];
let manifest = { files: {} };

function megabytes(bytes) {
  if (!bytes) return "";
  return ` · ${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

const onGitHub = location.hostname.endsWith("github.io");
const releaseBase = "https://github.com/arronleishman/plugin-catalogue/releases/download/catalogue/";

function downloadHref(file) {
  return onGitHub ? releaseBase + file : "downloads/" + file;
}

function downloadLink(file, label) {
  const info = manifest.files[file];
  if (!info) {
    return `<span class="button" aria-disabled="true">${label} not packaged</span>`;
  }
  return `<a class="button primary" href="${downloadHref(file)}" download>${label}${megabytes(info.bytes)}</a>`;
}

function renderPacks() {
  if (platform !== "windows") {
    packs.innerHTML = [
      downloadLink("all-macos-apps.zip", "Download every Mac app"),
      downloadLink("all-macos-vst3.zip", "Download every Mac VST3"),
      downloadLink("all-macos-au.zip", "Download every Mac Audio Unit"),
      downloadLink("mac-build-kit.zip", "Download the Mac build kit")
    ].join("");
    return;
  }
  packs.innerHTML = [
    downloadLink("all-windows-apps.zip", "Download every Windows app"),
    downloadLink("all-windows-vst3.zip", "Download every Windows VST3")
  ].join("");
}

function renderList() {
  list.innerHTML = catalogue.map((plugin) => {
    let badges = `<span class="badge missing">Not built</span>`;
    let actions = "";
    if (platform === "windows" && plugin.built) {
      badges = `<span class="badge ready">Windows app</span><span class="badge ready">Windows VST3</span>`;
      actions = `${downloadLink(`${plugin.slug}-windows-app.zip`, "Windows app")}${downloadLink(`${plugin.slug}-windows-vst3.zip`, "VST3")}`;
    }
    if (platform !== "windows" && plugin.built && manifest.files[`${plugin.slug}-macos-app.zip`]) {
      badges = `<span class="badge ready">Mac app</span><span class="badge ready">Mac VST3</span><span class="badge ready">Audio Unit</span>`;
      actions = `${downloadLink(`${plugin.slug}-macos-app.zip`, "Mac app")}${downloadLink(`${plugin.slug}-macos-vst3.zip`, "VST3")}${downloadLink(`${plugin.slug}-macos-au.zip`, "Audio Unit")}`;
    }
    return `<article>
      <div class="index">${plugin.id}</div>
      <h2>${plugin.name}</h2>
      <p class="summary">${plugin.summary}</p>
      <div class="badges">${badges}</div>
      <div class="actions">${actions}</div>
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
  setPlatform("windows");
}).catch((error) => {
  list.textContent = `The catalogue could not be read (${error.message}).`;
});
