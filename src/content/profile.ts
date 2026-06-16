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
  name: "Dr. Tariq Zahid",
  hero: {
    eyebrow: "Zoologist · Educator · Field Researcher",
    title:
      "The study of animals is the long quiet work of paying attention.",
    titleHighlight: "long quiet work",
    bio: "Professor of Zoology and field ecologist. My research investigates animal behaviour, biodiversity and conservation in the rapidly changing landscapes of South Asia — and how science can be made legible to the people who live alongside it.",
  },
  stats: [
    { value: "60+", label: "Peer-reviewed papers" },
    { value: "18", label: "Years of teaching" },
    { value: "12", label: "Active research projects" },
    { value: "9", label: "Countries of fieldwork" },
  ],
  highlights: [
    {
      id: "current-research",
      slug: "current-research",
      eyebrow: "Current Research",
      title: "Behavioural ecology of urban-adapted mammals",
      body: "How landscape fragmentation reshapes foraging, sociality and population genetics in small mammals across the Indus delta corridor.",
      to: "/research",
    },
    {
      id: "latest-paper",
      slug: "latest-paper",
      eyebrow: "Latest Paper",
      title: "Cryptic diversity in Sindh's freshwater fauna",
      body: "A multi-year survey combining morphometrics and molecular markers — published in the Journal of Asian Zoology, 2025.",
      to: "/publications",
    },
    {
      id: "writing",
      slug: "writing",
      eyebrow: "Writing",
      title: "Notes from the field: a season at Keenjhar",
      body: "An essay on the slow craft of long-term ecological monitoring and what it teaches about a changing climate.",
      to: "/blog",
    },
  ],
  portrait: {
    alt: "Portrait of Dr. Tariq Zahid in his university library",
    caption: "Karachi · Spring 2026",
  },
  fieldImageAlt: "Blue morpho butterfly resting on a fern leaf",
  quote: {
    text: "“Every species is a long answer to a question the planet asked millions of years ago. Our work is to learn to read those answers — patiently, and in time to act.”",
    attribution: "— From the inaugural lecture, 2023",
  },
  about: {
    eyebrow: "Biography",
    heading:
      "A career spent listening to animals — and to the places that hold them.",
    paragraphs: [
      "Dr. Tariq Zahid is a Pakistani zoologist whose work bridges classical field natural history with modern molecular and behavioural methods. Over two decades he has studied small mammals, freshwater fishes and insect pollinators across the deserts, wetlands and coastal forests of South Asia, training a generation of students to ask careful questions of the living world.",
      "His current research focuses on how rapid urbanisation and climate variability are reshaping animal communities — and on the community-based conservation strategies that can respond to those changes. He collaborates regularly with the WWF, the Zoological Survey of Pakistan, and partner laboratories in the United Kingdom, Germany and India.",
      "Alongside his research, Dr. Zahid is a committed teacher and science communicator. He lectures on animal behaviour, evolutionary biology and field methods, and writes for a general audience about biodiversity, fieldwork and the everyday wonders of the natural world.",
    ],
  },
  timeline: [
    {
      year: "2018 — present",
      title: "Professor of Zoology",
      place: "Government College University Lahore",
    },
    {
      year: "2012 — 2018",
      title: "Associate Professor, Animal Ecology",
      place: "Quaid-i-Azam University",
    },
    {
      year: "2008 — 2012",
      title: "Postdoctoral Fellow, Behavioural Ecology",
      place: "University of Oxford",
    },
    {
      year: "2008",
      title: "PhD, Zoology",
      place: "University of Cambridge",
    },
    {
      year: "2003",
      title: "MSc, Wildlife Biology",
      place: "University of the Punjab",
    },
  ],
};
