"use client";

import { useEffect, useRef, type ReactNode } from "react";

type PlateProps = {
  id?: string;
  no: string;
  label: string;
  /** a handwritten aside that sits in the margin next to the section */
  note?: string;
  children: ReactNode;
  className?: string;
};

/**
 * A section laid out like a page of a notebook: the margin holds a short note,
 * the body holds the content. While the body passes the middle of the screen a
 * pen draws the margin rule and keeps pace with the reader.
 */
export function Plate({ id, no, label, note, children, className = "" }: PlateProps) {
  const plateRef = useRef<HTMLElement>(null);
  const marginRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLSpanElement>(null);
  const nibRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const plate = plateRef.current;
    const margin = marginRef.current;
    const line = lineRef.current;
    const nib = nibRef.current;
    if (!plate || !margin || !line || !nib) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      plate.dataset.inked = "true";
      return;
    }

    let inked = false;
    let visible = true;
    let frame = 0;
    let lastRaw = 0;

    const draw = () => {
      frame = 0;
      if (!inked || !visible) return;
      const rect = margin.getBoundingClientRect();
      const vh = window.innerHeight;
      const raw = (vh * 0.5 - rect.top) / (vh * 0.56);
      if (Math.abs(raw - lastRaw) < 0.002) return;
      lastRaw = raw;
      const p = Math.min(1, Math.max(0, raw));
      plate.dataset.direction = raw < 0 ? "up" : "down";
      line.style.transform = `scaleY(${p})`;
      line.style.transition = "none";
      nib.style.top = `${p * rect.height}px`;
    };

    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(draw);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry.isIntersecting && !inked) {
          inked = true;
          plate.dataset.inked = "true";
          lastRaw = Number.NaN;
        }
        visible = entry.isIntersecting;
        if (inked) draw();
      },
      { rootMargin: "-8% 0px -28% 0px", threshold: 0 },
    );
    observer.observe(plate);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section id={id} ref={plateRef} className={`plate ${className}`} data-plate>
      <div className="wrap">
        <div className="plate__inner">
          <div ref={marginRef} className="plate__margin">
            <span className="ink-line" ref={lineRef} aria-hidden="true" />
            <span className="pen-nib" ref={nibRef} aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M3 3l7.5 18 2.6-7.9L21 10.5 3 3z" />
              </svg>
            </span>
            <span className="plate__no" aria-hidden="true">
              {no}
            </span>
            <span className="plate__label">{label}</span>
            {note ? <span className="plate__note">{note}</span> : null}
          </div>
          <div className="plate__body">{children}</div>
        </div>
      </div>
    </section>
  );
}
