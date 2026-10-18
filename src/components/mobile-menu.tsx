"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { Menu, X } from "lucide-react";
import { Container } from "@/components/container";
import { site, type NavLink } from "@/content/site";

// Native modal <dialog>: focus trap, Escape to close, inert page and focus return come from the browser.
export function MobileMenu({ links }: { links: NavLink[] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    // The dialog is hidden from md up; close it so the page isn't left inert after a resize.
    const desktop = window.matchMedia("(min-width: 48rem)");
    const onChange = () => desktop.matches && dialog.current?.close();
    desktop.addEventListener("change", onChange);
    return () => desktop.removeEventListener("change", onChange);
  }, []);

  const close = () => dialog.current?.close();

  return (
    <div className="md:hidden">
      <button
        type="button"
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => {
          dialog.current?.showModal();
          setOpen(true);
        }}
        className="-mr-2 flex items-center gap-2 p-2 font-mono text-label text-fg uppercase"
      >
        Menu
        <Menu aria-hidden="true" className="size-4" />
      </button>

      <dialog
        ref={dialog}
        id="mobile-menu"
        aria-label="Menu"
        onClose={() => setOpen(false)}
        // Fades in and out: allow-discrete keeps display/overlay alive until the exit fade finishes.
        className="m-0 h-dvh max-h-none w-full max-w-none bg-bg p-0 text-fg opacity-0 transition-[opacity,display,overlay] transition-discrete duration-(--duration-base) ease-out-expo backdrop:bg-bg open:opacity-100 starting:open:opacity-0"
      >
        <Container size="wide" className="flex h-full flex-col">
          <div className="flex h-20 items-center justify-between border-b border-line">
            <span className="font-display-wide text-small font-semibold uppercase">
              {site.name}
            </span>
            <button
              type="button"
              onClick={close}
              className="-mr-2 flex items-center gap-2 p-2 font-mono text-label text-fg uppercase"
            >
              Close
              <X aria-hidden="true" className="size-4" />
            </button>
          </div>

          <nav aria-label="Primary" className="mt-12">
            <ul className="divide-y divide-line border-b border-line">
              {links.map((link, i) => (
                <li
                  key={link.href}
                  style={{ "--stagger": `${80 + i * 40}ms` } as CSSProperties}
                  className="transition-[opacity,translate] delay-(--stagger) duration-(--duration-slow) ease-out-expo starting:translate-y-3 starting:opacity-0"
                >
                  <a
                    href={link.href}
                    onClick={close}
                    className="flex items-baseline gap-4 py-4 font-display-condensed text-h1 font-bold uppercase"
                  >
                    <span aria-hidden="true" className="font-mono text-label font-normal text-fg-muted">
                      0{i + 1}
                    </span>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <p className="mt-auto pb-8 font-mono text-label text-fg-muted uppercase">
            Precision / Motion / Engineering
          </p>
        </Container>
      </dialog>
    </div>
  );
}
