"use client";

import { useEffect, useRef } from "react";

export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const pos = useRef({ x: 0, y: 0 });
  const ringPos = useRef({ x: 0, y: 0 });
  const visible = useRef(false);
  const hovering = useRef(false);

  useEffect(() => {
    // Hide on touch devices
    if ("ontouchstart" in window) return;

    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    const onMove = (e: MouseEvent) => {
      pos.current = { x: e.clientX, y: e.clientY };
      if (!visible.current) {
        visible.current = true;
        dot.style.opacity = "1";
        ring.style.opacity = "1";
      }
      dot.style.transform = `translate(${e.clientX}px, ${e.clientY}px) translate(-50%, -50%)`;
    };

    const onEnterInteractive = () => {
      hovering.current = true;
      ring.style.width = "60px";
      ring.style.height = "60px";
      ring.style.borderColor = "rgba(128, 138, 59, 0.6)";
      ring.style.mixBlendMode = "difference";
      dot.style.transform = `translate(${pos.current.x}px, ${pos.current.y}px) translate(-50%, -50%) scale(3)`;
      dot.style.backgroundColor = "#808A3B";
    };

    const onLeaveInteractive = () => {
      hovering.current = false;
      ring.style.width = "36px";
      ring.style.height = "36px";
      ring.style.borderColor = "rgba(128, 138, 59, 0.3)";
      ring.style.mixBlendMode = "normal";
      dot.style.transform = `translate(${pos.current.x}px, ${pos.current.y}px) translate(-50%, -50%) scale(1)`;
      dot.style.backgroundColor = "#808A3B";
    };

    const onLeave = () => {
      visible.current = false;
      dot.style.opacity = "0";
      ring.style.opacity = "0";
    };

    // Ring follows with lerp
    let raf: number;
    const animate = () => {
      ringPos.current.x += (pos.current.x - ringPos.current.x) * 0.12;
      ringPos.current.y += (pos.current.y - ringPos.current.y) * 0.12;
      ring.style.transform = `translate(${ringPos.current.x}px, ${ringPos.current.y}px) translate(-50%, -50%)`;
      raf = requestAnimationFrame(animate);
    };
    raf = requestAnimationFrame(animate);

    document.addEventListener("mousemove", onMove);
    document.addEventListener("mouseleave", onLeave);

    // Watch for interactive elements
    const interactives = () => document.querySelectorAll("a, button, [data-magnetic], input, [role='button']");
    const observer = new MutationObserver(() => {
      interactives().forEach((el) => {
        el.addEventListener("mouseenter", onEnterInteractive);
        el.addEventListener("mouseleave", onLeaveInteractive);
      });
    });
    observer.observe(document.body, { childList: true, subtree: true });
    interactives().forEach((el) => {
      el.addEventListener("mouseenter", onEnterInteractive);
      el.addEventListener("mouseleave", onLeaveInteractive);
    });

    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
      observer.disconnect();
    };
  }, []);

  return (
    <>
      {/* Gold dot */}
      <div
        ref={dotRef}
        className="pointer-events-none fixed left-0 top-0 z-[9999] h-2 w-2 rounded-full opacity-0"
        style={{
          backgroundColor: "#808A3B",
          transition: "opacity 0.3s, transform 0.15s ease-out, background-color 0.3s, width 0.3s, height 0.3s",
          willChange: "transform",
        }}
      />
      {/* Trailing ring */}
      <div
        ref={ringRef}
        className="pointer-events-none fixed left-0 top-0 z-[9998] rounded-full border opacity-0"
        style={{
          width: "36px",
          height: "36px",
          borderColor: "rgba(128, 138, 59, 0.3)",
          transition: "opacity 0.3s, width 0.3s ease-out, height 0.3s ease-out, border-color 0.3s",
          willChange: "transform",
        }}
      />
    </>
  );
}
