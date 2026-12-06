import { SITE_URL } from "@/lib/seo";

/** BreadcrumbList JSON-LD from [name, path] pairs; "Home" is added first */
export function breadcrumbs(...trail: [name: string, path: string][]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [["Home", ""], ...trail].map(([name, path], index) => ({
      "@type": "ListItem",
      position: index + 1,
      name,
      item: `${SITE_URL}${path}`,
    })),
  };
}
