import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import type { Project } from "@/lib/projects";

/** The home work index: rows on ruled paper, each with a handwritten footnote that unfolds on hover. */
export function WorkIndex({ projects }: { projects: Project[] }) {
  return (
    <div className="ruled">
      {projects.map((project, index) => (
        <Link
          key={project.slug}
          href={`/work/${project.slug}`}
          className="ruled-row group"
          aria-label={`${project.title}: ${project.description}`}
        >
          <span className="ruled-row__no" aria-hidden="true">
            {String(index + 1).padStart(2, "0")}
          </span>
          <span className="ruled-row__main" aria-hidden="true">
            <span className="ruled-row__title">{project.title}</span>
            <span className="ruled-row__what">
              <strong>{project.category}</strong>
              <span>{project.year} on the web</span>
            </span>
            <span className="ruled-row__hint">
              <span>{project.hint}</span>
            </span>
          </span>
          <span className="ruled-row__arrow" aria-hidden="true">
            open <ArrowUpRight size={14} />
          </span>
        </Link>
      ))}
    </div>
  );
}
