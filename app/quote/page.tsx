import Link from "next/link";
import ServiceRequestForm from "@/components/ServiceRequestForm";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Get a Quote | Esco Lawn Care and More",
  description: "Request a free quote for lawn care, landscaping, and yard services. We serve the Dallas-Fort Worth area.",
};

export default function QuotePage() {
  return (
    <main className="min-h-screen">
      <section className="border-t border-[#1a3a2e] bg-[#2d4a3e] pt-28 pb-16 md:pt-36 md:pb-24">
        <div className="mx-auto max-w-2xl px-6">
          <Link
            href="/"
            className="font-[family-name:var(--font-bebas)] text-sm tracking-wide text-white/60 hover:text-white"
          >
            ← Back to home
          </Link>
          <p className="mt-8 font-[family-name:var(--font-bebas)] text-xs tracking-[0.2em] text-white/50">
            REQUEST SERVICE
          </p>
          <h1 className="mt-4 font-[family-name:var(--font-bebas)] text-4xl leading-[1.1] text-white md:text-5xl">
            ESCO LAWN CARE & MORE – SERVICE REQUEST
          </h1>
          <p className="mt-6 text-white/70 leading-[1.8]">
            Welcome to Esco Lawn Care & More! Fill out this form so we can understand your lawn care needs. Provide your contact information and select the services you&apos;re interested in.
          </p>
          <div className="mt-10">
            <ServiceRequestForm />
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}
