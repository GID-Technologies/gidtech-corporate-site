
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import HeroWorld from "./HeroWorld";

/**
 * GID TECHNOLOGIES
 *
 * Cinematic Business World V2.1
 * Clean Cinematic Composition
 *
 * The cinematic city is the primary visual.
 * Business value is communicated through clear
 * messaging rather than simulated dashboard data.
 *
 * Ownership: Cinematic Hero Workstream
 */

const businessBenefits = [
  {
    number: "01",
    title: "Digital presence",
    description:
      "Give your business a professional presence in the digital world.",
    tone: "cyan",
  },
  {
    number: "02",
    title: "Customer connection",
    description:
      "Make it easier for people to discover, understand and reach your business.",
    tone: "cyan",
  },
  {
    number: "03",
    title: "Smarter operations",
    description:
      "Connect workflows and reduce unnecessary manual work.",
    tone: "cyan",
  },
  {
    number: "04",
    title: "Business intelligence",
    description:
      "Turn business information into clearer insights and decisions.",
    tone: "amber",
  },
  {
    number: "05",
    title: "Room to grow",
    description:
      "Build digital foundations that can evolve with your business.",
    tone: "amber",
  },
] as const;

function CompanyMessage() {
  return (
    <div
      data-gid-message
      className="relative z-20 min-w-0 px-5 pb-5 sm:px-10 xl:flex xl:flex-col xl:justify-center xl:px-0 xl:pb-0"
    >
      <div className="mx-auto w-full max-w-[620px] xl:mx-0 xl:max-w-[440px]">

        {/* Opening identity */}

        <div
          data-gid-eyebrow
          className="flex items-center gap-2.5"
        >
          <span
            aria-hidden="true"
            className="h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-200 shadow-[0_0_12px_rgba(165,243,252,0.6)]"
          />

          <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-cyan-100/85">
            Connected system
          </p>
        </div>

        {/* Main company statement */}

        <h1
          id="gid-hero-title"
          data-gid-headline
          className="mt-5 text-balance text-[clamp(2rem,9vw,3.5rem)] font-semibold leading-[1.04] tracking-[-0.055em] text-white xl:mt-6 xl:text-[clamp(2.8rem,3.6vw,4.6rem)] xl:leading-[0.98]"
        >
          Technology that makes businesses{" "}
          <span className="text-cyan-300">
            work better.
          </span>
        </h1>

        {/* Core capabilities */}

        <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-2 text-[9px] font-semibold uppercase tracking-[0.08em] text-white/65">
          {[
            "Presence",
            "Operations",
            "Automation",
            "Intelligence",
          ].map((item) => (
            <span
              key={item}
              className="flex items-center gap-1.5"
            >
              <span
                aria-hidden="true"
                className="h-[3px] w-[3px] rounded-full bg-cyan-300"
              />

              {item}
            </span>
          ))}
        </div>

        {/* Company description */}

        <p
          data-gid-description
          className="mt-5 max-w-[420px] text-sm leading-6 text-white/80 sm:text-base sm:leading-7 xl:mt-6"
        >
          GID builds professional websites, custom
          software and connected digital solutions
          that help businesses operate better.
        </p>

        {/* Commercial actions */}

        <div
          data-gid-actions
          className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap xl:mt-7"
        >
          <Link
            href="/solutions"
            className="group inline-flex min-h-12 items-center justify-center gap-3 rounded-xl border border-cyan-200/50 bg-[#10242e] px-4 py-3 text-center text-[13px] font-semibold text-cyan-50 transition-colors hover:bg-[#173642] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-200"
          >
            Explore Business Solutions

            <ArrowRight
              size={15}
              className="shrink-0"
              aria-hidden="true"
            />
          </Link>

          <Link
            href="/contact?service=consultation#contact-form"
            className="inline-flex min-h-12 items-center justify-center gap-3 rounded-xl border border-white/20 bg-[#081018] px-4 py-3 text-[13px] font-medium text-white transition-colors hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-200"
          >
            Discuss a project

            <ArrowRight
              size={15}
              className="shrink-0"
              aria-hidden="true"
            />
          </Link>
        </div>

        {/* Company credibility */}

        <div className="mt-5 flex flex-wrap gap-x-4 gap-y-2 text-[10px] leading-4 text-white/60 xl:mt-7">
          <span>Registered company</span>
          <span>RC 9595315</span>

          <Link
            href="/products"
            className="text-cyan-100 hover:underline"
          >
            Explore GID products
          </Link>
        </div>

      </div>
    </div>
  );
}

function BusinessValueRail() {
  return (
    <aside
      data-gid-flow
      aria-labelledby="gid-business-value-title"
      className="relative z-20 min-w-0 px-5 pb-3 sm:px-10 xl:col-start-3 xl:row-start-1 xl:self-center xl:px-0 xl:pb-0"
    >
      <div className="mx-auto max-w-[620px] xl:max-w-none xl:rounded-2xl xl:bg-[#020407]/65 xl:px-3 xl:py-5">

        <h2
          id="gid-business-value-title"
          className="mb-5 text-[11px] font-semibold uppercase leading-5 tracking-[0.14em] text-cyan-100 xl:mb-6"
        >
          How GID powers your business
        </h2>

        <ol className="relative space-y-5">

          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-6 left-[7px] top-2 w-px bg-gradient-to-b from-cyan-300/60 via-cyan-300/25 to-orange-300/60"
          />

          {businessBenefits.map((benefit) => {
            const accent =
              benefit.tone === "cyan"
                ? "border-cyan-300/70 text-cyan-200"
                : "border-orange-300/70 text-orange-200";

            return (
              <li
                key={benefit.number}
                data-gid-flow-step={benefit.number}
                className="relative grid grid-cols-[16px_1fr] gap-3"
              >
                <span
                  aria-hidden="true"
                  className={[
                    "relative z-10 mt-0.5",
                    "flex h-[15px] w-[15px]",
                    "items-center justify-center",
                    "rounded-full border bg-[#03080d]",
                    accent,
                  ].join(" ")}
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-current" />
                </span>

                <div>
                  <p className="text-xs font-semibold leading-5 text-white/95 xl:text-[11px] xl:leading-4">
                    {benefit.title}
                  </p>

                  <p className="mt-1 text-xs leading-5 text-white/70 xl:text-[11px] xl:leading-[1.55]">
                    {benefit.description}
                  </p>
                </div>
              </li>
            );
          })}
        </ol>

      </div>
    </aside>
  );
}

export default function GIDHeroV2() {
  return (
    <section
      id="gid-hero-v2"
      aria-labelledby="gid-hero-title"
      className="relative isolate overflow-hidden bg-[#020407] pb-8 pt-[calc(var(--gid-header-height,77px)_+_28px)] text-white xl:pb-0 xl:pt-[var(--gid-header-height,77px)]"
    >
      <div className="relative mx-auto grid min-w-0 max-w-[1920px] grid-cols-1 gap-4 xl:min-h-[max(640px,calc(100svh-77px))] xl:grid-cols-[minmax(280px,0.85fr)_minmax(0,1.9fr)_180px] xl:items-center xl:gap-6 xl:px-8 xl:pb-16 xl:pt-6 2xl:grid-cols-[minmax(310px,0.85fr)_minmax(0,1.9fr)_190px] 2xl:px-12">

        {/* 01 — Company message */}

        <CompanyMessage />

        {/* 02 — Unobstructed cinematic business world */}

        <div
          data-gid-cinematic-stage
          className="relative aspect-video min-w-0 xl:absolute xl:inset-0 xl:aspect-auto"
        >
          <HeroWorld />
        </div>

        {/*
          Desktop centre intentionally left open.

          No floating dashboard cards.
          No simulated financial figures.
          No intelligence tray.

          The cinematic environment is allowed
          to communicate the story independently.
        */}

        {/* 03 — Business value explanation */}

        <BusinessValueRail />

        {/* Desktop scroll cue */}

        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-6 left-8 z-20 hidden items-center gap-2.5 xl:flex"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-cyan-200/75" />

          <span className="text-[9px] font-semibold uppercase tracking-[0.2em] text-white/65">
            Explore GID below
          </span>
        </div>

      </div>

      {/* Transition into the corporate design system */}

      <div
        aria-hidden="true"
        className="pointer-events-none h-8"
        style={{
          background:
            "linear-gradient(180deg,#020407,var(--gid-color-ink,#131b2e))",
        }}
      />

    </section>
  );
}
