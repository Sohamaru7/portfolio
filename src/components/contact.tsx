import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/container";
import { site } from "@/content/site";

export function ContactSection() {
  const links = [
    { label: "GitHub", href: site.github },
    { label: "LinkedIn", href: site.linkedin },
    ...(site.resumeUrl ? [{ label: "Resume", href: site.resumeUrl }] : []),
  ];

  return (
    <section id="contact" aria-labelledby="contact-title" className="border-t border-line py-section">
      <Container size="wide">
        <p className="font-mono text-label text-fg-muted uppercase">Contact</p>
        <h2
          id="contact-title"
          className="mt-6 font-display-condensed text-display font-bold uppercase"
        >
          Open to
          <br />
          frontend roles.
        </h2>

        <div className="mt-12 grid gap-12 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="max-w-measure text-lead text-fg-secondary">
              If your team is hiring for entry-level frontend or UI engineering, I&apos;d like
              to hear about it. Email is the quickest way to reach me.
            </p>
            <a
              href={`mailto:${site.email}`}
              className="group mt-8 inline-flex max-w-full items-center gap-4 border-b border-line-strong pb-2 font-display text-h3 font-semibold break-all transition-colors duration-(--duration-fast) hover:border-steel-bright sm:text-h2"
            >
              {site.email}
              <ArrowUpRight
                aria-hidden="true"
                className="size-6 shrink-0 transition-transform duration-(--duration-base) ease-out-expo group-hover:-translate-y-1 group-hover:translate-x-1 group-focus-visible:-translate-y-1 group-focus-visible:translate-x-1"
              />
            </a>
          </div>

          <ul className="flex flex-col border-t border-line lg:col-span-4 lg:col-start-9">
            {links.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  className="group flex items-center justify-between border-b border-line py-4 font-mono text-label text-fg uppercase transition-colors duration-(--duration-fast) hover:text-steel-bright"
                >
                  {link.label}
                  <ArrowUpRight
                    aria-hidden="true"
                    className="size-4 transition-transform duration-(--duration-base) ease-out-expo group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-focus-visible:-translate-y-0.5 group-focus-visible:translate-x-0.5"
                  />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
