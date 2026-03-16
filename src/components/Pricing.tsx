"use client";

import { useEffect, useRef } from "react";

const pricingCategories = [
  {
    category: "Уход за лицом",
    items: [
      { name: "Базовое очищение", duration: "60 мин", price: "3 500 ₽" },
      { name: "Гидра-сияние", duration: "75 мин", price: "5 000 ₽" },
      { name: "Анти-эйдж терапия", duration: "90 мин", price: "7 500 ₽" },
      { name: "Премиум-ритуал", duration: "120 мин", price: "10 000 ₽" },
    ],
  },
  {
    category: "Наращивание ресниц",
    items: [
      { name: "Классическое", duration: "90 мин", price: "4 000 ₽" },
      { name: "2D объём", duration: "120 мин", price: "5 500 ₽" },
      { name: "3D объём", duration: "120 мин", price: "7 000 ₽" },
      { name: "Мега-объём", duration: "150 мин", price: "8 500 ₽" },
      { name: "Коррекция", duration: "60 мин", price: "2 500 ₽" },
      { name: "Снятие", duration: "30 мин", price: "1 000 ₽" },
    ],
  },
  {
    category: "Маникюр и педикюр",
    items: [
      { name: "Маникюр без покрытия", duration: "40 мин", price: "1 500 ₽" },
      { name: "Маникюр + гель-лак", duration: "60 мин", price: "2 500 ₽" },
      { name: "Нейл-арт (за ноготь)", duration: "—", price: "от 200 ₽" },
      { name: "Педикюр без покрытия", duration: "50 мин", price: "2 000 ₽" },
      { name: "Педикюр + гель-лак", duration: "70 мин", price: "3 000 ₽" },
      { name: "Комплекс маникюр + педикюр", duration: "120 мин", price: "5 000 ₽" },
    ],
  },
  {
    category: "Брови",
    items: [
      { name: "Архитектура бровей", duration: "45 мин", price: "2 000 ₽" },
      { name: "Ламинирование", duration: "60 мин", price: "3 000 ₽" },
      { name: "Окрашивание хной", duration: "45 мин", price: "2 500 ₽" },
      { name: "Комплекс: архитектура + ламинирование", duration: "75 мин", price: "4 500 ₽" },
    ],
  },
  {
    category: "Макияж",
    items: [
      { name: "Дневной", duration: "45 мин", price: "3 000 ₽" },
      { name: "Вечерний", duration: "60 мин", price: "5 000 ₽" },
      { name: "Свадебный", duration: "90 мин", price: "8 000 ₽" },
      { name: "Свадебный + репетиция", duration: "—", price: "12 000 ₽" },
    ],
  },
  {
    category: "Загар",
    items: [
      { name: "Мгновенный загар", duration: "30 мин", price: "3 000 ₽" },
      { name: "Премиум-загар", duration: "45 мин", price: "4 500 ₽" },
      { name: "Абонемент (5 сеансов)", duration: "—", price: "12 000 ₽" },
    ],
  },
];

export default function Pricing() {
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
    <section id="pricing" ref={sectionRef} className="relative py-24 lg:py-32">
      <div className="absolute left-1/2 top-0 h-px w-1/2 -translate-x-1/2 bg-gradient-to-r from-transparent via-avenue-gold/30 to-transparent" />

      <div className="mx-auto max-w-7xl px-6 lg:px-16">
        {/* Header */}
        <div className="mb-20 text-center" data-reveal>
          <span className="mb-4 inline-block font-body text-xs font-light tracking-[0.2em] uppercase text-avenue-gold">
            Прайс-лист
          </span>
          <h2 className="mb-6 font-display text-4xl font-light tracking-tight text-avenue-cream md:text-5xl lg:text-6xl">
            Прозрачные
            <br />
            <span className="italic text-avenue-gold">цены</span>
          </h2>
          <p className="mx-auto max-w-lg font-body text-base font-light leading-relaxed text-avenue-muted">
            Никаких скрытых доплат. Только честные цены за безупречное качество.
          </p>
        </div>

        {/* Pricing grid */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {pricingCategories.map((cat, ci) => (
            <div
              key={cat.category}
              data-reveal
              className="border border-avenue-border bg-avenue-dark p-6 opacity-0 transition-all duration-500 hover:border-avenue-gold-muted/40 lg:p-8"
              style={{ animationDelay: `${ci * 0.1}s` }}
            >
              <h3 className="mb-6 font-display text-2xl text-avenue-cream">
                {cat.category}
              </h3>

              <div className="space-y-0">
                {cat.items.map((item, ii) => (
                  <div
                    key={ii}
                    className="flex items-center justify-between border-b border-avenue-border/50 py-4 last:border-b-0"
                  >
                    <div className="flex-1">
                      <span className="block font-body text-sm text-avenue-cream">
                        {item.name}
                      </span>
                      <span className="block font-body text-xs text-avenue-faded">
                        {item.duration}
                      </span>
                    </div>
                    <span className="ml-4 font-display text-base text-avenue-gold">
                      {item.price}
                    </span>
                  </div>
                ))}
              </div>

              <a
                href="#booking"
                className="mt-6 block text-center font-body text-xs font-medium tracking-[0.05em] uppercase text-avenue-gold transition-colors hover:text-avenue-cream"
              >
                Записаться &rarr;
              </a>
            </div>
          ))}
        </div>

        {/* Note */}
        <p
          className="mt-12 text-center font-body text-xs text-avenue-faded opacity-0"
          data-reveal
        >
          Цены актуальны на 2026 год. Для уточнения стоимости свяжитесь с нами по телефону.
        </p>
      </div>
    </section>
  );
}
