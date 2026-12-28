import {
  state, withoutOwnership, FAVORITES_STORAGE_KEY, RATINGS_STORAGE_KEY,
} from "./state.js";

const API_BASE = (typeof window !== "undefined" && window.EDUBIBLIOJOCS_API_BASE) || "/api";

export function isAdmin() {
  return Boolean(state.isAdmin);
}

function loadLocalPreferences() {
  try {
    const favoritesRaw = localStorage.getItem(FAVORITES_STORAGE_KEY);
    if (favoritesRaw) {
      const parsed = JSON.parse(favoritesRaw);
      if (Array.isArray(parsed)) state.favorites = new Set(parsed.filter(Boolean));
    }
  } catch {
    state.favorites = new Set();
  }

  try {
    const ratingsRaw = localStorage.getItem(RATINGS_STORAGE_KEY);
    if (ratingsRaw) {
      const parsed = JSON.parse(ratingsRaw);
      if (parsed && typeof parsed === "object") {
        const entries = Object.entries(parsed)
          .filter(([key, v]) => key && Number.isFinite(Number(v)) && Number(v) >= 1 && Number(v) <= 5)
          .map(([key, v]) => [key, Number(v)]);
        state.userRatings = new Map(entries);
      }
    }
  } catch {
    state.userRatings = new Map();
  }
}

function persistLocalFavorites() {
  localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify([...state.favorites]));
}

function persistLocalRatings() {
  localStorage.setItem(RATINGS_STORAGE_KEY, JSON.stringify(Object.fromEntries(state.userRatings)));
}

async function api(path, { method = "GET", body } = {}) {
  const res = await fetch(API_BASE + path, {
    method,
    credentials: "same-origin",
    cache: "no-store",
    headers: body ? { "Content-Type": "application/json" } : undefined,
    body: body ? JSON.stringify(body) : undefined,
  });
  if (!res.ok) {
    const error = new Error(`API ${path} -> ${res.status}`);
    error.status = res.status;
    try { const data = await res.json(); if (typeof data?.detail === "string") error.detail = data.detail; } catch { /* sense cos */ }
    throw error;
  }
  return res.json();
}

export async function initPreferenceBackend() {
  const epoch = ++state.preferenceEpoch;
  state.isAdmin = false; state.isTeacher = false; state.submissions = [];
  state.games = withoutOwnership(state.games);
  state.backendMode = "local"; state.authReady = false;
  state.favorites = new Set(); state.userRatings = new Map();
  state.userReports = new Set(); state.ratingSummary = new Map(); state.brokenSummary = new Map();
  loadLocalPreferences();

  try {
    const prefs = await api("/preferences");
    if (epoch !== state.preferenceEpoch) return;
    state.isAdmin = prefs.admin === true;
    state.favorites = new Set(Array.isArray(prefs.favorites) ? prefs.favorites : []);
    state.userRatings = new Map(
      Object.entries(prefs.ratings || {})
        .filter(([, v]) => Number.isFinite(Number(v)) && Number(v) >= 1 && Number(v) <= 5)
        .map(([k, v]) => [k, Number(v)]),
    );
    state.userReports = new Set(Array.isArray(prefs.reports) ? prefs.reports : []);
    state.ratingSummary = new Map(
      Object.entries(prefs.rating_summary || {}).map(([k, s]) => [
        k,
        { avg: Number(s?.avg || 0), count: Number(s?.count || 0) },
      ]),
    );
    state.brokenSummary = new Map(
      Object.entries(prefs.broken_reports || {}).map(([k, s]) => [
        k,
        { count: Number(s?.count || 0), adminReported: Boolean(s?.admin_reported) },
      ]),
    );
    state.backendMode = "remote";
    state.authReady = true;
  } catch (error) {
    if (epoch !== state.preferenceEpoch) return;
    console.warn("No se pudo conectar con la API, se mantiene modo local.", error);
    state.backendMode = "local";
    state.authReady = false;
  }
}

export async function loadSubmissions() {
  const epoch = state.preferenceEpoch;
  if (state.backendMode !== "remote") return;
  const data = await api("/submissions");
  if (epoch !== state.preferenceEpoch) return;
  state.submissions = (Array.isArray(data) ? data : []).map((d) => ({
    title: String(d.title || "").trim(),
    url: String(d.url || "").trim(),
    notes: String(d.notes || "").trim(),
    area: String(d.area || "General").trim(),
    language: String(d.language || "").trim(),
    _isSubmission: true,
    _submittedBy: String(d.submitted_by || "").trim(),
    _id: d.id,
  })).filter((g) => g.title && g.url);
}

export async function toggleFavoritePreference(gameKeyValue) {
  const epoch = state.preferenceEpoch;
  if (state.backendMode !== "remote") {
    if (state.favorites.has(gameKeyValue)) state.favorites.delete(gameKeyValue);
    else state.favorites.add(gameKeyValue);
    persistLocalFavorites();
    return state.favorites.has(gameKeyValue);
  }
  const res = await api("/favorites/toggle", { method: "POST", body: { game_key: gameKeyValue } });
  if (epoch !== state.preferenceEpoch || state.sessionChanging) throw new Error("preference_context_changed");
  if (res.favorite) state.favorites.add(gameKeyValue);
  else state.favorites.delete(gameKeyValue);
  return state.favorites.has(gameKeyValue);
}

export async function setRatingPreference(gameKeyValue, requestedRating) {
  const epoch = state.preferenceEpoch;
  const clamped = Math.max(0, Math.min(5, Number(requestedRating) || 0));
  const current = state.userRatings.get(gameKeyValue) || 0;

  if (state.backendMode !== "remote") {
    const next = current === clamped ? 0 : clamped;
    if (next > 0) state.userRatings.set(gameKeyValue, next);
    else state.userRatings.delete(gameKeyValue);
    persistLocalRatings();
    return next;
  }

  const res = await api("/ratings", { method: "POST", body: { game_key: gameKeyValue, value: clamped } });
  if (epoch !== state.preferenceEpoch || state.sessionChanging) throw new Error("preference_context_changed");
  const next = Number(res.value) || 0;
  if (next > 0) state.userRatings.set(gameKeyValue, next);
  else state.userRatings.delete(gameKeyValue);

  const avg = Number(res.avg) || 0;
  const count = Number(res.count) || 0;
  if (count <= 0) state.ratingSummary.delete(gameKeyValue);
  else state.ratingSummary.set(gameKeyValue, { avg, count });

  return next;
}

export async function reportBroken(gameKeyValue) {
  const epoch = state.preferenceEpoch;
  if (state.backendMode !== "remote") return;
  const res = await api("/reports", { method: "POST", body: { game_key: gameKeyValue } });
  if (epoch !== state.preferenceEpoch || state.sessionChanging) throw new Error("preference_context_changed");
  state.userReports.add(gameKeyValue);
  state.brokenSummary.set(gameKeyValue, {
    count: Number(res.count) || 1,
    adminReported: Boolean(res.admin_reported),
  });
}

export async function hideResource(gameKeyValue) {
  const epoch = state.preferenceEpoch;
  if (state.backendMode !== "remote" || !isAdmin()) return;
  const res = await api("/admin/resources/hide", { method: "POST", body: { game_key: gameKeyValue } });
  if (epoch !== state.preferenceEpoch || state.sessionChanging) throw new Error("preference_context_changed");
  state.brokenSummary.set(gameKeyValue, {
    count: Number(res.count) || 0,
    adminReported: Boolean(res.admin_reported),
  });
}

export async function unhideResource(gameKeyValue) {
  const epoch = state.preferenceEpoch;
  if (state.backendMode !== "remote" || !isAdmin()) return;
  const res = await api("/admin/resources/unhide", { method: "POST", body: { game_key: gameKeyValue } });
  if (epoch !== state.preferenceEpoch || state.sessionChanging) throw new Error("preference_context_changed");
  state.brokenSummary.set(gameKeyValue, { count: 0, adminReported: false });
  return res;
}

export async function submitActivity({ title, url, notes, area, language, name }, publish = false) {
  if (state.backendMode !== "remote") return;
  return api(publish ? "/teacher/links" : "/submissions", {
    method: "POST",
    body: { title, url, notes, area, language, name },
  });
}

export async function loadSources() {
  const epoch = state.preferenceEpoch;
  if (!isAdmin()) return null;
  const data = await api("/admin/sources");
  if (!isAdmin() || epoch !== state.preferenceEpoch) return null;
  return Array.isArray(data?.providers) ? data.providers : [];
}

export async function authMe() {
  if (state.backendMode !== "remote") return { logged_in: false, admin: false, sub: "" };
  try {
    return await api("/auth/me");
  } catch {
    return { logged_in: false, admin: false, sub: "", unavailable: true };
  }
}

export async function studentLogin({ publicCode, pin }) {
  return api("/student/login", {
    method: "POST",
    body: {
      public_code: publicCode,
      pin,
    },
  });
}

export async function studentLogout() {
  return api("/student/logout", { method: "POST" });
}

// --- Paquetes web del profesorado (HTML, ZIP, SCORM, ELPX, H5P) ---
export const PACKAGE_MAX_BYTES = 20 * 1024 * 1024;
export const PACKAGE_EXTENSIONS = [".html", ".htm", ".zip", ".elpx", ".h5p"];

async function packageRequest(path, { method = "GET", file, fields = {} } = {}) {
  const headers = {};
  if (file) {
    headers["Content-Type"] = "application/octet-stream";
    headers["X-Upload-Filename"] = encodeURIComponent(file.name);
    for (const [key, value] of Object.entries(fields)) {
      const text = String(value || "").trim();
      if (text) headers["X-Upload-" + key] = encodeURIComponent(text);
    }
  }
  const res = await fetch(API_BASE + path, {
    method, credentials: "same-origin", cache: "no-store", headers, body: file || undefined,
  });
  if (!res.ok) {
    let code = "";
    try { code = (await res.json()).detail || ""; } catch { /* respuesta sin JSON */ }
    const error = new Error(`API ${path} -> ${res.status}`);
    error.status = res.status; error.code = typeof code === "string" ? code : "";
    throw error;
  }
  return res.status === 204 ? null : res.json();
}

export function listMyPackages() {
  return packageRequest("/teacher/packages").then((data) => data?.items || []);
}

export function uploadPackage(file, fields) {
  return packageRequest("/teacher/packages", { method: "POST", file, fields });
}

export function replacePackageFile(packageId, file) {
  return packageRequest(`/teacher/packages/${encodeURIComponent(packageId)}/file`, { method: "POST", file });
}

export function deletePackage(packageId) {
  return packageRequest(`/teacher/packages/${encodeURIComponent(packageId)}`, { method: "DELETE" });
}

function teacherResourcePath(provider, externalId) {
  const key = String(externalId || "").split(":").slice(1).join(":");
  return `${API_BASE}/teacher/resources/${encodeURIComponent(provider)}/${encodeURIComponent(key)}`;
}

async function teacherResourceRequest(provider, externalId, init) {
  const res = await fetch(teacherResourcePath(provider, externalId), {credentials: "same-origin", cache: "no-store", ...init});
  if (!res.ok) {
    const error = new Error(`API teacher resource -> ${res.status}`);
    error.status = res.status;
    try { const data = await res.json(); if (typeof data?.detail === "string") error.detail = data.detail; } catch { /* sense cos */ }
    throw error;
  }
}

export function editTeacherResource({provider, external_id}, fields) {
  return teacherResourceRequest(provider, external_id, {
    method: "PATCH", headers: {"Content-Type": "application/json"}, body: JSON.stringify(fields),
  });
}

export function deleteTeacherResource({provider, external_id}) {
  return teacherResourceRequest(provider, external_id, {method: "DELETE"});
}
