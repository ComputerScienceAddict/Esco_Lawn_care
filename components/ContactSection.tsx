import Link from "next/link";

export default function ContactSection() {
  return (
    <section id="contact" className="border-t border-[#1a3a2e] bg-[#2d4a3e] py-16 md:py-24">
      <div className="mx-auto max-w-3xl px-6">
        <p className="font-[family-name:var(--font-bebas)] text-xs tracking-[0.2em] text-white/50">
          CONTACT
        </p>
        <h2 className="mt-4 font-[family-name:var(--font-bebas)] text-4xl leading-[1.1] text-white md:text-5xl">
          GALLAGHER ESCOBEDO
        </h2>
        <p className="mt-2 font-[family-name:var(--font-bebas)] text-base tracking-[0.1em] text-white/60">
          ESCO LAWN CARE AND MORE
        </p>
        <p className="mt-6 text-white/70 leading-[1.8]">
          Call or email for a quote. We respond quickly.
        </p>
        <div className="mt-8 flex flex-col gap-4">
          <a
            href="tel:469-919-2519"
            className="font-[family-name:var(--font-bebas)] text-2xl text-white transition-opacity hover:opacity-90 md:text-3xl"
          >
            469-919-2519
          </a>
          <a
            href="mailto:esco.lawncare2026@gmail.com"
            className="text-white/90 underline decoration-white/40 underline-offset-4 transition-all hover:text-white hover:decoration-white break-all"
          >
            esco.lawncare2026@gmail.com
          </a>
        </div>
        <Link
          href="/quote"
          className="mt-10 inline-block rounded bg-white px-8 py-4 font-[family-name:var(--font-bebas)] text-lg tracking-wide text-[#2d4a3e] transition-opacity hover:opacity-90"
        >
          GET A QUOTE
        </Link>
      </div>
    </section>
  );
}
