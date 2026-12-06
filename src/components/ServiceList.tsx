import Link from "next/link";
import { services } from "@/lib/services";

export default function ServiceList() {
  return (
    <ul>
      {services.map((service, index) => (
        <li key={service.slug} className="border-b border-black/10 last:border-b-0">
          <Link
            href={`/services/${service.slug}`}
            className="group grid grid-cols-[2.5rem_1fr] gap-6 md:gap-10 py-10 hover:bg-black/[0.02] transition-colors"
          >
            <span className="text-xs tracking-widest text-black/40 font-mono pt-1.5">
              {String(index + 1).padStart(2, "0")}
            </span>
            <span>
              <span className="block text-xl md:text-2xl font-bold tracking-tight group-hover:opacity-60 transition-opacity">
                {service.name}&nbsp;&rarr;
              </span>
              <span className="block text-sm text-black/60 mt-2 leading-relaxed max-w-2xl">
                {service.description}
              </span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
