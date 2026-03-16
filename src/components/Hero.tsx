"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import MagneticButton from "./MagneticButton";

function SplitText({ text, className, delay = 0 }: { text: string; className?: string; delay?: number }) {
  return (
    <span className={`inline-flex flex-wrap justify-center overflow-hidden ${className || ""}`}>
      {text.split("").map((char, i) => (
        <span
          key={i}
          className="inline-block opacity-0"
          style={{
            animation: "splitReveal 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards",
            animationDelay: `${delay + i * 0.035}s`,
          }}
        >
          {char === " " ? "\u00A0" : char}
        </span>
      ))}
    </span>
  );
}

export default function Hero() {
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (!heroRef.current) return;
      const scrollY = window.scrollY;

      const content = heroRef.current.querySelector("[data-hero-content]") as HTMLElement;
      if (content) {
        content.style.transform = `translateY(${scrollY * 0.15}px)`;
        content.style.opacity = `${Math.max(0, 1 - scrollY * 0.0015)}`;
      }

      const lines = heroRef.current.querySelectorAll("[data-parallax-line]");
      lines.forEach((line, i) => {
        (line as HTMLElement).style.transform = `translateY(${scrollY * (0.1 + i * 0.05)}px)`;
      });
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative flex min-h-screen items-center justify-center overflow-hidden"
    >
      {/* Background — Fallback gradient loads first */}
      <div
        className="absolute inset-0"
        style={{
          background: `linear-gradient(135deg, #4a6741 0%, #6b8f5e 30%, #8fa87a 60%, #c5d4a0 100%)`,
        }}
      />

      {/* Hero image on top of fallback */}
      <div className="absolute inset-0">
        <Image
          src="/images/hero-mountain.jpg"
          alt="Green mountain landscape"
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
      </div>

      {/* Bottom gradient for content readability */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/40" />

      {/* Decorative vertical lines with parallax */}
      <div data-parallax-line className="absolute left-[10%] top-0 h-full w-px bg-gradient-to-b from-transparent via-avenue-gold/15 to-transparent" />
      <div data-parallax-line className="absolute left-[90%] top-0 h-full w-px bg-gradient-to-b from-transparent via-avenue-gold/15 to-transparent" />
      <div data-parallax-line className="absolute left-[50%] top-0 h-full w-px bg-gradient-to-b from-transparent via-avenue-gold/8 to-transparent" />

      {/* Horizontal accent */}
      <div className="absolute left-0 top-1/2 h-px w-full bg-gradient-to-r from-transparent via-avenue-gold/10 to-transparent" />

      {/* Large background text — watermark */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 select-none">
        <span
          className="font-accent text-[20vw] leading-none tracking-[0.2em] uppercase opacity-0"
          style={{
            color: "rgba(92, 107, 47, 0.06)",
            animation: "fade-up 2s cubic-bezier(0.16, 1, 0.3, 1) 0.5s forwards",
          }}
        >
          Avenue
        </span>
      </div>

      {/* Content */}
      <div data-hero-content className="relative z-10 mx-auto max-w-5xl px-4 text-center sm:px-6" style={{ willChange: "transform, opacity" }}>
        {/* Tagline with line draw */}
        <div
          className="mb-6 inline-flex items-center gap-3 opacity-0 animate-fade-up sm:mb-10 sm:gap-4"
          style={{ animationDelay: "0.3s" }}
        >
          <span className="hidden h-px w-12 origin-left scale-x-0 bg-white/70 sm:block" style={{ animation: "line-grow 1s cubic-bezier(0.16, 1, 0.3, 1) 0.8s forwards" }} />
          <span className="font-body text-[9px] font-light tracking-[0.2em] uppercase text-white/80 sm:text-[11px] sm:tracking-[0.25em]">
            Люксовая студия красоты
          </span>
          <span className="hidden h-px w-12 origin-right scale-x-0 bg-white/70 sm:block" style={{ animation: "line-grow 1s cubic-bezier(0.16, 1, 0.3, 1) 0.8s forwards", transformOrigin: "right" }} />
        </div>

        {/* Headline — Split text reveal */}
        <h1 className="mb-6 font-display text-[2.5rem] font-light leading-[1.1] tracking-tight text-white sm:mb-10 sm:text-5xl md:text-7xl lg:text-[6.5rem]">
          <span className="block overflow-hidden">
            <SplitText text="Где красота" delay={0.5} />
          </span>
          <span className="block overflow-hidden text-white/80">
            <SplitText text="встречает природу" delay={0.9} className="italic" />
          </span>
        </h1>

        {/* Subhead */}
        <p
          className="mx-auto mb-10 max-w-md font-body text-base font-light leading-relaxed text-white/70 opacity-0 animate-fade-up sm:mb-14 sm:max-w-xl sm:text-lg md:text-xl"
          style={{ animationDelay: "1.4s" }}
        >
          Войдите в пространство, созданное для преображения. Премиальные процедуры,
          выполненные с точностью в атмосфере, возвышающей каждую деталь.
        </p>

        {/* CTAs — Magnetic */}
        <div
          className="flex flex-col items-center gap-4 opacity-0 animate-fade-up sm:flex-row sm:justify-center sm:gap-6"
          style={{ animationDelay: "1.6s" }}
        >
          <MagneticButton
            href="#booking"
            strength={0.25}
            className="group relative inline-flex w-full items-center justify-center gap-3 overflow-hidden bg-avenue-gold-muted px-8 py-4 font-body text-sm font-medium tracking-[0.08em] uppercase text-white transition-all duration-500 hover:bg-avenue-gold hover:shadow-[0_0_40px_rgba(128,138,59,0.3)] sm:w-auto sm:px-12 sm:py-4.5"
          >
            <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
            <span className="relative">Записаться</span>
            <svg
              className="relative h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </MagneticButton>

          <MagneticButton
            href="#studio"
            strength={0.25}
            className="group inline-flex w-full items-center justify-center gap-3 border border-white/40 bg-white/10 backdrop-blur-sm px-8 py-4 font-body text-sm font-light tracking-[0.08em] uppercase text-white transition-all duration-500 hover:border-white/70 hover:bg-white/20 sm:w-auto sm:px-12 sm:py-4.5"
          >
            Наша студия
          </MagneticButton>
        </div>

        {/* Trust bar */}
        <div
          className="mt-12 flex flex-wrap items-center justify-center gap-4 opacity-0 animate-fade-up sm:mt-20 sm:gap-8"
          style={{ animationDelay: "1.8s" }}
        >
          <div className="flex items-center gap-2 text-white/70">
            <div className="flex gap-0.5">
              {[...Array(5)].map((_, i) => (
                <svg
                  key={i}
                  className="h-3 w-3 text-white/80"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                  style={{
                    animation: "fade-up 0.5s ease forwards",
                    animationDelay: `${2 + i * 0.1}s`,
                    opacity: 0,
                  }}
                >
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
            </div>
            <span className="font-body text-[10px] tracking-[0.05em] sm:text-[11px]">Премиум</span>
          </div>
          <span className="h-3 w-px bg-white/30" />
          <span className="font-body text-[10px] tracking-[0.05em] text-white/60 sm:text-[11px]">Воронеж</span>
          <span className="h-3 w-px bg-white/30" />
          <span className="font-body text-[10px] tracking-[0.05em] text-white/60 sm:text-[11px]">По записи</span>
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        className="absolute bottom-10 left-1/2 -translate-x-1/2 opacity-0 animate-fade-up"
        style={{ animationDelay: "2.2s" }}
      >
        <div className="flex flex-col items-center gap-3">
          <span className="font-body text-[9px] tracking-[0.3em] uppercase text-white/50">Scroll</span>
          <div className="relative h-10 w-px">
            <div className="absolute inset-0 bg-white/20" />
            <div
              className="absolute left-0 top-0 w-full bg-white/70"
              style={{ animation: "scrollPulse 2s ease-in-out infinite" }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
