"use client";

import { useEffect, useRef } from "react";

const services = [
  {
    name: "Уход за лицом",
    description: "Глубокое очищение и омолаживающие процедуры, подобранные под ваш тип кожи. Выходите сияя.",
    duration: "60–90 мин",
    price: "от 3 500 ₽",
    icon: (
      <svg className="h-8 w-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1}>
        <circle cx="12" cy="8" r="5" />
        <path d="M3 21c0-4.97 4.03-9 9-9s9 4.03 9 9" />
      </svg>
    ),
  },
  {
    name: "Наращивание ресниц",
    description: "Объёмное, классическое или гибридное наращивание с хирургической точностью. Взгляд, который пленяет.",
    duration: "90–120 мин",
    price: "от 4 000 ₽",
    icon: (
      <svg className="h-8 w-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1}>
        <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7z" />
        <circle cx="12" cy="12" r="3" />
      </svg>
    ),
  },
  {
    name: "Маникюр и педикюр",
    description: "Гель, шеллак или нейл-арт — завершённые уходом за руками и ногами, который ощущается как ритуал.",
    duration: "60–90 мин",
    price: "от 2 500 ₽",
    icon: (
      <svg className="h-8 w-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1}>
        <path d="M7 11l5-5 5 5M7 17l5-5 5 5" />
      </svg>
    ),
  },
  {
    name: "Брови",
    description: "Архитектура, ламинирование и окрашивание. Идеально оформленные рамки для вашего лица.",
    duration: "45–60 мин",
    price: "от 2 000 ₽",
    icon: (
      <svg className="h-8 w-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1}>
        <path d="M2 8c4-4 8-4 10-2s6-2 10 2" />
        <path d="M2 14c4-4 8-4 10-2s6-2 10 2" />
      </svg>
    ),
  },
  {
    name: "Макияж",
    description: "Вечерний, свадебный или редакционный. Искусство, которое подчёркивает, не скрывая вашу индивидуальность.",
    duration: "60–90 мин",
    price: "от 5 000 ₽",
    icon: (
      <svg className="h-8 w-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1}>
        <path d="M12 2L2 22h20L12 2z" />
        <circle cx="12" cy="16" r="2" />
      </svg>
    ),
  },
  {
    name: "Загар",
    description: "Естественный, без разводов загар. Безопасный без УФ для солнечного сияния круглый год.",
    duration: "30–45 мин",
    price: "от 3 000 ₽",
    icon: (
      <svg className="h-8 w-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1}>
        <circle cx="12" cy="12" r="5" />
        <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" />
      </svg>
    ),
  },
];

export default function Services() {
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
      { threshold: 0.15, rootMargin: "0px 0px -60px 0px" }
    );

    const elements = sectionRef.current?.querySelectorAll("[data-reveal]");
    elements?.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="services" ref={sectionRef} className="relative py-24 lg:py-32">
      {/* Section divider */}
      <div className="absolute left-1/2 top-0 h-px w-1/2 -translate-x-1/2 bg-gradient-to-r from-transparent via-avenue-gold/30 to-transparent" />

      <div className="mx-auto max-w-7xl px-6 lg:px-16">
        {/* Section header */}
        <div className="mb-20 text-center" data-reveal>
          <span className="mb-4 inline-block font-body text-xs font-light tracking-[0.2em] uppercase text-avenue-gold">
            Наши услуги
          </span>
          <h2 className="mb-6 font-display text-4xl font-light tracking-tight text-avenue-cream md:text-5xl lg:text-6xl">
            Создано для вашего
            <br />
            <span className="italic text-avenue-gold">Преображения</span>
          </h2>
          <p className="mx-auto max-w-lg font-body text-base font-light leading-relaxed text-avenue-muted">
            Каждая процедура — ритуал. Каждая деталь — осознанна. Выберите свой опыт.
          </p>
        </div>

        {/* Service grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => (
            <div
              key={service.name}
              data-reveal
              className="group relative overflow-hidden border border-avenue-border bg-avenue-dark p-8 opacity-0 transition-all duration-500 hover:border-avenue-gold-muted/40 lg:p-10"
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              {/* Top gold line on hover */}
              <div className="absolute left-0 top-0 h-px w-full origin-left scale-x-0 bg-gradient-to-r from-transparent via-avenue-gold to-transparent transition-transform duration-700 group-hover:scale-x-100" />

              <div className="mb-6 text-avenue-gold/70 transition-colors duration-300 group-hover:text-avenue-gold">
                {service.icon}
              </div>

              <h3 className="mb-3 font-display text-2xl font-normal text-avenue-cream">
                {service.name}
              </h3>

              <p className="mb-6 font-body text-sm font-light leading-relaxed text-avenue-muted">
                {service.description}
              </p>

              <div className="flex items-center justify-between border-t border-avenue-border pt-6">
                <div className="flex flex-col gap-1">
                  <span className="font-body text-xs tracking-wide text-avenue-faded">
                    {service.duration}
                  </span>
                  <span className="font-display text-lg text-avenue-gold">
                    {service.price}
                  </span>
                </div>
                <a
                  href="#booking"
                  className="font-body text-xs font-medium tracking-[0.05em] uppercase text-avenue-gold opacity-100 md:opacity-0 transition-all duration-300 group-hover:opacity-100"
                >
                  Запись &rarr;
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
