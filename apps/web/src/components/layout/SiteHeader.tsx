import Link from "next/link";
import { paths } from "@/lib/config/routes";
import { Logo } from "@/components/brand/Logo";
import type { NavLink } from "./MobileNavDrawer";
import { SiteHeaderActions } from "./SiteHeaderActions";
import { SiteHeaderFrame } from "./SiteHeaderFrame";

export type { NavLink } from "./MobileNavDrawer";

export interface SiteHeaderProps {
  links?: NavLink[];
  /** overlay = fixed + transparent over the hero (turns solid on scroll); solid = sticky forest-green bar. */
  tone?: "overlay" | "solid";
}

export const defaultSiteLinks: NavLink[] = [
  { label: "How it Works", href: paths.section("how-it-works") },
  { label: "Benefits", href: paths.section("benefits") },
  { label: "About", href: paths.section("about") },
  { label: "Contact", href: paths.section("contact") },
];

/**
 * Landing header. With tone="overlay" the header is position:fixed, so the hero underneath should
 * start at the top of the page and pad its content by var(--header-height) (72px).
 */
export function SiteHeader({ links = defaultSiteLinks, tone = "overlay" }: SiteHeaderProps) {
  return (
    <SiteHeaderFrame tone={tone}>
      <div className="flex h-full w-full items-center justify-between gap-6 px-4 sm:px-6 lg:px-8">
        <Logo variant="dark" size="lg" priority />
        <nav aria-label="Primary" className="hidden md:block">
          <ul className="flex items-center gap-2 lg:gap-6">
            {links.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="inline-flex h-12 items-center rounded-md px-4 font-heading text-base font-semibold text-white/90 transition-colors hover:text-lime-300"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <SiteHeaderActions links={links} />
      </div>
    </SiteHeaderFrame>
  );
}
