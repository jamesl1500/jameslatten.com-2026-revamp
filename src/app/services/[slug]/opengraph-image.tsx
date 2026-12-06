import { ogCard, ogSize } from "@/lib/og-card";
import { getService, services } from "@/lib/services";

export const alt = "Contract Service — James Latten";
export const size = ogSize;
export const contentType = "image/png";

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const service = getService((await params).slug);

  return ogCard({
    label: "Services — James Latten",
    title: service?.name ?? "Contract Development",
    footer: service?.stack.slice(0, 5).join("  ·  "),
  });
}
