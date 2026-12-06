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
  title: "Contract Development Services",
  description:
    "Contract software development from James Latten: React and Next.js, SaaS MVPs, AI integration, WordPress and WooCommerce, and Java Spring Boot.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <JsonLd data={breadcrumbs(["Services", "/services"])} />
      <Nav />
      <main id="main-content">
        <PageHero
          label="Services"
          title="Contract Development Services"
          intro="Independent contract work, remote from Ohio. Pick the closest match, or just tell me what you need."
        />
        <section className="bg-white py-16 md:py-24">
          <div className="max-w-screen-xl mx-auto px-6 md:px-12">
            <ServiceList />
          </div>
        </section>
        <Contact />
      </main>
      <Footer />
    </>
  );
}
