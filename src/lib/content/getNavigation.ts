const navModules = import.meta.glob("/content/navigation.json", {
  eager: true,
}) as Record<string, Record<string, unknown>>;

const navigationData = (() => {
  const entries = Object.entries(navModules);
  return entries.length > 0 ? entries[0][1] : {};
})();

export function getNavigation() {
  return navigationData;
}
