export interface Resource {
  id: string;
  slug: string;
  title: string;
  body: string;
}

export const resources = {
  heading: "Useful resources",
  list: [
    {
      id: "field-methods-primer",
      slug: "field-methods-primer",
      title: "Field methods primer",
      body: "An open course pack for undergraduate field biology — protocols, datasheets and ethical guidance.",
    },
    {
      id: "reading-lists",
      slug: "reading-lists",
      title: "Reading lists",
      body: "Curated reading lists in behavioural ecology, conservation biology and South Asian natural history.",
    },
    {
      id: "open-datasets",
      slug: "open-datasets",
      title: "Open datasets",
      body: "Species occurrence and acoustic monitoring data from completed projects, shared under CC BY 4.0.",
    },
  ] as Resource[],
};
