import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative min-h-[85vh] md:min-h-screen">
      <div className="absolute inset-0 z-0">
        <Image
          src="/esco-worker.png"
          alt="Esco Lawn Care professional at work"
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/30 to-transparent"
          aria-hidden
        />
      </div>

      <div className="relative z-10 mx-auto flex min-h-[85vh] max-w-3xl flex-col justify-end px-6 pb-16 md:min-h-screen md:justify-center md:pb-20">
        <p className="font-[family-name:var(--font-bebas)] text-xs tracking-[0.2em] text-white/60">
          ESCO LAWN CARE AND MORE
        </p>
        <h1 className="mt-3 font-[family-name:var(--font-bebas)] text-5xl leading-[1] text-white md:text-7xl">
          CLEAN LAWNS.
          <br />
          <span className="text-[#b8c9b5]">SHARP EDGES.</span>
        </h1>

        <p className="mt-6 font-[family-name:var(--font-bebas)] text-lg tracking-[0.05em] text-white/80 md:text-xl">
          LAWN CARE AND LANDSCAPING DONE RIGHT.
        </p>

        <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-6">
          <Link
            href="/quote"
            className="inline-block rounded bg-white px-8 py-4 font-[family-name:var(--font-bebas)] text-lg tracking-wide text-[#2d4a3e] transition-opacity hover:opacity-90"
          >
            GET A QUOTE
          </Link>
          <a
            href="tel:469-919-2519"
            className="font-[family-name:var(--font-bebas)] text-2xl text-white transition-opacity hover:opacity-90 md:text-3xl"
          >
            469-919-2519
          </a>
          <a
            href="mailto:esco.lawncare2026@gmail.com"
            className="text-white/80 underline decoration-white/40 underline-offset-4 transition-all hover:text-white hover:decoration-white"
          >
            esco.lawncare2026@gmail.com
          </a>
        </div>
      </div>
    </section>
  );
}
