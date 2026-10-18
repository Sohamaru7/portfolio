import Link from "next/link";
import { Container } from "@/components/container";
import { MobileMenu } from "@/components/mobile-menu";
import { site } from "@/content/site";

export function SiteHeader() {
  const links = site.resumeUrl
    ? [...site.nav, { label: "Resume", href: site.resumeUrl }]
    : site.nav;

  return (
    <header className="absolute inset-x-0 top-0 z-20">
      <Container size="wide">
        <div className="relative flex h-20 items-center justify-between after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-left after:animate-draw after:bg-line">
          <Link
            href="/"
            className="font-display-wide text-small font-semibold uppercase"
          >
            {site.name}
          </Link>

          <nav aria-label="Primary" className="hidden md:block">
            <ul className="flex gap-10">
              {links.map((link, i) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="group flex items-baseline gap-2 py-2 font-mono text-label text-fg-secondary uppercase transition-colors duration-(--duration-fast) hover:text-fg"
                  >
                    <span aria-hidden="true" className="text-fg-muted">
                      0{i + 1}
                    </span>
                    <span className="border-b border-transparent transition-colors duration-(--duration-fast) group-hover:border-steel group-focus-visible:border-steel">
                      {link.label}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <MobileMenu links={links} />
        </div>
      </Container>
    </header>
  );
}
