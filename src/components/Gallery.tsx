"use client";

import { useEffect, useRef, useState } from "react";

const categories = ["All", "Facials", "Lashes", "Nails", "Brows", "Makeup"];

const galleryItems = [
  { id: 1, category: "Facials", label: "Hydra Glow Facial" },
  { id: 2, category: "Lashes", label: "Volume Set" },
  { id: 3, category: "Nails", label: "Gel Art Design" },
  { id: 4, category: "Brows", label: "Brow Lamination" },
  { id: 5, category: "Makeup", label: "Evening Glam" },
  { id: 6, category: "Facials", label: "Anti-Aging Treatment" },
  { id: 7, category: "Nails", label: "French Manicure" },
  { id: 8, category: "Lashes", label: "Classic Natural Set" },
];

export default function Gallery() {
  const [active, setActive] = useState("All");
  const sectionRef = useRef<HTMLDivElement>(null);

  const filtered = active === "All" ? galleryItems : galleryItems.filter((item) => item.category === active);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("animate-fade-up");
            entry.target.classList.remove("opacity-0");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    const elements = sectionRef.current?.querySelectorAll("[data-reveal]");
    elements?.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="gallery" ref={sectionRef} className="relative py-24 lg:py-32">
      <div className="absolute left-1/2 top-0 h-px w-1/2 -translate-x-1/2 bg-gradient-to-r from-transparent via-avenue-gold/30 to-transparent" />

      <div className="mx-auto max-w-7xl px-6 lg:px-16">
        {/* Header */}
        <div className="mb-16 text-center" data-reveal>
          <span className="mb-4 inline-block font-body text-xs font-light tracking-[0.2em] uppercase text-avenue-gold">
            Portfolio
          </span>
          <h2 className="mb-6 font-display text-4xl font-light tracking-tight text-avenue-cream md:text-5xl lg:text-6xl">
            The Work
            <br />
            <span className="italic text-avenue-gold">Speaks for Itself</span>
          </h2>
        </div>

        {/* Category filter */}
        <div className="mb-12 flex flex-wrap justify-center gap-3" data-reveal>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={`px-5 py-2 font-body text-xs tracking-[0.05em] uppercase transition-all duration-300 ${
                active === cat
                  ? "border border-avenue-gold bg-avenue-gold/10 text-avenue-gold"
                  : "border border-avenue-border text-avenue-muted hover:border-avenue-gold/40 hover:text-avenue-cream"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Gallery grid */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {filtered.map((item, i) => (
            <div
              key={item.id}
              className="group relative aspect-[3/4] overflow-hidden bg-avenue-dark transition-all duration-500"
              style={{ animationDelay: `${i * 0.08}s` }}
            >
              {/* Placeholder for actual work photos */}
              <div className="absolute inset-0 bg-avenue-elevated flex items-center justify-center transition-transform duration-700 group-hover:scale-105">
                <div className="text-center">
                  <div className="mb-3 h-12 w-12 mx-auto rounded-full border border-avenue-gold/20 flex items-center justify-center">
                    <svg className="h-5 w-5 text-avenue-gold/40" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
                      <path d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <p className="font-body text-[10px] tracking-[0.1em] uppercase text-avenue-faded">
                    {item.category}
                  </p>
                </div>
              </div>

              {/* Hover overlay */}
              <div className="absolute inset-0 z-10 flex flex-col items-center justify-end bg-gradient-to-t from-avenue-black/90 via-avenue-black/40 to-transparent p-6 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                <span className="mb-1 font-body text-[10px] tracking-[0.15em] uppercase text-avenue-gold">
                  {item.category}
                </span>
                <span className="font-display text-xl text-avenue-cream">{item.label}</span>
                <div className="mt-4 h-px w-12 bg-avenue-gold/50" />
              </div>

              {/* Border glow on hover */}
              <div className="absolute inset-0 z-20 border border-transparent transition-all duration-500 group-hover:border-avenue-gold/30" />
            </div>
          ))}
        </div>

        {/* Instagram CTA */}
        <div className="mt-16 text-center" data-reveal>
          <p className="mb-4 font-body text-sm font-light text-avenue-muted">
            See more of our work on Instagram
          </p>
          <a
            href="https://instagram.com/avenue"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-3 border border-avenue-border px-8 py-3 font-body text-sm tracking-[0.05em] uppercase text-avenue-cream transition-all duration-300 hover:border-avenue-gold/50 hover:text-avenue-gold"
          >
            <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
            </svg>
            Follow @avenue
          </a>
        </div>
      </div>
    </section>
  );
}
