export interface Publication {
  id: string;
  slug: string;
  year: number;
  type: "Article" | "Chapter" | "Report" | "Review";
  authors: string;
  title: string;
  venue: string;
}

export const publications = {
  eyebrow: "Publications",
  heading: "Peer-reviewed work, chapters & reports",
  googleScholarUrl: "https://scholar.google.com/",
  orcidUrl: "https://orcid.org/",
  googleScholarLabel: "Google Scholar profile",
  orcidLabel: "ORCID record",
  list: [
    {
      id: "pub-2025-cryptic-diversity",
      slug: "cryptic-diversity-sindh-freshwater-fishes",
      year: 2025,
      type: "Article" as const,
      authors: "Zahid, T., Iqbal, S., & Khan, R.",
      title:
        "Cryptic diversity in Sindh's freshwater fishes: an integrative taxonomic revision",
      venue: "Journal of Asian Zoology, 47(3), 211–238",
    },
    {
      id: "pub-2025-urban-mammals",
      slug: "urban-small-mammals-south-asia-synthesis",
      year: 2025,
      type: "Review" as const,
      authors: "Zahid, T.",
      title:
        "Urban small mammals of South Asia: a synthesis of two decades of evidence",
      venue: "Mammal Review, 55(2), 145–170",
    },
    {
      id: "pub-2024-foraging-plasticity",
      slug: "foraging-plasticity-flying-foxes-artificial-light",
      year: 2024,
      type: "Article" as const,
      authors: "Aslam, N., Zahid, T., et al.",
      title:
        "Foraging plasticity in Indian flying foxes under expanding artificial light",
      venue: "Behavioral Ecology, 35(6), 1014–1024",
    },
    {
      id: "pub-2023-indus-wetlands",
      slug: "community-conservation-indus-wetlands",
      year: 2023,
      type: "Chapter" as const,
      authors: "Zahid, T., & Mehmood, A.",
      title:
        "Community-based conservation in the Indus wetlands",
      venue: "in: Conservation in South Asia (Cambridge University Press)",
    },
    {
      id: "pub-2023-pollinator-decline",
      slug: "pollinator-decline-urbanisation-pakistan",
      year: 2023,
      type: "Article" as const,
      authors: "Zahid, T., Naz, F., & Hussain, M.",
      title:
        "Pollinator decline along an urbanisation gradient in northern Pakistan",
      venue: "Insect Conservation and Diversity, 16(4), 489–502",
    },
    {
      id: "pub-2022-indus-ecoregion",
      slug: "mammalian-biodiversity-indus-ecoregion",
      year: 2022,
      type: "Report" as const,
      authors: "Zahid, T. (lead author)",
      title:
        "Status of mammalian biodiversity in the Indus Eco-region",
      venue: "WWF–Pakistan Technical Report",
    },
    {
      id: "pub-2021-acoustic-niche",
      slug: "acoustic-niche-partitioning-bat-assemblage",
      year: 2021,
      type: "Article" as const,
      authors: "Zahid, T., & Cheema, S.",
      title:
        "Acoustic niche partitioning in a tropical bat assemblage",
      venue: "Journal of Mammalogy, 102(2), 432–445",
    },
    {
      id: "pub-2020-palm-civet",
      slug: "range-expansion-asian-palm-civet-karachi",
      year: 2020,
      type: "Article" as const,
      authors: "Zahid, T., et al.",
      title:
        "Range expansion of the Asian palm civet in urban Karachi",
      venue: "Urban Ecosystems, 23(5), 1077–1088",
    },
  ] as Publication[],
};
