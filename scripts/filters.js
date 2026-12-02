import { areaLabel, languageLabel, levelLabel } from "./i18n.js";
import { state, REPORT_THRESHOLD } from "./state.js";

export function normalizeUrl(url) {
  return String(url || "").trim().toLowerCase();
}

export function normalizeSearch(str) {
  return String(str || "").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
}

// Palabras normalizadas, sin signos de puntuación: «B y V», «b-y-v» y «b, y v» dan b, y, v.
export function searchWords(str) {
  return normalizeSearch(str).split(/[^\p{L}\p{N}]+/u).filter(Boolean);
}

export function editDistance(a, b) {
  if (a === b) return 0;
  const m = a.length, n = b.length;
  let row = Array.from({ length: n + 1 }, (_, i) => i);
  for (let i = 1; i <= m; i++) {
    const next = [i];
    for (let j = 1; j <= n; j++) {
      next[j] = a[i - 1] === b[j - 1]
        ? row[j - 1]
        : 1 + Math.min(row[j], next[j - 1], row[j - 1]);
    }
    row = next;
  }
  return row[n];
}

// Una palabra buscada coincide con una palabra del texto:
// - de 1 o 2 letras («b», «y», «la»), solo si es la palabra entera;
// - de 3 letras o más, si está dentro de una palabra («fracc» encuentra «fracciones»);
// - de 4 letras o más, también con 1 errata (4-6 letras) o 2 (7 o más).
export function fuzzyWordMatch(query, haystack) {
  const words = Array.isArray(haystack) ? haystack : searchWords(haystack);
  if (query.length <= 2) return words.includes(query);
  if (words.some((word) => word.includes(query))) return true;
  if (query.length < 4) return false;
  const maxErrors = query.length <= 6 ? 1 : 2;
  for (const word of words) {
    if (Math.abs(word.length - query.length) > maxErrors + 1) continue;
    if (editDistance(query, word) <= maxErrors) return true;
  }
  return false;
}

// Relevancia de un título para ordenar resultados: 3 = título igual a la búsqueda,
// 2 = contiene la frase entera, 1 = contiene todas las palabras, 0 = coincide en otros campos.
export function titleScore(termWords, titles) {
  const phrase = termWords.join(" ");
  let best = 0;
  for (const title of titles) {
    const words = searchWords(title);
    if (!words.length) continue;
    const joined = words.join(" ");
    if (joined === phrase) return 3;
    if ((" " + joined + " ").includes(" " + phrase + " ")) best = Math.max(best, 2);
    else if (termWords.every((w) => fuzzyWordMatch(w, words))) best = Math.max(best, 1);
  }
  return best;
}

export function buildReportIndex(results) {
  const index = new Map();
  for (const item of results) {
    if (!item?.url) continue;
    index.set(normalizeUrl(item.url), item);
  }
  return index;
}

export function isBrokenByReportItem(reportItem) {
  if (!reportItem || reportItem.ok) return false;
  const status = Number(reportItem.httpStatus || 0);
  // 401/403 suelen ser bloqueos anti-bot (WAF/Cloudflare) o recursos que exigen
  // sesión: cargan en el navegador → falso positivo, no se ocultan.
  if (status === 401 || status === 403) return false;
  if (status >= 500) return true;
  if (status === 404 || status === 410) return true;
  // Error de red sin código HTTP (DNS/TLS/conexión rechazada) → roto.
  return reportItem.severity === "error";
}

export function gameKey(game) {
  const byUrl = normalizeUrl(game.url);
  if (byUrl) return byUrl;
  const fallback = [game.title, game.area, gameLanguages(game).join(", ")]
    .filter(Boolean).join("|").toLowerCase();
  return fallback || "untitled-game";
}

export function gameLanguages(game) {
  const raw = game?.languages || game?.language;
  const values = Array.isArray(raw) ? raw : [raw];
  return values.map((v) => String(v || "").trim()).filter(Boolean);
}

export function gameLanguageText(game) {
  const langs = gameLanguages(game);
  return langs.length > 0 ? langs.map(languageLabel).join(", ") : "";
}

export function applicationLabel(game) {
  const provider = game.provider || game.source;
  if (provider === "edutictac-play") return "Play";
  if (provider === "edutictac-llibres" || game.format === "llibres") return "Llibres";
  if (provider === "edutictac-educrea" || game.format === "educrea") return "EduCrea";
  if (provider === "eduhoot" || game.format === "eduhoot") return "EduHoot";
  return "";
}

export function uniqueValues(items, key) {
  return [...new Set(items.map((item) => item[key]).filter(Boolean))].sort((a, b) => a.localeCompare(b));
}

export function uniqueLevelValues(items) {
  const all = items.flatMap((g) => g.levels || (g.level ? [g.level] : []));
  return [...new Set(all)].sort((a, b) => a.localeCompare(b));
}

export function uniqueLanguageValues(items) {
  const all = items.flatMap((g) => gameLanguages(g));
  return [...new Set(all)].sort((a, b) => a.localeCompare(b));
}

export function getRatingForFilter(gameKeyValue, preferences = state) {
  if (preferences.backendMode === "remote") {
    return preferences.ratingSummary.get(gameKeyValue)?.avg || 0;
  }
  return preferences.userRatings.get(gameKeyValue) || 0;
}

export function computeFilteredGames(games, criteria, preferences = state) {
  const {
    term, selectedLevel, selectedLanguage, selectedArea, selectedFormat, sort,
    onlyFavorites, onlySubmissions, onlyMine, onlyBroken, onlyReported, minRating,
  } = criteria;
  const termWords = searchWords(term);

  const matches = games.filter((game) => {
    const key = gameKey(game);
    const filterRating = getRatingForFilter(key, preferences);
    const gameLevels = game.levels || (game.level ? [game.level] : []);
    const brokenData = preferences.brokenSummary.get(key);
    const reportItem = preferences.reportByUrl.get(normalizeUrl(game.url));
    const brokenByReport = isBrokenByReportItem(reportItem);
    const isBroken = (brokenData?.count || 0) >= REPORT_THRESHOLD
      || Boolean(brokenData?.adminReported)
      || brokenByReport;
    const hasReports = (brokenData?.count || 0) >= 1;

    if (onlyBroken) return isBroken;
    if (onlyReported) return hasReports && !isBroken;
    if (isBroken) return false;

    if (selectedLevel && !gameLevels.includes(selectedLevel)) return false;
    if (selectedLanguage && !gameLanguages(game).includes(selectedLanguage)) return false;
    if (selectedArea && game.area !== selectedArea) return false;
    if (selectedFormat && game.format !== selectedFormat) return false;

    if (termWords.length > 0) {
      const haystack = searchWords([
        game.title, game.title_ca, game.title_en, game.area, areaLabel(game.area),
        game.notes, game.notes_ca, game.notes_en,
        ...gameLanguages(game), ...gameLanguages(game).map(languageLabel),
        ...gameLevels, ...gameLevels.map(levelLabel),
      ].filter(Boolean).join(" "));
      if (!termWords.every((w) => fuzzyWordMatch(w, haystack))) return false;
    }

    if (onlyFavorites && !preferences.favorites.has(key)) return false;
    if (onlySubmissions && !game._isSubmission) return false;
    if (onlyMine && !game.owned) return false;
    if (minRating > 0 && filterRating < minRating) return false;

    return true;
  });
  if (sort === "recent") {
    // indexed_at reflectix la data d'indexació al Banc, no la data de creació de la font.
    return matches.map((game, index) => {
      const date = typeof game.indexed_at === "string" ? Date.parse(game.indexed_at) : NaN;
      return {game, index, date: Number.isFinite(date) ? date : -Infinity};
    }).sort((a, b) => b.date - a.date || a.index - b.index).map(({game}) => game);
  }
  if (!termWords.length) return matches;
  // Con búsqueda, primero los títulos que coinciden; el resto conserva el orden del catálogo.
  return matches
    .map((game, index) => ({game, index, score: titleScore(termWords, [game.title, game.title_ca, game.title_en])}))
    .sort((a, b) => b.score - a.score || a.index - b.index)
    .map((entry) => entry.game);
}
