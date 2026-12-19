import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { notFound } from "next/navigation";

import { projects } from "@/lib/projects";

export async function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    return { title: "Project not found" };
  }

  return {
    title: project.title,
    description: project.description,
  };
}

export default async function WorkProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    notFound();
  }

  const currentIndex = projects.findIndex((item) => item.slug === slug);
  const previousProject = projects[(currentIndex - 1 + projects.length) % projects.length];
  const nextProject = projects[(currentIndex + 1) % projects.length];

  return (
    <article>
      <header className="pb-10 pt-32 md:pt-44">
        <div className="wrap">
          <Link href="/work" className="link-line text-[0.86rem] font-medium">
            <ArrowLeft size={14} aria-hidden="true" /> All work
          </Link>

          <div className="mt-10 grid gap-8 md:mt-14 md:grid-cols-[1.25fr_0.75fr] md:items-end">
            <div>
              <p className="voice text-[1.15rem] italic text-soft">
                {project.category}, <span className="not-italic font-form text-[0.86rem] font-medium">{project.year}</span>
              </p>
              <h1 className="display-2 mt-3">{project.title}</h1>
            </div>
            <p className="t-body max-w-[40ch] text-soft md:justify-self-end">{project.summary}</p>
          </div>

          <dl className="case-hero__meta mt-12">
            <div>
              <dt>Role</dt>
              <dd>{project.role}</dd>
            </div>
            <div>
              <dt>Built with</dt>
              <dd>{project.stack.join(", ")}</dd>
            </div>
            <div>
              <dt>Status</dt>
              <dd>
                <a href={project.url} target="_blank" rel="noreferrer" className="link-line">
                  Live on the web <ArrowUpRight size={13} aria-hidden="true" />
                </a>
              </dd>
            </div>
          </dl>

          <figure className="swap-frame mt-10 aspect-[40/27]">
            <Image
              src={project.image}
              alt={project.imageAlt}
              fill
              priority
              sizes="(min-width: 1200px) 1150px, calc(100vw - 2 * var(--gutter))"
              className="swap-frame__img"
            />
          </figure>
        </div>
      </header>

      <section className="pb-16 pt-6 md:pb-24">
        <div className="wrap">
          <div className="grid gap-8 md:grid-cols-[0.8fr_2.2fr] md:gap-0">
            <p className="voice text-[1.15rem] italic text-soft md:pr-8">What I built</p>
            <div>
              <p className="voice text-[clamp(1.7rem,3.3vw,2.75rem)] leading-[1.12] balance">{project.contribution}</p>

              {project.proof ? (
                <div className="board mt-10 inline-flex flex-wrap items-baseline gap-x-5 gap-y-1 !px-7 !py-5">
                  <span className="chalk voice text-[clamp(2.2rem,4vw,3.4rem)] leading-none" style={{ color: "var(--chalk-accent)" }}>
                    {project.proof.value}
                  </span>
                  <span className="chalk text-[0.92rem]" style={{ maxWidth: "26ch" }}>
                    {project.proof.label}
                  </span>
                </div>
              ) : null}

              <div className="highlight-grid mt-12">
                {project.highlights.map((highlight) => (
                  <div key={highlight.label}>
                    <h3>{highlight.label}</h3>
                    <p>{highlight.value}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-14 flex flex-wrap items-center gap-3 md:mt-20">
            <a href={project.url} target="_blank" rel="noreferrer" className="btn btn-solid">
              Visit the live site
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>
            <Link href="/#contact" className="btn btn-ghost">
              Start a project like this
            </Link>
          </div>

          <nav aria-label="More projects" className="pager mt-20">
            <Link href={`/work/${previousProject.slug}`}>
              <small>Previous: {previousProject.category}</small>
              <span>{previousProject.title}</span>
            </Link>
            <Link href={`/work/${nextProject.slug}`}>
              <small>Next: {nextProject.category}</small>
              <span>{nextProject.title}</span>
            </Link>
          </nav>
        </div>
      </section>
    </article>
  );
}
