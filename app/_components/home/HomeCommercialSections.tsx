
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Globe2,
  Layers3,
  Workflow,
} from "lucide-react";

import KineticGraphic from "../KineticGraphic";

/**
 * GID Technologies
 *
 * Homepage Commercial Sections
 *
 * Owner: Commercial Workstream
 * Design contract: Production Ember Design System
 * Graphics contract: KineticGraphic
 *
 * Commercial development must not replace the
 * cinematic hero or product evidence modules.
 */

const websiteEssentials = [
  "Mobile-ready design",
  "Clear service information",
  "Customer enquiry paths",
];

const otherServices = [
  {
    number: "02",
    title: "Custom Software",
    description:
      "Dashboards, internal tools and web platforms built around how your organisation works.",
    href: "/solutions#custom-platforms",
    icon: Layers3,
    graphic: "systems" as const,
  },
  {
    number: "03",
    title: "Visibility & Automation",
    description:
      "Improve how customers reach you and simplify repetitive business processes.",
    href: "/solutions#visibility-systems",
    icon: Workflow,
    graphic: "growth" as const,
  },
];

const process = [
  {
    step: "01",
    title: "Discuss",
    detail: "Understand your business and what needs to change.",
  },
  {
    step: "02",
    title: "Define",
    detail: "Agree on the work, timeline and cost.",
  },
  {
    step: "03",
    title: "Deliver",
    detail: "Build, test and hand over the solution.",
  },
];

function Arrow() {
  return (
    <ArrowRight
      className="h-4 w-4 shrink-0"
      aria-hidden="true"
    />
  );
}

export function CommercialServices() {
  return (
    <section
      id="solutions"
      aria-labelledby="home-services-title"
      className="ember-section border-t border-white/10 px-5 py-16 md:px-8 md:py-24"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-9 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <p className="ember-kicker mb-4">
              What we do
            </p>

            <h2
              id="home-services-title"
              className="ember-title max-w-2xl text-3xl font-semibold md:text-4xl"
            >
              Digital solutions for real business needs.
            </h2>
          </div>

          <Link
            href="/solutions"
            className="ember-link shrink-0"
          >
            View all services
            <Arrow />
          </Link>
        </div>

        <div className="grid gap-5 lg:grid-cols-[1.15fr_0.85fr]">
          {/* Primary commercial service */}

          <article className="ember-panel ember-service-card flex flex-col justify-between overflow-hidden p-6 md:p-9">
            <div>
              <div className="flex items-start justify-between gap-4">
                <span className="ember-icon">
                  <Globe2
                    className="h-6 w-6"
                    aria-hidden="true"
                  />
                </span>

                <span className="ember-muted text-right text-xs font-medium tracking-[0.16em]">
                  01 / DIGITAL PRESENCE
                </span>
              </div>

              <div className="my-8">
                <KineticGraphic kind="presence" />

                <p className="ember-muted mt-4 text-center text-[10px] font-medium uppercase tracking-[0.16em]">
                  Digital presence · Signature graphic
                </p>
              </div>

              <h3 className="ember-title max-w-lg text-2xl font-semibold md:text-3xl">
                Business Websites &amp; Digital Showrooms
              </h3>

              <p className="ember-copy mt-4 max-w-lg text-sm leading-7 md:text-base">
                Give your business a professional online
                home where customers can understand what
                you offer and get in touch.
              </p>
            </div>

            <div>
              <div className="mt-7 grid gap-2 sm:grid-cols-3">
                {websiteEssentials.map((item) => (
                  <div
                    key={item}
                    className="ember-copy flex items-start gap-2 rounded-xl border border-white/10 bg-black/20 p-3 text-xs leading-5"
                  >
                    <CheckCircle2
                      className="ember-accent mt-0.5 h-4 w-4 shrink-0"
                      aria-hidden="true"
                    />

                    <span>{item}</span>
                  </div>
                ))}
              </div>

              <Link
                href="/contact?service=business-website#contact-form"
                className="ember-button ember-button-primary mt-7 w-fit"
              >
                Discuss a business website
                <Arrow />
              </Link>
            </div>
          </article>

          {/* Secondary services */}

          <div className="grid gap-5">
            {otherServices.map((service) => {
              const Icon = service.icon;

              return (
                <article
                  key={service.number}
                  className="ember-panel ember-service-card flex min-w-0 flex-col justify-between overflow-hidden p-6 md:p-8"
                >
                  <div className="flex items-start justify-between gap-3">
                    <span className="ember-icon">
                      <Icon
                        className="h-6 w-6"
                        aria-hidden="true"
                      />
                    </span>

                    <span className="ember-muted text-xs font-medium tracking-[0.2em]">
                      {service.number}
                    </span>
                  </div>

                  <div className="mt-5">
                    <KineticGraphic
                      kind={service.graphic}
                      compact
                    />
                  </div>

                  <div className="mt-5">
                    <h3 className="ember-title text-xl font-semibold md:text-2xl">
                      {service.title}
                    </h3>

                    <p className="ember-copy mt-3 max-w-md text-sm leading-7">
                      {service.description}
                    </p>
                  </div>

                  <Link
                    href={service.href}
                    className="ember-link mt-5 w-fit"
                  >
                    Explore service
                    <Arrow />
                  </Link>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export function DeliveryProcess() {
  return (
    <section
      aria-labelledby="home-process-title"
      className="ember-section px-5 py-16 md:px-8 md:py-20"
    >
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col justify-between gap-5 border-b border-white/10 pb-7 md:flex-row md:items-end">
          <div>
            <p className="ember-kicker mb-4">
              Working with GID
            </p>

            <h2
              id="home-process-title"
              className="ember-title text-2xl font-semibold md:text-3xl"
            >
              A straightforward way to get started.
            </h2>
          </div>

          <Link
            href="/contact?service=consultation#contact-form"
            className="ember-link w-fit"
          >
            Start a conversation
            <Arrow />
          </Link>
        </div>

        <div className="grid gap-5 pt-7 md:grid-cols-3">
          {process.map((item) => (
            <article
              key={item.step}
              className="ember-panel flex items-start gap-4 p-6"
            >
              <span className="ember-accent text-sm font-semibold">
                {item.step}
              </span>

              <div>
                <h3 className="text-lg font-semibold">
                  {item.title}
                </h3>

                <p className="ember-copy mt-2 text-sm leading-6">
                  {item.detail}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function CommercialCTA() {
  return (
    <section
      id="contact"
      aria-labelledby="home-contact-title"
      className="ember-section px-5 pb-20 pt-4 md:px-8 md:pb-24"
    >
      <div className="ember-cta mx-auto flex max-w-7xl flex-col items-start justify-between gap-7 p-7 md:p-10 lg:flex-row lg:items-center">
        <div>
          <p className="ember-kicker mb-4">
            Build with GID
          </p>

          <h2
            id="home-contact-title"
            className="ember-title text-2xl font-semibold md:text-3xl"
          >
            Have a project in mind?
          </h2>

          <p className="ember-copy mt-4 max-w-lg text-sm leading-7">
            Tell us what you need. We&apos;ll discuss
            the right scope and next steps with you.
          </p>
        </div>

        <Link
          href="/contact?service=consultation#contact-form"
          className="ember-button ember-button-primary shrink-0"
        >
          Discuss your project
          <Arrow />
        </Link>
      </div>
    </section>
  );
}
