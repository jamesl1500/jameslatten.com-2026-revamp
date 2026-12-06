import { ogCard, ogSize } from "@/lib/og-card";

export const alt = "Hire James Latten — Contract Software Engineer";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return ogCard({
    label: "Available for contract work",
    title: "Hire a Contract Software Engineer",
    subtitle: "TypeScript, React, Java, PHP, Python, and AWS. Remote from Ohio.",
  });
}
