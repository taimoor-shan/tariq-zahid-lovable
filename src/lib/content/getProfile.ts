import type { Profile } from "@/types/content";

const profileModules = import.meta.glob("/content/profile.json", {
  eager: true,
}) as Record<string, Profile>;

const profileData: Profile = (() => {
  const entries = Object.entries(profileModules);
  return entries.length > 0 ? entries[0][1] : ({} as Profile);
})();

export function getProfile(): Profile {
  return profileData;
}
