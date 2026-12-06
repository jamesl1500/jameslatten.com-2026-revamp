import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import Nav from "@/components/Nav";
import PageHero from "@/components/PageHero";
import { getProject } from "@/lib/projects";
import { breadcrumbs } from "@/lib/schema";
import { pageMetadata, personRef, SITE_URL } from "@/lib/seo";
import { getService, services } from "@/lib/services";

type Props = {
  params: Promise<{ slug: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const service = getService((await params).slug);
  if (!service) return { title: "Service Not Found" };

  return pageMetadata({
    title: service.title,
    description: service.description,
    path: `/services/${service.slug}`,
  });
}

export default async function ServicePage({ params }: Props) {
  const service = getService((await params).slug);
  if (!service) notFound();

  const path = `/services/${service.slug}`;
  const proof = service.proof.flatMap((slug) => getProject(slug) ?? []);
  const heading = "text-xs tracking-widest uppercase text-black/50";
  const row = "grid md:grid-cols-[1fr_2fr] gap-6 md:gap-24 py-16 border-b border-black/10";

  return (
    <>
      <JsonLd data={breadcrumbs(["Services", "/services"], [service.name, path])} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: service.name,
          description: service.description,
          url: `${SITE_URL}${path}`,
          provider: personRef,
          areaServed: "US",
        }}
      />
      <Nav />
      <main id="main-content">
        <PageHero label={service.name} title={service.title} intro={service.intro} />

        <div className="bg-white">
          <div className="max-w-screen-xl mx-auto px-6 md:px-12">
            <section className={row}>
              <h2 className={heading}>What I can do</h2>
              <ul className="list-disc pl-5 flex flex-col gap-3 text-[15px] text-black/70 leading-relaxed">
                {service.deliverables.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>

            <section className={row}>
              <h2 className={heading}>Stack</h2>
              <p className="text-[15px] text-black/70">{service.stack.join(" · ")}</p>
            </section>

            {proof.length > 0 && (
              <section className={row}>
                <h2 className={heading}>Related work</h2>
                <ul className="flex flex-col gap-5">
                  {proof.map((project) => (
                    <li key={project.slug}>
                      <Link href={`/projects/${project.slug}`} className="font-bold underline underline-offset-4">
                        {project.title}
                      </Link>
                      <p className="text-sm text-black/60 mt-1">{project.tagline}</p>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            <section className={row}>
              <h2 className={heading}>Questions</h2>
              <div className="flex flex-col gap-8">
                {service.faqs.map((faq) => (
                  <div key={faq.question}>
                    <h3 className="font-bold mb-2">{faq.question}</h3>
                    <p className="text-[15px] text-black/70 leading-relaxed">{faq.answer}</p>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </div>
        <Contact />
      </main>
      <Footer />
    </>
  );
}
