import { Card } from "@/components/ui";
import { BENEFITS } from "./content";
import { SectionHeading } from "./SectionHeading";

/** "Why TAKI" benefits for customers and agencies. No statistics or testimonials. */
export function BenefitsSection() {
  return (
    <section
      id="benefits"
      aria-labelledby="benefits-title"
      className="w-full px-4 pb-12 pt-12 sm:px-6 lg:px-8 lg:pb-16 lg:pt-16"
    >
      <SectionHeading id="benefits-title" eyebrow="Benefits" title="Why TAKI">
        <p>
          Lorries already travel between South India&apos;s towns with room to spare. TAKI puts that space to work: shippers pay
          for what they send, and travel agencies earn on trips their fleet was making anyway.
        </p>
      </SectionHeading>

      <ul className="mt-12 grid gap-6 sm:gap-8 md:mt-14 md:grid-cols-2 lg:mt-16 lg:grid-cols-3 lg:gap-8">
        {BENEFITS.map(({ icon: Icon, title, text, audience }) => (
          <Card as="li" key={title} padding="lg" className="flex flex-col gap-6">
            <div className="flex items-center justify-between gap-4">
              <span className="flex size-14 items-center justify-center rounded-full bg-mint-100 text-green-700">
                <Icon aria-hidden="true" strokeWidth={2} className="size-7" />
              </span>
              <span className="rounded-full bg-green-50 px-4 py-1.5 text-base font-medium text-green-800">{audience}</span>
            </div>
            <div>
              <h3 className="type-h3 text-ink">{title}</h3>
              <p className="mt-3 text-[17px] leading-7 text-ink-muted">{text}</p>
            </div>
          </Card>
        ))}
      </ul>
    </section>
  );
}
