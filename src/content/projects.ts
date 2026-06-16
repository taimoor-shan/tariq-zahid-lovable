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
  heading: "Funded research projects",
  list: [
    {
      id: "scorpion-venom-hec",
      slug: "scorpion-venom-anti-proliferative",
      status: "Active" as const,
      year: "2022 — Present",
      title:
        "Anti-proliferative and apoptogenic potential of peptides and proteins from scorpion venom",
      body: "Investigating the therapeutic potential of bioactive peptides and proteins isolated from Pakistani scorpion venom, with a focus on anti-cancer activity and molecular characterisation of venom components.",
      funders: "Higher Education Commission (HEC) Pakistan · PKR 1.79 million",
    },
    {
      id: "amoeba-drinking-water",
      slug: "free-living-amoeba-drinking-water-lahore",
      status: "Recent" as const,
      year: "2019 — 2022",
      title:
        "Prevalence and control of free-living amoeba in drinking water distribution systems of Lahore",
      body: "Surveying the occurrence and chlorine resistance of free-living amoebae in Lahore's operational drinking water network, assessing public health risks and developing mitigation strategies.",
      funders: "ORIC — Government College University Lahore · PKR 250,000",
    },
  ] as Project[],
};
