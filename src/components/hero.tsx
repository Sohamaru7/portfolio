import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/container";
import { site } from "@/content/site";
import heroCar from "@/assets/hero-car.jpg";

const focusAreas = ["Interfaces", "APIs", "Databases"];

export function Hero() {
  const secondary = site.resumeUrl
    ? { label: "Resume", href: site.resumeUrl }
    : { label: "Get in touch", href: "#contact" };

  return (
    <section
      aria-labelledby="hero-title"
      className="relative flex min-h-svh flex-col overflow-hidden"
    >
      <Container size="wide" className="relative z-10 pt-28 sm:pt-32 lg:pt-36">
        <p className="flex justify-between font-mono text-label text-fg-muted uppercase">
          <span>{site.role}</span>
          <span className="hidden sm:inline">Precision / Motion / Engineering</span>
        </p>

        <div className="mt-6 grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-12">
          <h1
            id="hero-title"
            className="animate-rise font-display-condensed text-display font-bold uppercase lg:col-span-7"
          >
            Interfaces,
            <br />
            engineered.
          </h1>

          <div className="animate-rise [animation-delay:120ms] lg:col-span-5 lg:pb-2">
            <p className="max-w-measure text-lead text-fg-secondary">
              I design and build considered web interfaces, and understand what
              sits behind them: the APIs, databases and systems that make a
              product work.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#work"
                className="group inline-flex items-center gap-3 rounded-sm bg-fg px-5 py-3.5 text-small font-medium sm:px-6 text-bg transition-[background-color,translate] duration-(--duration-fast) hover:bg-steel-bright active:translate-y-px"
              >
                View selected work
                <ArrowRight
                  aria-hidden="true"
                  className="size-4 transition-transform duration-(--duration-base) ease-out-expo group-hover:translate-x-1 group-focus-visible:translate-x-1"
                />
              </a>
              <a
                href={secondary.href}
                className="inline-flex items-center rounded-sm border border-line-strong px-5 py-3.5 text-small font-medium sm:px-6 text-fg transition-[border-color,translate] duration-(--duration-fast) hover:border-steel-bright active:translate-y-px"
              >
                {secondary.label}
              </a>
            </div>
          </div>
        </div>
      </Container>

      {/*
        Image starts just under the copy; its empty upper wall is masked into the page background.
        The vw floor caps the crop ratio so the car never rides up under the headline on short screens.
      */}
      <div className="relative -mt-12 min-h-[max(22rem,36vw)] flex-1 overflow-hidden sm:-mt-16">
        <Image
          src={heroCar}
          alt=""
          fill
          preload
          placeholder="blur"
          sizes="100vw"
          className="animate-settle object-cover object-[40%_70%] saturate-75 mask-t-from-50% mask-b-from-70%"
        />

        <Container
          size="wide"
          className="absolute inset-x-0 bottom-0 flex flex-wrap items-end justify-between gap-x-6 gap-y-3 pb-6 font-mono text-label text-fg-muted uppercase"
        >
          <ul aria-label="Focus areas" className="flex gap-6">
            {focusAreas.map((area) => (
              <li key={area}>{area}</li>
            ))}
          </ul>
          <a
            href="https://unsplash.com/photos/a-black-sports-car-in-a-dark-room-jbHbnz3lR3E"
            className="text-right transition-colors duration-(--duration-fast) hover:text-fg"
          >
            Photo / Unsplash
          </a>
        </Container>
      </div>
    </section>
  );
}
