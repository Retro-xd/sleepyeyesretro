"use client";

import { useEffect, useRef, useState } from "react";

/** Cross-fades colours for 600ms whenever the theme flips, then steps out of the way. */
function paintTheme(night: boolean) {
  const root = document.documentElement;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!reduced) {
    root.dataset.themeAnim = "on";
    window.setTimeout(() => delete root.dataset.themeAnim, 700);
  }
  root.dataset.night = night ? "on" : "off";
}

export function NightToggle() {
  const [night, setNight] = useState(false);
  const theme = useRef(false);

  useEffect(() => {
    theme.current = false;
    const root = document.documentElement;
    const onWake = () => {
      theme.current = false;
      root.dataset.night = "off";
      setNight(false);
    };
    const onSleep = () => {
      theme.current = true;
      root.dataset.night = "on";
      setNight(true);
    };
    window.addEventListener("wake", onWake);
    window.addEventListener("sleep:start", onSleep);
    return () => {
      window.removeEventListener("wake", onWake);
      window.removeEventListener("sleep:start", onSleep);
    };
  }, []);

  const toggle = () => {
    const next = !theme.current;
    theme.current = next;
    paintTheme(next);
    setNight(next);
  };

  return (
    <button
      type="button"
      className="night-pill"
      data-night={night ? "on" : "off"}
      aria-pressed={night}
      aria-label={night ? "Switch to lights on" : "Switch to lights out"}
      onClick={toggle}
    >
      <span>{night ? "Lights on" : "Lights out"}</span>
      <svg className="icon-moon" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5Z" />
      </svg>
      <svg className="icon-sun" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
      </svg>
    </button>
  );
}
