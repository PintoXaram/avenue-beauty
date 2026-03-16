"use client";

import { useState, useEffect } from "react";

export default function MobileBookingCTA() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Show after scrolling past the hero (100vh)
      setVisible(window.scrollY > window.innerHeight * 0.8);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div
      className={`fixed bottom-0 left-0 right-0 z-40 border-t border-avenue-border bg-avenue-black/95 backdrop-blur-xl px-4 py-3 transition-transform duration-500 md:hidden ${
        visible ? "translate-y-0" : "translate-y-full"
      }`}
    >
      <a
        href="#booking"
        className="flex w-full items-center justify-center gap-2 bg-avenue-gold py-3.5 font-body text-sm font-medium tracking-[0.05em] uppercase text-avenue-black transition-colors active:bg-avenue-gold-light"
      >
        <span>Записаться</span>
        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
        </svg>
      </a>
    </div>
  );
}
