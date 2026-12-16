"use client";

import Link from "next/link";
import {
  ArrowRight,
  Boxes,
  CreditCard,
  MessageSquareText,
  ReceiptText,
  ShoppingBag,
  UserRound,
  type LucideIcon,
} from "lucide-react";

import HeroWorld from "./HeroWorld";

/**
 * GID TECHNOLOGIES
 * HERO V2.0 — CINEMATIC BUSINESS WORLD
 *
 * Full-bleed cinematic environment.
 * Blender supplies the physical business world.
 * React supplies the business intelligence interface.
 *
 * All displayed figures are illustrative.
 */

type Signal = {
  id: string;
  label: string;
  value: string;
  description: string;
  icon: LucideIcon;
  tone: "cyan" | "amber";
};

const signals: Signal[] = [
  {
    id: "customer",
    label: "Customer",
    value: "Active profile",
    description: "Connected",
    icon: UserRound,
    tone: "cyan",
  },
  {
    id: "enquiry",
    label: "Enquiry",
    value: "12",
    description: "Sample enquiries",
    icon: MessageSquareText,
    tone: "cyan",
  },
  {
    id: "order",
    label: "Order",
    value: "#2481",
    description: "Sample order",
    icon: ShoppingBag,
    tone: "amber",
  },
  {
    id: "inventory",
    label: "Inventory",
    value: "127",
    description: "Sample stock units",
    icon: Boxes,
    tone: "cyan",
  },
  {
    id: "payment",
    label: "Payment",
    value: "\u20A6220,000",
    description: "Sample receipt",
    icon: CreditCard,
    tone: "cyan",
  },
  {
    id: "invoice",
    label: "Invoice",
    value: "\u20A6420,000",
    description: "Sample invoice",
    icon: ReceiptText,
    tone: "amber",
  },
];

const flowSteps = [
  {
    number: "01",
    title: "Business world",
    description: "Customers, enquiries, orders and activity.",
    tone: "cyan",
  },
  {
    number: "02",
    title: "GID core",
    description: "The connected operating system.",
    tone: "cyan",
  },
  {
    number: "03",
    title: "Connections",
    description: "Information and work move together.",
    tone: "amber",
  },
  {
    number: "04",
    title: "Intelligence",
    description: "Signals become risks, opportunities and priorities.",
    tone: "amber",
  },
  {
    number: "05",
    title: "Actionable clarity",
    description: "Know what deserves attention.",
    tone: "neutral",
  },
] as const;

function SignalCard({ item }: { item: Signal }) {
  const Icon = item.icon;
  const amber = item.tone === "amber";

  return (
    <div
      data-gid-signal={item.id}
      className="relative overflow-hidden rounded-xl border border-white/[0.14] bg-[#061018]/90 px-3 py-3 shadow-[0_12px_35px_rgba(0,0,0,0.45)] backdrop-blur-md"
    >
      <div
        aria-hidden="true"
        className={[
          "absolute left-0 top-3 h-6 w-[2px]",
          amber ? "bg-orange-400" : "bg-cyan-300",
        ].join(" ")}
      />

      <div className="flex items-center justify-between gap-2">
        <span
          className={[
            "flex items-center gap-1.5 text-[9px]",
            "font-semibold uppercase tracking-[0.1em]",
            amber ? "text-orange-200" : "text-cyan-200",
          ].join(" ")}
        >
          <Icon size={12} />
          {item.label}
        </span>

        <span className="text-[8px] text-white/40">Demo</span>
      </div>

      <p className="mt-2 text-[15px] font-semibold tracking-tight text-white">
        {item.value}
      </p>

      <p className="mt-1 text-[10px] leading-4 text-white/55">
        {item.description}
      </p>

      <div
        aria-hidden="true"
        className={[
          "mt-2.5 h-[2px] w-5",
          amber ? "bg-orange-400" : "bg-cyan-300",
        ].join(" ")}
      />
    </div>
  );
}

function MiniBars({
  values,
  amber = false,
}: {
  values: number[];
  amber?: boolean;
}) {
  return (
    <div aria-hidden="true" className="mt-2 flex h-6 items-end gap-1">
      {values.map((value, index) => (
        <span
          key={index}
          className={[
            "w-[4px] rounded-sm",
            amber ? "bg-orange-400" : "bg-cyan-400",
          ].join(" ")}
          style={{ height: `${value}%` }}
        />
      ))}
    </div>
  );
}

function IntelligenceTray() {
  return (
    <aside
      data-gid-intelligence
      aria-label="Illustrative business intelligence preview"
      className="relative overflow-hidden rounded-2xl border border-cyan-100/[0.18] bg-[#030d13]/90 px-4 py-3.5 shadow-[0_18px_50px_rgba(0,0,0,0.5)] backdrop-blur-xl sm:px-5"
    >
      <div
        aria-hidden="true"
        className="absolute inset-x-[20%] top-0 h-px bg-gradient-to-r from-transparent via-cyan-300/70 to-transparent"
      />

      <div className="text-center">
        <p className="text-[10px] font-bold uppercase tracking-[0.28em] text-cyan-200">
          Intelligence
        </p>

        <p className="mt-1 text-[10px] text-white/50">
          Three things need your attention
        </p>
      </div>

      <div className="mt-3 grid grid-cols-1 gap-4 sm:grid-cols-3 sm:divide-x sm:divide-white/10 sm:gap-0">
        <div data-gid-insight="cashflow" className="sm:pr-3">
          <p className="text-[9px] uppercase tracking-wider text-white/50">
            Cash flow
          </p>

          <p className="mt-1 text-lg font-semibold text-white">
            {"\u20A6840K"}
          </p>

          <p className="text-[9px] leading-4 text-white/50">
            Sample outstanding invoices
          </p>

          <MiniBars amber values={[30, 42, 37, 55, 65, 58, 79, 73, 95]} />
        </div>

        <div data-gid-insight="inventory" className="sm:px-3">
          <p className="text-[9px] uppercase tracking-wider text-white/50">
            Inventory
          </p>

          <p className="mt-1 text-lg font-semibold text-white">Low stock</p>

          <p className="text-[9px] leading-4 text-white/50">
            Sample replenishment alert
          </p>

          <div className="mt-4 h-[3px] overflow-hidden rounded-full bg-white/10">
            <div className="h-full w-[28%] rounded-full bg-orange-400" />
          </div>
        </div>

        <div data-gid-insight="opportunity" className="sm:pl-3">
          <p className="text-[9px] uppercase tracking-wider text-white/50">
            Opportunity
          </p>

          <p className="mt-1 text-lg font-semibold text-cyan-100">+34%</p>

          <p className="text-[9px] leading-4 text-white/50">
            Sample returning customers
          </p>

          <MiniBars values={[20, 35, 30, 47, 52, 65, 75, 86, 98]} />
        </div>
      </div>

      <p className="mt-3 text-center text-[9px] text-white/45">
        Illustrative interface. Not live business data.
      </p>
    </aside>
  );
}

function BusinessFlowRail() {
  return (
    <aside
      data-gid-flow
      aria-label="How GID powers your business"
      className="relative hidden self-center 2xl:block"
    >
      <p className="mb-6 text-[10px] font-bold uppercase leading-5 tracking-[0.15em] text-cyan-200">
        How GID powers
        <span className="block">your business</span>
      </p>

      <div className="relative space-y-5">
        <div
          aria-hidden="true"
          className="absolute bottom-5 left-[8px] top-4 w-px bg-gradient-to-b from-cyan-300/60 via-orange-400/50 to-white/10"
        />

        {flowSteps.map((step) => {
          const accent =
            step.tone === "cyan"
              ? "border-cyan-300/70 text-cyan-200"
              : step.tone === "amber"
                ? "border-orange-300/70 text-orange-200"
                : "border-white/40 text-white/60";

          return (
            <div
              key={step.number}
              data-gid-flow-step={step.number}
              className="relative grid grid-cols-[18px_1fr] gap-3"
            >
              <span
                aria-hidden="true"
                className={[
                  "relative z-10 mt-0.5 flex h-[17px] w-[17px]",
                  "items-center justify-center rounded-full",
                  "border bg-[#03080d]",
                  accent,
                ].join(" ")}
              >
                <span className="h-1.5 w-1.5 rounded-full bg-current" />
              </span>

              <div>
                <p className="flex items-center gap-2 text-[9px] font-semibold uppercase tracking-[0.06em] text-white/85">
                  <span className="text-white/40">{step.number}</span>

                  {step.title}
                </p>

                <p className="mt-1.5 text-[10px] leading-[1.6] text-white/60">
                  {step.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </aside>
  );
}

function BusinessWorldInterface() {
  const leftSignals = signals.slice(0, 3);
  const rightSignals = signals.slice(3);

  return (
    <div
      data-gid-stage
      className="relative flex min-w-0 flex-col xl:min-h-[530px]"
    >
      {/* Desktop event overlays */}
      <div className="relative hidden min-h-[330px] flex-1 xl:block">
        <div className="absolute left-0 top-2 bottom-5 flex w-[132px] flex-col justify-between 2xl:w-[140px]">
          {leftSignals.map((item) => (
            <SignalCard key={item.id} item={item} />
          ))}
        </div>

        <div className="absolute right-0 top-2 bottom-5 flex w-[132px] flex-col justify-between 2xl:w-[140px]">
          {rightSignals.map((item) => (
            <SignalCard key={item.id} item={item} />
          ))}
        </div>

        <div className="absolute inset-x-0 top-0 flex justify-center">
          <span className="rounded-full border border-white/10 bg-[#030a10]/65 px-3 py-1.5 text-[8px] font-semibold uppercase tracking-[0.2em] text-cyan-100/75 backdrop-blur-md">
            GID Business World
          </span>
        </div>
      </div>

      {/* Responsive event interface */}
      <div className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:hidden">
        {signals.map((item) => (
          <SignalCard key={item.id} item={item} />
        ))}
      </div>

      {/* Intelligence sits below the main visual focus */}
      <div className="relative z-30 mx-auto mt-4 w-full max-w-[620px] xl:w-[88%]">
        <IntelligenceTray />
      </div>
    </div>
  );
}

function CompanyMessage() {
  return (
    <div
      data-gid-message
      className="relative z-20 flex min-h-[720px] flex-col pt-10 sm:pt-14 xl:min-h-0 xl:justify-center xl:pt-0"
    >
      <div className="w-full max-w-[480px]">
        <div data-gid-eyebrow className="flex items-center gap-3">
          <span className="h-1.5 w-1.5 rounded-full bg-cyan-200 shadow-[0_0_16px_rgba(165,243,252,0.8)]" />

          <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-cyan-100/75">
            Connected system
          </p>
        </div>

        <h1
          data-gid-headline
          className="mt-6 text-balance text-[clamp(2.8rem,3.8vw,4.8rem)] font-semibold leading-[0.96] tracking-[-0.065em] text-white"
        >
          Technology that makes businesses{" "}
          <span className="text-cyan-300">work better.</span>
        </h1>

        <div className="mt-6 flex flex-wrap items-center gap-x-2 gap-y-2 text-[9px] font-semibold uppercase tracking-[0.12em] text-white/55">
          {["Presence", "Operations", "Automation", "Intelligence"].map(
            (item, index) => (
              <span key={item} className="flex items-center gap-2">
                {index > 0 && (
                  <span aria-hidden="true" className="text-cyan-300">
                    {"\u2022"}
                  </span>
                )}

                {item}
              </span>
            ),
          )}
        </div>

        <p
          data-gid-description
          className="mt-7 max-w-[390px] text-[15px] leading-7 text-white/75"
        >
          GID connects what matters, reduces what slows you down, and gives you
          clearer information to act on.
        </p>

        <div data-gid-actions className="mt-8 flex flex-wrap gap-3">
          <Link
            href="/solutions"
            className="pointer-events-auto group inline-flex min-h-12 items-center justify-center gap-3 rounded-lg border border-cyan-200/50 bg-[#07171f]/80 px-4 py-3 text-[13px] font-medium text-cyan-50 backdrop-blur-md transition hover:border-cyan-100 hover:bg-cyan-300/10"
          >
            Explore Business Solutions
            <ArrowRight
              size={15}
              className="transition-transform group-hover:translate-x-1"
            />
          </Link>

          <Link
            href="/products"
            className="pointer-events-auto group inline-flex min-h-12 items-center justify-center gap-3 rounded-lg border border-white/20 bg-black/60 px-4 py-3 text-[13px] font-medium text-white/85 backdrop-blur-md transition hover:border-white/40 hover:text-white"
          >
            Explore GID
            <ArrowRight
              size={15}
              className="transition-transform group-hover:translate-x-1"
            />
          </Link>
        </div>

        <div className="mt-8 flex items-center gap-2.5">
          <span className="h-px w-5 bg-cyan-300/50" />

          <span className="text-[9px] uppercase tracking-[0.18em] text-white/45">
            Technology with purpose
          </span>
        </div>
      </div>
    </div>
  );
}

export default function GIDHeroV2() {
  return (
    <section
      id="gid-hero-v2"
      aria-label="GID Technologies business world"
      className="relative isolate min-h-screen overflow-hidden bg-[#020407] pt-[77px] text-white"
    >
      <div className="relative isolate">
        {/* FULL-BLEED CINEMATIC BUSINESS WORLD */}
        <div className="absolute inset-x-0 top-0 z-0 h-[720px] overflow-hidden xl:bottom-0 xl:h-auto">
          <HeroWorld />
        </div>

        {/* Desktop contrast: preserve the central environment */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 hidden xl:block"
          style={{
            background:
              "linear-gradient(90deg, rgba(2,4,7,0.98) 0%, rgba(2,4,7,0.92) 14%, rgba(2,4,7,0.65) 26%, rgba(2,4,7,0.12) 43%, transparent 58%, rgba(2,4,7,0.08) 75%, rgba(2,4,7,0.78) 100%)",
          }}
        />

        {/* Mobile and tablet contrast */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 z-10 h-[720px] xl:hidden"
          style={{
            background:
              "linear-gradient(180deg, rgba(2,4,7,0.98) 0%, rgba(2,4,7,0.9) 25%, rgba(2,4,7,0.65) 45%, rgba(2,4,7,0.12) 68%, transparent 82%, rgba(2,4,7,0.94) 100%)",
          }}
        />

        {/* Seamless connection with the navigation */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 z-10 h-20 bg-gradient-to-b from-[#020407] to-transparent"
        />

        {/* Seamless transition into the next homepage section */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-24 bg-gradient-to-t from-[#020407] to-transparent"
        />

        {/* Live React interface */}
        <div className="pointer-events-none relative z-20 mx-auto max-w-[1800px] px-5 pb-10 sm:px-10 xl:min-h-[calc(100svh-77px)] xl:px-8 xl:pb-14 xl:pt-6 2xl:px-12">
          <div className="grid min-w-0 grid-cols-1 gap-4 xl:min-h-[max(530px,calc(100svh-157px))] xl:grid-cols-[minmax(285px,0.9fr)_minmax(0,2fr)] xl:gap-5 2xl:grid-cols-[minmax(320px,0.9fr)_minmax(0,2fr)_180px] 2xl:gap-6">
            {/* ZONE 1 — Company message */}
            <CompanyMessage />

            {/* ZONE 2 — Business event and intelligence overlays */}
            <BusinessWorldInterface />

            {/* ZONE 3 — Business transformation flow */}
            <BusinessFlowRail />
          </div>
        </div>

        {/* Scroll cue */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-5 left-[3%] z-30 hidden items-center gap-2.5 xl:flex"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-cyan-200/75" />

          <span className="text-[9px] font-semibold uppercase tracking-[0.22em] text-white/45">
            Scroll
          </span>
        </div>
      </div>
    </section>
  );
}
