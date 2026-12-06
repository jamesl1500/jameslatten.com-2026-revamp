export type Experience = {
  id: string;
  slug: string;
  role: string;
  company: string;
  location: string;
  period: string;
  summary: string;
  highlights: string[];
};

export const experiences: Experience[] = [
  {
    id: "01",
    slug: "pnc-bank",
    role: "Software Engineer, Technology Development Program",
    company: "PNC Bank",
    location: "Strongsville, OH",
    period: "Feb 2026 - Present",
    summary:
      "Building web applications and Java services in PNC's Technology Development Program, rotating through teams that run distributed banking systems.",
    highlights: [
      "Designed and shipped an internal web app now used by multiple teams, owning it from interface to API integration.",
      "Build and integrate backend services in Java and Spring Boot, meeting a regulated environment's code review, testing, and CI/CD requirements.",
      "Deliver frontend features across React, Angular, Vue, and Next.js codebases, adapting to each team's stack and conventions.",
      "Selected for the program, rotating through teams that run distributed banking systems used by millions of customers.",
    ],
  },
  {
    id: "02",
    slug: "foundry-frame",
    role: "Founder & Creative Director",
    company: "Foundry Frame LLC",
    location: "Lorain, OH",
    period: "Apr 2026 - Present",
    summary:
      "Founded a web studio delivering React, Next.js, and TypeScript sites for small businesses.",
    highlights: [
      "Founded a web studio delivering React, Next.js, and TypeScript sites for small businesses on Node.js and Vercel.",
      "Own delivery from scoping through hosting and maintenance, sustaining a 90% client retention rate.",
    ],
  },
  {
    id: "03",
    slug: "american-marketing-association",
    role: "Web Developer",
    company: "American Marketing Association",
    location: "Chicago, IL",
    period: "Oct 2022 - Oct 2025",
    summary:
      "Built and maintained the membership and e-commerce platform for a national marketing organization.",
    highlights: [
      "Engineered member and checkout features for a platform with thousands of members, contributing to 25% revenue growth.",
      "Built and maintained the membership and e-commerce platform using PHP, WordPress, WooCommerce, and MySQL.",
      "Integrated third-party payment, membership, and marketing APIs using PHP, JavaScript, and TypeScript.",
      "Deployed and maintained AWS infrastructure supporting the platform's web applications, APIs, and services.",
    ],
  },
];

export function getExperience(slug: string): Experience | undefined {
  return experiences.find((experience) => experience.slug === slug);
}

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/** "Feb 2026 - Present" → { startDate: "2026-02" } (ISO 8601 for JSON-LD) */
export function periodToDates(period: string): { startDate?: string; endDate?: string } {
  const toIso = (part: string) => {
    const [month, year] = part.trim().split(/\s+/);
    const index = MONTHS.indexOf(month.slice(0, 3));
    return index === -1 || !year ? undefined : `${year}-${String(index + 1).padStart(2, "0")}`;
  };
  const [start, end] = period.split(/\s+-\s+/);
  return { startDate: toIso(start), endDate: end ? toIso(end) : undefined };
}
