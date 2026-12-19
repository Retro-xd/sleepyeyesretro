"use client";

import { useEffect, useRef } from "react";

const alphabet = "!<>-_\\/[]{}=+*^?#";

function randomChar() {
 return alphabet[Math.floor(Math.random() * alphabet.length)];
}

function shouldScramble(target: HTMLElement) {
 if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
 if (window.matchMedia("(hover: none)").matches) return false;
 if (target.closest("input, textarea, select, [contenteditable='true']")) return false;
 return true;
}

/** Scrambles text on hover/focus, then resolves back to the original accessible label. */
export function ScrambleText({
 className,
 children,
 ariaLabel,
}: {
 className?: string;
 children: string;
 ariaLabel?: string;
}) {
 const targetRef = useRef<HTMLSpanElement | null>(null);
 const frame = useRef<number | null>(null);
 const original = children;

 useEffect(() => {
 const target = targetRef.current;
 if (!target || !original || !shouldScramble(target)) return;

 let started = 0;
 const total = Math.min(680, Math.max(360, original.length * 28));

 const stop = () => {
 if (frame.current) window.cancelAnimationFrame(frame.current);
 frame.current = null;
 target.textContent = original;
 };

 const tick = (time: number) => {
 if (!started) started = time;
 const progress = Math.min(1, (time - started) / total);
 const resolved = Math.floor(progress * original.length);
 const output = original
 .split("")
 .map((char, index) => {
 if (index < resolved || char === " " || char === "\n") return char;
 return randomChar();
 })
 .join("");

 target.textContent = output;
 if (progress < 1) frame.current = window.requestAnimationFrame(tick);
 else stop();
 };

 const start = () => {
 if (frame.current) return;
 started = 0;
 frame.current = window.requestAnimationFrame(tick);
 };

 target.addEventListener("mouseenter", start);
 target.addEventListener("focusin", start);

 return () => {
 target.removeEventListener("mouseenter", start);
 target.removeEventListener("focusin", start);
 stop();
 };
 }, [original]);

 return (
 <span ref={targetRef} className={className} aria-label={ariaLabel} data-scramble="on">
 {original}
 </span>
 );
}