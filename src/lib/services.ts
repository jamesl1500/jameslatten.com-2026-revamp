// Contract service pages. Every claim here should be backed by the resume or a
// project in lib/projects.ts. No rates, testimonials, or turnaround promises.

export type Service = {
  slug: string;
  name: string;
  /** Page <title> and H1 */
  title: string;
  description: string;
  intro: string;
  deliverables: string[];
  stack: string[];
  /** Slugs from lib/projects.ts that show this work */
  proof: string[];
  faqs: { question: string; answer: string }[];
};

export const services: Service[] = [
  {
    slug: "react-nextjs-developer",
    name: "React and Next.js Development",
    title: "Contract React and Next.js Developer",
    description:
      "Hire a contract React and Next.js developer for new builds, features, and frontend work in TypeScript. Based in Ohio, working remotely.",
    intro:
      "I build and extend React and Next.js applications in TypeScript, whether that means a new product, a feature your team has no time for, or work inside an existing codebase and its conventions.",
    deliverables: [
      "New Next.js sites and web applications",
      "Features and fixes in existing React codebases",
      "Typed API integrations",
      "Responsive interfaces",
      "Metadata, structured data, and other technical SEO",
    ],
    stack: ["React", "Next.js", "TypeScript", "Node.js", "Supabase", "Vercel"],
    proof: ["binx-portal", "swathbook", "foundry-frame"],
    faqs: [
      {
        question: "Can you work in an existing codebase?",
        answer:
          "Yes. My current work includes frontend features across React, Angular, Vue, and Next.js codebases, adapting to each team's stack and conventions.",
      },
      {
        question: "Do you only do frontend?",
        answer:
          "No. I also build the APIs, database, and payment integrations behind the interface.",
      },
    ],
  },
  {
    slug: "saas-mvp-development",
    name: "SaaS and MVP Development",
    title: "SaaS MVP Developer for Hire",
    description:
      "Contract SaaS and MVP development: accounts, database, Stripe payments, and deployment with Next.js, Python, Supabase, and AWS.",
    intro:
      "I take a product from idea to a deployed application: the interface, the backend, accounts, payments, and hosting. I have done it for my own live products.",
    deliverables: [
      "Scoping a first version around what has to work on day one",
      "Authentication and multi-tenant data models",
      "Stripe payments, deposits, and invoicing",
      "Customer portals and admin dashboards",
      "Deployment on Vercel or AWS",
    ],
    stack: ["Next.js", "TypeScript", "Python", "FastAPI", "PostgreSQL", "Supabase", "Stripe", "AWS"],
    proof: ["binx-portal", "swathbook", "prereqpilot"],
    faqs: [
      {
        question: "Have you shipped your own SaaS products?",
        answer:
          "Yes. Binx Portal and Swathbook are live, and both handle payments through Stripe.",
      },
      {
        question: "What do you need to get started?",
        answer:
          "A short description of who the product is for, the main thing they need to do with it, and any deadline or budget limits.",
      },
    ],
  },
  {
    slug: "ai-integration-developer",
    name: "AI and LLM Integration",
    title: "AI Integration Developer: Claude and OpenAI APIs",
    description:
      "Contract developer for adding Claude or OpenAI features to your product: document parsing, assistants, and automated analysis.",
    intro:
      "I add language model features to real products, with the surrounding work that makes them usable: structured output, review steps, and sensible failure handling.",
    deliverables: [
      "Extracting structured data from PDFs and other documents",
      "AI chat assistants for websites and apps",
      "Automated audits, scoring, and content generation",
      "Human review steps before AI output is saved or sent",
    ],
    stack: ["Claude API", "OpenAI API", "TypeScript", "Node.js", "Python", "Supabase"],
    proof: ["syllaplan", "foundry-frame", "scriverly"],
    faqs: [
      {
        question: "Can you add AI to an app we already have?",
        answer:
          "Yes. A model call usually sits behind an API route or service in your existing application, so it does not require a rebuild.",
      },
      {
        question: "How do you handle wrong answers from the model?",
        answer:
          "I design for it. In Syllaplan, every extracted date is reviewed by the user before it reaches a calendar.",
      },
    ],
  },
  {
    slug: "wordpress-woocommerce-developer",
    name: "WordPress and WooCommerce Development",
    title: "Contract WordPress and WooCommerce Developer",
    description:
      "Contract WordPress and WooCommerce developer for membership sites, checkout features, custom PHP, and third-party integrations.",
    intro:
      "I spent three years building and maintaining the membership and e-commerce platform for a national marketing organization.",
    deliverables: [
      "Membership and checkout features",
      "Custom PHP development",
      "Payment, membership, and marketing API integrations",
      "Maintenance of existing WooCommerce stores",
      "AWS hosting and deployment",
    ],
    stack: ["PHP", "WordPress", "WooCommerce", "MySQL", "JavaScript", "AWS"],
    proof: ["ama-commerce"],
    faqs: [
      {
        question: "What scale have you worked at?",
        answer:
          "A platform with thousands of members, where my member and checkout features contributed to 25% revenue growth.",
      },
      {
        question: "Will you take over a site someone else built?",
        answer: "Yes. I would start by reviewing the code, plugins, and hosting before changing anything.",
      },
    ],
  },
  {
    slug: "java-spring-boot-developer",
    name: "Java and Spring Boot Development",
    title: "Contract Java and Spring Boot Developer",
    description:
      "Contract Java and Spring Boot developer for backend services, REST APIs, and integrations, with experience in a regulated environment.",
    intro:
      "I build and integrate backend services in Java and Spring Boot, and I am used to the code review, testing, and CI/CD requirements of a regulated environment.",
    deliverables: [
      "REST APIs and backend services",
      "Service and third-party integrations",
      "Tests and CI/CD pipeline work",
      "Frontend work to match, in React, Angular, or Vue",
    ],
    stack: ["Java", "Spring Boot", "REST APIs", "Microservices", "PostgreSQL", "CI/CD"],
    proof: [],
    faqs: [
      {
        question: "Can you also build the frontend?",
        answer: "Yes, in React, Next.js, Angular, or Vue.",
      },
      {
        question: "Can you share examples of your Java work?",
        answer:
          "My professional Java work is private to my employer, so I can describe my experience but not share code or internal details.",
      },
    ],
  },
];

export function getService(slug: string): Service | undefined {
  return services.find((service) => service.slug === slug);
}
