export type Project = {
  slug: string;
  title: string;
  tagline: string;
  description: string[];
  year: string;
  role: string;
  tags: string[];
  links: {
    live?: string;
    github?: string;
  };
};

export const projects: Project[] = [
  {
    slug: "binx-portal",
    title: "Binx Portal",
    tagline: "Multi-tenant operations platform for creative agencies.",
    description: [
      "Binx Portal is a multi-tenant operations platform for creative agencies, built with a custom Python backend on AWS.",
      "It covers lead prospecting, proposals with e-signatures, projects, and a branded client portal.",
      "It also delivers client approvals, team timelines, and invoicing with Stripe payments.",
    ],
    year: "2026",
    role: "Founder & Full-Stack Developer",
    tags: [
      "React",
      "Next.js",
      "TypeScript",
      "Python",
      "FastAPI",
      "PostgreSQL",
      "AWS",
      "Stripe",
    ],
    links: {
      live: "https://www.binxportal.com",
    },
  },
  {
    slug: "swathbook",
    title: "Swathbook",
    tagline:
      "Booking, payments, and route planning for field service businesses.",
    description: [
      "Swathbook is a booking, payments, and route-planning app for field service businesses.",
      "Businesses share booking links, collect deposits and send invoices through Stripe, and put the day's stops in order.",
      "Automated email reminders keep customers informed without manual follow-up.",
    ],
    year: "2026",
    role: "Founder & Full-Stack Developer",
    tags: ["React", "Next.js", "TypeScript", "Supabase", "Stripe", "Vercel"],
    links: {
      live: "https://www.swathbook.com",
    },
  },
  {
    slug: "foundry-frame",
    title: "Foundry Frame",
    tagline:
      "Web studio site and admin CMS with AI-powered lead generation and audits.",
    description: [
      "Foundry Frame is the web studio I founded, delivering React, Next.js, and TypeScript sites for small businesses with a 90% client retention rate.",
      "I built the studio's website and admin CMS with Stripe checkout, an AI chat assistant, and automated website audits using PageSpeed and Claude.",
      "An AI lead finder and workbench sources prospects, scores their sites, and generates personalized preview pages.",
    ],
    year: "2026",
    role: "Founder & Creative Director",
    tags: [
      "Next.js",
      "React",
      "TypeScript",
      "Supabase",
      "Claude API",
      "Stripe",
      "Vercel",
    ],
    links: {
      live: "https://www.foundryframe.com",
      github: "https://github.com/jamesl1500/foundryframe.com-web",
    },
  },
  {
    slug: "syllaplan",
    title: "Syllaplan",
    tagline:
      "AI-powered syllabus parser that turns course PDFs into calendars.",
    description: [
      "Syllaplan turns course syllabi into organized calendars for students juggling multiple classes.",
      "An AI parser built on the Claude API extracts exam dates and deadlines from uploaded syllabus PDFs.",
      "A human review step shows every extracted date before anything is written to a calendar, favoring accuracy over blind automation.",
    ],
    year: "2026",
    role: "Founder & Full-Stack Developer",
    tags: ["React", "TypeScript", "Node.js", "Supabase", "Claude API"],
    links: {
      live: "https://www.syllaplan.com",
      github: "https://github.com/jamesl1500/syllaplan.com",
    },
  },
  {
    slug: "prereqpilot",
    title: "PrereqPilot",
    tagline:
      "Course planner that turns completed coursework into optimized degree paths.",
    description: [
      "PrereqPilot helps students navigate prerequisite structures and plan their academic path.",
      "It takes completed coursework and prerequisite chains and turns them into optimized degree paths.",
    ],
    year: "2026",
    role: "Founder & Full-Stack Developer",
    tags: ["React", "TypeScript", "Node.js", "Supabase", "AWS"],
    links: {
      live: "https://www.prereqpilot.com",
      github: "https://github.com/jamesl1500/prereqpilot.com",
    },
  },
  {
    slug: "scriverly",
    title: "Scriverly",
    tagline:
      "AI writing assistant with grammar, style, and originality checks.",
    description: [
      "Scriverly is an AI writing assistant for students and essay writers.",
      "It combines grammar, style, and originality checks with LLM-powered rewrites.",
    ],
    year: "2025",
    role: "Founder & Full-Stack Developer",
    tags: ["React", "TypeScript", "Node.js", "Supabase", "AWS", "AI/ML"],
    links: {
      live: "https://www.scriverly.com",
      github: "https://github.com/jamesl1500/scriverly.com",
    },
  },
  {
    slug: "pnc-banking-platform",
    title: "Engineering at PNC Bank",
    tagline:
      "Web applications and backend services in a regulated banking environment.",
    description: [
      "As part of PNC Bank's Technology Development Program, I rotate through teams that run distributed banking systems used by millions of customers.",
      "I designed and shipped an internal web app now used by multiple teams, owning it from interface to API integration.",
      "I build and integrate backend services in Java and Spring Boot, and deliver frontend features across React, Angular, Vue, and Next.js codebases, meeting a regulated environment's code review, testing, and CI/CD requirements.",
    ],
    year: "2026",
    role: "Software Engineer, Technology Development Program",
    tags: [
      "Java",
      "Spring Boot",
      "React",
      "Angular",
      "Vue",
      "Next.js",
      "CI/CD",
    ],
    links: {},
  },
  {
    slug: "ama-commerce",
    title: "AMA Commerce Platform",
    tagline:
      "Membership and e-commerce platform for a national marketing organization.",
    description: [
      "Built and maintained the membership and e-commerce platform for the American Marketing Association using PHP, WordPress, WooCommerce, and MySQL.",
      "Engineered member and checkout features for a platform with thousands of members, contributing to 25% revenue growth.",
      "Integrated third-party payment, membership, and marketing APIs, and deployed and maintained the AWS infrastructure behind the platform's web applications, APIs, and services.",
    ],
    year: "2022",
    role: "Web Developer",
    tags: [
      "PHP",
      "WordPress",
      "WooCommerce",
      "JavaScript",
      "TypeScript",
      "AWS",
      "MySQL",
    ],
    links: {},
  },
  {
    slug: "kanban-flo",
    title: "Kanban Flo",
    tagline: "AI-powered task management app for individuals and teams.",
    description: [
      "Designed and developed Kanban Flo, a task management application that combines a user-friendly kanban interface with AI-powered features to help individuals and teams stay organized and productive.",
      "Implemented core features such as task creation, drag-and-drop functionality, due date reminders, and collaboration tools using React, TypeScript, and Node.js.",
      "Integrated AI capabilities to provide intelligent task suggestions, automated prioritization, and natural language processing for task input — enhancing user experience and productivity.",
      "Deployed the application on AWS using serverless architecture to ensure scalability and reliability while minimizing operational overhead.",
    ],
    year: "2025",
    role: "Full-Stack Developer",
    tags: ["React", "TypeScript", "Node.js", "Vercel", "Supabase", "AI/ML"],
    links: {
      live: "https://www.kanbanflo.com",
      github: "https://github.com/jamesl1500/kanbanflo",
    },
  },
  {
    slug: "kinlight",
    title: "Kinlight",
    tagline:
      "Kinlight keeps your family aligned without feeling clinical. Share routines, coordinate care, and keep everyone informed in a calm, private space that feels like it was made for people, not patients.",
    description: [
      "Created Kinlight, a platform that helps families coordinate care and share routines in a private, user-friendly environment.",
      "Implemented features such as routine sharing, care coordination, and real-time updates to ensure that all family members are informed and aligned.",
      "Built the frontend using React and Next.js, providing a seamless and intuitive user experience for families to manage their care routines effectively.",
      "Developed the backend with Node.js and Supabase, ensuring secure user authentication, data storage, and real-time synchronization of family care information.",
      "Deployed the application on Vercel, ensuring fast load times and a reliable user experience for families accessing the platform from any device.",
    ],
    year: "2024",
    role: "Full-Stack Developer",
    tags: ["React", "Next.js", "TypeScript", "Node.js", "Vercel", "Supabase"],
    links: {
      live: "https://www.getkinlight.com",
      github: "https://github.com/jamesl1500/kinlight",
    },
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
