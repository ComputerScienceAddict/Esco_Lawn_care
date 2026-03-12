"use client";

import {
  ScrollVelocityContainer,
  ScrollVelocityRow,
} from "@/registry/magicui/scroll-based-velocity";

export default function ScrollVelocitySection() {
  return (
    <section className="relative flex w-full flex-col items-center justify-center overflow-hidden border-y border-[#e5e2dc] bg-[#f5f3ef] py-8 md:py-12">
      <ScrollVelocityContainer className="font-[family-name:var(--font-bebas)] text-3xl font-normal tracking-wide text-[#2d4a3e] md:text-5xl lg:text-6xl">
        <ScrollVelocityRow baseVelocity={5} direction={1} scrollReactivity={false}>
          <span className="mx-8">CLEAN LAWNS</span>
          <span className="text-[#4a6b5c]">✦</span>
          <span className="mx-8">SHARP EDGES</span>
          <span className="text-[#4a6b5c]">✦</span>
          <span className="mx-8">ESCO LAWN CARE</span>
          <span className="text-[#4a6b5c]">✦</span>
        </ScrollVelocityRow>
        <ScrollVelocityRow baseVelocity={5} direction={-1} scrollReactivity={false}>
          <span className="mx-8">LANDSCAPING</span>
          <span className="text-[#4a6b5c]">✦</span>
          <span className="mx-8">469-919-2519</span>
          <span className="text-[#4a6b5c]">✦</span>
          <span className="mx-8">YARD CLEANUP</span>
          <span className="text-[#4a6b5c]">✦</span>
        </ScrollVelocityRow>
      </ScrollVelocityContainer>
      <div className="pointer-events-none absolute inset-y-0 left-0 w-1/4 bg-gradient-to-r from-[#f5f3ef]" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-1/4 bg-gradient-to-l from-[#f5f3ef]" />
    </section>
  );
}
