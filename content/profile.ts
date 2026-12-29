export const PROFILE = {
  name: "Aunsh Bandivadekar",
  shortName: "Aunsh",
  headline: "Full-stack engineer. I ship products end to end.",
  role: "Software Engineer",
  location: "San Francisco Bay Area",
  /** The one line under the name on the landing. */
  pitch: "Full-stack engineer. I build products end to end.",
  /** The aside under the pitch. */
  quip: "Yes, including the CSS.",
  availability: "Open to frontend, design engineering and full-stack roles",
  tagline: "Fast interfaces, solid APIs, and infrastructure that stays up.",
  email: "aunsh.spb@gmail.com",
  avatar: "/images/asxPortfolio.jpeg",
} as const;

export const LINKS = {
  linkedin: "https://linkedin.com/in/aunsh",
  medium: "https://aunsh.medium.com/",
  email: "mailto:aunsh.spb@gmail.com",
  github: "https://github.com/aunshx",
  /** On Google Drive, so it can change without a deploy. /resume.pdf redirects here. */
  resume: "https://drive.google.com/file/d/12DklMUKkmv4QJcPMAh5xUn6p-NZDR1vJ/view?usp=sharing",
  license: "https://creativecommons.org/licenses/by-nc/4.0/deed.en",
} as const;

export const SITE = {
  url: "https://aun.sh",
  title: "Aunsh Bandivadekar · Software Engineer",
  description:
    "Full-stack engineer in the San Francisco Bay Area, building products end to end with React, Next.js, TypeScript, FastAPI and PostgreSQL.",
} as const;

export const COLOPHON = {
  credit: "Built in CA, mostly after midnight.",
  year: "2021 to 2026",
  version: "7.1.0",
} as const;
