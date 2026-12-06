import { ogCard, ogSize } from "@/lib/og-card";

export const alt = "Contract Development Services — James Latten";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return ogCard({
    label: "Services — James Latten",
    title: "Contract Development Services",
    subtitle: "React, Next.js, SaaS, AI integration, WordPress, and Java.",
  });
}
