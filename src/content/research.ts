export interface ResearchInterest {
  id: string;
  slug: string;
  title: string;
  body: string;
}

export const research = {
  eyebrow: "Research",
  heading: "Molecular approaches to environmental and biological challenges.",
  intro:
    "My laboratory applies molecular biology, microbiology, and biochemical tools to investigate environmental pollutants, microbial degradation pathways, and the toxicological effects of contaminants on living systems — with the aim of developing sustainable bioremediation and bioenergy solutions.",
  interestsHeading: "Research interests",
  interests: [
    {
      id: "molecular-biology",
      slug: "molecular-biology",
      title: "Molecular biology",
      body: "Investigating the molecular mechanisms underlying gene expression, protein function, and metabolic pathways in microorganisms, with applications in environmental biotechnology and pollutant degradation.",
    },
    {
      id: "microbial-bioremediation",
      slug: "microbial-bioremediation",
      title: "Microbial bioremediation & bioenergy",
      body: "Characterising microbial communities and their enzymatic machinery for the degradation of textile dyes, heavy metals, and pharmaceutical contaminants — alongside metabolic engineering for sustainable bioenergy production.",
    },
    {
      id: "molecular-ecotoxicology",
      slug: "molecular-ecotoxicology",
      title: "Molecular ecotoxicology",
      body: "Using molecular biomarkers and omics approaches to assess the impact of environmental contaminants at the cellular level, informing ecological risk assessment and regulatory decisions.",
    },
    {
      id: "eukaryotic-microbiology",
      slug: "eukaryotic-microbiology",
      title: "Eukaryotic microbiology",
      body: "Studying the molecular biology and ecology of eukaryotic microorganisms — including ciliated protozoa and free-living amoebae — with implications for environmental health and biotechnology.",
    },
  ] as ResearchInterest[],
  collaboration: {
    eyebrow: "Collaborations",
    heading: "Open to collaboration & graduate supervision",
    body: "I welcome inquiries from prospective MPhil and PhD students, postdoctoral researchers, and collaborators working in molecular biology, microbial bioremediation, ecotoxicology, or related areas. My laboratory at the Institute of Zoology, GCU Lahore, is equipped for molecular and microbiological research.",
  },
};
