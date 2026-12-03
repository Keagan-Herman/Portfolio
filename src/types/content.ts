export interface Link {
  url: string;
  label: string;
}

export interface Project {
  id: string;
  num: string;
  sign: string;
  title: string;
  kind: string;
  description: string;
  tags: string[];
  outcome: string | null;
  repo: Link | null;
  site: Link | null;
  screenshot: string | null;
  gallery: { title: string; src: string }[];
  placeholder: { text: string; tint: string; line: string; label: string } | null;
}

export interface Discipline {
  num: string;
  title: string;
  body: string;
  stack: string;
}

export interface Role {
  when: string;
  title: string;
  org: string;
  points: string[];
}

export interface Content {
  name: { first: string; last: string };
  role: string;
  location: string;
  availability: string;
  intro: string;
  tech: string[];
  projects: Project[];
  about: { headline: string; headlineEm: string; body: string[] };
  disciplines: Discipline[];
  experience: Role[];
  contact: { email: string; links: Link[] };
}
