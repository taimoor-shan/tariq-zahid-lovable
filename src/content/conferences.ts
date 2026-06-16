export interface Conference {
  id: string;
  slug: string;
  // Future fields: title, date, location, role, description
}

// Placeholder for future Decap CMS integration
export const conferences = {
  list: [] as Conference[],
};
