import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { ContactSection } from "@/components/ContactSection";
import { projects, shortWork } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Selected work by Aliyu Abubakar: agency sites, school platforms, mobility products, and the tools that keep them running.",
};

export default function WorkPage() {
  return (
    <>
      <section className="pb-10 pt-36 md:pt-48">
        <div className="wrap">
          <div className="grid gap-8 md:grid-cols-[1.3fr_0.7fr] md:items-end">
            <div>
              <p className="voice text-[1.15rem] italic text-soft">Work, in order of weight.</p>
              <h1 className="display-2 mt-4">
                Selected work<span className="text-soft">,</span>
                <br />
                <span className="italic">with the receipts.</span>
              </h1>
            </div>
            <p className="t-body max-w-[38ch] text-soft md:justify-self-end">
              Product thinking, interaction design, and careful front-end execution for digital products with a stronger point of view. Hover a row for the short
              version, open one for the details.
            </p>
          </div>

          <div className="mt-16">
            {projects.map((project, index) => (
              <Link
                key={project.slug}
                href={`/work/${project.slug}`}
                className="index-row group"
                aria-label={`${project.title}: ${project.description}`}
              >
                <span className="index-row__no" aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <h2 className="index-row__title">{project.title}</h2>
                  <p className="index-row__meta">
                    <strong>{project.category}</strong>
                    <span>{project.description}</span>
                  </p>
                  <p className="mt-3 font-note text-[1.05rem] text-soft">{project.hint}</p>
                </div>
                <div className="index-row__side" aria-hidden="true">
                  <span className="index-row__tag">
                    <i />
                    {project.year}
                  </span>
                  <div className="index-thumb" style={{ "--tilt": index % 2 === 0 ? "-1.8deg" : "1.6deg" } as React.CSSProperties}>
                    <Image src={project.image} alt="" fill sizes="(min-width: 900px) 12vw, 7rem" className="object-cover object-top" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="pb-16 pt-14 md:pb-20 md:pt-20">
        <div className="wrap">
          <div className="grid gap-8 md:grid-cols-[0.8fr_2.2fr] md:gap-0">
            <div className="md:pr-8">
              <p className="voice text-[1.15rem] italic text-soft">Also on the workbench</p>
              <h2 className="display-3 mt-3">Shipped, and worth a mention.</h2>
              <p className="mt-4 max-w-[30ch] text-[0.95rem] leading-relaxed text-soft">
                Dashboards, storefronts, and launch pages from client work and freelance projects. No glossy screenshots, just the stack and what they do.
              </p>
            </div>
            <ul>
              {shortWork.map((item, index) => (
                <li key={item.title} className="border-t border-rule py-7 last:border-b">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                    <h3 className="voice text-[clamp(1.7rem,2.6vw,2.3rem)] leading-none">
                      <span className="mr-3 font-form text-[0.8rem] font-medium text-ghost">{String(index + 1).padStart(2, "0")}</span>
                      {item.title}
                    </h3>
                    <p className="text-[0.86rem] font-medium">{item.kind}</p>
                  </div>
                  <p className="mt-3 max-w-[62ch] text-[0.97rem] leading-relaxed text-soft">{item.blurb}</p>
                  <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-[0.82rem]">
                    {item.stack.map((tool) => (
                      <span key={tool} className="border border-rule px-2.5 py-1" style={{ borderRadius: "999px" }}>
                        {tool}
                      </span>
                    ))}
                    {item.url ? (
                      <a href={item.url} target="_blank" rel="noreferrer" className="link-line ml-auto font-medium">
                        Visit site
                        <ArrowUpRight size={13} aria-hidden="true" />
                      </a>
                    ) : null}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <ContactSection no="" />
    </>
  );
}
