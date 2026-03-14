"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useEffect } from "react";

const navLinks: { href: string; label: string; isButton?: boolean }[] = [
  { href: "#about", label: "About" },
  { href: "#services", label: "Services" },
  { href: "#work", label: "Work" },
  { href: "#why-us", label: "Why Us" },
  { href: "#process", label: "Process" },
  { href: "#contact", label: "Contact" },
  { href: "/quote", label: "Get a Quote", isButton: true },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "border-b border-[#e5e2dc]/50 bg-[#faf9f7]/90 backdrop-blur-md"
          : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4 md:px-10">
        <Link href="/" className="transition-transform hover:scale-[1.02]">
          <Image
            src="/esco-logo.png"
            alt="Esco Lawn Care and More"
            width={180}
            height={48}
            className="h-9 w-auto md:h-11"
            priority
          />
        </Link>

        <ul className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className={
                  link.isButton
                    ? `rounded bg-white px-4 py-2 font-[family-name:var(--font-bebas)] text-sm tracking-[0.15em] text-[#2d4a3e] transition-opacity hover:opacity-90`
                    : `font-[family-name:var(--font-bebas)] text-sm tracking-[0.15em] transition-colors ${
                        isScrolled
                          ? "text-[#2c2c2c] hover:text-[#2d4a3e]"
                          : "text-white hover:text-white/80"
                      }`
                }
              >
                {link.label.toUpperCase()}
              </Link>
            </li>
          ))}
        </ul>

        <div className="hidden md:block">
          <a
            href="tel:469-919-2519"
            className={`font-[family-name:var(--font-bebas)] text-sm tracking-[0.2em] transition-colors ${
              isScrolled
                ? "text-[#2d4a3e] hover:text-[#3d5f50]"
                : "text-white hover:text-white/80"
            }`}
          >
            469-919-2519
          </a>
        </div>

        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className="flex h-10 w-10 items-center justify-center md:hidden"
          aria-label="Toggle menu"
          aria-expanded={isOpen}
        >
          <span className="flex flex-col gap-1.5">
            <span
              className={`h-0.5 w-5 transition-all ${
                isScrolled ? "bg-[#2c2c2c]" : "bg-white"
              } ${isOpen ? "translate-y-2 rotate-45" : ""}`}
            />
            <span
              className={`h-0.5 w-5 transition-all ${
                isScrolled ? "bg-[#2c2c2c]" : "bg-white"
              } ${isOpen ? "opacity-0 scale-0" : ""}`}
            />
            <span
              className={`h-0.5 w-5 transition-all ${
                isScrolled ? "bg-[#2c2c2c]" : "bg-white"
              } ${isOpen ? "-translate-y-2 -rotate-45" : ""}`}
            />
          </span>
        </button>
      </nav>

      <div
        className={`overflow-hidden transition-all duration-300 md:hidden ${
          isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <nav className="border-t border-[#e5e2dc] bg-[#faf9f7] px-6 py-6">
          <ul className="space-y-1">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className={
                    link.isButton
                      ? "mt-4 block rounded bg-[#2d4a3e] px-4 py-3 text-center font-[family-name:var(--font-bebas)] text-lg tracking-widest text-white"
                      : "block py-3 font-[family-name:var(--font-bebas)] text-lg tracking-widest text-[#2c2c2c] hover:text-[#2d4a3e]"
                  }
                >
                  {link.label.toUpperCase()}
                </Link>
              </li>
            ))}
          </ul>
          <a
            href="tel:469-919-2519"
            onClick={() => setIsOpen(false)}
            className="mt-4 block py-2 font-[family-name:var(--font-bebas)] text-xl tracking-wide text-[#2d4a3e]"
          >
            469-919-2519
          </a>
        </nav>
      </div>
    </header>
  );
}
