"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";

const studioFeatures = [
  { label: "Дизайнерский интерьер", detail: "Каждый уголок создан для спокойствия и роскоши" },
  { label: "Приватные кабинеты", detail: "Ваше пространство, ваш опыт, без помех" },
  { label: "Премиальная косметика", detail: "Только лучшие бренды прикасаются к вашей коже" },
  { label: "Атмосфера уюта", detail: "Свет, аромат и звук — всё продумано" },
];

export default function Studio() {
  const sectionRef = useRef<HTMLDivElement>(null);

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
      { threshold: 0.1, rootMargin: "0px 0px -60px 0px" }
    );
    const elements = sectionRef.current?.querySelectorAll("[data-reveal]");
    elements?.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="studio" ref={sectionRef} className="relative py-24 lg:py-32">
      <div className="absolute left-1/2 top-0 h-px w-1/2 -translate-x-1/2 bg-gradient-to-r from-transparent via-avenue-gold/30 to-transparent" />

      <div className="mx-auto max-w-7xl px-6 lg:px-16">
        {/* Header */}
        <div className="mb-16 text-center" data-reveal>
          <span className="mb-4 inline-block font-body text-xs font-light tracking-[0.2em] uppercase text-avenue-gold">
            Пространство
          </span>
          <h2 className="mb-6 font-display text-4xl font-light tracking-tight text-avenue-cream md:text-5xl lg:text-6xl">
            Атмосфера,
            <br />
            <span className="italic text-avenue-gold">которую стоит прочувствовать</span>
          </h2>
        </div>

        {/* Main studio showcase */}
        <div className="mb-12 grid gap-4 lg:grid-cols-3 lg:gap-6" data-reveal>
          {/* Large hero image */}
          <div className="group relative aspect-[16/10] overflow-hidden bg-avenue-dark lg:col-span-2 lg:aspect-auto lg:row-span-2">
            <Image
              src="/images/studio-interior.jpg"
              alt="Avenue Beauty Studio Interior"
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
              sizes="(max-width: 1024px) 100vw, 66vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#2C3318]/70 via-[#2C3318]/20 to-transparent z-10" />
            <div className="absolute bottom-6 left-6 z-20">
              <span className="font-accent text-lg tracking-[0.1em] text-white/90">Ресепшн и лаунж</span>
            </div>
          </div>

          {/* Smaller images */}
          <div className="group relative aspect-[4/3] overflow-hidden bg-avenue-dark">
            <Image
              src="/images/facial-treatment.jpg"
              alt="Treatment Room"
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
              sizes="(max-width: 1024px) 100vw, 33vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#2C3318]/50 to-transparent z-10" />
          </div>

          <div className="group relative aspect-[4/3] overflow-hidden bg-avenue-dark">
            <Image
              src="/images/nail-art.jpg"
              alt="Detail & Products"
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
              sizes="(max-width: 1024px) 100vw, 33vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#2C3318]/50 to-transparent z-10" />
          </div>
        </div>

        {/* Features */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4" data-reveal>
          {studioFeatures.map((feature, i) => (
            <div
              key={feature.label}
              className="border-t border-avenue-border pt-6 opacity-0"
              data-reveal
              style={{ animationDelay: `${i * 0.15}s` }}
            >
              <h4 className="mb-2 font-display text-xl text-avenue-cream">{feature.label}</h4>
              <p className="font-body text-sm font-light text-avenue-muted">{feature.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
