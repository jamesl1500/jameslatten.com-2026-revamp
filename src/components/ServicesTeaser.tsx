import Link from "next/link";
import ServiceList from "@/components/ServiceList";

export default function ServicesTeaser() {
  return (
    <section id="services" className="bg-white py-24 md:py-36 border-b border-black/10">
      <div className="max-w-screen-xl mx-auto px-6 md:px-12">
        <p className="text-xs tracking-widest uppercase text-black/40 mb-6">Services</p>
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-black tracking-tight mb-10">
          Contract Work I Take On
        </h2>
        <ServiceList />
        <Link
          href="/hire"
          className="inline-block mt-10 text-xs tracking-widest uppercase px-8 py-4 bg-black text-white hover:bg-black/85 transition-colors"
        >
          How to hire me &rarr;
        </Link>
      </div>
    </section>
  );
}
