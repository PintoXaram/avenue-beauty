"use client";

import { useState, useEffect } from "react";

const navLinks = [
  { label: "Услуги", href: "#services" },
  { label: "Студия", href: "#studio" },
  { label: "Галерея", href: "#gallery" },
  { label: "О нас", href: "#about" },
  { label: "Контакты", href: "#contact" },
];

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-avenue-black/95 backdrop-blur-xl border-b border-avenue-border py-4"
          : "bg-transparent py-6"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 lg:px-16">
        {/* Logo */}
        <a href="#" className={`font-accent text-2xl tracking-[0.15em] uppercase transition-colors duration-500 ${
          scrolled ? "text-avenue-cream" : "text-white"
        }`}>
          Avenue
        </a>

        {/* Desktop Nav */}
        <div className="hidden items-center gap-10 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className={`group relative font-body text-sm font-light tracking-[0.05em] uppercase transition-colors duration-500 ${
                scrolled
                  ? "text-avenue-cream/80 hover:text-avenue-gold"
                  : "text-white/80 hover:text-white"
              }`}
            >
              {link.label}
              <span className={`absolute -bottom-1 left-0 h-px w-0 transition-all duration-400 group-hover:w-full ${
                scrolled ? "bg-avenue-gold" : "bg-white"
              }`} />
            </a>
          ))}
          <a
            href="#booking"
            className={`border px-7 py-2.5 font-body text-sm font-medium tracking-[0.05em] uppercase transition-all duration-500 ${
              scrolled
                ? "border-avenue-gold text-avenue-gold hover:bg-avenue-gold hover:text-avenue-black"
                : "border-white/60 text-white hover:bg-white/20"
            }`}
          >
            Записаться
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="flex flex-col gap-1.5 md:hidden"
          aria-label="Toggle menu"
        >
          <span
            className={`h-px w-6 transition-all duration-300 ${
              scrolled ? "bg-avenue-cream" : "bg-white"
            } ${mobileOpen ? "translate-y-[3.5px] rotate-45" : ""}`}
          />
          <span
            className={`h-px w-6 transition-all duration-300 ${
              scrolled ? "bg-avenue-cream" : "bg-white"
            } ${mobileOpen ? "-translate-y-[3.5px] -rotate-45" : ""}`}
          />
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`absolute left-0 right-0 top-full bg-avenue-black/98 backdrop-blur-xl transition-all duration-500 md:hidden ${
          mobileOpen
            ? "pointer-events-auto max-h-screen border-b border-avenue-border opacity-100"
            : "pointer-events-none max-h-0 opacity-0"
        } overflow-hidden`}
      >
        <div className="flex flex-col gap-1 px-6 py-6">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="block py-3 font-body text-base tracking-[0.05em] uppercase text-avenue-cream/80 transition-colors active:text-avenue-gold"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#booking"
            onClick={() => setMobileOpen(false)}
            className="mt-4 border border-avenue-gold bg-avenue-gold px-7 py-4 text-center font-body text-sm font-medium tracking-[0.05em] uppercase text-avenue-black transition-all duration-300 active:bg-avenue-gold-light"
          >
            Записаться
          </a>
        </div>
      </div>
    </nav>
  );
}
