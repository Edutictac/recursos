// Només s'accepten rutes relatives quan qui crida proporciona una base.
export function webUrl(raw, base) {
  if (typeof raw !== "string" || !raw.trim()) return "";
  try {
    const url = new URL(raw, base);
    if (!["http:", "https:"].includes(url.protocol) || url.username || url.password) return "";
    return url.href;
  } catch {
    return "";
  }
}

// JClic i Ruffle s'executen amb l'origen i la sessió del Banc: un projecte o un
// fitxer d'un altre lloc podria actuar en nom de qui obri l'enllaç.
const JCLIC_PROJECTS = "https://clic.xtec.cat/projects/";
const REMOTE_FLASH = "https://recursos.edutictac.es/assets/flash/";

export function jclicProjectUrl(raw) {
  const url = webUrl(raw);
  return url.startsWith(JCLIC_PROJECTS) ? url : "";
}

export function flashFileUrl(raw) {
  const url = webUrl(raw, location.origin);
  return [`${location.origin}/assets/flash/`, REMOTE_FLASH].some(base => url.startsWith(base)) ? url : "";
}
