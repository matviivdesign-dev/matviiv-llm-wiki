import type { JSX } from "react";

interface Service {
  id: string;
  title: string;
  description: string;
  icon: JSX.Element;
}

const services: Service[] = [
  {
    id: "brand-identity",
    title: "Brand Identity",
    description:
      "Distinctive logos, color systems and guidelines that give your brand a clear, memorable visual voice.",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        className="h-7 w-7"
      >
        <path d="M12 2l2.9 6.3L21 9.3l-4.5 4.4 1.1 6.3L12 17l-5.6 3 1.1-6.3L3 9.3l6.1-1z" />
      </svg>
    ),
  },
  {
    id: "web-design",
    title: "Web Design",
    description:
      "Responsive, conversion-focused websites crafted with clean layouts, thoughtful typography and motion.",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        className="h-7 w-7"
      >
        <rect x="3" y="4" width="18" height="14" rx="2" />
        <path d="M3 9h18M8 21h8M12 18v3" />
      </svg>
    ),
  },
  {
    id: "ui-ux",
    title: "UI/UX Design",
    description:
      "User-centered interfaces backed by research and testing, balancing usability with visual polish.",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        className="h-7 w-7"
      >
        <path d="M4 4h7v7H4zM13 4h7v7h-7zM13 13h7v7h-7zM4 13h7v7H4z" />
      </svg>
    ),
  },
  {
    id: "design-systems",
    title: "Design Systems",
    description:
      "Scalable component libraries and tokens that keep product teams consistent as they ship faster.",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        className="h-7 w-7"
      >
        <circle cx="12" cy="12" r="3" />
        <path d="M12 2v4M12 18v4M4.9 4.9l2.8 2.8M16.3 16.3l2.8 2.8M2 12h4M18 12h4M4.9 19.1l2.8-2.8M16.3 7.7l2.8-2.8" />
      </svg>
    ),
  },
];

export default function Services(): JSX.Element {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="bg-white px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-28 xl:py-32 2xl:px-12"
    >
      <div className="mx-auto max-w-7xl 2xl:max-w-[100rem]">
        <div className="mx-auto max-w-2xl text-center">
          <h2
            id="services-heading"
            className="text-3xl font-semibold tracking-tight text-neutral-900 sm:text-4xl lg:text-5xl"
          >
            Services
          </h2>
          <p className="mt-4 text-base leading-relaxed text-neutral-600 sm:text-lg">
            I help brands and products look and feel intentional — from first
            sketch to shipped interface, with craft at every step.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:mt-16 sm:grid-cols-2 sm:gap-8 xl:grid-cols-4 2xl:gap-10">
          {services.map((service) => (
            <article
              key={service.id}
              className="group flex flex-col rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm transition duration-200 hover:-translate-y-1 hover:border-neutral-300 hover:shadow-lg sm:p-7 2xl:p-8"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-neutral-900 text-white transition-colors duration-200 group-hover:bg-indigo-600">
                {service.icon}
              </div>

              <h3 className="mt-5 text-balance text-lg font-semibold leading-snug text-neutral-900">
                {service.title}
              </h3>

              <p className="mt-2 line-clamp-2 flex-1 text-sm leading-relaxed text-neutral-600 sm:text-base">
                {service.description}
              </p>

              <a
                href={`#${service.id}`}
                className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-neutral-900 transition-colors duration-200 hover:text-indigo-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 rounded-sm"
              >
                Learn more
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                >
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
