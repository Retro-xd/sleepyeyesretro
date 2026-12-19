"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy } from "lucide-react";

const EMAIL = "aleeyu011@gmail.com";

const elsewhere = [
  { label: "GitHub", handle: "github.com/Retro-xd", href: "https://github.com/Retro-xd" },
  { label: "LinkedIn", handle: "linkedin.com/in/aliyu-abubakar", href: "https://www.linkedin.com/in/aliyu-abubakar/" },
  { label: "Live portfolio", handle: "sleepyeyesretro.vercel.app", href: "https://sleepyeyesretro.vercel.app" },
];

export function ContactSection({ no = "04" }: { no?: string }) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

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

  return (
    <section id="contact" className="relative pb-24 pt-10 md:pb-36 md:pt-16">
      <div className="wrap">
        <div className="napkin">
          <p className="text-[0.84rem] font-medium opacity-70">{no ? `${no} / ` : ""}Contact: scribbled on a napkin, kept on purpose</p>
          <p className="napkin__big mt-6 balance">
            Let’s make something
            <br />
            worth <span className="voice" style={{ fontStyle: "italic" }}>scrolling for.</span>
          </p>
          <p className="mt-6 max-w-[44ch] text-[1.02rem] leading-relaxed opacity-80">
            Have a product, a site, or a half-formed idea that needs building? Tell me what you’re making and I’ll tell you how I’d approach it.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a href={`mailto:${EMAIL}`} className="btn btn-solid napkin-cta">
              Say hello
            </a>
            <button type="button" onClick={handleCopy} className="btn">
              {copied ? <Check size={15} aria-hidden="true" /> : <Copy size={15} aria-hidden="true" />}
              {copied ? "Copied to clipboard" : EMAIL}
            </button>
            <span role="status" aria-live="polite" className="sr-only">
              {copied ? "Email address copied" : ""}
            </span>
          </div>

          <div className="napkin__foot">
            {elsewhere.map((item) => (
              <a key={item.label} href={item.href} target="_blank" rel="noreferrer" className="link-line">
                <span>{item.label}</span>
                <span className="font-normal opacity-70">{item.handle}</span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
