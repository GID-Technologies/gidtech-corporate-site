import Link from "next/link";
import type { Metadata } from "next";
import type { LucideIcon } from "lucide-react";
import {
  ArrowLeft,
  ArrowRight,
  BriefcaseBusiness,
  Building2,
  CheckCircle2,
  Code2,
  Handshake,
  Lightbulb,
  Megaphone,
  Network,
  Rocket,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";
import "../_design/ember-arrival.css";

export const metadata: Metadata = {
  title: "Build With GID",
  description:
    "Explore opportunities to build, partner, support, test products, refer businesses, and grow with GID Technologies.",
  alternates: {
    canonical: "/build-with-gid",
  },
};

type OpportunityPath = {
  title: string;
  label: string;
  description: string;
  whoItIsFor: string[];
  href: string;
  cta: string;
  icon: LucideIcon;
};

const opportunityPaths: OpportunityPath[] = [
  {
    title: "Build Products With Us",
    label: "Builders & Creators",
    description:
      "Contribute to practical digital products, platforms, business systems and future GID Technologies projects.",
    whoItIsFor: [
      "Software developers",
      "UI/UX designers",
      "Product thinkers",
      "Data and AI builders",
      "Technical students and graduates",
    ],
    href: "/contact?service=build-with-gid&path=builder",
    cta: "Introduce Yourself",
    icon: Code2,
  },
  {
    title: "Become a Business Partner",
    label: "Business & Sales",
    description:
      "Create business opportunities, introduce potential clients, support outreach or contribute to commercial growth.",
    whoItIsFor: [
      "Business developers",
      "Sales and marketing people",
      "Community connectors",
      "Referral partners",
      "Industry professionals",
    ],
    href: "/contact?service=build-with-gid&path=business-partner",
    cta: "Discuss Partnership",
    icon: Handshake,
  },
  {
    title: "Explore Strategic Support",
    label: "Partners & Sponsors",
    description:
      "Support GID through strategic guidance, sponsorship, investment conversations, institutional access or valuable resources.",
    whoItIsFor: [
      "Potential sponsors",
      "Investors and advisors",
      "Companies and institutions",
      "Technology partners",
      "Strategic supporters",
    ],
    href: "/contact?service=build-with-gid&path=strategic-support",
    cta: "Start a Conversation",
    icon: Network,
  },
  {
    title: "Become an Early User",
    label: "Testers & Pilot Businesses",
    description:
      "Test products, explore pilot programmes, provide practical feedback and help shape solutions before wider release.",
    whoItIsFor: [
      "Business owners",
      "Product testers",
      "Football intelligence users",
      "Schools and organisations",
      "Early adopters",
    ],
    href: "/contact?service=build-with-gid&path=early-user",
    cta: "Explore Early Access",
    icon: Rocket,
  },
];

const currentOpportunities = [
  {
    title: "StatBet Growth",
    description:
      "Football users, content contributors, visibility partners, testers and strategic opportunities around StatBet football intelligence.",
    status: "Live product",
    icon: Rocket,
  },
  {
    title: "Business Visibility Projects",
    description:
      "Business introductions, visibility reviews, market discovery, campaign support and client-acquisition opportunities.",
    status: "Active solution area",
    icon: Megaphone,
  },
  {
    title: "GIDTech Client Solutions",
    description:
      "Websites, custom platforms, automation workflows, business tools, maintenance and practical technology projects.",
    status: "Active solution area",
    icon: BriefcaseBusiness,
  },
  {
    title: "Future Product Ecosystem",
    description:
      "Research, validation and future execution around GidConnect, CleanConnect and additional GID products.",
    status: "Planned",
    icon: Lightbulb,
  },
];

const engagementPrinciples = [
  {
    title: "Real contribution",
    text: "We value people who can contribute time, skills, access, ideas, feedback, opportunities or resources in a practical way.",
    icon: CheckCircle2,
  },
  {
    title: "Clear expectations",
    text: "Serious collaboration should define roles, responsibilities, scope, timelines, ownership and expected outcomes.",
    icon: ShieldCheck,
  },
  {
    title: "Honest positioning",
    text: "This page is not a promise of employment, funding, payment, partnership or acceptance. It is an entry point for serious conversations.",
    icon: Building2,
  },
  {
    title: "Long-term thinking",
    text: "We want to build a useful network around products, business execution and shared opportunities.",
    icon: Sparkles,
  },
];

const engagementSteps = [
  {
    number: "01",
    title: "Choose your path",
    text: "Identify whether you want to build, create business opportunities, provide strategic support or become an early user.",
  },
  {
    number: "02",
    title: "Introduce yourself",
    text: "Share who you are, what you do, what you can contribute and the GID direction that interests you.",
  },
  {
    number: "03",
    title: "Review the fit",
    text: "We review the opportunity, current priorities, available capacity, risks and possible value for both sides.",
  },
  {
    number: "04",
    title: "Define the next step",
    text: "Where there is a real fit, the next conversation should define responsibilities, scope, timeline and expectations.",
  },
];

const contributionAreas = [
  "Build and improve products",
  "Introduce business opportunities",
  "Join pilots and test solutions",
  "Provide strategic support or access",
];

const panel =
  "rounded-[1.75rem] border border-white/10 bg-[#202b40]/70";

const eyebrow =
  "text-xs font-semibold uppercase tracking-[0.22em] text-[#ff947b]";

const primaryButton =
  "inline-flex items-center justify-center gap-2 rounded-full bg-[#fd684a] px-6 py-3.5 text-sm font-semibold text-[#131b2e] transition-colors hover:bg-[#ff947b] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ff947b]";

const secondaryButton =
  "inline-flex items-center justify-center gap-2 rounded-full border border-white/15 px-6 py-3.5 text-sm font-semibold text-[#f2eee5] transition-colors hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ff947b]";

export default function BuildWithGidPage() {
  return (
    <main className="gid-ember-home min-h-screen bg-[#131b2e] text-[#f2eee5]">
      <section className="relative mx-auto max-w-7xl px-5 pb-16 pt-24 md:px-8 md:pb-24 md:pt-32">
        <Link
          href="/"
          className="mb-10 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm text-slate-300 transition-colors hover:bg-white/10 hover:text-white"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to Home
        </Link>

        <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <p className={eyebrow}>Build With GID</p>

            <h1 className="mt-6 text-balance text-4xl font-semibold leading-[1.08] tracking-[-0.05em] sm:text-5xl lg:text-6xl">
              Build products.
              <span className="mt-2 block text-[#ff947b]">
                Create opportunities.
              </span>
              <span className="mt-2 block">
                Grow with GID.
              </span>
            </h1>

            <p className="mt-7 max-w-2xl text-base leading-8 text-slate-300 md:text-lg">
              GID Technologies is building practical digital
              products, business solutions, visibility systems
              and future connection platforms. We are open to
              serious conversations with people who can
              contribute skills, opportunities, access, feedback,
              support or strategic value.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href="#opportunity-paths"
                className={primaryButton}
              >
                Find Your Path
                <ArrowRight
                  className="h-4 w-4"
                  aria-hidden="true"
                />
              </a>

              <Link
                href="/products"
                className={secondaryButton}
              >
                Explore the Ecosystem
                <ArrowRight
                  className="h-4 w-4"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </div>

          <aside className={`${panel} relative overflow-hidden p-6 md:p-8`}>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[#fd684a]/10 blur-3xl"
            />

            <div className="relative">
              <span className="flex h-14 w-14 items-center justify-center rounded-2xl border border-[#fd684a]/25 bg-[#fd684a]/10">
                <Users
                  className="h-6 w-6 text-[#ff947b]"
                  aria-hidden="true"
                />
              </span>

              <p className={`${eyebrow} mt-7`}>
                More than recruitment
              </p>

              <h2 className="mt-4 text-2xl font-semibold tracking-tight md:text-3xl">
                Different people. Different strengths.
                Shared opportunities.
              </h2>

              <p className="mt-5 leading-7 text-slate-300">
                Technology grows through builders, users,
                businesses, market access, partnerships,
                distribution, referrals and strategic
                relationships.
              </p>

              <div className="mt-7 grid gap-3">
                {contributionAreas.map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-3 rounded-xl border border-white/10 bg-[#0d1424]/70 px-4 py-4 text-sm"
                  >
                    <CheckCircle2
                      className="h-4 w-4 shrink-0 text-[#ff947b]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </aside>
        </div>

        <section
          id="opportunity-paths"
          aria-labelledby="opportunity-title"
          className="mt-20 scroll-mt-28 md:mt-28"
        >
          <div className="mb-10 max-w-3xl">
            <p className={eyebrow}>Opportunity paths</p>

            <h2
              id="opportunity-title"
              className="mt-4 text-3xl font-semibold tracking-[-0.04em] md:text-5xl"
            >
              Find where your strengths create value.
            </h2>

            <p className="mt-5 leading-8 text-slate-300">
              Choose the direction that best describes your
              interests and what you can contribute.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {opportunityPaths.map((path) => {
              const Icon = path.icon;

              return (
                <article
                  key={path.title}
                  className={`${panel} flex flex-col p-6 transition-colors hover:border-[#fd684a]/40 md:p-8`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-[#fd684a]/25 bg-[#fd684a]/10">
                      <Icon
                        className="h-5 w-5 text-[#ff947b]"
                        aria-hidden="true"
                      />
                    </span>

                    <span className="rounded-full border border-white/10 bg-white/5 px-3 py-2 text-[10px] font-semibold uppercase tracking-wider text-[#ff947b]">
                      {path.label}
                    </span>
                  </div>

                  <h3 className="mt-7 text-2xl font-semibold tracking-tight">
                    {path.title}
                  </h3>

                  <p className="mt-4 leading-7 text-slate-300">
                    {path.description}
                  </p>

                  <div className="mb-7 mt-7 rounded-2xl border border-white/10 bg-[#0d1424]/70 p-5">
                    <p className={eyebrow}>
                      Who this may suit
                    </p>

                    <ul className="mt-5 space-y-3">
                      {path.whoItIsFor.map((person) => (
                        <li
                          key={person}
                          className="flex items-start gap-3 text-sm leading-6 text-slate-300"
                        >
                          <CheckCircle2
                            className="mt-1 h-4 w-4 shrink-0 text-[#ff947b]"
                            aria-hidden="true"
                          />
                          <span>{person}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-auto">
                    <Link
                      href={path.href}
                      className={primaryButton}
                    >
                      {path.cta}
                      <ArrowRight
                        className="h-4 w-4"
                        aria-hidden="true"
                      />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <section className={`${panel} mt-20 p-6 md:mt-28 md:p-10`}>
          <p className={eyebrow}>
            Current opportunity areas
          </p>

          <h2 className="mt-4 max-w-4xl text-3xl font-semibold tracking-[-0.04em] md:text-4xl">
            Connect with what GID is building.
          </h2>

          <p className="mt-5 max-w-3xl leading-7 text-slate-300">
            Meaningful collaboration starts with real work,
            practical opportunities and clear expectations.
          </p>

          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {currentOpportunities.map((opportunity) => {
              const Icon = opportunity.icon;

              return (
                <article
                  key={opportunity.title}
                  className="rounded-[1.5rem] border border-white/10 bg-[#0d1424]/70 p-6"
                >
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/5">
                      <Icon
                        className="h-5 w-5 text-[#ff947b]"
                        aria-hidden="true"
                      />
                    </span>

                    <span className="rounded-full border border-white/10 px-3 py-1.5 text-xs font-medium text-slate-300">
                      {opportunity.status}
                    </span>
                  </div>

                  <h3 className="mt-6 text-xl font-semibold">
                    {opportunity.title}
                  </h3>

                  <p className="mt-4 text-sm leading-7 text-slate-300">
                    {opportunity.description}
                  </p>
                </article>
              );
            })}
          </div>
        </section>

        <section className="mt-20 md:mt-28">
          <div className="mb-10 max-w-3xl">
            <p className={eyebrow}>
              Collaboration standards
            </p>

            <h2 className="mt-4 text-3xl font-semibold tracking-[-0.04em] md:text-4xl">
              Opportunity needs structure.
            </h2>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {engagementPrinciples.map((principle) => {
              const Icon = principle.icon;

              return (
                <article
                  key={principle.title}
                  className={`${panel} p-6 md:p-8`}
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#fd684a]/20 bg-[#fd684a]/10">
                    <Icon
                      className="h-5 w-5 text-[#ff947b]"
                      aria-hidden="true"
                    />
                  </span>

                  <h3 className="mt-6 text-xl font-semibold">
                    {principle.title}
                  </h3>

                  <p className="mt-4 text-sm leading-7 text-slate-300">
                    {principle.text}
                  </p>
                </article>
              );
            })}
          </div>
        </section>

        <section className={`${panel} mt-20 p-6 md:mt-28 md:p-10`}>
          <p className={eyebrow}>How the process works</p>

          <h2 className="mt-4 max-w-3xl text-3xl font-semibold tracking-[-0.04em] md:text-4xl">
            Start with a clear introduction.
          </h2>

          <ol className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {engagementSteps.map((step) => (
              <li
                key={step.number}
                className="rounded-2xl border border-white/10 bg-[#0d1424]/70 p-6"
              >
                <p className="text-3xl font-semibold tracking-tight text-[#ff947b]">
                  {step.number}
                </p>

                <h3 className="mt-5 text-lg font-semibold">
                  {step.title}
                </h3>

                <p className="mt-4 text-sm leading-7 text-slate-300">
                  {step.text}
                </p>
              </li>
            ))}
          </ol>
        </section>

        <section className="relative mt-20 overflow-hidden rounded-[2rem] border border-[#fd684a]/25 bg-[#202b40] p-8 text-center md:mt-28 md:p-14">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 mx-auto h-48 max-w-xl rounded-full bg-[#fd684a]/10 blur-3xl"
          />

          <div className="relative">
            <p className={eyebrow}>Enter the GID journey</p>

            <h2 className="mx-auto mt-5 max-w-4xl text-balance text-3xl font-semibold tracking-[-0.05em] md:text-5xl">
              Tell us who you are and what you want to build.
            </h2>

            <p className="mx-auto mt-6 max-w-3xl leading-8 text-slate-300">
              Explain the opportunity, the value you bring and
              the GID direction that interests you. A specific
              introduction is more useful than a general request
              to join.
            </p>

            <Link
              href="/contact?service=build-with-gid"
              className={`${primaryButton} mt-8`}
            >
              Introduce Yourself
              <ArrowRight
                className="h-4 w-4"
                aria-hidden="true"
              />
            </Link>
          </div>
        </section>
      </section>
    </main>
  );
}
