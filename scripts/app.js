import { i18n, detectLang, setLang, getLang } from "./i18n.js";
import { registerServiceWorker, updateSwVersionFromSource } from "./sw-manager.js";
import { initOfflineBanner } from "./url-state.js";
import { state } from "./state.js";
import {buildReportIndex} from './filters.js';
import {
  initPreferenceBackend, loadSubmissions,
  toggleFavoritePreference, setRatingPreference, reportBroken,
  hideResource, isAdmin, unhideResource, editTeacherResource, deleteTeacherResource,
} from "./api.js";

const dataUrl = "./data/games.json";
const homeDataUrl = "./data/games-home.json";
const reportUrl = "./reports/link-report.json";
let catalogue, access, proposal, packages, sources, reviews, federationSequence = 0, sessionSequence = 0;

// DOM refs
const offlineBanner = document.querySelector("#offlineBanner");
setLang(detectLang());

// Xip de compte d'EduTicTac (Commons): tria l'idioma de la interfície amb les funcions del Banc
// (no toca el filtre d'idioma dels continguts) i avisa quan la sessió canvia.
window.edutictacLanguage = {
  languages: ["ca", "va", "es", "en"],
  get: () => getLang(),
  set: (lang) => {
    setLang(lang);
    updateLangButtons();
    applyStaticTranslations();
    render();
  },
};
window.addEventListener("edutictac:sessionchange", () => { void refreshSession(); });
// El selector propi d'idioma només s'amaga quan el xip ja s'ha pintat; si Commons no
// respon, continua disponible.
window.customElements?.whenDefined("edutictac-account").then(() => {
  let tries = 0;
  (function ready() {
    if (document.querySelector("edutictac-account .eta-home, edutictac-account summary")) {
      document.documentElement.classList.add("has-account-chip");
    } else if (++tries < 50) {
      window.setTimeout(ready, 100);
    }
  })();
});
registerServiceWorker();
updateSwVersionFromSource();
initOfflineBanner(offlineBanner, i18n);

boot().catch((error) => {
  console.error("No se pudo iniciar la aplicacion", error);
  state.isPartialLoad = false; state.catalogueError = true; render();
});

async function boot() {
  try {
    const {mountCatalogue, mountAccess, mountProposal, mountSources, mountReviews, mountPackageUpload} = await import('/assets/ui/catalogue.js');
    catalogue = mountCatalogue(document.querySelector('#catalogueApp'), {onAction: catalogueAction});
    sources = mountSources(document.querySelector('#sourcesApp'));
    reviews = mountReviews(document.querySelector('#reviewsApp'), {onChanged:async()=>{await Promise.all([loadSubmissions(),loadFederatedResources()]);render();}});
    proposal = mountProposal(document.querySelector('#proposalApp'), {onSubmitted:async()=>{await Promise.all([loadSubmissions(),loadFederatedResources()]);render();}});
    packages = mountPackageUpload(document.querySelector('#packageApp'), {onChanged:async()=>{await loadFederatedResources();render();}});
    access = mountAccess(document.querySelector('#accessApp'), {onSessionChange:refreshSession,onPropose:direct=>proposal?.open(direct),onPublishPackage:()=>packages?.open(),onBusy:value=>{state.sessionChanging=value;render();}});
  } catch {
    const output=document.querySelector('#catalogueApp');
    output.textContent=i18n('catalogue_load_error');
    output.setAttribute('role','alert');
    return;
  }

  const homeGames = await fetchJson(homeDataUrl, true) || await fetchJson(dataUrl);
  state.games = Array.isArray(homeGames) ? homeGames : [];
  state.isPartialLoad = true;

  await initPreferenceBackend();
  applyStaticTranslations();
  updateLangButtons();
  wireEvents();
  render();
  loadFederatedResources()
    .then(() => { render(); })
    .catch((error) => console.warn("No se pudo cargar EduHoot", error));

  if (state.backendMode === "remote") {
    loadSubmissions()
      .then(() => { render(); })
      .catch((err) => console.warn("Error en carregar propostes", err));
  }

  Promise.all([
    fetchJson(dataUrl),
    fetchJson(reportUrl, true),
  ]).then(([games, report]) => {
    state.games = Array.isArray(games) ? games : state.games;
    state.isPartialLoad = false;

    if (report && Array.isArray(report.results)) {
      state.reportByUrl = buildReportIndex(report.results);
      state.reportSummary = report.summary || null;
    }

    render();
    return loadFederatedResources();
  }).then(() => {
    render();
  }).catch((error) => {
    state.isPartialLoad = false; render();
    console.warn("Error en càrrega completa de dades", error);
  });
}

function federatedGame(resource) {
  const url = resource.source_url || resource.play_url || "";
  return {
    title: resource.title || "",
    title_ca: resource.title_ca || "",
    title_en: resource.title_en || "",
    notes: resource.description || "",
    notes_ca: resource.description_ca || "",
    area: resource.subject || "General",
    language: Array.isArray(resource.language) ? resource.language : [],
    levels: Array.isArray(resource.educational_level) && resource.educational_level.length
      ? resource.educational_level
      : (resource.educational_stage ? [resource.educational_stage] : []),
    format: resource.format || "eduhoot",
    url,
    image: resource.thumbnail_url || "",
    provider: resource.provider,
    external_id: resource.external_id,
    indexed_at: resource.indexed_at || "",
    owned: resource.owned === true,
    _isFederated: true,
  };
}

async function loadFederatedResources() {
  const sequence = ++federationSequence, epoch = state.preferenceEpoch;
  const results = await Promise.allSettled([
    (async () => {
      const activities=[];
      for (let offset=0; offset<10000; offset+=200) {
        const r=await fetch("/api/resources?provider=edutictac-play&limit=200&offset="+offset,{cache:"no-store",credentials:"same-origin"});
        if (!r.ok) throw new Error("Play unavailable");
        const data=await r.json(); const items=data.items || []; activities.push(...items);
        if (items.length<200 || activities.length>=data.total) break;
      }
      return activities;
    })(),
    fetch("/api/resources?provider=eduhoot&limit=200", {credentials:"same-origin"}).then(async r => {
      if (!r.ok) throw new Error("EduHoot unavailable");
      return (await r.json()).items || [];
    }),
    (async () => {
      const books=[];
      for (let offset=0; offset<10000; offset+=80) {
        const r=await fetch("/api/llibres/books?limit=80&offset="+offset,{cache:"no-store"});
        if (!r.ok) throw new Error("Llibres unavailable");
        const data=await r.json(); books.push(...data.items);
        if (!data.more) break;
      }
      return books;
    })(),
    (async () => {
      const activities=[];
      for (let offset=0; offset<10000; offset+=200) {
        const r=await fetch("/api/resources?provider=edutictac-educrea&limit=200&offset="+offset,{cache:"no-store",credentials:"same-origin"});
        if (!r.ok) throw new Error("EduCrea unavailable");
        const data=await r.json(); const items=data.items || []; activities.push(...items);
        if (items.length<200 || (Number.isFinite(data.total) && activities.length>=data.total)) break;
      }
      return activities;
    })(),
    (async () => {
      const links=[];
      for (let offset=0; offset<10000; offset+=200) {
        const r=await fetch('/api/resources?provider=teacher-link&limit=200&offset='+offset,{cache:'no-store',credentials:'same-origin'});
        if (!r.ok) throw new Error('Links unavailable');
        const data=await r.json(), items=data.items||[]; links.push(...items);
        if (items.length<200 || (Number.isFinite(data.total) && links.length>=data.total)) break;
      }
      return links;
    })(),
    (async () => {
      const packages=[];
      for (let offset=0; offset<10000; offset+=200) {
        const r=await fetch("/api/resources?provider=teacher-package&limit=200&offset="+offset,{cache:"no-store",credentials:"same-origin"});
        if (!r.ok) throw new Error("Packages unavailable");
        const data=await r.json(); const items=data.items || []; packages.push(...items);
        if (items.length<200 || (Number.isFinite(data.total) && packages.length>=data.total)) break;
      }
      return packages;
    })(),
  ]);
  if (sequence !== federationSequence || epoch !== state.preferenceEpoch) return;
  const resources=results.flatMap(r => r.status==="fulfilled" ? r.value : []);
  const federated=resources.map(r => ({...federatedGame(r),
    url:r.play_url || r.source_url || "", download_url:r.download_url || ""}));
  const sourceOf=g=>g.provider||g.source||"";
  const idOf=g=>g.external_id||g.id||"";
  const federatedKeys=new Set(federated.map(g=>sourceOf(g)+":"+idOf(g)));
  state.games=state.games.filter(g => !g._isFederated && !federatedKeys.has(sourceOf(g)+":"+idOf(g))).concat(federated);
}

async function fetchJson(url, optional = false) {
  const response = await fetch(url, { cache: "default" });
  if (!response.ok) {
    if (optional) return null;
    throw new Error(`Fallo al cargar ${url}: ${response.status}`);
  }
  try {
    return await response.json();
  } catch (error) {
    if (optional) return null;
    throw error;
  }
}

function allGames() {
  return state.submissions.length > 0 ? [...state.games, ...state.submissions] : state.games;
}

function render() {
  document.querySelector('#reviewsNavigation')?.toggleAttribute('hidden', !isAdmin() || state.backendMode !== 'remote' || state.sessionChanging || !state.submissions.length);
  sources?.setContext({backendMode:state.backendMode,isAdmin:isAdmin(),epoch:state.preferenceEpoch,sessionChanging:state.sessionChanging});
  reviews?.setContext({backendMode:state.backendMode,isAdmin:isAdmin(),epoch:state.preferenceEpoch,sessionChanging:state.sessionChanging});
  access?.setContext({backendMode:state.backendMode,epoch:state.preferenceEpoch});
  proposal?.setContext({backendMode:state.backendMode,epoch:state.preferenceEpoch,games:allGames()});
  packages?.setContext({backendMode:state.backendMode,epoch:state.preferenceEpoch,games:allGames()});
  catalogue?.setContext({games:allGames(),favorites:new Set(state.favorites),userRatings:new Map(state.userRatings),
    ratingSummary:new Map(state.ratingSummary),userReports:new Set(state.userReports),brokenSummary:new Map(state.brokenSummary),
    reportByUrl:new Map(state.reportByUrl),backendMode:state.backendMode,isAdmin:isAdmin(),isTeacher:state.isTeacher,epoch:state.preferenceEpoch,sessionChanging:state.sessionChanging,loading:state.isPartialLoad,error:state.catalogueError});
}

async function catalogueAction(type,key,value,epoch) {
  if (epoch !== state.preferenceEpoch || state.sessionChanging) { render(); throw new Error("preference_context_changed"); }
  if(type==='edit'||type==='delete'){
    if(type==='edit')await editTeacherResource(value.resource,value.fields);
    else await deleteTeacherResource(value.resource);
    await loadFederatedResources(); render(); return;
  }
  const actions={favorite:()=>toggleFavoritePreference(key),rating:()=>setRatingPreference(key,value),report:()=>reportBroken(key),hide:()=>hideResource(key),unhide:()=>unhideResource(key)};
  if(!actions[type])return;
  await actions[type](); render();
}

async function refreshSession() {
  const sequence=++sessionSequence;
  const pending=initPreferenceBackend();render();
  await pending;
  if(sequence!==sessionSequence)return;
  render();
  await Promise.allSettled([loadSubmissions(),loadFederatedResources()]);
  if(sequence===sessionSequence)render();
}

function updateLangButtons() {
  const lang = getLang();
  document.querySelectorAll(".btn-lang").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.lang === lang);
  });
}

function applyStaticTranslations() {
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    el.textContent = i18n(el.dataset.i18n);
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    el.placeholder = i18n(el.dataset.i18nPlaceholder);
  });
  document.querySelectorAll("[data-i18n-aria-label]").forEach((el) => {
    el.setAttribute("aria-label", i18n(el.dataset.i18nAriaLabel));
  });
  document.querySelectorAll("[data-i18n-title]").forEach((el) => {
    el.setAttribute("title", i18n(el.dataset.i18nTitle));
  });
  document.title = i18n("doc_title");
}

function wireEvents() {
  document.querySelectorAll(".btn-lang").forEach((btn) => {
    btn.addEventListener("click", () => {
      setLang(btn.dataset.lang);
      updateLangButtons();
      applyStaticTranslations();
      render();
    });
  });
}


// Re-read only the saved preference on return; an old URL must not undo it.
function syncLanguage() {
  const lang = window.commonsLanguage?.stored();
  if (!lang || lang === getLang()) return;
  setLang(lang);
  updateLangButtons();
  applyStaticTranslations();
  render();
}
window.addEventListener("pageshow", syncLanguage);
window.addEventListener("focus", syncLanguage);
