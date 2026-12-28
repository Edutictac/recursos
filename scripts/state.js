export const PAGE_SIZE = 48;
export const REPORT_THRESHOLD = 3;
export const FAVORITES_STORAGE_KEY = "bibliojocs-favorites";
export const RATINGS_STORAGE_KEY = "bibliojocs-ratings";
export const DEFAULT_GAME_IMAGE = "./assets/game-images/generic-game.svg";

export const state = {
  games: [],
  submissions: [],
  isPartialLoad: false,
  reportByUrl: new Map(),
  reportSummary: null,
  lastReport: null,
  favorites: new Set(),
  userRatings: new Map(),
  ratingSummary: new Map(),
  userReports: new Set(),
  brokenSummary: new Map(),
  isAdmin: false,
  isTeacher: false,
  backendMode: "local",
  authReady: false,
  sessionChanging: false,
  preferenceEpoch: 0,
};

// Només la resposta personalitzada de la sessió actual acredita la propietat.
export function withoutOwnership(games) {
  return games.map(game => game.owned ? {...game, owned:false} : game);
}
