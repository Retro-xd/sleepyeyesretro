"use client";

import { useEffect, useState } from "react";

const greetings = ["Hi", "Hola", "Bonjour", "Namaste", "Assalamu Alaikum", "Ciao", "Hallo", "Привет", "你好", "こんにちは", "안녕하세요"];

/** Cycles through hellos without announcing every change to screen readers. */
export function HelloCycle() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduce.matches) return;
    const interval = window.setInterval(() => setIndex((i) => (i + 1) % greetings.length), 2000);
    return () => window.clearInterval(interval);
  }, []);

  return (
    <span className="hello-cycle text-soft" aria-hidden="true">
      <span key={greetings[index]}>{greetings[index]},</span>
    </span>
  );
}
