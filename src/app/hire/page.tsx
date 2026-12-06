import type { Metadata } from "next";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import Nav from "@/components/Nav";
import PageHero from "@/components/PageHero";
import ServiceList from "@/components/ServiceList";
import { breadcrumbs } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Hire a Contract Software Engineer",
  description:
    "Hire James Latten as an independent contract software engineer: full-stack TypeScript, React, Java, PHP, Python, and AWS. Remote from Ohio.",
  path: "/hire",
});

const engagements = [
  { title: "Fixed-scope project", text: "A defined build or feature, with scope agreed before work starts." },
  { title: "Ongoing contract", text: "Recurring development capacity for a team or product." },
  { title: "Maintenance and rescue", text: "Fixing, updating, and looking after an existing application." },
];

const steps = [
  "Send a short note about the work, your timeline, and your budget range.",
  "We talk it through and I ask what I need to scope it.",
  "You get a written scope and estimate to approve.",
  "I build in reviewable pieces, then hand over code and documentation.",
];

export default function HirePage() {
  const section = "py-16 md:py-24 border-b border-black/10";
  const title = "text-2xl md:text-4xl font-black tracking-tight mb-10";

  return (
    <>
      <JsonLd data={breadcrumbs(["Hire Me", "/hire"])} />
      <Nav />
      <main id="main-content">
        <PageHero
          label="Available for contract work"
          title="Hire a Contract Software Engineer"
          intro="Full-stack engineer with 3+ years building production web applications in banking and e-commerce, plus six live products of my own. Remote from Ohio."
        />

        <div className="bg-white">
          <div className="max-w-screen-xl mx-auto px-6 md:px-12">
            <section className={section}>
              <h2 className={title}>Ways to work together</h2>
              <div className="grid md:grid-cols-3 gap-8">
                {engagements.map((item) => (
                  <div key={item.title}>
                    <h3 className="font-bold mb-2">{item.title}</h3>
                    <p className="text-sm text-black/65 leading-relaxed">{item.text}</p>
                  </div>
                ))}
              </div>
            </section>

            <section className={section}>
              <h2 className={title}>How it goes</h2>
              <ol className="list-decimal pl-5 flex flex-col gap-3 text-[15px] text-black/70 max-w-2xl">
                {steps.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ol>
            </section>

            <section className={section}>
              <h2 className={title}>What I take on</h2>
              <ServiceList />
            </section>

            <section className="py-16">
              <a
                href="/james-latten-resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block text-xs tracking-widest uppercase px-8 py-4 border border-black/25 hover:border-black"
              >
                View resume (PDF)
              </a>
              <p className="text-xs text-black/50 mt-6">
                Contract work is independent and is not affiliated with or endorsed by my employer.
              </p>
            </section>
          </div>
        </div>
        <Contact />
      </main>
      <Footer />
    </>
  );
}
