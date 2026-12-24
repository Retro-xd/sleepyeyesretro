import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { ContactSection } from "@/components/ContactSection";
import { HelloCycle } from "@/components/HelloCycle";
import { Plate } from "@/components/Plate";

export const metadata: Metadata = {
  title: "About",
  description:
    "Aliyu Abubakar is a frontend and mobile developer in Abuja, Nigeria, building web and React Native products with React, Next.js, TypeScript, and Supabase.",
};

const focus = [
  { name: "Frontend", line: "React, Next.js, TypeScript, UI systems" },
  { name: "Mobile", line: "React Native, Expo, cross-platform product flows" },
  { name: "Backend", line: "Supabase, PostgreSQL, REST APIs, serverless functions" },
  { name: "Design", line: "Interaction design, motion, and interface systems" },
];

const stack = [
  "React",
  "Next.js",
  "TypeScript",
  "JavaScript (ES6+)",
  "Tailwind CSS",
  "Radix UI",
  "React Native",
  "Expo",
  "Zustand",
  "Recharts",
  "Supabase",
  "PostgreSQL",
  "Node.js",
  "Express",
  "REST APIs",
  "Paystack & Stripe",
  "Framer Motion",
  "Three.js",
  "Figma",
  "Git & GitHub Actions",
  "Vercel",
  "Netlify",
  "Puppeteer",
];

const tilts = ["-2.2deg", "1.4deg", "-1.1deg", "2.3deg", "-1.6deg", "0.9deg", "-0.8deg", "2.1deg", "-1.3deg", "1.7deg", "-2deg", "1deg"];

const proof = [
  { value: "35%", label: "faster application performance on CoRide" },
  { value: "1,000+", label: "active users on the ride-sharing platform" },
  { value: "30%", label: "shorter dev cycles from reusable design systems" },
];

const experience = [
  {
    when: "2026 – now",
    what: "Independent Software & Mobile Developer",
    detail:
      "Architecting and deploying client web, e-commerce, and mobile products end to end with TypeScript, Next.js, and React Native, from Paystack and Stripe checkout pipelines to CRM automations.",
    where: "Freelance, remote",
  },
  {
    when: "2025 – now",
    what: "Frontend & Mobile Developer",
    detail:
      "Building production web apps and cross-platform mobile portals for agency clients across mobility, fintech, and education, and maintaining the primary agency site at milabsignatures.com.",
    where: "Milab Signature, Abuja",
  },
  {
    when: "2024",
    what: "Web Development Intern",
    detail: "Worked on internal web tools and interface modules alongside senior engineers: REST API integrations, client-server sync, and network troubleshooting.",
    where: "CISCO Networking Center",
  },
  {
    when: "2020 – 2025",
    what: "B.Sc. Computer Science",
    detail: "Studied Computer Science at Ahmadu Bello University, Zaria.",
    where: "Ahmadu Bello University",
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="pb-6 pt-36 md:pt-48">
        <div className="wrap">
          <p className="voice text-[1.15rem] italic text-soft">About, the long version.</p>
          <h1 className="display-2 mt-4 max-w-[16ch]">
            <HelloCycle /> I’m Aliyu. I make things that work <span className="italic">and</span> feel good to use.
          </h1>
        </div>
      </section>

      <Plate no="01" label="The short story" note="pull up a chair.">
        <div className="space-y-6">
          <p className="voice text-[clamp(1.55rem,2.9vw,2.45rem)] leading-[1.16] balance">
            I’m a software developer and product-minded enthusiast who enjoys turning ideas into things people can actually use.
          </p>
          <div className="grid gap-5 text-soft t-body md:grid-cols-2">
            <p>
              I work mainly with React, Next.js, TypeScript, and React Native, with Tailwind, Supabase, and PostgreSQL filling in the gaps. I enjoy building
              everything from responsive web experiences to mobile products, especially when there’s an interesting problem hiding underneath the interface.
            </p>
            <p>
              I’m particularly drawn to projects where I can have a hand in more than just writing the code: understanding the idea, figuring out the user flow,
              designing the interface, and building it. I’m still learning, still experimenting, and still building. This website is a record of that process.
            </p>
          </div>
          <div className="grid gap-5 text-soft t-body md:grid-cols-2">
            <p>
              Outside of development, I enjoy reading and watching anime and manga, playing video games, and exploring new tools like Blender, After Effects,
              Premiere Pro, and Figma.
            </p>
            <p>
              I also enjoy learning new programming languages and frameworks and experimenting with new ideas and concepts, which usually happens late at night.
            </p>
          </div>
          <p className="pt-2">
            <Link href="/work" className="link-line text-[0.95rem] font-medium">
              See what that looks like in practice
              <ArrowUpRight size={14} aria-hidden="true" />
            </Link>
          </p>
        </div>
      </Plate>

      <Plate no="02" label="Current focus" note="what the days look like.">
        <div className="board">
          <div className="chalk grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
            <div>
              <h2 className="text-[clamp(2rem,3.6vw,3.2rem)] leading-[0.98] tracking-[-0.02em]">Frontend, mobile, backend, and the design between them.</h2>
              <p className="mt-5 max-w-[36ch] text-[0.97rem] leading-relaxed opacity-75">
                I like owning the whole surface of a product: the flow, the interface, the motion, and the data behind it.
              </p>
            </div>
            <div className="tally min-w-0">
              {focus.map((item) => (
                <div key={item.name} className="tally__row">
                  <span className="tally__key">{item.name.toLowerCase()}</span>
                  <span className="tally__val">{item.line}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="chalk mt-12 grid gap-x-10 gap-y-8 border-t border-dashed border-[color-mix(in_srgb,#ece7d6_24%,transparent)] pt-8 sm:grid-cols-3">
            {proof.map((item) => (
              <div key={item.value} className="min-w-0">
                <p
                  className="voice whitespace-nowrap text-[clamp(1.95rem,3.1vw,2.9rem)] leading-[1.02] tracking-[-0.03em]"
                  style={{ color: "var(--chalk-accent)" }}
                >
                  {item.value}
                </p>
                <p className="mt-2 max-w-[22ch] text-[0.9rem] opacity-80">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </Plate>

      <Plate no="03" label="The toolkit" note="tested in production.">
        <h2 className="plate__head !max-w-[16ch]">
          Tools I reach for <span className="italic">without thinking.</span>
        </h2>
        <div className="desk mt-8">
          <div className="desk__tools">
            {stack.map((tool, index) => (
              <span key={tool} className="tool text-[0.92rem]" style={{ "--tilt": tilts[index % tilts.length] } as React.CSSProperties}>
                {tool}
              </span>
            ))}
          </div>
        </div>
      </Plate>

      <Plate no="04" label="Experience & education" note="the paper trail.">
        <div>
          {experience.map((item) => (
            <div key={item.what} className="cv-row">
              <span className="cv-row__when">{item.when}</span>
              <div className="cv-row__what">
                {item.what}
                <p>{item.detail}</p>
              </div>
              <span className="cv-row__where">{item.where}</span>
            </div>
          ))}
        </div>
      </Plate>

      <ContactSection no="05" />
    </>
  );
}
