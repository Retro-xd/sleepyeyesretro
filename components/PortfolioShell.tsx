"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";

import { BrandMark } from "@/components/BrandMark";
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

const wakeMessages = [
  ["waking", " ", "up."],
  ["five", " ", "more", " ", "minutes."],
  ["okay,", " ", "actually", " ", "up."],
  ["i", " ", "need", " ", "coffee."],
  ["fine.", " ", "i’m", " ", "awake."],
];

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
  const [wakeChunks, setWakeChunks] = useState(wakeMessages[0]);
  const [lateClock, setLateClock] = useState<string | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const sleepCountRef = useRef(0);
  const headerRef = useRef<HTMLElement>(null);
  const timers = useRef<number[]>([]);

  useEffect(() => {
    return () => timers.current.forEach((id) => window.clearTimeout(id));
  }, []);

  useEffect(() => {
    const updateClock = () => {
      const hour = new Date().getHours();
      if (hour >= 0 && hour < 5) {
        const formatted = new Intl.DateTimeFormat("en-GB", {
          hour: "2-digit",
          minute: "2-digit",
          timeZone: "Africa/Lagos",
          hour12: false,
        }).format(new Date());
        setLateClock(`Abuja: ${formatted} WAT`);
      } else {
        setLateClock(null);
      }
    };
    const timeout = window.setTimeout(updateClock, 0);
    const interval = window.setInterval(updateClock, 30000);
    return () => {
      window.clearTimeout(timeout);
      window.clearInterval(interval);
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    const onPointerDown = (event: PointerEvent) => {
      if (headerRef.current && !headerRef.current.contains(event.target as Node)) {
        setMenuOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("pointerdown", onPointerDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("pointerdown", onPointerDown);
    };
  }, [menuOpen]);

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

    const nextMessage = wakeMessages[Math.min(sleepCountRef.current, wakeMessages.length - 1)];
    sleepCountRef.current += 1;
    setWakeChunks(nextMessage);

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

      <header ref={headerRef} className="site-head">
        <div className="wrap">
          <div className="nav-pill">
            <Link
              href="/"
              className="wordmark inline-flex items-center gap-2"
              aria-label="SleepyEyesRetro, home"
              onClick={() => setMenuOpen(false)}
            >
              <BrandMark size={24} className="shrink-0" />
              <span>
                SleepyEyesRetro<sup>©</sup>
              </span>
            </Link>
            <div className="flex items-center gap-2 sm:gap-6">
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
              <button
                type="button"
                className="menu-toggle sm:hidden"
                aria-expanded={menuOpen}
                aria-controls="mobile-nav"
                aria-label={menuOpen ? "Close menu" : "Open menu"}
                onClick={() => setMenuOpen((open) => !open)}
              >
                {menuOpen ? <X size={18} strokeWidth={1.75} aria-hidden="true" /> : <Menu size={18} strokeWidth={1.75} aria-hidden="true" />}
              </button>
            </div>
          </div>

          <AnimatePresence>
            {menuOpen ? (
              <motion.nav
                key="mobile-nav"
                id="mobile-nav"
                aria-label="Mobile"
                className="mobile-nav sm:hidden"
                initial={{ opacity: 0, y: -8, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -8, scale: 0.98 }}
                transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              >
                {navItems.map((item) => {
                  const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="mobile-nav__link"
                      aria-current={active ? "page" : undefined}
                      onClick={() => setMenuOpen(false)}
                    >
                      <span>{item.label}</span>
                    </Link>
                  );
                })}
                <Link
                  href="/#contact"
                  className="mobile-nav__link"
                  onClick={(event) => {
                    setMenuOpen(false);
                    onNavClick(event, "/#contact");
                  }}
                >
                  <span>Contact</span>
                </Link>
              </motion.nav>
            ) : null}
          </AnimatePresence>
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
            <span className="inline-flex items-center gap-2">
              <BrandMark size={18} className="shrink-0" />
              <span>
                Written between sleeps in Abuja, Nigeria. © 2026
                {lateClock ? <span className="ml-2 text-accent">{lateClock}</span> : null}
              </span>
            </span>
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
