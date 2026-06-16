export interface ContactProfile {
  id: string;
  slug: string;
  label: string;
  href: string;
}

export const contact = {
  eyebrow: "Contact & Resources",
  heading: "Get in touch — or take something with you.",
  intro:
    "For research collaboration, graduate supervision, conference invitations or media inquiries, please write — I read every message and reply within a working week.",
  directChannelsEyebrow: "Direct channels",
  academicProfilesEyebrow: "Academic profiles",
  form: {
    fields: [
      { name: "name", label: "Name", type: "text" as const, required: true },
      { name: "affiliation", label: "Affiliation", type: "text" as const, required: false },
      { name: "email", label: "Email", type: "email" as const, required: true },
      { name: "subject", label: "Subject", type: "select" as const, required: false },
      { name: "message", label: "Message", type: "textarea" as const, required: true },
    ],
    subjectOptions: [
      "Research collaboration",
      "Graduate supervision",
      "Speaking / conference invitation",
      "Media or press",
      "Other",
    ],
  },
  channels: [
    {
      label: "Academic email",
      value: "tariq.zahid@example.edu",
      href: "mailto:tariq.zahid@example.edu",
    },
    {
      label: "Office",
      value: "Room 312, Faculty of Biological Sciences, Government College University Lahore",
    },
    {
      label: "Office hours",
      value: "Tuesday & Thursday · 14:00 – 16:00 PKT",
    },
  ],
  profiles: [
    {
      id: "google-scholar",
      slug: "google-scholar",
      label: "Google Scholar",
      href: "https://scholar.google.com/",
    },
    {
      id: "orcid",
      slug: "orcid",
      label: "ORCID",
      href: "https://orcid.org/",
    },
    {
      id: "researchgate",
      slug: "researchgate",
      label: "ResearchGate",
      href: "https://www.researchgate.net/",
    },
    {
      id: "university-profile",
      slug: "university-profile",
      label: "University profile",
      href: "#",
    },
  ] as ContactProfile[],
};
