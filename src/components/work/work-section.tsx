import Image from "next/image";
import { Lock } from "lucide-react";
import { Container } from "@/components/container";
import {
  CaseStudy,
  ProjectLinks,
  ProjectRule,
  ProjectTitle,
  StackList,
} from "@/components/work/project-parts";
import { ames, amesAccess, carRecognition, teamEfficiency } from "@/content/projects";
import temDashboard from "@/assets/projects/tem-dashboard.png";
import temWorkload from "@/assets/projects/tem-workload.png";
import temDailyReport from "@/assets/projects/tem-daily-report.png";
import carPhoto from "@/assets/projects/car-recognition.jpg";

export function WorkSection() {
  return (
    <section id="work" aria-labelledby="work-title" className="border-t border-line py-section">
      <Container size="wide">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="font-mono text-label text-fg-muted uppercase">Selected work · 3 projects</p>
            <h2
              id="work-title"
              className="mt-6 font-display-condensed text-display font-bold uppercase"
            >
              Selected
              <br />
              work
            </h2>
          </div>
          <p className="max-w-measure text-lead text-fg-secondary lg:col-span-5 lg:pb-3">
            Three projects at different stages: a working full-stack application, a
            computer-vision project in its first phase, and an internship system I rebuilt to
            understand properly. Each is described as it actually stands.
          </p>
        </div>
      </Container>

      <TeamEfficiencyFeature />
      <CarRecognitionFeature />
      <AmesFeature />
    </section>
  );
}

// Screenshots are 1440px wide with a 15px browser scrollbar; widening by 1440/1425 crops it off.
// overflow-clip, not hidden: hidden makes a scroll container, which would capture the image's view() timeline.
const plate = "reveal-plate overflow-clip rounded-sm border border-line bg-surface";
const caption = "mt-3 font-mono text-label text-fg-muted uppercase";

// Lead project: largest treatment, real screenshots from the app's demo mode.
function TeamEfficiencyFeature() {
  const p = teamEfficiency;
  return (
    <article aria-labelledby={`${p.slug}-title`} className="mt-section">
      <Container size="wide">
        <ProjectRule project={p} />
        <div className="mt-10 grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="flex flex-col gap-8 lg:col-span-4">
            <ProjectTitle project={p} />
            <p className="text-lead text-fg-secondary">{p.summary}</p>
            <StackList stack={p.stack} />
            <ProjectLinks project={p} />
          </div>

          <figure className="lg:col-span-8">
            <div className={plate}>
              <Image
                src={temDashboard}
                alt="Manager dashboard with team efficiency, completed, overdue and at-risk task counts, average completion time, workload and team size."
                placeholder="blur"
                sizes="(min-width: 1024px) 60vw, 100vw"
                className="h-auto w-[101.06%] max-w-none"
              />
            </div>
            <figcaption className={caption}>Manager dashboard</figcaption>
          </figure>
        </div>

        <div className="mt-16 grid gap-12 md:grid-cols-12 md:gap-8">
          <figure className="md:col-span-6 lg:col-span-5 lg:col-start-2">
            <div className={plate}>
              <Image
                src={temWorkload}
                alt="Workload distribution bar chart and project progress chart, each with a supporting table."
                placeholder="blur"
                sizes="(min-width: 1024px) 40vw, (min-width: 768px) 50vw, 100vw"
                className="h-auto w-[101.06%] max-w-none"
              />
            </div>
            <figcaption className={caption}>Workload and project progress</figcaption>
          </figure>
          <figure className="md:col-span-6 md:mt-24 lg:col-span-5">
            <div className={plate}>
              <Image
                src={temDailyReport}
                alt="Autonomous Daily Manager report listing newly detected issues alongside recommended actions."
                placeholder="blur"
                sizes="(min-width: 1024px) 40vw, (min-width: 768px) 50vw, 100vw"
                className="h-auto w-[101.06%] max-w-none"
              />
            </div>
            <figcaption className={caption}>Autonomous daily report</figcaption>
          </figure>
        </div>
        <p className="mt-10 max-w-measure text-small text-fg-muted">
          Real screenshots from the app&apos;s demo mode. All names and figures are seeded
          sample data.
        </p>

        <div className="mt-12">
          <CaseStudy project={p} />
        </div>
      </Container>
    </article>
  );
}

const pipeline = ["Photo", "FastAPI", "PyTorch classifier", "Make · model, or unknown"];

const roadmap = [
  { step: "Environment and GPU checks", done: true },
  { step: "Dataset subset and class list", done: false },
  { step: "Model training and evaluation", done: false },
  { step: "Inference API", done: false },
  { step: "Mobile app", done: false },
];

// Image-led, full-bleed. No model exists yet, so the visual is labelled as illustrative.
function CarRecognitionFeature() {
  const p = carRecognition;
  return (
    <article aria-labelledby={`${p.slug}-title`} className="mt-section">
      <Container size="wide">
        <ProjectRule project={p} />
      </Container>

      {/* Phones: 4:3 image with the flow listed below it. From sm: a wide band with the flow overlaid. */}
      <figure className="relative mt-10 sm:aspect-[16/9] lg:aspect-[21/9]">
        <div className="relative aspect-[4/3] overflow-clip sm:absolute sm:inset-0 sm:aspect-auto">
          <Image
            src={carPhoto}
            alt="Front of a black car at night, used to illustrate the planned recognition flow."
            fill
            placeholder="blur"
            sizes="100vw"
            className="drift object-cover object-[50%_45%] saturate-50 mask-t-from-85% mask-b-from-60%"
          />
          {/* Viewfinder framing: an illustration of the intended interaction, not model output. */}
          <div aria-hidden="true" className="absolute inset-[24%_12%] sm:inset-[18%_24%]">
            <span className="absolute top-0 left-0 size-6 border-t border-l border-fg/70" />
            <span className="absolute top-0 right-0 size-6 border-t border-r border-fg/70" />
            <span className="absolute bottom-0 left-0 size-6 border-b border-l border-fg/70" />
            <span className="absolute right-0 bottom-0 size-6 border-r border-b border-fg/70" />
          </div>
        </div>
        <Container size="wide" className="absolute inset-x-0 top-4 sm:top-6">
          <p className="inline-block rounded-sm bg-bg/80 px-3 py-2 font-mono text-label text-fg uppercase">
            Illustrative · planned flow, no model yet
          </p>
        </Container>
        <Container as="figcaption" size="wide" className="mt-6 sm:absolute sm:inset-x-0 sm:bottom-6 sm:mt-0">
          <span className="sr-only">Planned flow: </span>
          <ol className="flex flex-col gap-2 border-l border-steel pl-4 font-mono text-label text-fg-secondary uppercase sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-3 sm:border-0 sm:pl-0">
            {pipeline.map((stage, i) => (
              <li key={stage} className="flex items-center gap-3">
                {i > 0 && <span aria-hidden="true" className="hidden h-px w-6 bg-steel sm:block" />}
                {stage}
              </li>
            ))}
          </ol>
        </Container>
      </figure>

      <Container size="wide">
        <div className="mt-12 grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="flex flex-col gap-8 lg:col-span-6">
            <ProjectTitle project={p} />
            <p className="max-w-measure text-lead text-fg-secondary">{p.summary}</p>
          </div>
          <div className="flex flex-col gap-8 lg:col-span-5 lg:col-start-8">
            <div>
              <h4 className="font-mono text-label text-fg-muted uppercase">Progress</h4>
              <ol className="mt-4 border-t border-line">
                {roadmap.map((item, i) => (
                  <li
                    key={item.step}
                    className="flex items-baseline justify-between gap-4 border-b border-line py-3"
                  >
                    <span className={item.done ? "text-fg" : "text-fg-muted"}>
                      <span aria-hidden="true" className="mr-4 font-mono text-label">
                        {String(i).padStart(2, "0")}
                      </span>
                      {item.step}
                    </span>
                    <span className="font-mono text-label uppercase text-fg-muted">
                      {item.done ? "Done" : "Planned"}
                    </span>
                  </li>
                ))}
              </ol>
            </div>
            <StackList stack={p.stack} />
            <ProjectLinks project={p} />
          </div>
        </div>
        <div className="mt-12">
          <CaseStudy project={p} />
        </div>
      </Container>
    </article>
  );
}

// Typographic, no imagery: internal internship material stays private.
function AmesFeature() {
  const p = ames;
  return (
    <article aria-labelledby={`${p.slug}-title`} className="mt-section">
      <Container size="wide">
        <ProjectRule project={p} />
        <div className="mt-10 grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="flex flex-col gap-8 lg:col-span-5">
            <ProjectTitle project={p} />
            <p className="text-lead text-fg-secondary">{p.summary}</p>
            <p className="flex gap-3 border-l border-steel pl-4 text-small text-fg-muted">
              <Lock aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-steel" />
              Internal NPCIL code, screenshots and data are not shown. Everything described
              here comes from my independent rebuild, which uses fictional data only.
            </p>
            <StackList stack={p.stack} />
          </div>

          {/* min-w-0: grid items default to min-width:auto, which let the table widen the page at 320px. */}
          <div className="min-w-0 lg:col-span-6 lg:col-start-7 lg:pt-4">
            <div className="overflow-x-auto">
              <table className="w-full table-fixed border-collapse text-left">
                <caption className="pb-4 text-left font-mono text-label text-fg-muted uppercase">
                  Role access in the rebuild
                </caption>
                <thead>
                  <tr className="border-b border-line-strong">
                    <th scope="col" className="w-1/3 py-3 pr-4 sm:w-2/5 font-mono text-label font-normal text-fg-muted uppercase">
                      <span className="sr-only">Area</span>
                    </th>
                    {amesAccess.roles.map((role) => (
                      <th
                        key={role}
                        scope="col"
                        className="py-3 pr-4 font-mono text-label font-normal text-fg-secondary uppercase"
                      >
                        {role}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {amesAccess.rows.map((row) => (
                    <tr key={row.area} className="border-b border-line">
                      <th scope="row" className="py-4 pr-4 font-display text-lead font-semibold sm:text-h3">
                        {row.area}
                      </th>
                      {row.access.map((level, i) => (
                        <td
                          key={amesAccess.roles[i]}
                          className={`py-4 pr-4 text-small ${level === "Outcome only" ? "text-steel-bright" : "text-fg-secondary"}`}
                        >
                          {level}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-4 max-w-measure text-small text-fg-muted">
              HR sees examination outcomes but never clinical detail. Taken from the
              permission checks in the rebuild&apos;s code.
            </p>
          </div>
        </div>
        <div className="mt-12">
          <CaseStudy project={p} />
        </div>
      </Container>
    </article>
  );
}
