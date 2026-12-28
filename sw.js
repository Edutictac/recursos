const CACHE_NAME = "recursos-v1.31.0-formats-descarrega";
const APP_SHELL = [
  "./",
  "./index.html",
  "./flash.html",
  "./jclic.html",
  "./manifest.json",
  "./robots.txt",
  "./sitemap.xml",
  "./styles/site.css",
  "./styles/edutictac-footer.css",
  "./scripts/app.js",
  "./scripts/api.js",
  "./scripts/i18n.js",
  "./scripts/language-preference.js",
  "./scripts/state.js",
  "./scripts/filters.js",
  "./scripts/url-state.js",
  "./scripts/sw-manager.js",
  "./scripts/flash.js",
  "./scripts/flash-player.js",
  "./scripts/jclic.js",
  "./scripts/external.js",
  "./scripts/web-url.js",
  "./assets/ui/catalogue.js",
  "./data/games-home.json",
  "./data/games.json",
  "./reports/link-report.json",
  "./assets/brand/logo-banc-recursos.png",
  "./assets/brand/edutictac-logo.png",
  "./assets/brand/icon-192.png",
  "./assets/brand/icon-512.png",
  "./favicon.ico",
  "./assets/game-images/generic-game.svg",
  "./assets/flash/aulademusica24aranas.swf",
  "./assets/flash/aulademusicaenriqueta.swf",
  "./assets/flash/pajarologia.swf"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      // Bypass the browser's HTTP cache: a previous shell can still be fresh
      // there even after nginx has switched to a new release.
      .then((cache) => cache.addAll(APP_SHELL.map(path => new Request(path, {cache:"reload"}))))
      .then(() => self.skipWaiting())
  );
});

// Els filtres i el projecte es lligen de location, no canvien l'HTML del servidor.
function parameterizedPage(url) {
  return url.origin === self.location.origin && url.search &&
    ["/", "/index.html", "/flash.html", "/jclic.html"].includes(url.pathname);
}

async function clearPageParameters() {
  const cache = await caches.open(CACHE_NAME);
  const pages = (await cache.keys()).filter(request => parameterizedPage(new URL(request.url)));
  await Promise.all(pages.map(request => cache.delete(request)));
}

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        keys
          .filter((key) => key !== CACHE_NAME)
          .map((key) => caches.delete(key))
      ))
      .then(clearPageParameters)
      .then(() => self.clients.claim())
  );
});

self.addEventListener("message", (event) => {
  if (event.data?.type !== "GET_SW_VERSION") {
    return;
  }

  event.source?.postMessage({
    type: "SW_VERSION",
    version: CACHE_NAME
  });
});

self.addEventListener("fetch", (event) => {
  const request = event.request;

  if (request.method !== "GET") {
    return;
  }

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) {
    return;
  }

  // Published books and withdrawals must never fall back to an old cached copy.
  if (url.pathname.startsWith("/api/llibres/")) {
    event.respondWith(fetch(request, {cache:"no-store"}));
    return;
  }

  if (url.pathname.startsWith("/api/thumb") || url.pathname.startsWith("/api/game-thumb/")) {
    event.respondWith(cacheFirst(request));
    return;
  }

  // Sessions and preferences must not survive as a cached response for another user.
  if (url.pathname.startsWith("/api/")) {
    event.respondWith(fetch(request, {cache:"no-store"}));
    return;
  }

  if (url.pathname.endsWith("/data/games-home.json")) {
    event.respondWith(staleWhileRevalidate(request));
    return;
  }

  if (url.pathname.endsWith("/data/games.json") || url.pathname.endsWith("/reports/link-report.json")) {
    event.respondWith(networkFirst(request));
    return;
  }

  if (parameterizedPage(url)) {
    url.search = "";
    event.respondWith(cacheFirst(new Request(url.href)));
    return;
  }

  event.respondWith(cacheFirst(request));
});

async function cacheFirst(request) {
  const cached = await caches.match(request);
  if (cached) {
    return cached;
  }

  const response = await fetch(request);
  const cache = await caches.open(CACHE_NAME);
  cache.put(request, response.clone());
  return response;
}

async function staleWhileRevalidate(request) {
  const cache = await caches.open(CACHE_NAME);
  const cached = await cache.match(request);
  const networkFetch = fetch(request).then((response) => {
    cache.put(request, response.clone());
    return response;
  });
  return cached ?? await networkFetch;
}

async function networkFirst(request) {
  const cache = await caches.open(CACHE_NAME);

  try {
    const response = await fetch(request);
    cache.put(request, response.clone());
    return response;
  } catch {
    const cached = await cache.match(request);
    if (cached) {
      return cached;
    }
    throw new Error(`No cached response for ${request.url}`);
  }
}
