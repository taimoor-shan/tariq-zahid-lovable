export interface Award {
  id: string;
  slug: string;
  text: string;
}

export const awards = {
  selectedRecognitionsEyebrow: "Selected Recognitions",
  membershipsEyebrow: "",
  list: [
    {
      id: "award-best-presentation",
      slug: "best-presentation-award-2024",
      text: "Best Presentation Award, Korean Society of Clean Technology Spring Conference (2024)",
    },
    {
      id: "award-fauji-foundation",
      slug: "fauji-foundation-academic-distinction-2008",
      text: "Fauji Foundation Academic Distinction Award for academic excellence in MSc Zoology (2008)",
    },
    {
      id: "award-gold-medal",
      slug: "gold-medal-msc-zoology-2007",
      text: "Gold Medal for first position in MSc Zoology, University of Azad Jammu and Kashmir (2007)",
    },
  ] as Award[],
  memberships: [] as Award[],
};
