"use client";

import { useEffect, useRef, useState } from "react";

const testimonials = [
  {
    name: "Виктория М.",
    service: "Уход за лицом",
    text: "Невероятная атмосфера и профессионализм на высшем уровне. После процедуры кожа просто светится — подруги сразу заметили разницу. Теперь только Avenue!",
    rating: 5,
  },
  {
    name: "Алина К.",
    service: "Наращивание ресниц",
    text: "Елена — настоящий мастер своего дела. Ресницы выглядят невероятно натурально и при этом так выразительно. Ношу уже третью неделю — идеальное состояние.",
    rating: 5,
  },
  {
    name: "Дарья С.",
    service: "Маникюр",
    text: "Мария делает настоящее произведение искусства на ногтях. Аккуратно, стильно и держится больше трёх недель. Студия потрясающая — хочется возвращаться снова и снова.",
    rating: 5,
  },
  {
    name: "Екатерина П.",
    service: "Брови",
    text: "Ламинирование бровей здесь — это отдельный уровень. Форма идеальная, а сам процесс — настоящий ритуал расслабления. Рекомендую всем!",
    rating: 5,
  },
  {
    name: "Оксана Р.",
    service: "Макияж",
    text: "Делала свадебный макияж в Avenue — это было лучшее решение. Анна поняла мой стиль с полуслова и создала образ, который я буду помнить всегда.",
    rating: 5,
  },
  {
    name: "Наталья Б.",
    service: "Загар",
    text: "Естественный, ровный загар без единого разводика. Девочки, это магия! Ещё и атмосфера такая расслабляющая — как маленький отпуск.",
    rating: 5,
  },
];

export default function Testimonials() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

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

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    const onScroll = () => {
      const cardWidth = el.scrollWidth / testimonials.length;
      const idx = Math.round(el.scrollLeft / cardWidth);
      setActiveIndex(Math.min(idx, testimonials.length - 1));
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => el.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section ref={sectionRef} className="relative py-24 lg:py-32">
      <div className="absolute left-1/2 top-0 h-px w-1/2 -translate-x-1/2 bg-gradient-to-r from-transparent via-avenue-gold/30 to-transparent" />

      <div className="mx-auto max-w-7xl px-6 lg:px-16">
        <div className="mb-16 text-center" data-reveal>
          <span className="mb-4 inline-block font-body text-xs font-light tracking-[0.2em] uppercase text-avenue-gold">
            Отзывы
          </span>
          <h2 className="mb-6 font-display text-4xl font-light tracking-tight text-avenue-cream md:text-5xl lg:text-6xl">
            Что говорят
            <br />
            <span className="italic text-avenue-gold">наши клиенты</span>
          </h2>
        </div>
      </div>

      {/* Scrollable testimonials */}
      <div
        ref={scrollRef}
        className="flex gap-6 overflow-x-auto px-6 pb-4 lg:px-16 scrollbar-hide"
        style={{
          scrollSnapType: "x mandatory",
          WebkitOverflowScrolling: "touch",
          scrollbarWidth: "none",
          msOverflowStyle: "none",
        }}
      >
        {testimonials.map((t, i) => (
          <div
            key={i}
            className="flex-shrink-0 border border-avenue-border bg-avenue-dark p-8 transition-all duration-500 hover:border-avenue-gold-muted/40 lg:p-10"
            style={{
              width: "clamp(280px, 80vw, 480px)",
              scrollSnapAlign: "start",
            }}
          >
            {/* Stars */}
            <div className="mb-6 flex gap-1">
              {[...Array(t.rating)].map((_, si) => (
                <svg key={si} className="h-4 w-4 text-avenue-gold" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
            </div>

            {/* Quote */}
            <p className="mb-8 font-body text-base font-light leading-relaxed text-avenue-muted">
              &ldquo;{t.text}&rdquo;
            </p>

            {/* Author */}
            <div className="flex items-center gap-4 border-t border-avenue-border pt-6">
              <div className="flex h-10 w-10 items-center justify-center rounded-full border border-avenue-gold/30 bg-avenue-gold/10">
                <span className="font-display text-sm text-avenue-gold">{t.name.charAt(0)}</span>
              </div>
              <div>
                <span className="block font-display text-base text-avenue-cream">{t.name}</span>
                <span className="block font-body text-xs text-avenue-faded">{t.service}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Dots indicator */}
      <div className="mt-8 flex items-center justify-center gap-2 px-6 lg:px-16">
        {testimonials.map((_, i) => (
          <button
            key={i}
            onClick={() => {
              const el = scrollRef.current;
              if (!el) return;
              const cardWidth = el.scrollWidth / testimonials.length;
              el.scrollTo({ left: cardWidth * i, behavior: "smooth" });
            }}
            className={`h-1.5 rounded-full transition-all duration-300 ${
              i === activeIndex ? "w-8 bg-avenue-gold" : "w-1.5 bg-avenue-border hover:bg-avenue-gold/40"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
