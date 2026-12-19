"use client";

import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";

import { HeroScene } from "@/components/HeroScene";
import { useWake } from "@/components/WakeContext";

const lines: { words: string[]; className: string }[] = [
  { words: ["Hi,", "I’m", "Aliyu,"], className: "wake__line" },
  { words: ["I", "build", "weirdly"], className: "wake__line wake__line--2" },
  { words: ["good", "things."], className: "wake__line wake__line--3" },
];

let start = 0;
const planned = lines.map((line) => {
  const from = start;
  start += line.words.length;
  return { ...line, from };
});

export function WakeLetter() {
  const { cycle, sleep } = useWake();

  return (
    <section id="top" className="wake" aria-label="Introduction">
      <div className="wrap flex w-full flex-col">
        <p className="wake__head settle" key={`head-${cycle}`}>
          <span>Frontend &amp; mobile developer. Occasional insomniac.</span>
          <span className="hidden md:inline">Abuja, Nigeria</span>
        </p>

        <div className="wake__stage">
          <h1 className="display-1 wake__title" aria-label="Hi, I’m Aliyu. I build weirdly good things.">
            {planned.map((line) => (
              <span key={line.className} className={line.className} aria-hidden="true">
                {cycle === 0 && (
                  // first paint: clip-reveal each word from below
                  line.words.map((word, index) => (
                    <span key={word} className="rise">
                      <span style={{ "--i": line.from + index } as React.CSSProperties}>{word}</span>
                      {index < line.words.length - 1 ? " " : null}
                    </span>
                  ))
                )}
                {cycle > 0 &&
                  // after a "sleep", the words wake up with a soft blur instead
                  line.words.map((word, index) => (
                    <span key={word} className="wake-word" style={{ "--i": line.from + index } as React.CSSProperties}>
                      {word}
                      {index < line.words.length - 1 ? " " : null}
                    </span>
                  ))}
              </span>
            ))}
          </h1>
        </div>

        <div className="wake__scene">
          <HeroScene />
        </div>

        <div className="wake__foot" key={`foot-${cycle}`}>
          <div className="settle" style={{ "--i": 3 } as React.CSSProperties}>
            <p className="wake__lede">
              I turn ideas into digital products people actually use, and I sweat the details until they feel effortless. Most of that happens{" "}
              <em>after midnight.</em>
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link href="/work" className="btn btn-solid">
                See the work
                <ArrowUpRight size={15} strokeWidth={2} aria-hidden="true" />
              </Link>
              <button type="button" className="btn btn-ghost" onClick={sleep} aria-label="Put the page to sleep, then wake it back up again">
                Go to sleep
              </button>
            </div>
          </div>

          <div className="settle" style={{ "--i": 4 } as React.CSSProperties}>
            <dl className="wake__meta">
              <dt>Now</dt>
              <dd>Freelance frontend &amp; mobile developer. Open for new projects.</dd>
              <dt>Also</dt>
              <dd>Frontend &amp; Mobile Developer at Milab Signature</dd>
              <dt>Stack</dt>
              <dd>React, Next.js, TypeScript, React Native, Supabase</dd>
            </dl>
            <p className="wake__cue">
              <ArrowDown size={14} aria-hidden="true" />
              Drag the orb. It likes being poked.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
