export type Project = {
  slug: string;
  index: string;
  title: string;
  summary: string;
  description: string;
  role: string;
  year: string;
  tags: string[];
  accent: string;
  challenge: string;
  solution: string;
  outcome: string;
};

export const projects: Project[] = [
  {
    slug: "pulse",
    index: "01",
    title: "Pulse",
    summary: "A real-time analytics dashboard for teams that move quickly.",
    description:
      "Pulse turns live product data into clear, actionable views for distributed teams.",
    role: "Product design, Full-stack",
    year: "2026",
    tags: ["Next.js", "TypeScript", "Data visualization"],
    accent: "#ff6b35",
    challenge:
      "Teams were losing time switching between analytics tools and translating raw data into decisions.",
    solution:
      "I designed a focused dashboard with live metrics, configurable views, and a clear activity timeline.",
    outcome:
      "A scalable interface foundation that makes complex data easy to scan and understand.",
  },
  {
    slug: "field-notes",
    index: "02",
    title: "Field Notes",
    summary: "A thoughtful note-taking experience for research and reflection.",
    description:
      "Field Notes helps people capture ideas in context and turn scattered observations into useful knowledge.",
    role: "UX research, Interface design",
    year: "2025",
    tags: ["React", "UX research", "Content systems"],
    accent: "#8da17f",
    challenge:
      "Existing note-taking tools optimized for storage rather than making ideas easy to revisit and connect.",
    solution:
      "I created a calm, structured workspace built around collections, context, and lightweight linking.",
    outcome:
      "A flexible prototype that keeps writing central while revealing connections as a collection grows.",
  },
  {
    slug: "common-ground",
    index: "03",
    title: "Common Ground",
    summary: "A community platform for organizing local conversations.",
    description:
      "Common Ground makes it easier for neighbors to discover, shape, and join meaningful local events.",
    role: "Design engineering",
    year: "2025",
    tags: ["TypeScript", "Accessibility", "Community"],
    accent: "#5b7cfa",
    challenge:
      "Community organizers needed a simple way to coordinate events without managing several disconnected channels.",
    solution:
      "I built an accessible event flow with clear discovery, group pages, and concise coordination tools.",
    outcome:
      "A modular platform that supports both small neighborhood groups and larger community networks.",
  },
];
