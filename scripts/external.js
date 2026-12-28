import { webUrl } from "./web-url.js";

const iframeDialog = document.querySelector("#iframeDialog");
const iframeClose = document.querySelector("#iframeClose");
const iframeFullscreen = document.querySelector("#iframeFullscreen");
const iframeContainer = document.querySelector("#iframeContainer");
const iframeTitle = document.querySelector("#iframeTitle");
let activeIframe = null;

iframeDialog.addEventListener("cancel", closeIframeDialog);
iframeClose.addEventListener("click", closeIframeDialog);
iframeDialog.addEventListener("click", (e) => {
  if (e.target === iframeDialog) closeIframeDialog();
});
document.addEventListener("keydown", handleIframeShortcuts);
if (iframeFullscreen) {
  iframeFullscreen.addEventListener("click", toggleIframeFullscreen);
}

export function packageViewerUrl(raw) {
  const url = webUrl(raw);
  return url && new URL(url).origin !== location.origin ? url : "";
}

export function openIframeDialog(raw, title, kind) {
  const url = kind === "package" ? packageViewerUrl(raw) : webUrl(raw, location.href);
  if (!url) return;

  iframeTitle.textContent = title || "";
  iframeContainer.innerHTML = "";
  iframeDialog.showModal();

  const frame = document.createElement("iframe");
  frame.src = url;
  frame.title = title || "";
  // El visor de paquets usa IndexedDB i un service worker en un origen separat. Les activitats
  // necessiten formularis, avisos i enllaços externs, però no poden canviar la pàgina del Banc.
  const permissions = kind === "package"
    ? "allow-scripts allow-same-origin allow-downloads allow-forms allow-modals allow-popups allow-popups-to-escape-sandbox"
    : kind === "book" ? "allow-downloads" : "allow-scripts allow-downloads";
  frame.setAttribute("sandbox", permissions);
  frame.referrerPolicy = "no-referrer";
  frame.setAttribute("allowfullscreen", "");
  iframeContainer.appendChild(frame);
  activeIframe = frame;
}

export function closeIframeDialog() {
  if (document.fullscreenElement === iframeContainer) {
    document.exitFullscreen().catch(() => {
      // Ignoramos errores al salir de fullscreen para no bloquear el cierre.
    });
  }
  iframeDialog.close();
  iframeContainer.innerHTML = "";
  iframeTitle.textContent = "";
  activeIframe = null;
}

function handleIframeShortcuts(event) {
  if (!iframeDialog.open) return;
  if (event.key.toLowerCase() === "f" && !event.ctrlKey && !event.altKey && !event.metaKey) {
    event.preventDefault();
    toggleIframeFullscreen();
  }
}

async function toggleIframeFullscreen() {
  if (!iframeContainer || !document.fullscreenEnabled) return;
  if (document.fullscreenElement === iframeContainer) {
    await document.exitFullscreen();
    return;
  }
  await iframeContainer.requestFullscreen();
}
