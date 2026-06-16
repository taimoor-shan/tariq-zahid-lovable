const siteModules = import.meta.glob("/content/site.json", {
  eager: true,
}) as Record<string, Record<string, unknown>>;

const seoModules = import.meta.glob("/content/seo.json", {
  eager: true,
}) as Record<string, Record<string, unknown>>;

const siteData = (() => {
  const entries = Object.entries(siteModules);
  return entries.length > 0 ? entries[0][1] : {};
})();

const seoData = (() => {
  const entries = Object.entries(seoModules);
  return entries.length > 0 ? entries[0][1] : {};
})();

export function getSiteConfig() {
  return siteData;
}

export function getSEO() {
  return seoData;
}
