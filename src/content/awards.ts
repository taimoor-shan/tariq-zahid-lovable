export interface Award {
  id: string;
  slug: string;
  text: string;
}

export const awards = {
  selectedRecognitionsEyebrow: "Selected Recognitions",
  membershipsEyebrow: "Memberships",
  list: [
    {
      id: "award-pas-gold",
      slug: "pakistan-academy-sciences-gold-medal-2024",
      text: "Pakistan Academy of Sciences Gold Medal in Biological Sciences (2024)",
    },
    {
      id: "award-wwf-conservation",
      slug: "wwf-pakistan-conservation-research-award-2021",
      text: "WWF–Pakistan Conservation Research Award (2021)",
    },
    {
      id: "award-royal-society",
      slug: "royal-society-commonwealth-visiting-fellowship-2016",
      text: "Royal Society Commonwealth Visiting Fellowship (2016)",
    },
    {
      id: "award-hec-teacher",
      slug: "hec-best-teacher-award-2019",
      text: "Higher Education Commission Best Teacher Award (2019)",
    },
  ] as Award[],
  memberships: [
    {
      id: "member-pas",
      slug: "fellow-pakistan-academy-sciences",
      text: "Fellow, Pakistan Academy of Sciences",
    },
    {
      id: "member-isbe",
      slug: "member-international-society-behavioural-ecology",
      text: "Member, International Society for Behavioural Ecology",
    },
    {
      id: "member-iucn",
      slug: "iucn-ssc-small-mammal-specialist-group",
      text: "IUCN SSC — Small Mammal Specialist Group",
    },
    {
      id: "member-editorial",
      slug: "editorial-board-journal-asian-zoology",
      text: "Editorial Board, Journal of Asian Zoology",
    },
  ] as Award[],
};
