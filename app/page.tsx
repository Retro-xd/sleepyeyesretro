import Link from "next/link";
import { ArrowUpRight, Copy, Check } from "lucide-react";

import { ContactSection } from "@/components/ContactSection";
import { Plate } from "@/components/Plate";
import { WakeLetter } from "@/components/WakeLetter";
import { WorkIndex } from "@/components/WorkIndex";
import { projects } from "@/lib/projects";

const skillGroups = [
  { name: "Frontend", count: "01", items: ["React", "Next.js", "TypeScript", "Tailwind"] },
  { name: "Mobile", count: "02", items: ["React Native", "Expo", "Product flows"] },
  { name: "Backend", count: "03", items: ["Supabase", "PostgreSQL", "REST APIs"] },
  { name: "Design", count: "04", items: ["UI systems", "Interaction", "Motion"] },
];

const tilts = ["-2.5deg", "1.6deg", "-1.2deg", "2.2deg", "-1.8deg", "1.1deg", "-0.9deg", "2.4deg", "-1.5deg", "0.8deg", "-2deg", "1.4deg"];

export default function Home() {
  const rest = skillGroups[0].items.concat(skillGroups[1].items, skillGroups[2].items, skillGroups[3].items);

  return (
    <>
      <WakeLetter />

      <div className="wrap">
        <div className="cut" aria-hidden="true">
          <span>the note continues below</span>
        </div>
      </div>

      <Plate id="intro" no="01" label="The short version" note="hello from the margin.">
        <h2 className="plate__head">
          I like building things that are useful, good-looking, and <em>slightly more interesting</em> than they need to be.
        </h2>
        <p className="plate__prose">
          I design and build digital products that feel as considered as the ideas behind them. My work balances product thinking, visual clarity, and precise
          interaction design, whether that lands on a responsive web experience or a mobile app.
        </p>
        <p className="plate__prose">
          I’m particularly drawn to projects where I can have a hand in more than just the code: understanding the idea, figuring out the user flow, shaping the
          interface, and then building it.{" "}
          <Link href="/about" className="link-line font-medium text-ink">
            More about me
            <ArrowUpRight size={14} aria-hidden="true" />
          </Link>
        </p>
      </Plate>

      <Plate id="work" no="02" label="Selected work" note="pick one. they don’t bite.">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <h2 className="plate__head !max-w-none">A few projects with substance.</h2>
          <Link href="/work" className="link-line text-[0.86rem] font-medium">
            All work, with pictures
            <ArrowUpRight size={14} aria-hidden="true" />
          </Link>
        </div>
        <WorkIndex projects={projects} />
      </Plate>

      <Plate id="night" no="03" label="After dark" note="the lights are on. mostly.">
        <div className="grid gap-6">
          <div className="board">
            <div className="chalk flex h-full flex-col">
              <p className="voice text-[1.05rem] italic" style={{ color: "var(--chalk-accent)" }}>
                Currently, at 2 a.m.
              </p>
              <h2 className="mt-4 max-w-[18ch] text-[clamp(1.9rem,3vw,2.7rem)] leading-[1.02] tracking-[-0.02em]">
                Building, learning, and refining the details.
              </h2>
              <div className="tally mt-8">
                <div className="tally__row">
                  <span className="tally__key">building</span>
                  <span className="tally__val">
                    Richer product storytelling and motion for digital interfaces.<span className="tally__dot">✦</span>
                  </span>
                </div>
                <div className="tally__row">
                  <span className="tally__key">learning</span>
                  <span className="tally__val">
                    Advanced interaction patterns, motion systems, and product strategy.<span className="tally__dot" style={{ animationDelay: "1.2s" }}>✦</span>
                  </span>
                </div>
                <div className="tally__row">
                  <span className="tally__key">recharging</span>
                  <span className="tally__val">
                    Anime, manga, and the occasional video game.<span className="tally__dot" style={{ animationDelay: "2s" }}>✦</span>
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="desk">
            <p className="text-[0.84rem] text-soft">
              <span className="voice text-[1.5rem] text-ink">The workbench.</span> Tools I reach for without thinking.
            </p>
            <div className="desk__tools mt-5">
              {rest.map((tool, index) => (
                <span key={tool} className="tool" style={{ "--tilt": tilts[index % tilts.length] } as React.CSSProperties}>
                  {tool}
                </span>
              ))}
            </div>
            <div className="desk__groups mt-7">
              {skillGroups.map((group) => (
                <div key={group.name} className="desk__group">
                  <div className="desk__name">
                    <em>{group.name}</em>
                    <span>{group.items.length} tools</span>
                  </div>
                  <p className="mt-2 text-[0.9rem] leading-relaxed text-soft">{group.items.join(", ")}.</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Plate>

      <ContactSection />
    </>
  );
}
