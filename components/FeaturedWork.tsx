import Image from "next/image";

const images = [
  {
    src: "/esco-before-after.png",
    alt: "Property cleanup before and after—debris removed, area cleared and refreshed",
    label: "YARD CLEANUP",
    span: "full",
    aspect: "aspect-[2/1]",
  },
  {
    src: "/esco-landscaping.png",
    alt: "Landscaping crew at work—mulching, garden beds, professional maintenance",
    label: "LANDSCAPING",
    span: "half",
    aspect: "aspect-[4/3]",
  },
  {
    src: "/esco-leaf-cleanup.png",
    alt: "Team leaf removal—professional crew with leaf blowers and rakes",
    label: "SEASONAL CLEANUP",
    span: "half",
    aspect: "aspect-[4/3]",
  },
];

export default function FeaturedWork() {
  return (
    <section id="work" className="border-t border-[#e5e2dc] bg-[#2c2c2c] py-16 md:py-24">
      <div className="mx-auto max-w-5xl px-6">
        <p className="font-[family-name:var(--font-bebas)] text-xs tracking-[0.2em] text-white/50">
          OUR WORK
        </p>
        <h2 className="mt-4 font-[family-name:var(--font-bebas)] text-4xl leading-[1.1] text-white md:text-5xl">
          BEFORE. AFTER.
        </h2>
        <div className="mt-10 grid gap-5 md:grid-cols-2 md:gap-6">
          <div className="md:col-span-2">
            <div
              className={`relative overflow-hidden rounded-sm ${images[0].aspect}`}
            >
              <Image
                src={images[0].src}
                alt={images[0].alt}
                fill
                className="object-cover object-center"
                sizes="(max-width: 768px) 100vw, 1200px"
              />
            </div>
            <p className="mt-4 font-[family-name:var(--font-bebas)] text-sm tracking-[0.2em] text-white/50">
              {images[0].label}
            </p>
          </div>
          {images.slice(1).map((img) => (
            <div key={img.label}>
              <div
                className={`relative overflow-hidden rounded-sm ${img.aspect}`}
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  className="object-cover object-center"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>
              <p className="mt-4 font-[family-name:var(--font-bebas)] text-sm tracking-[0.2em] text-white/50">
                {img.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
