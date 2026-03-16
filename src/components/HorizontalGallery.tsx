"use client";

import { useRef, useState, useEffect } from "react";
import Image from "next/image";

const galleryItems = [
  { id: 1, category: "Лицо", label: "Гидра-сияние", accent: "Омоложение", image: "/images/facial-treatment.jpg" },
  { id: 2, category: "Ресницы", label: "Объёмное наращивание", accent: "Очарование", image: "/images/lash-extensions.jpg" },
  { id: 3, category: "Ногти", label: "Гель-дизайн", accent: "Выражение", image: "/images/nail-art.jpg" },
  { id: 4, category: "Брови", label: "Архитектура бровей", accent: "Чёткость", image: "/images/brow-lamination.jpg" },
  { id: 5, category: "Студия", label: "Наше пространство", accent: "Трансформация", image: "/images/studio-interior.jpg" },
  { id: 6, category: "Лицо", label: "Анти-эйдж ритуал", accent: "Обновление", image: "/images/facial-treatment.jpg" },
  { id: 7, category: "Ногти", label: "Французская элегантность", accent: "Утончённость", image: "/images/nail-art.jpg" },
  { id: 8, category: "Ресницы", label: "Классика натюрель", accent: "Усиление", image: "/images/lash-extensions.jpg" },
  { id: 9, category: "Студия", label: "Дизайн интерьера", accent: "Сияние", image: "/images/studio-interior.jpg" },
  { id: 10, category: "Брови", label: "Ламинирование", accent: "Скульптура", image: "/images/brow-lamination.jpg" },
];

export default function HorizontalGallery() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const dragState = useRef({ startX: 0, scrollLeft: 0 });

  // Update progress bar on scroll
  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;

    const onScroll = () => {
      const maxScroll = el.scrollWidth - el.clientWidth;
      if (maxScroll > 0) {
        setProgress(el.scrollLeft / maxScroll);
      }
    };

    el.addEventListener("scroll", onScroll, { passive: true });
    return () => el.removeEventListener("scroll", onScroll);
  }, []);

  // Drag to scroll
  const onPointerDown = (e: React.PointerEvent) => {
    const el = scrollRef.current;
    if (!el) return;
    setIsDragging(true);
    dragState.current = { startX: e.clientX, scrollLeft: el.scrollLeft };
    el.setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e: React.PointerEvent) => {
    if (!isDragging) return;
    const el = scrollRef.current;
    if (!el) return;
    const dx = e.clientX - dragState.current.startX;
    el.scrollLeft = dragState.current.scrollLeft - dx;
  };

  const onPointerUp = () => setIsDragging(false);

  return (
    <section className="relative py-24 lg:py-32">
      <div className="absolute left-1/2 top-0 h-px w-1/2 -translate-x-1/2 bg-gradient-to-r from-transparent via-avenue-gold/30 to-transparent" />

      {/* Section header */}
      <div className="mb-10 px-6 lg:px-16">
        <span className="mb-4 inline-block font-body text-xs font-light tracking-[0.2em] uppercase text-avenue-gold">
          Портфолио
        </span>
        <h2 className="font-display text-4xl font-light tracking-tight text-avenue-cream md:text-5xl lg:text-6xl">
          Работы{" "}
          <span className="italic text-avenue-gold">говорят сами за себя</span>
        </h2>
      </div>

      {/* Horizontally scrollable track */}
      <div
        ref={scrollRef}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        className="flex gap-6 overflow-x-auto pl-6 pr-6 lg:pl-16 lg:pr-16 pb-4 scrollbar-hide"
        style={{
          cursor: isDragging ? "grabbing" : "grab",
          scrollSnapType: "x proximity",
          WebkitOverflowScrolling: "touch",
          scrollbarWidth: "none",
          msOverflowStyle: "none",
        }}
      >
        {galleryItems.map((item, i) => (
          <div
            key={item.id}
            className="group relative flex-shrink-0"
            style={{
              width: "clamp(240px, 70vw, 400px)",
              scrollSnapAlign: "start",
            }}
          >
            {/* Image container */}
            <div className="relative aspect-[3/4] overflow-hidden bg-avenue-elevated">
              <Image
                src={item.image}
                alt={item.label}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                sizes="(max-width: 768px) 280px, 25vw"
                draggable={false}
              />

              {/* Hover overlay */}
              <div
                className="absolute inset-0 z-10 flex flex-col justify-end p-6 transition-all duration-700"
                style={{
                  background: "linear-gradient(135deg, transparent 0%, rgba(44,51,24,0.85) 100%)",
                  clipPath: "inset(100% 0 0 0)",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.clipPath = "inset(0 0 0 0)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.clipPath = "inset(100% 0 0 0)";
                }}
              >
                <span className="font-accent text-4xl text-avenue-gold/40">{item.accent}</span>
                <span className="mt-1 font-display text-xl text-white/90">{item.label}</span>
                <div className="mt-3 h-px w-12 bg-avenue-gold/50" />
              </div>

              {/* Number */}
              <div className="absolute right-4 top-4 z-20 font-display text-sm text-white/40">
                {String(i + 1).padStart(2, "0")}
              </div>

              {/* Border reveal */}
              <div className="absolute inset-0 z-20 border border-transparent transition-all duration-500 group-hover:border-avenue-gold/20" />
            </div>

            {/* Label below */}
            <div className="mt-4 flex items-center justify-between">
              <div>
                <span className="block font-body text-[10px] tracking-[0.15em] uppercase text-avenue-gold/60">
                  {item.category}
                </span>
                <span className="block font-display text-lg text-avenue-cream/80 transition-colors duration-300 group-hover:text-avenue-cream">
                  {item.label}
                </span>
              </div>
              <svg
                className="h-4 w-4 -rotate-45 text-avenue-faded transition-all duration-300 group-hover:rotate-0 group-hover:text-avenue-gold"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={1.5}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </div>
          </div>
        ))}
      </div>

      {/* Progress bar & info */}
      <div className="mt-8 px-6 lg:px-16">
        <div className="h-px w-full bg-avenue-border">
          <div
            className="h-full bg-avenue-gold transition-all duration-150"
            style={{ width: `${progress * 100}%` }}
          />
        </div>
        <div className="mt-4 flex items-center justify-between">
          <span className="font-body text-xs tracking-[0.1em] uppercase text-avenue-faded">
            Перетащите или прокрутите для просмотра
          </span>
          <span className="font-body text-xs text-avenue-faded">
            {galleryItems.length} работ
          </span>
        </div>
      </div>
    </section>
  );
}
