"use client";

import { useState, useEffect } from "react";

const particles = [
  { w: 2, left: 10, top: 15, dur: 12, delay: 0 },
  { w: 1.5, left: 25, top: 40, dur: 15, delay: 2 },
  { w: 2.5, left: 45, top: 10, dur: 10, delay: 4 },
  { w: 1, left: 60, top: 65, dur: 18, delay: 1 },
  { w: 2, left: 75, top: 25, dur: 14, delay: 6 },
  { w: 1.5, left: 85, top: 80, dur: 11, delay: 3 },
  { w: 2, left: 15, top: 70, dur: 16, delay: 5 },
  { w: 1, left: 35, top: 90, dur: 13, delay: 7 },
  { w: 2.5, left: 55, top: 50, dur: 19, delay: 2.5 },
  { w: 1.5, left: 90, top: 45, dur: 12, delay: 8 },
  { w: 2, left: 5, top: 55, dur: 17, delay: 9 },
  { w: 1, left: 70, top: 5, dur: 14, delay: 4.5 },
];

export default function GrainOverlay() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  if (!mounted) return null;

  return (
    <>
      {/* Film grain */}
      <div
        className="pointer-events-none fixed inset-0 z-[9000] opacity-[0.04]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 512 512' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='1'/%3E%3C/svg%3E")`,
          backgroundRepeat: "repeat",
          mixBlendMode: "overlay",
        }}
      />

      {/* Ambient gold particles */}
      <div className="pointer-events-none fixed inset-0 z-[8999] overflow-hidden">
        {particles.map((p, i) => (
          <div
            key={i}
            className="absolute rounded-full"
            style={{
              width: `${p.w}px`,
              height: `${p.w}px`,
              backgroundColor: "#808A3B",
              left: `${p.left}%`,
              top: `${p.top}%`,
              opacity: 0,
              animation: `float-particle ${p.dur}s ease-in-out ${p.delay}s infinite`,
            }}
          />
        ))}
      </div>
    </>
  );
}
