import Image from "next/image";
import { CARGO_TILES } from "./content";
import { SectionHeading } from "./SectionHeading";

/** Supported goods (P3 §5 #6): the cargo categories the marketplace carries, with images. */
export function GoodsSection() {
  return (
    <section id="goods" aria-labelledby="goods-title" className="w-full px-4 pb-12 sm:px-6 lg:px-8 lg:pb-16">
      <SectionHeading id="goods-title" eyebrow="Supported goods" title="What you can ship">
        <p>Part loads of everyday cargo, from farm produce to building supplies. Each trip lists the goods it accepts.</p>
      </SectionHeading>
      <ul className="mt-12 grid grid-cols-2 gap-6 sm:gap-8 lg:mt-16 lg:grid-cols-4 lg:gap-8">
        {CARGO_TILES.map((tile) => (
          <li key={tile.label} className="group overflow-hidden rounded-xl border border-border bg-surface shadow-card">
            <div className="relative aspect-[5/3] overflow-hidden bg-surface-muted">
              <Image
                src={tile.src}
                alt=""
                fill
                sizes="(min-width: 1024px) 340px, (min-width: 640px) 45vw, 50vw"
                className="object-cover object-top transition-transform duration-300 motion-safe:group-hover:scale-[1.03]"
              />
            </div>
            <p className="px-4 py-4 font-heading text-base font-semibold text-ink sm:px-5 sm:text-[17px]">{tile.label}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
