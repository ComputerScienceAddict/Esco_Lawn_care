import { TextAnimate } from "@/registry/magicui/text-animate";

const services = [
  { text: "MOWING", color: "text-[#2c2c2c]" },
  { text: "EDGING", color: "text-[#2c2c2c]" },
  { text: "CLEANUP", color: "text-[#2c2c2c]" },
  { text: "LANDSCAPING", color: "text-[#2d4a3e]" },
  { text: "SEASONAL CARE", color: "text-[#2d4a3e]" },
];

export default function ServicesSection() {
  return (
    <section id="services" className="border-t border-[#e5e2dc] bg-[#faf9f7] py-16 md:py-24">
      <div className="mx-auto max-w-3xl px-6">
        <p className="font-[family-name:var(--font-bebas)] text-xs tracking-[0.2em] text-[#4a6b5c]">
          SERVICES
        </p>
        <h2 className="mt-4 font-[family-name:var(--font-bebas)] text-4xl leading-[1.15] text-[#2c2c2c] md:text-5xl">
          {services.map((service, i) => (
            <span key={service.text} className="block">
              <TextAnimate
                animation="blurInUp"
                by="text"
                as="span"
                delay={i * 0.08}
                once
                className={`block ${service.color}`}
              >
                {service.text}
              </TextAnimate>
            </span>
          ))}
        </h2>
      </div>
    </section>
  );
}
