
import Link from "next/link";
import type { Metadata } from "next";
import type { LucideIcon } from "lucide-react";
import {
  ArrowRight,
  CheckCircle2,
  Globe2,
  LayoutDashboard,
  Mail,
  Megaphone,
  Wrench,
  Workflow,
} from "lucide-react";

import KineticGraphic from "../_components/KineticGraphic";
import "../_design/ember-arrival.css";

export const metadata: Metadata = {
  title: "Business Websites & Digital Services",
  description:
    "Explore GID Business Presence, custom software, business visibility, automation and website maintenance services from GID Technologies.",
  alternates: {
    canonical: "/solutions",
  },
};

type SupportingService = {
  id: string;
  number: string;
  title: string;
  description: string;
  outcome: string;
  features: string[];
  serviceType: string;
  icon: LucideIcon;
  graphic?: "presence" | "systems" | "growth";
};

const presenceDeliverables = [
  "Responsive business website",
  "Clear products and services presentation",
  "Customer contact and enquiry options",
  "Basic search and social sharing setup",
  "Testing, launch and handover",
];

const businessOutcomes = [
  "Establish a professional online presence",
  "Present products and services clearly",
  "Improve customer contact paths",
  "Build tools for specific business needs",
];

const supportingServices: SupportingService[] = [
  {
    id: "visibility-systems",
    number: "02",
    title: "Business Visibility",
    description:
      "Improve how customers discover, understand and connect with your business.",
    outcome: "Be easier to discover and understand.",
    features: [
      "Digital presence review",
      "Business profile and positioning",
      "Campaign and enquiry guidance",
    ],
    serviceType: "visibility-system",
    icon: Megaphone,
    graphic: "growth",
  },
  {
    id: "custom-platforms",
    number: "03",
    title: "Custom Software",
    description:
      "Web platforms, dashboards and internal tools designed around your requirements.",
    outcome: "Make technology work around your business.",
    features: [
      "Workflow and requirements planning",
      "Custom interface development",
      "Testing and deployment support",
    ],
    serviceType: "custom-platform",
    icon: LayoutDashboard,
    graphic: "systems",
  },
  {
    id: "automation",
    number: "04",
    title: "Business Automation",
    description:
      "Reduce repetitive tasks and connect processes through practical digital workflows.",
    outcome: "Spend less time on repetitive work.",
    features: [
      "Workflow assessment",
      "Forms and information routing",
      "Notifications and follow-up systems",
    ],
    serviceType: "automation",
    icon: Workflow,
  },
  {
    id: "digital-care",
    number: "05",
    title: "Digital Care",
    description:
      "Keep your existing website or digital service maintained and properly supported.",
    outcome: "Keep your digital presence dependable.",
    features: [
      "Website and content updates",
      "Technical maintenance",
      "Agreed monitoring and support",
    ],
    serviceType: "digital-care",
    icon: Wrench,
  },
];

const processSteps = [
  {
    number: "01",
    title: "Tell us what you need",
    description:
      "Share your business goals, current challenges or project idea.",
  },
  {
    number: "02",
    title: "Agree on the scope",
    description:
      "We define deliverables, responsibilities, cost and timeline.",
  },
  {
    number: "03",
    title: "Build and deliver",
    description:
      "We execute the agreed work, test it and complete handover.",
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

function CheckItem({ children }: { children: string }) {
  return (
    <div className="ember-copy flex items-start gap-3 text-sm leading-6">
      <CheckCircle2
        className="ember-accent mt-1 h-4 w-4 shrink-0"
        aria-hidden="true"
      />
      <span>{children}</span>
    </div>
  );
}

function ServiceCard({
  service,
}: {
  service: SupportingService;
}) {
  const Icon = service.icon;

  return (
    <article
      id={service.id}
      aria-labelledby={`${service.id}-title`}
      className="ember-panel ember-service-card ember-section flex min-w-0 flex-col overflow-hidden p-6 md:p-8"
    >
      <div className="flex items-center justify-between gap-4">
        <span className="ember-icon">
          <Icon
            className="h-6 w-6"
            aria-hidden="true"
          />
        </span>

        <span className="ember-muted text-xs font-medium tracking-[0.18em]">
          {service.number} / SERVICE
        </span>
      </div>

      {service.graphic && (
        <div className="mt-6">
          <KineticGraphic
            kind={service.graphic}
            compact
          />
        </div>
      )}

      <div className="mt-6">
        <h3
          id={`${service.id}-title`}
          className="ember-title text-2xl font-semibold md:text-3xl"
        >
          {service.title}
        </h3>

        <p className="ember-accent mt-3 text-sm font-medium leading-6">
          {service.outcome}
        </p>

        <p className="ember-copy mt-3 max-w-lg text-sm leading-7">
          {service.description}
        </p>
      </div>

      <div className="mt-6 flex-1 space-y-3 border-t border-white/10 pt-6">
        {service.features.map((feature) => (
          <CheckItem key={feature}>
            {feature}
          </CheckItem>
        ))}
      </div>

      <Link
        href={`/contact?service=${service.serviceType}#contact-form`}
        className="ember-link mt-7 w-fit"
      >
        Discuss this service
        <Arrow />
      </Link>
    </article>
  );
}

export default function SolutionsPage() {
  return (
    <main className="gid-ember-home min-h-screen">

      {/* SOLUTIONS INTRODUCTION */}

      <section
        aria-labelledby="solutions-title"
        className="ember-hero ember-section px-5 pb-14 pt-28 md:px-8 md:pb-20 md:pt-36"
      >
        <div
          className="ember-flight-field"
          aria-hidden="true"
        />

        <div
          className="ember-atmosphere"
          aria-hidden="true"
        />

        <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
          <div>
            <p className="ember-kicker mb-5">
              GID Technologies · Solutions
            </p>

            <h1
              id="solutions-title"
              className="ember-title max-w-4xl text-4xl font-semibold sm:text-5xl lg:text-6xl"
            >
              Better digital presence.{" "}
              <span className="ember-accent">
                Better ways to work.
              </span>
            </h1>

            <p className="ember-copy mt-6 max-w-2xl text-base leading-8 md:text-lg">
              We build business websites, digital tools
              and practical solutions that help
              organisations present themselves clearly
              and work more effectively.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="#business-websites"
                className="ember-button ember-button-primary"
              >
                Explore Business Presence
                <Arrow />
              </Link>

              <Link
                href="/contact?service=consultation#contact-form"
                className="ember-button ember-button-secondary"
              >
                Talk to GID
                <Arrow />
              </Link>
            </div>
          </div>

          <div className="ember-panel p-6 md:p-8">
            <p className="ember-kicker">
              Built around your business
            </p>

            <h2 className="ember-title mt-4 text-xl font-semibold md:text-2xl">
              Technology with a clear purpose.
            </h2>

            <div className="mt-6 grid gap-4">
              {businessOutcomes.map((item) => (
                <div
                  key={item}
                  className="rounded-xl border border-white/10 bg-black/20 p-4"
                >
                  <CheckItem>{item}</CheckItem>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* PRIMARY COMMERCIAL SERVICE */}

      <section
        id="business-websites"
        aria-labelledby="presence-title"
        className="ember-section border-t border-white/10 px-5 py-14 md:px-8 md:py-20"
      >
        <div className="mx-auto max-w-7xl">
          <div className="mb-7">
            <p className="ember-kicker mb-3">
              Our primary business solution
            </p>

            <h2 className="ember-title text-2xl font-semibold md:text-3xl">
              Establish a stronger digital presence.
            </h2>
          </div>

          <div className="ember-panel overflow-hidden">
            <div className="grid lg:grid-cols-[1.05fr_0.95fr]">
              <div className="flex min-w-0 flex-col justify-center p-6 md:p-10 lg:p-12">
                <div className="flex flex-wrap items-center gap-4">
                  <span className="ember-icon">
                    <Globe2
                      className="h-6 w-6"
                      aria-hidden="true"
                    />
                  </span>

                  <span className="ember-muted text-xs font-medium tracking-[0.16em]">
                    01 / BUSINESS PRESENCE
                  </span>
                </div>

                <div className="my-7">
                  <KineticGraphic kind="presence" />

                  <p className="ember-muted mt-3 text-center text-[10px] font-medium uppercase tracking-[0.16em]">
                    Digital presence · Signature graphic
                  </p>
                </div>

                <h2
                  id="presence-title"
                  className="ember-title max-w-xl text-3xl font-semibold md:text-4xl"
                >
                  Give your business a professional
                  home online.
                </h2>

                <p className="ember-copy mt-5 max-w-lg text-base leading-8">
                  A well-structured website helps
                  customers understand your business,
                  explore what you offer and know how
                  to reach you.
                </p>

                <p className="ember-copy mt-4 max-w-lg text-sm leading-7">
                  Suitable for growing businesses,
                  professional services, schools,
                  organisations and brands establishing
                  a stronger digital presence.
                </p>

                <Link
                  href="/contact?service=business-website#contact-form"
                  className="ember-button ember-button-primary mt-8 w-fit"
                >
                  Discuss Your Website
                  <Arrow />
                </Link>
              </div>

              <div className="flex flex-col justify-center border-t border-white/10 bg-black/20 p-6 md:p-10 lg:border-l lg:border-t-0">
                <p className="ember-kicker">
                  What we deliver
                </p>

                <h3 className="ember-title mt-4 text-2xl font-semibold">
                  A practical foundation for your
                  online presence.
                </h3>

                <div className="mt-7 grid gap-3">
                  {presenceDeliverables.map((item) => (
                    <div
                      key={item}
                      className="rounded-xl border border-white/10 bg-white/[0.025] px-4 py-4"
                    >
                      <CheckItem>{item}</CheckItem>
                    </div>
                  ))}
                </div>

                <div className="mt-7 rounded-2xl border border-white/10 bg-white/[0.025] p-5">
                  <p className="ember-accent text-sm font-semibold">
                    Scoped to your business
                  </p>

                  <p className="ember-copy mt-3 text-sm leading-7">
                    Project fees, delivery time,
                    hosting, domain costs and optional
                    integrations are confirmed in the
                    agreed proposal.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SUPPORTING COMMERCIAL SERVICES */}

      <section
        aria-labelledby="more-services-title"
        className="ember-section ember-section-alt border-y border-white/10 px-5 py-14 md:px-8 md:py-20"
      >
        <div className="mx-auto max-w-7xl">
          <div className="mb-9 max-w-3xl">
            <p className="ember-kicker mb-4">
              More ways we can help
            </p>

            <h2
              id="more-services-title"
              className="ember-title text-3xl font-semibold md:text-4xl"
            >
              Solutions shaped around your work.
            </h2>

            <p className="ember-copy mt-4 max-w-2xl text-sm leading-7 md:text-base">
              From helping customers discover your
              business to improving internal operations,
              we develop practical solutions around
              your requirements.
            </p>
          </div>

          <div className="grid gap-5 lg:grid-cols-2">
            {supportingServices.map((service) => (
              <ServiceCard
                key={service.id}
                service={service}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ENGAGEMENT PROCESS */}

      <section
        aria-labelledby="process-title"
        className="ember-section px-5 py-14 md:px-8 md:py-20"
      >
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col justify-between gap-5 border-b border-white/10 pb-7 md:flex-row md:items-end">
            <div>
              <p className="ember-kicker mb-4">
                Working with GID
              </p>

              <h2
                id="process-title"
                className="ember-title text-2xl font-semibold md:text-3xl"
              >
                Clear scope. Practical delivery.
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
            {processSteps.map((step) => (
              <article
                key={step.number}
                className="ember-panel flex items-start gap-4 p-6"
              >
                <span className="ember-accent text-sm font-semibold">
                  {step.number}
                </span>

                <div>
                  <h3 className="ember-title text-lg font-semibold">
                    {step.title}
                  </h3>

                  <p className="ember-copy mt-3 text-sm leading-6">
                    {step.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CUSTOMER ACTION */}

      <section
        aria-labelledby="solutions-contact-title"
        className="ember-section px-5 pb-20 pt-4 md:px-8 md:pb-24"
      >
        <div className="ember-cta mx-auto flex max-w-7xl flex-col items-start justify-between gap-7 p-7 md:p-10 lg:flex-row lg:items-center">
          <div>
            <p className="ember-kicker mb-4">
              Build with GID
            </p>

            <h2
              id="solutions-contact-title"
              className="ember-title text-2xl font-semibold md:text-3xl"
            >
              Tell us what your business needs.
            </h2>

            <p className="ember-copy mt-4 max-w-xl text-sm leading-7">
              Whether you need a website, a digital
              tool or help improving an existing
              process, start with a conversation.
            </p>
          </div>

          <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
            <Link
              href="/contact?service=consultation#contact-form"
              className="ember-button ember-button-primary"
            >
              Start a Project
              <Arrow />
            </Link>

            <a
              href="mailto:gidtech8@gmail.com?subject=Business%20Enquiry%20-%20GID%20Technologies"
              className="ember-button ember-button-secondary"
            >
              <Mail
                className="h-4 w-4 shrink-0"
                aria-hidden="true"
              />
              Email GID
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
