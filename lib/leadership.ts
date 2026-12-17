export type LeadershipEntry = {
  role: string;
  organisation: string;
  period: string;
  /** One line of context; omit rather than pad. */
  note?: string;
};

/** Achievements first, then roles, most recent first. */
export const LEADERSHIP: LeadershipEntry[] = [
  {
    role: "Team Lead — Winner",
    organisation: "Smart India Hackathon 2024",
    period: "2024",
    note: "Led a 6-member team to a win with an AI-driven solution for sustainable industrial applications",
  },
  {
    role: "President",
    organisation: "Vigyanam — The Science Club",
    period: "Jan 2025 – Aug 2026",
    note: "Organised technical events and workshops for 200+ students",
  },
  {
    role: "Treasurer",
    organisation: "ACM Student Chapter",
    period: "Feb 2025 – Aug 2026",
  },
  {
    role: "Co-Head, R&D",
    organisation: "Blotic",
    period: "Feb 2025 – Aug 2026",
    note: "Joined as Junior Associate in Sep 2024",
  },
  {
    role: "Public Relations Officer",
    organisation: "Rotaract Club of Pune Wisdom",
    period: "Jun 2024 – Present",
  },
];
