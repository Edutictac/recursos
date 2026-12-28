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
