export interface BlogPost {
  id: string;
  slug: string;
  date: string;
  category: string;
  title: string;
  excerpt: string;
  read: string;
}

export const blog = {
  eyebrow: "Writing",
  heading: "Essays, field notes & educational writing",
  intro:
    "A working notebook — research insights, lessons from teaching, and essays that try to make the science of animals legible to anyone who will sit still long enough to read.",
  posts: [
    {
      id: "post-2026-keenjhar",
      slug: "notes-from-the-field-keenjhar",
      date: "May 2026",
      category: "Field Notes",
      title: "Notes from the field: a season at Keenjhar",
      excerpt:
        "On the slow craft of long-term monitoring, and what a wintering flock of waterbirds can teach us about patience, climate and care.",
      read: "9 min read",
    },
    {
      id: "post-2026-unloved-species",
      slug: "what-we-owe-unloved-species",
      date: "March 2026",
      category: "Essay",
      title: "What we owe the unloved species",
      excerpt:
        "Rats, bats and beetles do most of the work of running the world. A case for an ethic of attention that does not stop at the charismatic.",
      read: "12 min read",
    },
    {
      id: "post-2026-read-paper",
      slug: "how-to-read-research-paper-slowly",
      date: "January 2026",
      category: "Teaching",
      title: "How to read a research paper, slowly",
      excerpt:
        "A short guide for graduate students: my own annotated method for working through a difficult paper without losing the forest for the trees.",
      read: "7 min read",
    },
    {
      id: "post-2025-karachi-mammals",
      slug: "karachi-hidden-mammals-return",
      date: "November 2025",
      category: "Commentary",
      title: "Karachi's hidden mammals — and what their return tells us",
      excerpt:
        "Civets, jackals and porcupines are quietly recolonising the city. A reflection on what urban wildlife asks of urban policy.",
      read: "8 min read",
    },
    {
      id: "post-2025-isbe",
      slug: "diary-conference-isbe-2025-melbourne",
      date: "September 2025",
      category: "Field Notes",
      title: "Diary of a conference: ISBE 2025, Melbourne",
      excerpt:
        "Five themes from a week of talks on the future of behavioural ecology — from machine learning in the field to decolonising fieldwork.",
      read: "10 min read",
    },
  ] as BlogPost[],
  newsletter: {
    eyebrow: "Newsletter",
    heading: "Occasional letters from the field",
    body: "One short letter every few months, with new writing, field updates, and reading recommendations from the world of zoology.",
    inputPlaceholder: "you@university.edu",
  },
};
