export interface Project {
  id: string;
  slug: string;
  status: "Active" | "Recent";
  year: string;
  title: string;
  body: string;
  funders: string;
}

export const projects = {
  heading: "Ongoing & recent projects",
  list: [
    {
      id: "urban-mammals-indus",
      slug: "urban-mammals-indus-delta",
      status: "Active" as const,
      year: "2024 — 2027",
      title: "Urban mammals of the Indus delta",
      body: "A four-year camera-trap and genetic survey of rodents and small carnivores across a gradient from primary forest to dense urban Karachi.",
      funders: "HEC Pakistan · Royal Society",
    },
    {
      id: "reef-fish-astola",
      slug: "reef-fish-behaviour-astola",
      status: "Active" as const,
      year: "2023 — 2026",
      title: "Reef fish behaviour at Astola Island",
      body: "Quantifying how warming sea temperatures alter foraging guilds and territoriality in coral-associated fishes off the Balochistan coast.",
      funders: "WWF–Pakistan",
    },
    {
      id: "pollinator-atlas-margalla",
      slug: "pollinator-atlas-margalla-hills",
      status: "Recent" as const,
      year: "2020 — 2023",
      title: "Pollinator atlas of the Margalla Hills",
      body: "First systematic survey of native bee and butterfly diversity in the Margalla foothills, with an open-access species occurrence dataset.",
      funders: "Pakistan Science Foundation",
    },
  ] as Project[],
};
