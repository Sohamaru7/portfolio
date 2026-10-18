import { Container } from "@/components/container";
import { site } from "@/content/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-line">
      <Container size="wide" className="flex flex-col gap-10 py-12 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="font-display-wide text-small font-semibold uppercase">{site.name}</p>
          <p className="mt-2 font-mono text-label text-fg-muted uppercase">
            Precision / Motion / Engineering
          </p>
        </div>

        <div className="flex flex-col gap-2 font-mono text-label text-fg-muted uppercase md:items-end">
          <p>Designed and built with Next.js and Tailwind CSS</p>
          <p>Photography via Unsplash</p>
          <a
            href="#main"
            className="mt-4 text-fg transition-colors duration-(--duration-fast) hover:text-steel-bright"
          >
            Back to top ↑
          </a>
        </div>
      </Container>
    </footer>
  );
}
