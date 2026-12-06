import type { Metadata } from "next";
import Link from "next/link";
import Footer from "@/components/Footer";
import Nav from "@/components/Nav";

export const metadata: Metadata = {
  title: "Page Not Found",
};

export default function NotFound() {
  return (
    <>
      <Nav />
      <main id="main-content" className="max-w-screen-xl mx-auto px-6 md:px-12 pt-44 pb-32">
        <h1 className="text-4xl md:text-6xl font-black tracking-tight mb-8">Page not found</h1>
        <p className="text-black/65 mb-10">That page does not exist or has moved.</p>
        <Link href="/" className="underline underline-offset-4">
          Back to the home page
        </Link>
      </main>
      <Footer />
    </>
  );
}
