import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-[#1a3a2e] bg-[#1f3530] py-8 md:py-10">
      <div className="mx-auto flex max-w-3xl flex-col items-center justify-between gap-5 px-6 text-center md:flex-row md:text-left">
        <p className="font-[family-name:var(--font-bebas)] text-base tracking-wide text-white">
          ESCO LAWN CARE
        </p>
        <nav className="flex gap-6">
          <Link href="#about" className="font-[family-name:var(--font-bebas)] text-sm tracking-wide text-white/50 hover:text-white">
            ABOUT
          </Link>
          <Link href="#services" className="font-[family-name:var(--font-bebas)] text-sm tracking-wide text-white/50 hover:text-white">
            SERVICES
          </Link>
          <Link href="#contact" className="font-[family-name:var(--font-bebas)] text-sm tracking-wide text-white/50 hover:text-white">
            CONTACT
          </Link>
          <Link href="/quote" className="font-[family-name:var(--font-bebas)] text-sm tracking-wide text-white/50 hover:text-white">
            GET A QUOTE
          </Link>
        </nav>
        <p className="font-[family-name:var(--font-bebas)] text-xs tracking-wide text-white/30">
          © {new Date().getFullYear()}
        </p>
      </div>
    </footer>
  );
}
