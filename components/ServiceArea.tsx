import Link from "next/link";

export default function ServiceArea() {
  return (
    <section className="border-t border-[#e5e2dc] bg-[#faf9f7] py-16 md:py-24">
      <div className="mx-auto max-w-3xl px-6">
        <p className="font-[family-name:var(--font-bebas)] text-xs tracking-[0.2em] text-[#4a6b5c]">
          SERVICE AREA
        </p>
        <h2 className="mt-4 font-[family-name:var(--font-bebas)] text-4xl leading-[1.1] text-[#2c2c2c] md:text-5xl">
          DFW + SURROUNDING
        </h2>
        <p className="mt-6 text-[#3d3d3d] leading-[1.8] md:text-lg">
          We serve the Dallas–Fort Worth metroplex and the surrounding communities. Not sure if we cover your area?{" "}
          <Link href="#contact" className="text-[#2d4a3e] underline decoration-[#2d4a3e]/50 underline-offset-4 hover:decoration-[#2d4a3e]">
            Reach out
          </Link>
          —we&apos;ll let you know.
        </p>
      </div>
    </section>
  );
}
