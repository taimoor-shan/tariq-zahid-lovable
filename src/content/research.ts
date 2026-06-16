export interface ResearchInterest {
  id: string;
  slug: string;
  title: string;
  body: string;
}

export const research = {
  eyebrow: "Research",
  heading: "Long-term, place-based science on the animals of South Asia.",
  intro:
    "My lab works at the intersection of behaviour, ecology and conservation — combining patient field observation with molecular tools to ask how animals are adapting (or failing to adapt) to a rapidly changing region.",
  interestsHeading: "Research interests",
  interests: [
    {
      id: "behavioural-ecology",
      slug: "behavioural-ecology",
      title: "Behavioural ecology",
      body: "Foraging strategies, social structure and cognition in small mammals and insects, studied through long-term field observation and experimental design.",
    },
    {
      id: "biodiversity-systematics",
      slug: "biodiversity-systematics",
      title: "Biodiversity & systematics",
      body: "Documenting cryptic species, integrating morphology with molecular markers to revise regional taxonomies in poorly-studied groups.",
    },
    {
      id: "conservation-biology",
      slug: "conservation-biology",
      title: "Conservation biology",
      body: "Community-based approaches to protecting wetlands, mangroves and pollinator habitats under climate stress.",
    },
    {
      id: "science-education",
      slug: "science-education",
      title: "Science education",
      body: "Designing inquiry-based curricula in field biology, and training early-career researchers in ethical, rigorous methodology.",
    },
  ] as ResearchInterest[],
  collaboration: {
    eyebrow: "Collaborations",
    heading: "Open to collaboration & graduate supervision",
    body: "I welcome inquiries from prospective MPhil and PhD students, visiting researchers, and field partners working on biodiversity, behaviour and conservation in South Asia or comparable systems.",
  },
};
