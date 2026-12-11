import { ArrowRight } from "lucide-react";
import { HOW_IT_WORKS_STEPS } from "./content";

/** White "How TAKI Works" card overlapping the bottom of the hero (board crop 01). */
export function HowItWorksCard() {
  const last = HOW_IT_WORKS_STEPS.length - 1;
  return (
    <section
      id="how-it-works"
      aria-labelledby="how-it-works-title"
      className="relative z-10 -mt-16 w-full px-4 sm:px-6 md:-mt-24 lg:-mt-32 lg:px-8"
    >
      <div className="rounded-xl border border-border bg-surface px-6 py-8 shadow-raised sm:px-9 md:py-10 lg:grid lg:grid-cols-[14rem_minmax(0,1fr)] lg:items-center lg:gap-14 lg:px-10 lg:py-12">
        <h2
          id="how-it-works-title"
          className="font-heading text-[1.75rem] font-bold leading-tight text-ink md:text-[2rem] lg:text-[2.25rem] lg:leading-[1.2]"
        >
          How TAKI<span className="lg:block"> Works</span>
        </h2>
        <ol className="mt-8 grid gap-8 md:mt-10 md:grid-cols-3 md:gap-16 lg:mt-0">
          {HOW_IT_WORKS_STEPS.map(({ icon: Icon, title, text }, i) => (
            <li key={title} className="relative flex items-start gap-4 md:flex-col md:gap-4">
              <span className="flex size-14 shrink-0 items-center justify-center rounded-full bg-mint-100 text-green-700 md:size-12 md:justify-start md:rounded-none md:bg-transparent">
                <Icon aria-hidden="true" strokeWidth={1.75} className="size-7 md:size-11" />
              </span>
              <div className="min-w-0">
                <h3 className="font-heading text-[1.3rem] font-bold leading-6 text-ink lg:text-lg">{title}</h3>
                <p className="mt-1 text-[17px] leading-7 text-ink-muted">{text}</p>
              </div>
              {i < last ? (
                <ArrowRight
                  aria-hidden="true"
                  strokeWidth={2}
                  className="absolute -right-[42px] top-[64px] hidden size-6 text-ink-subtle md:block"
                />
              ) : null}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
