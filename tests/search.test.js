import test from "node:test";
import assert from "node:assert/strict";
// filters.js importa módulos de interfaz que esperan un navegador: basta con un window mínimo.
globalThis.window ??= globalThis;
globalThis.document ??= {cookie: "", documentElement: {}};
globalThis.location ??= new URL("https://recursos.edutictac.es/");
const {computeFilteredGames, fuzzyWordMatch, searchWords} = await import("../scripts/filters.js");

const preferences = {
  favorites: new Set(), userRatings: new Map(), brokenSummary: new Map(), reportByUrl: new Map(),
  backendMode: "local",
};
const criteria = (term) => ({
  term, selectedLevel: "", selectedLanguage: "", selectedArea: "", selectedFormat: "", sort: "",
  onlyFavorites: false, onlySubmissions: false, onlyMine: false, onlyBroken: false, onlyReported: false, minRating: 0,
});
const game = (title, notes = "") => ({title, notes, url: `https://example.test/${encodeURIComponent(title)}`, area: "Lengua", language: ["es"]});
const titles = (games, term) => computeFilteredGames(games, criteria(term), preferences).map((g) => g.title);

test("las palabras de una o dos letras deben ser palabras enteras", () => {
  const games = [game("Bravo y vuelve"), game("Verbos y adverbios"), game("B y v"), game("Uso de la b y la v")];
  assert.deepEqual(titles(games, "b y v"), ["B y v", "Uso de la b y la v"]);
  assert.equal(fuzzyWordMatch("b", searchWords("Bravo")), false);
  assert.equal(fuzzyWordMatch("b", searchWords("la b")), true);
});

test("la puntuación no impide encontrar el título", () => {
  assert.deepEqual(titles([game("B/V: ortografía"), game("Otro")], "b v"), ["B/V: ortografía"]);
  assert.deepEqual(searchWords("¿B-y-V?"), ["b", "y", "v"]);
});

test("el título que coincide va primero; la descripción va detrás", () => {
  const games = [game("Juego de letras", "practica la b y la v"), game("B y v")];
  assert.deepEqual(titles(games, "b y v"), ["B y v", "Juego de letras"]);
});

test("las palabras largas siguen encontrándose dentro de otras y con erratas", () => {
  const games = [game("Fracciones equivalentes"), game("Geometría")];
  assert.deepEqual(titles(games, "fracc"), ["Fracciones equivalentes"]);
  assert.deepEqual(titles(games, "fracciomes"), ["Fracciones equivalentes"]);
  assert.deepEqual(titles(games, "geometria"), ["Geometría"]);
});

test("sin búsqueda se conserva el orden del catálogo", () => {
  const games = [game("Z"), game("A")];
  assert.deepEqual(titles(games, ""), ["Z", "A"]);
});

test("orden reciente combina filtros y deja fechas ausentes o inválidas al final", () => {
  const games = [
    {...game("Lectura antigua"), indexed_at: "2026-10-01T10:00:00Z"},
    {...game("Lectura sin fecha"), indexed_at: "inválida"},
    {...game("Lectura reciente"), indexed_at: "2026-12-01T10:00:00+00:00"},
    {...game("Otra reciente"), indexed_at: "2026-12-02T10:00:00Z"},
    {...game("Lectura sin fecha dos")},
  ];
  const result = computeFilteredGames(games, {...criteria("lectura"), sort: "recent"}, preferences);
  assert.deepEqual(result.map(g => g.title), ["Lectura reciente", "Lectura antigua", "Lectura sin fecha", "Lectura sin fecha dos"]);
});
