"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useAnimationControls, useDragControls } from "framer-motion";
import { Check, Copy, GripHorizontal, RotateCcw } from "lucide-react";

const EMAIL = "aleeyu011@gmail.com";

const elsewhere = [
  { label: "GitHub", handle: "github.com/Retro-xd", href: "https://github.com/Retro-xd" },
  { label: "LinkedIn", handle: "linkedin.com/in/aliyu-abubakar", href: "https://www.linkedin.com/in/aliyu-abubakar/" },
  { label: "Live portfolio", handle: "sleepyeyesretro.vercel.app", href: "https://sleepyeyesretro.vercel.app" },
];

export function ContactSection({ no = "04" }: { no?: string }) {
  const [copied, setCopied] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [hasMoved, setHasMoved] = useState(false);
  const [restTilt, setRestTilt] = useState(-0.8);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const sectionRef = useRef<HTMLElement | null>(null);
  const controls = useAnimationControls();
  const dragControls = useDragControls();

  useEffect(() => () => {
    if (timer.current) clearTimeout(timer.current);
  }, []);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      if (timer.current) clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  };

  const handleReset = () => {
    setHasMoved(false);
    setRestTilt(-0.8);
    void controls.start({
      x: 0,
      y: 0,
      rotate: -0.8,
      transition: { type: "spring", stiffness: 320, damping: 24 },
    });
  };

  return (
    <section ref={sectionRef} id="contact" className="relative pb-24 pt-10 md:pb-36 md:pt-16">
      <div className="wrap">
        <div className="napkin-slot">
          <div className={`napkin-ghost${hasMoved ? " napkin-ghost--visible" : ""}`} aria-hidden="true">
            <span className="napkin-ghost__label">look what the cat dragged in</span>
          </div>

          <motion.div
            className={`napkin${isDragging ? " napkin--dragging" : ""}`}
            drag
            dragControls={dragControls}
            dragListener={false}
            dragMomentum={false}
            dragElastic={0.08}
            animate={controls}
            initial={{ rotate: -0.8 }}
            whileDrag={{ scale: 1.018, rotate: 1.4, zIndex: 30 }}
            onDragStart={() => setIsDragging(true)}
            onDragEnd={(_, info) => {
              setIsDragging(false);
              if (Math.hypot(info.offset.x, info.offset.y) > 8) {
                setHasMoved(true);
                const nextTilt = Number((Math.max(-2.4, Math.min(2.4, restTilt + (info.offset.x >= 0 ? 0.8 : -0.8)))).toFixed(2));
                setRestTilt(nextTilt);
                void controls.start({ rotate: nextTilt, transition: { type: "spring", stiffness: 300, damping: 24 } });
              }
            }}
          >
            <div
              className="napkin__tape"
              aria-hidden="true"
              onPointerDown={(e) => dragControls.start(e)}
            />

            <div className="napkin__bar" onPointerDown={(e) => dragControls.start(e)}>
              <p className="text-[0.84rem] font-medium opacity-70">{no ? `${no} / ` : ""}Contact: scribbled on a sticky note, kept on purpose</p>
              <div className="napkin__controls">
                {hasMoved && (
                  <button
                    type="button"
                    onClick={handleReset}
                    onPointerDown={(e) => e.stopPropagation()}
                    className="napkin__chip"
                    aria-label="Put the sticky note back in its original spot"
                  >
                    <RotateCcw size={12} aria-hidden="true" />
                    Stick back
                  </button>
                )}
                <span className="napkin__hint" aria-hidden="true">
                  <GripHorizontal size={14} />
                  drag bar
                </span>
              </div>
            </div>

            <p className="napkin__big mt-6 balance">
              Let’s make something
              <br />
              worth <span className="voice" style={{ fontStyle: "italic" }}>scrolling for.</span>
            </p>
            <p className="mt-6 max-w-[44ch] text-[1.02rem] leading-relaxed opacity-80">
              Have a product, a site, or a half-formed idea that needs building? Tell me what you’re making and I’ll tell you how I’d approach it.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${EMAIL}`}
                onPointerDown={(e) => e.stopPropagation()}
                className="btn btn-solid napkin-cta"
              >
                Say hello
              </a>
              <button
                type="button"
                onClick={handleCopy}
                onPointerDown={(e) => e.stopPropagation()}
                className="btn"
              >
                {copied ? <Check size={15} aria-hidden="true" /> : <Copy size={15} aria-hidden="true" />}
                {copied ? "Copied to clipboard" : EMAIL}
              </button>
              <span role="status" aria-live="polite" className="sr-only">
                {copied ? "Email address copied" : ""}
              </span>
            </div>

            <div className="napkin__foot">
              {elsewhere.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  onPointerDown={(e) => e.stopPropagation()}
                  className="link-line"
                >
                  <span>{item.label}</span>
                  <span className="font-normal opacity-70">{item.handle}</span>
                </a>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
