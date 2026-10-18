import { ArrowUpRight, Plus } from "lucide-react";
import type { Project } from "@/content/projects";

// Index rule above each project: number, kind and an honest status.
export function ProjectRule({ project }: { project: Project }) {
  return (
    <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2 rule-draw border-t border-line-strong pt-4 font-mono text-label uppercase">
      <span className="flex gap-4">
        <span className="text-fg">{project.index}</span>
        <span className="text-fg-muted">{project.kind}</span>
      </span>
      <span className="flex items-center gap-2 text-fg-secondary">
        <span aria-hidden="true" className="size-1.5 rounded-full bg-steel-bright" />
        {project.status}
      </span>
    </div>
  );
}

export function ProjectTitle({ project }: { project: Project }) {
  return (
    <h3
      id={`${project.slug}-title`}
      className="font-display-condensed text-h1 font-bold uppercase"
    >
      {project.title}
    </h3>
  );
}

export function StackList({ stack }: { stack: string[] }) {
  return (
    <ul aria-label="Technologies" className="flex flex-wrap gap-2">
      {stack.map((item) => (
        <li
          key={item}
          className="rounded-sm border border-line px-2.5 py-1 font-mono text-label text-fg-secondary uppercase"
        >
          {item}
        </li>
      ))}
    </ul>
  );
}

export function ProjectLinks({ project }: { project: Project }) {
  if (project.links.length === 0) return null;
  return (
    <ul className="flex flex-wrap gap-x-8 gap-y-3">
      {project.links.map((link) => (
        <li key={link.href}>
          <a
            href={link.href}
            className="group inline-flex items-center gap-2 border-b border-line-strong pb-1 text-small font-medium text-fg transition-colors duration-(--duration-fast) hover:border-steel-bright"
          >
            {link.label}
            <span className="sr-only">: {project.title}</span>
            <ArrowUpRight
              aria-hidden="true"
              className="size-4 transition-transform duration-(--duration-base) ease-out-expo group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-focus-visible:-translate-y-0.5 group-focus-visible:translate-x-0.5"
            />
          </a>
        </li>
      ))}
    </ul>
  );
}

// Native <details>: keeps the showcase short and the full write-up one click away, no JS.
export function CaseStudy({ project }: { project: Project }) {
  return (
    <details className="group border-y border-line">
      <summary className="flex cursor-pointer list-none items-center justify-between py-5 font-mono text-label text-fg uppercase transition-colors duration-(--duration-fast) hover:text-steel-bright [&::-webkit-details-marker]:hidden">
        <span>
          Case study<span className="sr-only">: {project.title}</span>
        </span>
        <Plus
          aria-hidden="true"
          className="size-4 transition-transform duration-(--duration-base) ease-out-expo group-open:rotate-45"
        />
      </summary>
      <dl className="grid gap-x-12 gap-y-8 pt-2 pb-10 md:grid-cols-2">
        {project.caseStudy.map((section) => (
          <div key={section.heading}>
            <dt className="font-mono text-label text-fg-muted uppercase">{section.heading}</dt>
            <dd className="mt-3 max-w-measure text-fg-secondary">
              {typeof section.body === "string" ? (
                section.body
              ) : (
                <ul className="space-y-2">
                  {section.body.map((item) => (
                    <li key={item} className="flex gap-3">
                      <span aria-hidden="true" className="mt-[0.7em] h-px w-3 shrink-0 bg-steel" />
                      {item}
                    </li>
                  ))}
                </ul>
              )}
            </dd>
          </div>
        ))}
      </dl>
    </details>
  );
}
