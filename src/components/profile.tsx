import { ArrowUp } from "lucide-react";
import { Container } from "@/components/container";
import { frontendSkills, milestones, skillGroups } from "@/content/profile";
import { site } from "@/content/site";

const label = "font-mono text-label text-fg-muted uppercase";

const facts = [
  // TODO: add the university name.
  { term: "Studying", detail: "Final-year computer science" },
  { term: "Focus", detail: "Frontend & UI development" },
  { term: "Currently", detail: "Intern, NPCIL · Software Development Section" },
];

export function AboutSection() {
  return (
    <section id="about" aria-labelledby="about-title" className="border-t border-line py-section">
      <Container size="wide" className="grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-6">
          <p className={label}>About · {site.name}</p>
          <h2
            id="about-title"
            className="mt-6 font-display-condensed text-h1 font-bold uppercase"
          >
            The interface,
            <br />
            and what&apos;s under it.
          </h2>
        </div>

        <div className="flex flex-col gap-6 lg:col-span-5 lg:col-start-8 lg:pt-12">
          <p className="max-w-measure text-lead text-fg">
            I&apos;m {site.name}, a final-year computer science student focused on frontend
            development and UI design.
          </p>
          <p className="max-w-measure text-fg-secondary">
            I care about the part people see and the part they don&apos;t. My projects lean
            the same way: team analytics where every score comes from a documented formula,
            a medical-records system whose access rules reach all the way into its database
            queries, and a computer-vision app designed to say &ldquo;unknown&rdquo; rather
            than guess.
          </p>
          <p className="max-w-measure text-fg-secondary">
            Outside code I&apos;m drawn to automotive design, the same meeting of form and
            engineering this site borrows its look from.
          </p>

          <dl className="mt-4 border-t border-line">
            {facts.map((fact) => (
              <div
                key={fact.term}
                className="grid grid-cols-[7rem_1fr] gap-4 border-b border-line py-3 sm:grid-cols-[9rem_1fr]"
              >
                <dt className={label}>{fact.term}</dt>
                <dd className="text-small text-fg">{fact.detail}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Container>
    </section>
  );
}

export function ExperienceSection() {
  return (
    <section aria-labelledby="experience-title" className="pb-section">
      <Container size="wide">
        <div className="flex items-baseline justify-between gap-6 rule-draw border-t border-line-strong pt-4">
          <h2 id="experience-title" className="font-mono text-label text-fg uppercase">
            Experience & milestones
          </h2>
          <span className={label}>2026</span>
        </div>

        <ol className="mt-2">
          {milestones.map((m) => (
            <li
              key={m.title}
              className="grid gap-x-8 gap-y-3 border-b border-line py-8 md:grid-cols-12"
            >
              <div className="flex items-center gap-3 md:col-span-3 md:flex-col md:items-start">
                <time dateTime={m.dateTime} className="font-mono text-label text-fg-secondary uppercase">
                  {m.date}
                </time>
                {m.current && (
                  <span className="flex items-center gap-2 font-mono text-label text-steel-bright uppercase">
                    <span aria-hidden="true" className="size-1.5 rounded-full bg-steel-bright" />
                    Current
                  </span>
                )}
              </div>
              <div className="md:col-span-4">
                <h3 className="font-display text-h3 font-semibold">{m.title}</h3>
                <p className="mt-1 text-small text-fg-muted">{m.org}</p>
              </div>
              <div className="md:col-span-5">
                <p className="max-w-measure text-fg-secondary">{m.body}</p>
                {m.href && (
                  <a
                    href={m.href}
                    className="group mt-3 inline-flex items-center gap-2 font-mono text-label text-fg uppercase transition-colors duration-(--duration-fast) hover:text-steel-bright"
                  >
                    View project<span className="sr-only">: {m.title}</span>
                    <ArrowUp
                      aria-hidden="true"
                      className="size-3.5 transition-transform duration-(--duration-base) ease-out-expo group-hover:-translate-y-0.5 group-focus-visible:-translate-y-0.5"
                    />
                  </a>
                )}
              </div>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}

export function SkillsSection() {
  return (
    <section aria-labelledby="skills-title" className="pb-section">
      <Container size="wide">
        <div className="flex items-baseline justify-between gap-6 rule-draw border-t border-line-strong pt-4">
          <h2 id="skills-title" className="font-mono text-label text-fg uppercase">
            Toolkit
          </h2>
          <span className={label}>Each used in a project above</span>
        </div>

        <div className="mt-10 grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h3 className={label}>{frontendSkills.title}</h3>
            <ul className="mt-4 border-t border-line">
              {frontendSkills.skills.map((skill) => (
                <li
                  key={skill}
                  className="border-b border-line py-3 font-display-condensed text-h2 font-bold uppercase"
                >
                  {skill}
                </li>
              ))}
            </ul>
            <p className={`mt-4 ${label}`}>{frontendSkills.evidence}</p>
          </div>

          <div className="grid content-start gap-x-12 gap-y-12 sm:grid-cols-2 lg:col-span-6 lg:col-start-7">
            {skillGroups.map((group) => (
              <div key={group.title}>
                <h3 className={label}>{group.title}</h3>
                <ul className="mt-4 border-t border-line">
                  {group.skills.map((skill) => (
                    <li key={skill} className="border-b border-line py-2.5 text-fg">
                      {skill}
                    </li>
                  ))}
                </ul>
                <p className="mt-3 text-small text-fg-muted">{group.evidence}</p>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
