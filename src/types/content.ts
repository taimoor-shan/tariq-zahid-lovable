// Content types — extracted from src/content/*.ts
// These remain stable even after the TS content files are deleted (Phase 6).
// Getters and components both import from here.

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

export interface BlogPost {
  id: string;
  slug: string;
  date: string;
  category: string;
  title: string;
  excerpt: string;
  read: string;
}

export interface Publication {
  id: string;
  slug: string;
  year: number;
  type: "Article" | "Chapter" | "Report" | "Review";
  authors: string;
  title: string;
  venue: string;
}

export interface Project {
  id: string;
  slug: string;
  status: "Active" | "Recent";
  year: string;
  title: string;
  body: string;
  funders: string;
}

export interface ResearchInterest {
  id: string;
  slug: string;
  title: string;
  body: string;
}

export interface Award {
  id: string;
  slug: string;
  text: string;
}

export interface Resource {
  id: string;
  slug: string;
  title: string;
  body: string;
}

export interface Conference {
  id: string;
  slug: string;
  // Future fields: title, date, location, role, description
}

export interface ContactProfile {
  id: string;
  slug: string;
  label: string;
  href: string;
}
