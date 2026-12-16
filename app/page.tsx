import Link from "next/link";
import type { Metadata } from "next";
import {
  ArrowRight,
  CheckCircle2,
  Globe2,
  Layers3,
  Workflow,
} from "lucide-react";

import ProductScreenshot from "./_components/ProductScreenshot";
import "./_design/ember-arrival.css";

export const metadata: Metadata = {
  title: "Business Websites, Software & Digital Solutions",
  description:
    "GID Technologies builds professional business websites, custom software and practical digital solutions for growing organisations.",
  alternates: { canonical: "/" },
};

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
  },
  {
    number: "03",
    title: "Visibility & Automation",
    description:
      "Improve how customers reach you and simplify repetitive business processes.",
    href: "/solutions#visibility-systems",
    icon: Workflow,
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
  return <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />;
}

function ProductionHero() {
  return (
    <section
      id="home"
      aria-labelledby="home-title"
      className="ember-hero ember-section px-5 pb-16 pt-28 md:px-8 md:pb-24 md:pt-36 lg:pt-40"
    >
      <div className="ember-flight-field" aria-hidden="true" />

      <div className="ember-atmosphere" aria-hidden="true" />

      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:min-h-[540px] lg:grid-cols-[1.07fr_0.93fr] lg:gap-14">
        <div className="relative min-w-0">
          <p className="ember-kicker mb-6">GID Technologies · Lagos, Nigeria</p>

          <h1
            id="home-title"
            className="ember-title max-w-4xl text-4xl font-semibold leading-[1.1] sm:text-5xl md:text-6xl lg:text-[4rem] lg:leading-[1.07]"
          >
            Professional websites and software for{" "}
            <span className="ember-accent">growing businesses.</span>
          </h1>

          <p className="ember-copy mt-6 max-w-xl text-base leading-8 md:text-lg">
            We help businesses present their services clearly, make customer
            enquiries easier and improve daily work with practical digital
            solutions.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/solutions"
              className="ember-button ember-button-primary"
            >
              Explore services
              <Arrow />
            </Link>

            <Link
              href="/contact?service=consultation#contact-form"
              className="ember-button ember-button-secondary"
            >
              Discuss a project
              <Arrow />
            </Link>
          </div>

          <div className="ember-muted mt-9 flex flex-wrap gap-x-6 gap-y-3 border-t border-white/10 pt-5 text-xs">
            <span>Registered company · RC 9595315</span>

            <span>Live product · StatBet</span>
          </div>
        </div>

        <div className="relative min-w-0">
          <div className="ember-panel ember-proof-panel overflow-hidden p-4 sm:p-5">
            <div className="mb-4 flex items-center justify-between gap-4 border-b border-white/10 pb-4">
              <div>
                <p className="ember-muted text-[10px] font-semibold uppercase tracking-[0.22em]">
                  Work from our team
                </p>

                <p className="mt-2 text-base font-semibold">
                  StatBet · Football Intelligence
                </p>
              </div>

              <span className="inline-flex shrink-0 items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/5 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-emerald-300">
                <span
                  className="h-1.5 w-1.5 rounded-full bg-emerald-400"
                  aria-hidden="true"
                />
                Live
              </span>
            </div>

            <div className="overflow-hidden rounded-xl border border-white/10 bg-black">
              <ProductScreenshot
                src="/work/StatBet Homepage.png"
                alt="Screenshot of StatBet, a live GID Technologies product"
                priority
                cropTop={10}
                zoom={1.14}
              />
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
              <p className="ember-muted text-xs">
                Explore a working digital product.
              </p>

              <a
                href="https://statbet.gidtechnologies.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="ember-link"
              >
                Visit StatBet
                <Arrow />
              </a>
            </div>
          </div>

          <div className="ember-muted mt-4 flex items-center justify-end gap-3 text-[10px] font-medium uppercase tracking-[0.18em]">
            <span className="h-px w-8 bg-[#FD684A]/60" aria-hidden="true" />
            Built by GID Technologies
          </div>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <main className="gid-ember-home">
      <ProductionHero />

      {/* COMMERCIAL SERVICES */}

      <section
        id="solutions"
        aria-labelledby="home-services-title"
        className="ember-section border-t border-white/10 px-5 py-16 md:px-8 md:py-24"
      >
        <div className="mx-auto max-w-7xl">
          <div className="mb-9 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <p className="ember-kicker mb-4">What we do</p>

              <h2
                id="home-services-title"
                className="ember-title max-w-2xl text-3xl font-semibold md:text-4xl"
              >
                Digital solutions for real business needs.
              </h2>
            </div>

            <Link href="/solutions" className="ember-link shrink-0">
              View all services
              <Arrow />
            </Link>
          </div>

          <div className="grid gap-5 lg:grid-cols-[1.15fr_0.85fr]">
            {/* PRIMARY COMMERCIAL SERVICE */}

            <article className="ember-panel ember-service-card flex flex-col justify-between overflow-hidden p-6 md:p-9">
              <div>
                <div className="flex items-start justify-between gap-4">
                  <span className="ember-icon">
                    <Globe2 className="h-6 w-6" aria-hidden="true" />
                  </span>

                  <span className="ember-muted text-right text-xs font-medium tracking-[0.16em]">
                    01 / DIGITAL PRESENCE
                  </span>
                </div>

                <div className="relative my-8 overflow-hidden rounded-2xl border border-white/10 bg-[#0D1424] px-5 py-8 sm:px-8">
                  <div
                    className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(253,104,74,0.14),transparent_65%)]"
                    aria-hidden="true"
                  />

                  <div
                    className="relative mx-auto max-w-[340px] rounded-xl border border-[#FF947B]/25 bg-[#202B40] p-3 shadow-2xl"
                    aria-hidden="true"
                  >
                    <div className="mb-3 flex items-center gap-1.5 border-b border-white/10 pb-3">
                      <span className="h-2 w-2 rounded-full bg-[#FD684A]" />
                      <span className="h-2 w-2 rounded-full bg-white/20" />
                      <span className="h-2 w-2 rounded-full bg-white/20" />
                    </div>

                    <div className="grid grid-cols-[1.2fr_0.8fr] gap-4">
                      <div className="space-y-3 py-3">
                        <div className="h-2 w-4/5 rounded-full bg-[#F2EEE5]" />
                        <div className="h-2 w-3/5 rounded-full bg-[#F2EEE5]/80" />
                        <div className="h-1 w-full rounded-full bg-white/20" />
                        <div className="h-1 w-3/4 rounded-full bg-white/20" />
                        <div className="h-5 w-20 rounded-full bg-[#FD684A]" />
                      </div>

                      <div className="relative min-h-[96px] overflow-hidden rounded-lg border border-white/10 bg-[#131B2E]">
                        <div className="absolute inset-5 rotate-[-25deg] rounded-[35%] border-[5px] border-[#FD684A]/60" />
                        <div className="absolute inset-7 rotate-[25deg] rounded-full border border-[#FF947B]/50" />
                      </div>
                    </div>

                    <div className="mt-3 grid grid-cols-3 gap-2">
                      {[1, 2, 3].map((item) => (
                        <div
                          key={item}
                          className="rounded-md border border-white/10 bg-[#131B2E] p-2"
                        >
                          <div className="mb-2 h-3 w-3 rounded bg-[#FD684A]/50" />
                          <div className="h-1 w-full rounded-full bg-white/20" />
                        </div>
                      ))}
                    </div>
                  </div>

                  <p className="ember-muted relative mt-5 text-center text-[10px] font-medium uppercase tracking-[0.16em]">
                    Digital presence · Design concept
                  </p>
                </div>

                <h3 className="ember-title max-w-lg text-2xl font-semibold md:text-3xl">
                  Business Websites &amp; Digital Showrooms
                </h3>

                <p className="ember-copy mt-4 max-w-lg text-sm leading-7 md:text-base">
                  Give your business a professional online home where customers
                  can understand what you offer and get in touch.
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

            {/* SECONDARY SERVICES */}

            <div className="grid gap-5">
              {otherServices.map((service) => {
                const Icon = service.icon;

                return (
                  <article
                    key={service.number}
                    className="ember-panel ember-service-card flex flex-col justify-between p-6 md:p-8"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <span className="ember-icon">
                        <Icon className="h-6 w-6" aria-hidden="true" />
                      </span>

                      <span className="ember-muted text-xs font-medium tracking-[0.2em]">
                        {service.number}
                      </span>
                    </div>

                    <div className="mt-6">
                      <h3 className="ember-title text-xl font-semibold md:text-2xl">
                        {service.title}
                      </h3>

                      <p className="ember-copy mt-3 max-w-md text-sm leading-7">
                        {service.description}
                      </p>
                    </div>

                    <Link href={service.href} className="ember-link mt-6 w-fit">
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

      {/* GENUINE PRODUCT EVIDENCE */}

      <section
        id="work"
        aria-labelledby="home-work-title"
        className="ember-section ember-section-alt border-y border-white/10 px-5 py-16 md:px-8 md:py-24"
      >
        <div className="ember-panel mx-auto grid max-w-7xl overflow-hidden lg:grid-cols-[0.9fr_1.1fr]">
          <div className="flex min-w-0 flex-col justify-center p-7 md:p-10">
            <p className="ember-kicker">Proof of work</p>

            <h2
              id="home-work-title"
              className="ember-title mt-5 text-3xl font-semibold md:text-4xl"
            >
              Built, launched and available to explore.
            </h2>

            <p className="ember-copy mt-5 max-w-md text-sm leading-7 md:text-base">
              StatBet is a live football-intelligence platform built by GID
              Technologies. Explore the product or see how we present our work.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="https://statbet.gidtechnologies.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="ember-button ember-button-primary"
              >
                Explore StatBet
                <Arrow />
              </a>

              <Link
                href="/statbet"
                className="ember-button ember-button-secondary"
              >
                Our work
                <Arrow />
              </Link>
            </div>
          </div>

          <div className="flex min-w-0 flex-col justify-center border-t border-white/10 bg-[#0D1424] p-4 sm:p-6 lg:border-l lg:border-t-0">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <span className="ember-copy text-xs font-medium">
                StatBet · Performance Tracking
              </span>

              <span className="ember-muted text-[10px] font-medium uppercase tracking-[0.15em]">
                Product screenshot
              </span>
            </div>

            <div className="overflow-hidden rounded-xl border border-white/10 bg-black">
              <ProductScreenshot
                src="/work/StatBet Performance.png"
                alt="StatBet performance tracking interface"
                cropTop={3}
                zoom={1.03}
              />
            </div>
          </div>
        </div>
      </section>

      {/* DELIVERY PROCESS */}

      <section
        aria-labelledby="home-process-title"
        className="ember-section px-5 py-16 md:px-8 md:py-20"
      >
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col justify-between gap-5 border-b border-white/10 pb-7 md:flex-row md:items-end">
            <div>
              <p className="ember-kicker mb-4">Working with GID</p>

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
                  <h3 className="text-lg font-semibold">{item.title}</h3>

                  <p className="ember-copy mt-2 text-sm leading-6">
                    {item.detail}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL COMMERCIAL CTA */}

      <section
        id="contact"
        aria-labelledby="home-contact-title"
        className="ember-section px-5 pb-20 pt-4 md:px-8 md:pb-24"
      >
        <div className="ember-cta mx-auto flex max-w-7xl flex-col items-start justify-between gap-7 p-7 md:p-10 lg:flex-row lg:items-center">
          <div>
            <p className="ember-kicker mb-4">Build with GID</p>

            <h2
              id="home-contact-title"
              className="ember-title text-2xl font-semibold md:text-3xl"
            >
              Have a project in mind?
            </h2>

            <p className="ember-copy mt-4 max-w-lg text-sm leading-7">
              Tell us what you need. We&apos;ll discuss the right scope and next
              steps with you.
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
    </main>
  );
}
