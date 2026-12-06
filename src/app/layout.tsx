import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import GoogleTagManager from "@/components/GoogleTagManager";
import { RSS_FEED, X_HANDLE } from "@/lib/seo";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  // Only load the three weights actually used in the codebase:
  // 400 = body text, 700 = font-bold, 900 = font-black
  weight: ["400", "700", "900"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  weight: ["400"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.jameslatten.com"),

  title: {
    default: "James Latten — Software Engineer | React, TypeScript, Next.js",
    template: "%s | James Latten",
  },

  description:
    "James Latten is a full-stack software engineer and independent contractor in Ohio building React, Next.js, Java, PHP, and AWS web applications.",

  authors: [{ name: "James Latten", url: "https://www.jameslatten.com" }],
  creator: "James Latten",
  publisher: "James Latten",

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },

  alternates: {
    // Advertise the blog feed site-wide so readers and crawlers can find it
    types: RSS_FEED,
  },

  openGraph: {
    title: "James Latten — Software Engineer | React, TypeScript, Next.js",
    description:
      "Full-stack software engineer building production web applications with TypeScript, React, Java, PHP, and AWS. Available for contract work.",
    url: "https://www.jameslatten.com",
    siteName: "James Latten",
    locale: "en_US",
    type: "profile",
    firstName: "James",
    lastName: "Latten",
    username: "jameslattenjr",
  },

  twitter: {
    card: "summary_large_image",
    site: X_HANDLE,
    creator: X_HANDLE,
    title: "James Latten — Software Engineer | React, TypeScript, Next.js",
    description:
      "Full-stack software engineer building production web applications with TypeScript, React, Java, PHP, and AWS. Available for contract work.",
  },

  category: "technology",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${geistSans.variable} ${geistMono.variable} antialiased`}
    >
      <body className="bg-white text-black overflow-x-hidden">
        {children}
        <Analytics />
        <GoogleTagManager />
      </body>
    </html>
  );
}
