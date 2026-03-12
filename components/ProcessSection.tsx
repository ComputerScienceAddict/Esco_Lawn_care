export default function ProcessSection() {
  return (
    <section id="process" className="border-t border-[#e5e2dc] bg-[#f5f3ef] py-16 md:py-24">
      <div className="mx-auto max-w-3xl px-6">
        <p className="font-[family-name:var(--font-bebas)] text-xs tracking-[0.2em] text-[#4a6b5c]">
          HOW IT WORKS
        </p>
        <h2 className="mt-4 font-[family-name:var(--font-bebas)] text-4xl leading-[1.1] text-[#2c2c2c] md:text-5xl">
          CALL. WE TALK. WE SHOW UP.
        </h2>
        <p className="mt-6 text-[#3d3d3d] leading-[1.8] md:text-lg">
          No forms. No hassle. Here&apos;s how it goes:
        </p>
        <div className="mt-8 space-y-5">
          <div className="flex gap-4">
            <span className="font-[family-name:var(--font-bebas)] text-xl text-[#2d4a3e]">01</span>
            <p className="text-[#3d3d3d] leading-[1.8]">Call or email. Tell us your address and what you need.</p>
          </div>
          <div className="flex gap-4">
            <span className="font-[family-name:var(--font-bebas)] text-xl text-[#2d4a3e]">02</span>
            <p className="text-[#3d3d3d] leading-[1.8]">We&apos;ll talk it through and give you a quote.</p>
          </div>
          <div className="flex gap-4">
            <span className="font-[family-name:var(--font-bebas)] text-xl text-[#2d4a3e]">03</span>
            <p className="text-[#3d3d3d] leading-[1.8]">We show up, do the work, and you&apos;re done.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
