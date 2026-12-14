"use client";

// Page-wide motion: scroll progress bar, cursor glow, reveal-on-scroll, card spotlight + tilt.
// Everything is CSS-variable driven; prefers-reduced-motion turns the motion off in CSS.

import { useEffect, useRef } from "react";

export default function Effects({ deps }: { deps?: unknown }) {
  const bar = useRef<HTMLDivElement>(null);

  // Scroll progress + cursor glow position + card spotlight/tilt.
  useEffect(() => {
    const root = document.documentElement;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let ticking = false;

    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const max = root.scrollHeight - root.clientHeight;
        bar.current?.style.setProperty("transform", `scaleX(${max > 0 ? root.scrollTop / max : 0})`);
        ticking = false;
      });
    };

    const onMove = (e: PointerEvent) => {
      root.style.setProperty("--mx", `${e.clientX}px`);
      root.style.setProperty("--my", `${e.clientY}px`);
      const card = (e.target as Element | null)?.closest?.<HTMLElement>(".card");
      if (!card) return;
      const r = card.getBoundingClientRect();
      const x = e.clientX - r.left;
      const y = e.clientY - r.top;
      card.style.setProperty("--x", `${x}px`);
      card.style.setProperty("--y", `${y}px`);
      if (!reduced && card.classList.contains("tilt")) {
        const rx = ((y / r.height) - 0.5) * -6;
        const ry = ((x / r.width) - 0.5) * 6;
        card.style.setProperty("--rx", `${rx}deg`);
        card.style.setProperty("--ry", `${ry}deg`);
      }
    };
    const onOut = (e: PointerEvent) => {
      const card = (e.target as Element | null)?.closest?.<HTMLElement>(".card.tilt");
      if (card && !card.contains(e.relatedTarget as Node | null)) {
        card.style.setProperty("--rx", "0deg");
        card.style.setProperty("--ry", "0deg");
      }
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerout", onOut, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerout", onOut);
    };
  }, []);

  // Reveal-on-scroll; re-scan when content changes (language switch, project filter).
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
    );
    document.querySelectorAll(".reveal:not(.in)").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [deps]);

  return (
    <>
      <div className="progress" ref={bar} aria-hidden="true" />
      <div className="cursor-glow" aria-hidden="true" />
      <div className="aurora" aria-hidden="true">
        <span className="blob b1" />
        <span className="blob b2" />
        <span className="blob b3" />
      </div>
      <div className="grain" aria-hidden="true" />
    </>
  );
}
