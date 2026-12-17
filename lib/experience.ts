export type ExperienceEntry = {
  role: string;
  company: string;
  /** Shown after an em dash, in muted grey. */
  companyDescription: string;
  period: string;
  type: string;
  bullets: string[];
};

/** Reverse-chronological: most recent first. */
export const EXPERIENCE: ExperienceEntry[] = [
  {
    role: "Co-founder & Chief Information Officer (CIO)",
    company: "GreenFlag",
    // Under a non-compete: never describe the product, features or stack.
    companyDescription: "Early-stage startup",
    period: "Jul 2026 – Present",
    type: "Remote",
    bullets: [
      "Lead technical architecture and engineering decisions",
    ],
  },
  {
    role: "Web Development & Business Development Intern",
    company: "D.R.E.A.M AI Labs",
    companyDescription: "Early-stage product studio",
    period: "May 2026 – Aug 2026",
    type: "Internship",
    bullets: [
      "Built websites and web apps for clients, and ran client outreach",
      "Developed sales playbooks and product framing for a website-building SaaS",
      "Reframed a product spec into SiteSignal — a web presence intelligence platform",
    ],
  },
  {
    role: "Research Intern",
    company: "NTPC Limited",
    companyDescription: "India's largest power generation company",
    period: "Jun 2025 – Nov 2025",
    type: "Internship",
    bullets: [
      "Researched green hydrogen production routes as part of NTPC's clean-energy initiatives",
      "Contributed to a Smart India Hackathon project on hydrogen production",
    ],
  },
];
