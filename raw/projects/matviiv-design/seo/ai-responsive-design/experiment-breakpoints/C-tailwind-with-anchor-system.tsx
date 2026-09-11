import type { ReactNode } from "react";

/**
 * Services section — designer portfolio.
 *
 * All lengths (spacing, sizing, radii, typography) are driven by the
 * project's adaptive-tailwind plugin via `*-fluid-[a/b/c/d/e]` utilities.
 * The five values in every fluid utility below are design px at the
 * anchors: 375 (mobile) / 720 (mid-mobile) / 1024 (tablet) /
 * 1440 (desktop-mid) / 1920 (desktop-large+xl), per
 * scratchpad/bp-test/ADAPTIVE.md.
 *
 * Exclusions used here (per ADAPTIVE.md "Properties excluded from
 * scaling"):
 * - `border` (1px hairline) on the card — hairlines stay literal `1px`,
 *   they must not fade under sub-pixel scaling.
 * - `max-w-[65ch]` on the intro paragraph — prose-readability cap, the
 *   exact example given in ADAPTIVE.md's exclusion candidates.
 * - `outline`/`outline-offset` on the focus-visible ring — same
 *   rationale as hairlines/border-width: a focus ring reads as a fixed
 *   weight, not a scaling length.
 *
 * Column-count changes only happen at the four zone boundaries
 * (600 / 900 / 1200 / 1600px), expressed here as arbitrary min-width
 * variants at those literal boundary values (`min-[600px]:`,
 * `min-[1200px]:`) rather than Tailwind's default `sm:/md:/lg:/xl:`
 * breakpoints, which sit at different widths than the zone system.
 */

interface Service {
  id: string;
  title: string;
  description: string;
}

const services: Service[] = [
  {
    id: "brand-identity",
    title: "Brand Identity",
    description:
      "Distinct visual systems — logo, color, type — built to hold up across every touchpoint.",
  },
  {
    id: "web-design",
    title: "Website & Product Design",
    description:
      "Interfaces that read clearly and convert, designed from the content out, not the template in.",
  },
  {
    id: "design-systems",
    title: "Design Systems",
    description:
      "Reusable components and tokens so new screens ship fast without drifting off-brand.",
  },
  {
    id: "motion-prototyping",
    title: "Motion & Prototyping",
    description:
      "Interactive prototypes and micro-motion that make a concept feel real before it's built.",
  },
];

function IconPlaceholder(): ReactNode {
  return (
    <div
      className="flex items-center justify-center w-fluid-[48/52/56/60/64] h-fluid-[48/52/56/60/64] rounded-fluid-[12/12/14/16/16] bg-neutral-100 dark:bg-neutral-800 text-neutral-400 dark:text-neutral-500"
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        className="w-fluid-[22/24/26/28/28] h-fluid-[22/24/26/28/28]"
      >
        <path
          d="M12 3l2.2 5.4L20 10l-5.4 2.2L12 18l-2.6-5.8L4 10l5.8-1.6L12 3z"
          stroke="currentColor"
          strokeWidth={1.5}
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}

function ArrowIcon(): ReactNode {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      className="w-fluid-[14/14/16/16/18] h-fluid-[14/14/16/16/18] transition-transform duration-200 ease-out group-hover:translate-x-0.5"
      aria-hidden="true"
    >
      <path
        d="M3.5 8h9M8.5 3.5L13 8l-4.5 4.5"
        stroke="currentColor"
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ServiceCard({ service }: { service: Service }): ReactNode {
  return (
    <article
      className="group flex flex-col items-start border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 rounded-fluid-[16/18/20/22/24] p-fluid-[24/28/32/36/40] gap-fluid-[16/18/20/20/24]"
    >
      <IconPlaceholder />

      <h3 className="text-fluid-[18/19/20/21/22] leading-fluid-[24/25/26/27/28] font-semibold text-neutral-900 dark:text-neutral-50">
        {service.title}
      </h3>

      <p className="line-clamp-2 text-fluid-[14/14/15/15/16] leading-fluid-[20/20/22/22/24] text-neutral-600 dark:text-neutral-400">
        {service.description}
      </p>

      <a
        href={`#${service.id}`}
        className="mt-auto inline-flex items-center gap-fluid-[4/4/6/6/8] text-fluid-[14/14/15/15/16] font-medium text-neutral-900 dark:text-neutral-50 underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-900 dark:focus-visible:outline-neutral-50 rounded-fluid-[4/4/4/4/4]"
      >
        Learn more
        <ArrowIcon />
      </a>
    </article>
  );
}

export default function ServicesSection(): ReactNode {
  return (
    <section
      id="services"
      className="w-full px-fluid-[20/32/48/64/80] py-fluid-[56/80/96/120/144]"
    >
      <div className="max-w-[65ch] mb-fluid-[32/40/48/56/64]">
        <h2 className="text-fluid-[30/36/42/48/56] leading-fluid-[36/42/50/56/64] font-semibold text-neutral-900 dark:text-neutral-50 mb-fluid-[12/14/16/16/18]">
          Services
        </h2>
        <p className="text-fluid-[16/17/18/18/20] leading-fluid-[24/26/28/28/30] text-neutral-600 dark:text-neutral-400">
          From first sketch to shipped product — brand, interface, and the
          system that holds both together.
        </p>
      </div>

      <div className="grid grid-cols-1 min-[600px]:grid-cols-2 min-[1200px]:grid-cols-4 gap-fluid-[20/24/28/32/32]">
        {services.map((service) => (
          <ServiceCard key={service.id} service={service} />
        ))}
      </div>
    </section>
  );
}
