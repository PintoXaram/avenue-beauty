"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";

export default function About() {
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
      { threshold: 0.1 }
    );
    const elements = sectionRef.current?.querySelectorAll("[data-reveal]");
    elements?.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="about" ref={sectionRef} className="relative py-24 lg:py-32">
      <div className="absolute left-1/2 top-0 h-px w-1/2 -translate-x-1/2 bg-gradient-to-r from-transparent via-avenue-gold/30 to-transparent" />

      <div className="mx-auto max-w-7xl px-6 lg:px-16">
        <div className="grid gap-16 lg:grid-cols-2 lg:items-center">
          {/* Left: Image */}
          <div className="relative" data-reveal>
            <div className="relative aspect-[3/4] overflow-hidden bg-avenue-elevated">
              <Image
                src="/images/studio-interior.jpg"
                alt="Avenue Beauty Studio Team"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
            {/* Decorative frame */}
            <div className="absolute -bottom-4 -right-4 h-full w-full border border-avenue-gold/20 -z-10" />
          </div>

          {/* Right: Content */}
          <div>
            <div data-reveal className="opacity-0">
              <span className="mb-4 inline-block font-body text-xs font-light tracking-[0.2em] uppercase text-avenue-gold">
                О нас
              </span>
              <h2 className="mb-8 font-display text-4xl font-light tracking-tight text-avenue-cream md:text-5xl">
                Красота — в
                <br />
                <span className="italic text-avenue-gold">деталях</span>
              </h2>
            </div>

            <div data-reveal className="opacity-0 space-y-6" style={{ animationDelay: "0.2s" }}>
              <p className="font-body text-base font-light leading-relaxed text-avenue-muted">
                Avenue родился из простой идеи: процедуры красоты заслуживают красивого пространства.
                Мы создали студию с нуля — каждая текстура, каждый свет, каждый ракурс —
                чтобы атмосфера преображала не меньше, чем сами процедуры.
              </p>
              <p className="font-body text-base font-light leading-relaxed text-avenue-muted">
                Наша команда специалистов привносит годы мастерства и точности в каждую запись.
                Без спешки, без компромиссов. Только преданные профессионалы, создающие результат,
                который вы увидите и почувствуете с первых минут.
              </p>
            </div>

            {/* Stats */}
            <div data-reveal className="mt-12 grid grid-cols-3 gap-8 border-t border-avenue-border pt-8 opacity-0" style={{ animationDelay: "0.4s" }}>
              <div>
                <span className="block font-display text-3xl text-avenue-gold">6+</span>
                <span className="font-body text-xs tracking-wide text-avenue-faded">Мастеров-экспертов</span>
              </div>
              <div>
                <span className="block font-display text-3xl text-avenue-gold">8</span>
                <span className="font-body text-xs tracking-wide text-avenue-faded">Премиальных услуг</span>
              </div>
              <div>
                <span className="block font-display text-3xl text-avenue-gold">1</span>
                <span className="font-body text-xs tracking-wide text-avenue-faded">Уникальная студия</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
