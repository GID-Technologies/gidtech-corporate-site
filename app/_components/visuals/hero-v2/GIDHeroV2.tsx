"use client";

import Link from "next/link";
import type { CSSProperties } from "react";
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
 * GID Hero V2: North Star composition
 *
 * Visual lab only.
 * The site's fixed header is 77px high.
 * This component reserves that space in its own layout.
 *
 * All displayed business numbers are illustrative.
 * No live customer or financial data is represented.
 */

const HEADER_HEIGHT = 77;

type Signal = {
  id: string;
  label: string;
  value: string;
  description: string;
  icon: LucideIcon;
  tone: "cyan" | "amber";
  position: CSSProperties;
};

const signals: Signal[] = [
  {
    id: "customer",
    label: "Customer",
    value: "Active profile",
    description: "Connected",
    icon: UserRound,
    tone: "cyan",
    position: { left: "34%", top: "3%" },
  },
  {
    id: "enquiry",
    label: "Enquiry",
    value: "12",
    description: "Sample enquiries",
    icon: MessageSquareText,
    tone: "cyan",
    position: { left: "5%", top: "17%" },
  },
  {
    id: "inventory",
    label: "Inventory",
    value: "127",
    description: "Sample stock units",
    icon: Boxes,
    tone: "cyan",
    position: { left: "66%", top: "18%" },
  },
  {
    id: "order",
    label: "Order",
    value: "#2481",
    description: "Sample order",
    icon: ShoppingBag,
    tone: "amber",
    position: { left: "3%", top: "51%" },
  },
  {
    id: "payment",
    label: "Payment",
    value: "₦220,000",
    description: "Sample receipt",
    icon: CreditCard,
    tone: "cyan",
    position: { left: "51%", top: "53%" },
  },
  {
    id: "invoice",
    label: "Invoice",
    value: "₦420,000",
    description: "Sample invoice",
    icon: ReceiptText,
    tone: "amber",
    position: { left: "79%", top: "43%" },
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
      style={item.position}
      className="pointer-events-none absolute z-30 w-[148px] rounded-xl border border-white/15 bg-[#061018]/90 px-3 py-3 shadow-[0_16px_40px_rgba(0,0,0,0.50)] backdrop-blur-md"
    >
      <div className="flex items-center justify-between gap-2">
        <span
          className={`flex items-center gap-1.5 text-[9px] font-semibold uppercase tracking-[0.13em] ${
            amber ? "text-orange-200" : "text-cyan-200"
          }`}
        >
          <Icon size={12} />
          {item.label}
        </span>
        <span className="text-[7px] text-white/35">Demo</span>
      </div>

      <p className="mt-2.5 text-[16px] font-semibold tracking-tight text-white">
        {item.value}
      </p>

      <p className="mt-1 text-[9px] leading-4 text-white/55">
        {item.description}
      </p>

      <span
        className={`mt-2.5 block h-[2px] w-5 ${
          amber ? "bg-orange-400" : "bg-cyan-300"
        }`}
      />
    </div>
  );
}

function ActivityRoutes() {
  const paths = [
    { d: "M425 330 Q385 180 370 70", amber: false },
    { d: "M425 330 Q235 270 120 160", amber: false },
    { d: "M425 330 Q610 210 660 160", amber: false },
    { d: "M425 330 Q270 390 100 420", amber: true },
    { d: "M425 330 Q535 385 540 425", amber: false },
    { d: "M425 330 Q690 370 750 310", amber: true },
  ];

  return (
    <svg
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-10 h-full w-full"
      viewBox="0 0 850 660"
      preserveAspectRatio="none"
    >
      <defs>
        <linearGradient id="gid-v2-cyan-flow">
          <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.1" />
          <stop offset="65%" stopColor="#67e8f9" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#22d3ee" stopOpacity="0.15" />
        </linearGradient>

        <linearGradient id="gid-v2-amber-flow">
          <stop offset="0%" stopColor="#fb923c" stopOpacity="0.1" />
          <stop offset="70%" stopColor="#fb923c" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#fb923c" stopOpacity="0.15" />
        </linearGradient>
      </defs>

      {paths.map((path, index) => (
        <path
          key={index}
          d={path.d}
          className="gid-v2-signal-route"
          fill="none"
          stroke={
            path.amber ? "url(#gid-v2-amber-flow)" : "url(#gid-v2-cyan-flow)"
          }
          strokeWidth="1.2"
          strokeDasharray="3 15"
          style={{ animationDelay: `${index * -0.7}s` }}
        />
      ))}
    </svg>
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
    <div aria-hidden="true" className="mt-2 flex h-6 items-end gap-[4px]">
      {values.map((value, index) => (
        <span
          key={index}
          className={`w-[4px] rounded-sm ${
            amber ? "bg-orange-400" : "bg-cyan-400"
          }`}
          style={{ height: `${value}%` }}
        />
      ))}
    </div>
  );
}

function IntelligenceTray() {
  return (
    <aside
      aria-label="Illustrative business intelligence preview"
      className="pointer-events-none absolute bottom-3 left-[14%] z-40 w-[67%] rounded-[18px] border border-cyan-100/20 bg-[#030d13]/95 px-5 py-3 shadow-[0_18px_65px_rgba(0,0,0,0.65)] backdrop-blur-lg"
    >
      <div className="text-center">
        <p className="text-[10px] font-bold uppercase tracking-[0.28em] text-cyan-200">
          Intelligence
        </p>

        <p className="mt-1 text-[8px] uppercase tracking-[0.15em] text-white/45">
          Three things need your attention
        </p>
      </div>

      <div className="mt-3 grid grid-cols-3 divide-x divide-white/15">
        <div className="pr-3">
          <p className="text-[9px] uppercase tracking-wider text-white/55">
            Cash flow
          </p>

          <p className="mt-1 text-[18px] font-semibold text-white">₦840K</p>

          <p className="text-[9px] leading-4 text-white/45">
            Sample outstanding invoices
          </p>

          <MiniBars amber values={[30, 42, 37, 55, 65, 58, 79, 73, 95]} />
        </div>

        <div className="px-3">
          <p className="text-[9px] uppercase tracking-wider text-white/55">
            Inventory
          </p>

          <p className="mt-1 text-[16px] font-semibold text-white">Low stock</p>

          <p className="text-[9px] leading-4 text-white/45">
            Sample replenishment alert
          </p>

          <div className="mt-5 h-[2px] w-full bg-orange-400/75" />
        </div>

        <div className="pl-3">
          <p className="text-[9px] uppercase tracking-wider text-white/55">
            Opportunity
          </p>

          <p className="mt-1 text-[18px] font-semibold text-cyan-100">+34%</p>

          <p className="text-[9px] leading-4 text-white/45">
            Sample returning customers
          </p>

          <MiniBars values={[20, 35, 30, 47, 52, 65, 75, 86, 98]} />
        </div>
      </div>

      <p className="mt-2 text-center text-[8px] uppercase tracking-[0.10em] text-white/35">
        Illustrative interface. Not live business data.
      </p>
    </aside>
  );
}

function BusinessFlowRail() {
  return (
    <aside
      aria-label="How GID powers your business"
      className="relative z-40 hidden 2xl:block"
    >
      <div className="pl-3 pt-[58px]">
        <p className="mb-7 text-[10px] font-bold uppercase leading-5 tracking-[0.13em] text-cyan-200">
          How GID powers
          <span className="block">your business</span>
        </p>

        <div className="relative space-y-5">
          <div className="absolute bottom-4 left-[8px] top-4 w-px bg-gradient-to-b from-cyan-300/60 via-orange-400/50 to-white/10" />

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
                className="relative grid grid-cols-[18px_1fr] gap-3"
              >
                <span
                  className={`relative z-10 mt-0.5 flex h-[17px] w-[17px] items-center justify-center rounded-full border bg-[#03080d] ${accent}`}
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-current" />
                </span>

                <div>
                  <p className="flex items-center gap-2 text-[9px] font-semibold uppercase tracking-[0.08em] text-white/85">
                    <span className="text-white/40">{step.number}</span>
                    {step.title}
                  </p>

                  <p className="mt-1.5 text-[10px] leading-[1.55] text-white/55">
                    {step.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </aside>
  );
}

export default function GIDHeroV2() {
  return (
    <section
      id="gid-hero-v2"
      aria-label="GID Technologies business world"
      className="relative isolate min-h-[740px] overflow-hidden bg-[#020407] pt-[77px] 2xl:h-[100svh] 2xl:min-h-[720px] 2xl:max-h-[1024px]"
    >
      {/* Keep the Spline world below the fixed navigation. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-0 overflow-hidden bg-[#020407]"
        style={{ top: HEADER_HEIGHT }}
      >
        <div className="absolute inset-0 origin-center translate-x-[4%] scale-[0.82] brightness-[0.78] saturate-[0.82]">
          <HeroWorld />
        </div>
      </div>

      {/* Protect the headline and separate the right-hand rail. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-10 bg-[linear-gradient(90deg,rgba(2,4,7,0.98)_0%,rgba(2,4,7,0.92)_15%,rgba(2,4,7,0.48)_29%,transparent_46%,transparent_75%,rgba(2,4,7,0.87)_100%)]"
        style={{ top: HEADER_HEIGHT }}
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 z-10 h-16 bg-gradient-to-b from-[#020407] to-transparent"
        style={{ top: HEADER_HEIGHT }}
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-24 bg-gradient-to-t from-[#020407] to-transparent"
      />

      <div className="relative z-20 mx-auto h-full max-w-[1680px] px-6 sm:px-10 2xl:px-14">
        <div className="grid h-full grid-cols-1 2xl:grid-cols-[420px_minmax(0,1fr)_220px]">
          {/* ZONE 1: Company message */}
          <div className="relative z-50 flex min-h-[640px] items-center 2xl:min-h-0 2xl:items-start 2xl:pt-[28px]">
            <div className="w-full max-w-[410px] pb-5">
              <div className="flex items-center gap-3">
                <span className="h-1.5 w-1.5 rounded-full bg-cyan-200 shadow-[0_0_16px_rgba(165,243,252,0.8)]" />

                <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-cyan-100/75">
                  Connected system
                </p>
              </div>

              <h1 className="mt-6 text-balance text-[clamp(3rem,4.1vw,5rem)] font-semibold leading-[0.93] tracking-[-0.065em] text-white">
                Technology that makes businesses{" "}
                <span className="text-cyan-300">work better.</span>
              </h1>

              <p className="mt-6 text-[9px] font-semibold uppercase tracking-[0.15em] text-white/50">
                Presence
                <span className="mx-2 text-cyan-300">•</span>
                Operations
                <span className="mx-2 text-cyan-300">•</span>
                Automation
                <span className="mx-2 text-cyan-300">•</span>
                Intelligence
              </p>

              <p className="mt-7 max-w-[390px] text-[15px] leading-7 text-white/70">
                GID connects what matters, reduces what slows you down, and
                gives you clearer information to act on.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/solutions"
                  className="group inline-flex h-12 items-center justify-center gap-3 rounded-lg border border-cyan-200/50 bg-cyan-300/[0.06] px-4 text-[13px] font-medium text-cyan-50 transition hover:border-cyan-100 hover:bg-cyan-300/10"
                >
                  Explore Business Solutions
                  <ArrowRight
                    size={15}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </Link>

                <Link
                  href="/products"
                  className="group inline-flex h-12 items-center justify-center gap-3 rounded-lg border border-white/15 bg-black/40 px-4 text-[13px] font-medium text-white/80 transition hover:border-white/35 hover:text-white"
                >
                  Explore GID
                  <ArrowRight
                    size={15}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </Link>
              </div>

              <p className="mt-6 max-w-[360px] text-[11px] leading-5 text-white/45 2xl:hidden">
                Explore how connected technology brings customers, operations
                and intelligence together.
              </p>
            </div>
          </div>

          {/* ZONE 2: World and illustrative business activity */}
          <div className="relative hidden min-w-0 2xl:block">
            <ActivityRoutes />

            {signals.map((item) => (
              <SignalCard key={item.id} item={item} />
            ))}

            <IntelligenceTray />
          </div>

          {/* ZONE 3: Business flow */}
          <BusinessFlowRail />
        </div>
      </div>

      <div className="pointer-events-none absolute bottom-5 left-[3.5%] z-50 hidden items-center gap-2.5 2xl:flex">
        <span className="h-1.5 w-1.5 rounded-full bg-cyan-200/75" />

        <span className="text-[9px] font-semibold uppercase tracking-[0.22em] text-white/45">
          Scroll
        </span>
      </div>

      <style jsx global>{`
        @keyframes gid-v2-route-travel {
          from {
            stroke-dashoffset: 0;
          }

          to {
            stroke-dashoffset: -180;
          }
        }

        .gid-v2-signal-route {
          animation: gid-v2-route-travel 9s linear infinite;
        }

        @media (prefers-reduced-motion: reduce) {
          .gid-v2-signal-route {
            animation: none;
          }
        }
      `}</style>
    </section>
  );
}
