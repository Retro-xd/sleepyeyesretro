"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";

import { NightSecrets } from "@/components/NightSecrets";
import { NightToggle } from "@/components/NightToggle";
import { WakeContext } from "@/components/WakeContext";

const navItems = [
  { href: "/work", label: "Work" },
  { href: "/about", label: "About" },
];

const footLinks = [
  { href: "mailto:aleeyu011@gmail.com", label: "Email" },
  { href: "https://github.com/Retro-xd", label: "GitHub", external: true },
  { href: "https://www.linkedin.com/in/aliyu-abubakar/", label: "LinkedIn", external: true },
];

const wakeChunks = ["waking", " ", "up."];

function samePath(a: string, b: string) {
  return (a.split("#")[0] || "/") === (b.split("#")[0] || "/");
}

function scrollToHash(href: string) {
  const id = href.split("#")[1];
  const target = id ? document.getElementById(id) : null;
  if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
  else window.scrollTo({ top: 0, behavior: "smooth" });
}

export function PortfolioShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const [awake, setAwake] = useState(true);
  const [cycle, setCycle] = useState(0);
  const timers = useRef<number[]>([]);

  useEffect(() => {
    return () => timers.current.forEach((id) => window.clearTimeout(id));
  }, []);

  /**
   * The signature move: the page goes dark and jumps to the top, then the
   * lights come back on while the hero wakes up word by word.
   */
  const sleep = useCallback(() => {
    if (!awake) return;
    const root = document.documentElement;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduced) {
      root.dataset.night = "off";
      window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
      setCycle((c) => c + 1);
      return;
    }

    root.dataset.night = "on";
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
    window.dispatchEvent(new CustomEvent("sleep:start"));
    setAwake(false);

    timers.current.push(
      window.setTimeout(() => {
        root.dataset.night = "off";
        setCycle((c) => c + 1);
        window.dispatchEvent(new CustomEvent("wake"));
      }, 620),
      window.setTimeout(() => setAwake(true), 1900),
    );
  }, [awake]);

  const onNavClick = (event: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (!samePath(pathname, href)) return;
    event.preventDefault();
    scrollToHash(href);
  };

  return (
    <WakeContext.Provider value={{ awake, cycle, sleep }}>
      <a
        href="#main"
        className="sr-only z-[60] rounded-full bg-ink px-4 py-2 text-paper focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to content
      </a>

      <div className="paper-grain" aria-hidden="true" />
<NightSecrets />

      {!awake ? (
        <div className="wake-curtain" role="status" aria-live="polite">
          <div className="wake-curtain__night" aria-hidden="true" />
          <p>
            {wakeChunks.map((chunk, i) => (
              <span key={i} style={{ "--i": i } as React.CSSProperties}>
                {chunk === " " ? " " : chunk}
              </span>
            ))}
          </p>
        </div>
      ) : null}

      <header className="site-head">
        <div className="wrap">
          <div className="nav-pill">
          <Link href="/" className="wordmark" aria-label="SleepyEyesRetro, home">
            SleepyEyesRetro<sup>©</sup>
          </Link>
          <div className="flex items-center gap-3 sm:gap-6">
            <nav aria-label="Primary" className="hidden items-center gap-6 text-[0.84rem] font-medium sm:flex">
              {navItems.map((item) => {
                const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
                return (
                  <Link key={item.href} href={item.href} className="link-plain" aria-current={active ? "page" : undefined}>
                    {item.label}
                  </Link>
                );
              })}
              <Link href="/#contact" className="link-plain" onClick={(event) => onNavClick(event, "/#contact")}>
                Contact
              </Link>
            </nav>
            <NightToggle />
          </div>
          </div>
        </div>
      </header>

      <motion.main
        key={pathname}
        id="main"
        className="relative z-10"
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      >
        {children}
      </motion.main>

      <footer className="colophon relative z-10">
        <div className="wrap">
          <p className="colophon__mark" aria-hidden="true">
            SleepyEyes<span className="voice" style={{ fontStyle: "italic", color: "var(--accent)" }}>Retro</span>
          </p>
          <div className="colophon__row">
            <span>Written between sleeps in Abuja, Nigeria. © 2026</span>
            <div className="colophon__links">
              {footLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="link-plain"
                  target={link.external ? "_blank" : undefined}
                  rel={link.external ? "noreferrer" : undefined}
                >
                  {link.label}
                </a>
              ))}
              <Link href="/#contact" className="link-plain" onClick={(event) => onNavClick(event, "/#contact")}>
                Back to the letter
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </WakeContext.Provider>
  );
}
