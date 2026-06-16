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
    "For research collaboration, graduate supervision (MPhil / PhD), or conference invitations, please write — I welcome inquiries in molecular biology, microbial bioremediation, and environmental toxicology.",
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
      value: "mtariqzahid@gcu.edu.pk",
      href: "mailto:mtariqzahid@gcu.edu.pk",
    },
    {
      label: "Office",
      value: "Institute of Zoology, Government College University Lahore",
    },
    {
      label: "Office hours",
      value: "By appointment — please email to schedule",
    },
  ],
  profiles: [
    {
      id: "google-scholar",
      slug: "google-scholar",
      label: "Google Scholar",
      href: "https://scholar.google.com/citations?user=FeacmWcAAAAJ",
    },
    {
      id: "orcid",
      slug: "orcid",
      label: "ORCID",
      href: "https://orcid.org/0000-0002-0733-4375",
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
      label: "GCU Lahore Profile",
      href: "https://gcu.edu.pk/faculty-profile.php?id=978",
    },
  ] as ContactProfile[],
};
