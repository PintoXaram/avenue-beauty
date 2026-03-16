"use client";

interface MarqueeProps {
  items: string[];
  speed?: number;
  separator?: string;
}

export default function Marquee({ items, speed = 30, separator = "✦" }: MarqueeProps) {
  const content = items.map((item) => `${item} ${separator} `).join("");
  // Double it for seamless loop
  const doubled = content + content;

  return (
    <div className="relative overflow-hidden border-y border-avenue-border bg-avenue-dark/50 py-5">
      {/* Fade edges */}
      <div className="pointer-events-none absolute left-0 top-0 z-10 h-full w-24 bg-gradient-to-r from-avenue-black to-transparent" />
      <div className="pointer-events-none absolute right-0 top-0 z-10 h-full w-24 bg-gradient-to-l from-avenue-black to-transparent" />

      <div
        className="inline-flex whitespace-nowrap"
        style={{
          animation: `marqueeScroll ${speed}s linear infinite`,
        }}
      >
        <span className="font-accent text-lg tracking-[0.1em] text-avenue-gold/40 md:text-xl">
          {doubled}
        </span>
      </div>

    </div>
  );
}
