const contactModules = import.meta.glob("/content/contact.json", {
  eager: true,
}) as Record<string, Record<string, unknown>>;

const contactData = (() => {
  const entries = Object.entries(contactModules);
  return entries.length > 0 ? entries[0][1] : {};
})();

export function getContact() {
  return contactData;
}
