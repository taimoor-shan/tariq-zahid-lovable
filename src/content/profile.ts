export interface Profile {
  name: string;
  hero: {
    eyebrow: string;
    title: string;
    titleHighlight: string;
    bio: string;
  };
  stats: Array<{ value: string; label: string }>;
  highlights: Array<{
    id: string;
    slug: string;
    eyebrow: string;
    title: string;
    body: string;
    to: "/research" | "/publications" | "/blog";
  }>;
  portrait: { alt: string; caption: string };
  fieldImageAlt: string;
  quote: { text: string; attribution: string };
  about: {
    eyebrow: string;
    heading: string;
    paragraphs: string[];
  };
  timeline: Array<{
    year: string;
    title: string;
    place: string;
  }>;
}

export const profile: Profile = {
  name: "Dr. Muhammad Tariq Zahid",
  hero: {
    eyebrow: "Molecular Biologist · Bioremediation Researcher · Educator",
    title:
      "Molecular Tools for Environmental Restoration",
    titleHighlight: "microbial bioremediation",
    bio: "Assistant Professor of Zoology at Government College University Lahore. My research applies molecular biology and microbiology to address environmental pollution, bioremediation, and bioenergy — training the next generation of scientists in the process.",
  },
  stats: [
    { value: "30+", label: "Peer-reviewed papers" },
    { value: "15", label: "Years of teaching" },
    { value: "2", label: "Funded research projects" },
    { value: "22", label: "Theses supervised" },
  ],
  highlights: [
    {
      id: "current-research",
      slug: "current-research",
      eyebrow: "Current Research",
      title: "Microbial bioremediation of environmental pollutants",
      body: "Harnessing microbial communities for the degradation of textile dyes, heavy metals, and pharmaceutical contaminants in industrial wastewater using molecular and genomic approaches.",
      to: "/research",
    },
    {
      id: "latest-publication",
      slug: "latest-publication",
      eyebrow: "Latest Publication",
      title: "Bioremediation of reactive blue 19 dye by laccase-producing Serratia marcescens",
      body: "Published in the Journal of Environmental Chemical Engineering (IF: 7.2), this study characterises a novel bacterial strain for industrial dye degradation.",
      to: "/publications",
    },
    {
      id: "research-impact",
      slug: "research-impact",
      eyebrow: "Research Impact",
      title: "HEC & ORIC funded research programme",
      body: "Principal investigator on two major funded projects — training MPhil and PhD researchers in molecular toxicology, bioremediation, and environmental microbiology.",
      to: "/research",
    },
  ],
  portrait: {
    alt: "Portrait of Dr. Muhammad Tariq Zahid",
    caption: "Lahore · GCU",
  },
  fieldImageAlt: "Microbial cultures and laboratory research equipment",
  quote: {
    text: "“Microorganisms are the unseen engineers of our biosphere. Understanding their molecular machinery is the key to solving some of the most pressing environmental challenges of our time.”",
    attribution: "— Dr. Muhammad Tariq Zahid",
  },
  about: {
    eyebrow: "Biography",
    heading:
      "A career at the intersection of molecular biology, microbiology, and environmental science.",
    paragraphs: [
      "Dr. Muhammad Tariq Zahid is an Assistant Professor in the Department of Zoology at Government College University Lahore, where he leads a research group focused on microbial bioremediation, molecular ecotoxicology, and eukaryotic microbiology. He earned his PhD in Zoology from GCU Lahore in 2015, followed by a postdoctoral fellowship at Hanyang University, Seoul, South Korea, where he worked on advanced bioremediation technologies until 2025.",
      "His research spans the molecular characterisation of microbial enzymes involved in pollutant degradation, the toxicological assessment of environmental contaminants, and the biotechnological applications of microorganisms for sustainable bioenergy production. He has published over thirty peer-reviewed papers in journals including Environmental Pollution, Chemical Engineering Journal, and the Journal of Environmental Chemical Engineering, alongside six book chapters with Elsevier, CRC Press, and Springer.",
      "A committed educator, Dr. Zahid has supervised two PhD and twenty MPhil theses, and teaches Biochemistry, Molecular Biology, Animal Diversity, and Animal Form and Function at GCU Lahore. His research has been supported by the Higher Education Commission of Pakistan and the Office of Research, Innovation and Commercialisation (ORIC) at GCU Lahore. He holds a Gold Medal from the University of Azad Jammu and Kashmir and the Fauji Foundation Academic Distinction Award.",
    ],
  },
  timeline: [
    {
      year: "2023 — 2025",
      title: "Research Assistant Professor",
      place: "Hanyang University, Seoul, South Korea",
    },
    {
      year: "2016 — Present",
      title: "Assistant Professor of Zoology",
      place: "Government College University Lahore",
    },
    {
      year: "2011 — 2016",
      title: "Lecturer in Zoology",
      place: "Government College University Lahore",
    },
    {
      year: "2015",
      title: "PhD, Zoology",
      place: "Government College University Lahore",
    },
    {
      year: "2010",
      title: "MPhil, Zoology",
      place: "Government College University Lahore",
    },
    {
      year: "2007",
      title: "MSc, Zoology",
      place: "University of Azad Jammu and Kashmir",
    },
  ],
};
