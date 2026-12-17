import Link from "next/link";
import type { Metadata } from "next";
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  ExternalLink,
  Mail,
  MapPin,
  ShieldCheck,
  MessageSquare,
} from "lucide-react";
import "../_design/ember-arrival.css";

export const metadata: Metadata = {
  title: "Contact GID Technologies",
  description:
    "Contact GID Technologies in Lagos, Nigeria for business websites, custom software, digital visibility and practical technology solutions.",
  alternates: {
    canonical: "/contact",
  },
};

type PageProps = {
  searchParams: Promise<{
    service?: string | string[];
    path?: string | string[];
  }>;
};

const EMAIL = "gidtech8@gmail.com";

const serviceLabels: Record<string, string> = {
  consultation: "General business consultation",
  "business-website": "Business website or digital showroom",
  "visibility-system": "Business visibility",
  "custom-platform": "Custom software or platform",
  automation: "Business automation",
  "digital-care": "Digital care and maintenance",
  "business-system": "Business system",
  "business-ai": "Business intelligence",
  "workflow-audit": "Workflow or technology audit",
  "build-with-gid": "Build With GID",
  papertalk: "PaperTalk accessibility solution",
  partnership: "Business partnership",
  other: "Other business enquiry",
};

const pathLabels: Record<string, string> = {
  builder: "Product building and technical contribution",
  "business-partner": "Business and referral partnership",
  "strategic-support": "Strategic support and collaboration",
  "early-user": "Product testing and early access",
  introduction: "Useful introduction or connection",
  "follow-journey": "Follow the GID journey",
};

const enquiryOptions = [
  {
    key: "business-website",
    title: "Business websites",
    description: "Build or improve your digital presence.",
  },
  {
    key: "custom-platform",
    title: "Custom software",
    description: "Create a system around your business needs.",
  },
  {
    key: "visibility-system",
    title: "Business visibility",
    description: "Help customers discover and understand your business.",
  },
  {
    key: "automation",
    title: "Business automation",
    description: "Simplify repetitive processes and workflows.",
  },
  {
    key: "partnership",
    title: "Strategic partnerships",
    description: "Explore opportunities to create value together.",
  },
  {
    key: "consultation",
    title: "General consultation",
    description: "Discuss an idea or identify the right next step.",
  },
];

const nextSteps = [
  {
    title: "Share your requirements",
    description:
      "Tell us about your business, project or opportunity.",
  },
  {
    title: "Understand the opportunity",
    description:
      "We review your enquiry and clarify what is needed.",
  },
  {
    title: "Define the next step",
    description:
      "We discuss scope, deliverables, costs and timelines.",
  },
];

function getFirst(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] : value;
}

function getLabel(
  labels: Record<string, string>,
  key: string | undefined,
) {
  if (!key || !Object.prototype.hasOwnProperty.call(labels, key)) {
    return undefined;
  }

  return labels[key];
}

const panel =
  "rounded-[1.75rem] border border-white/10 bg-[#202b40]/70";

const eyebrow =
  "text-xs font-semibold uppercase tracking-[0.22em] text-[#ff947b]";

const primaryButton =
  "inline-flex items-center justify-center gap-2 rounded-full bg-[#fd684a] px-6 py-3.5 text-sm font-semibold text-[#131b2e] transition-colors hover:bg-[#ff947b] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ff947b]";

const secondaryButton =
  "inline-flex items-center justify-center gap-2 rounded-full border border-white/15 px-6 py-3.5 text-sm font-semibold text-[#f2eee5] transition-colors hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ff947b]";

export default async function ContactPage({
  searchParams,
}: PageProps) {
  const params = await searchParams;
  const requestedService = getFirst(params.service);
  const requestedPath = getFirst(params.path);

  const selectedService =
    getLabel(serviceLabels, requestedService) ??
    "General business enquiry";

  const isCollaboration = requestedService === "build-with-gid";

  const selectedPath = isCollaboration
    ? getLabel(pathLabels, requestedPath)
    : undefined;

  const subject = selectedPath
    ? `GIDTech - ${selectedPath}`
    : `GIDTech - ${selectedService}`;

  const body = [
    "Hello GID Technologies,",
    "",
    `I'm contacting you about: ${selectedService}`,
    ...(selectedPath
      ? [`Collaboration path: ${selectedPath}`]
      : []),
    "",
    "My name:",
    "",
    "Business or organisation:",
    "",
    isCollaboration
      ? "What I can contribute or would like to explore:"
      : "What I need:",
    "",
    "Relevant website, portfolio or business link:",
    "",
    "Preferred contact method:",
    "",
    "Thank you.",
  ].join("\r\n");

  const emailHref =
    `mailto:${EMAIL}` +
    `?subject=${encodeURIComponent(subject)}` +
    `&body=${encodeURIComponent(body)}`;

  return (
    <main className="gid-ember-home min-h-screen bg-[#131b2e] text-[#f2eee5]">
      <section className="relative mx-auto max-w-7xl px-5 pb-16 pt-24 md:px-8 md:pb-24 md:pt-32">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          <div className="absolute right-0 top-0 h-80 w-80 rounded-full bg-[#fd684a]/5 blur-3xl" />
        </div>

        <div className="relative grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <p className={eyebrow}>Contact GID Technologies</p>

            <h1 className="mt-6 max-w-3xl text-balance text-4xl font-semibold leading-[1.08] tracking-[-0.05em] sm:text-5xl lg:text-6xl">
              Have a project in mind?
              <span className="mt-2 block text-[#ff947b]">
                Let's talk about it.
              </span>
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-8 text-slate-300 md:text-lg">
              Tell us what your business needs. From professional
              websites and custom software to business visibility
              and intelligent workflows, we build practical
              technology around real requirements.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href={emailHref} className={primaryButton}>
                <Mail className="h-4 w-4" aria-hidden="true" />
                Email Your Enquiry
                <ArrowRight
                  className="h-4 w-4"
                  aria-hidden="true"
                />
              </a>

              <a
                href="#contact-form"
                className={secondaryButton}
              >
                How to Get Started
                <ArrowRight
                  className="h-4 w-4"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>

          <aside className={`${panel} p-6 md:p-8`}>
            <div className="flex items-center gap-4">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#fd684a]/25 bg-[#fd684a]/10">
                <Building2
                  className="h-5 w-5 text-[#ff947b]"
                  aria-hidden="true"
                />
              </span>

              <div>
                <p className={eyebrow}>Company contact</p>
                <p className="mt-2 text-lg font-semibold">
                  GID Technologies
                </p>
              </div>
            </div>

            <div className="mt-7 space-y-6 border-t border-white/10 pt-6">
              <div>
                <p className="mb-2 flex items-center gap-2 text-sm text-slate-400">
                  <Mail
                    className="h-4 w-4"
                    aria-hidden="true"
                  />
                  Business enquiries
                </p>
                <a
                  href={`mailto:${EMAIL}`}
                  className="break-all font-medium text-[#f2eee5] hover:text-[#ff947b]"
                >
                  {EMAIL}
                </a>
              </div>

              <div>
                <p className="mb-2 flex items-center gap-2 text-sm text-slate-400">
                  <MapPin
                    className="h-4 w-4"
                    aria-hidden="true"
                  />
                  Location
                </p>
                <p className="font-medium">Lagos, Nigeria</p>
              </div>

              <div>
                <p className="mb-2 flex items-center gap-2 text-sm text-slate-400">
                  <ShieldCheck
                    className="h-4 w-4"
                    aria-hidden="true"
                  />
                  Company registration
                </p>
                <p className="font-medium">RC 9595315</p>
              </div>
            </div>
          </aside>
        </div>

        <section
          id="enquiry-categories"
          aria-labelledby="categories-title"
          className="relative mt-20 scroll-mt-28 md:mt-28"
        >
          <p className={eyebrow}>Choose your direction</p>

          <h2
            id="categories-title"
            className="mt-4 max-w-3xl text-3xl font-semibold tracking-[-0.04em] md:text-4xl"
          >
            What can we help you with?
          </h2>

          <p className="mt-4 max-w-2xl leading-7 text-slate-300">
            Select a category to prepare a relevant enquiry.
            You do not need to have every project detail ready.
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {enquiryOptions.map((option) => {
              const active = requestedService === option.key;

              return (
                <Link
                  key={option.key}
                  href={`/contact?service=${option.key}#contact-form`}
                  aria-current={active ? "true" : undefined}
                  className={`${panel} group block p-6 transition-colors ${
                    active
                      ? "border-[#fd684a]"
                      : "hover:border-[#fd684a]/50"
                  }`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="text-lg font-semibold">
                      {option.title}
                    </h3>

                    <ArrowRight
                      className="h-5 w-5 shrink-0 text-[#ff947b]"
                      aria-hidden="true"
                    />
                  </div>

                  <p className="mt-3 text-sm leading-7 text-slate-300">
                    {option.description}
                  </p>

                  {active && (
                    <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-[#ff947b]">
                      Selected category
                    </p>
                  )}
                </Link>
              );
            })}
          </div>
        </section>

        <section
          id="contact-form"
          aria-labelledby="contact-method-title"
          className="relative mt-20 scroll-mt-28 md:mt-28"
        >
          <div className="mb-8 max-w-3xl">
            <p className={eyebrow}>
              Start a business conversation
            </p>

            <h2
              id="contact-method-title"
              className="mt-4 text-3xl font-semibold tracking-[-0.04em] md:text-4xl"
            >
              Tell us what you're working on.
            </h2>

            <p className="mt-4 leading-7 text-slate-300">
              Send your enquiry directly to our business email.
              Your project can still be at an early stage.
            </p>
          </div>

          <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_340px]">
            <div className={`${panel} p-6 md:p-10`}>
              <span className="flex h-14 w-14 items-center justify-center rounded-2xl border border-[#fd684a]/25 bg-[#fd684a]/10">
                <MessageSquare
                  className="h-6 w-6 text-[#ff947b]"
                  aria-hidden="true"
                />
              </span>

              <h3 className="mt-7 text-2xl font-semibold tracking-tight md:text-3xl">
                Your enquiry starts here.
              </h3>

              <p className="mt-4 max-w-xl leading-7 text-slate-300">
                Share your requirements, proposed project or
                collaboration using a prepared email template.
              </p>

              <div className="mt-7 rounded-2xl border border-white/10 bg-[#0d1424]/80 p-5">
                <p className={eyebrow}>Enquiry category</p>

                <p className="mt-3 font-semibold">
                  {selectedService}
                </p>

                {selectedPath && (
                  <div className="mt-4 border-t border-white/10 pt-4">
                    <p className={eyebrow}>Collaboration path</p>
                    <p className="mt-3 font-medium">
                      {selectedPath}
                    </p>
                  </div>
                )}

                <a
                  href="#enquiry-categories"
                  className="mt-4 inline-block text-sm text-[#ff947b] underline underline-offset-4"
                >
                  Change enquiry category
                </a>
              </div>

              <div className="mt-5 rounded-2xl border border-white/10 bg-[#0d1424]/80 p-5">
                <p className={eyebrow}>Send to</p>
                <a
                  href={emailHref}
                  className="mt-3 block break-all text-lg font-semibold hover:text-[#ff947b]"
                >
                  {EMAIL}
                </a>
              </div>

              <a
                href={emailHref}
                className={`${primaryButton} mt-8 w-full sm:w-auto`}
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                Compose Your Enquiry
                <ArrowRight
                  className="h-4 w-4"
                  aria-hidden="true"
                />
              </a>

              <p className="mt-5 max-w-xl text-sm leading-6 text-slate-400">
                This opens your email application with a prepared
                message. Review it, add your details and send it
                yourself. If no email application opens, copy the
                address above into your preferred email service.
              </p>
            </div>

            <aside className="space-y-5">
              <div className={`${panel} p-6`}>
                <p className={eyebrow}>What happens next?</p>

                <ol className="mt-6 space-y-6">
                  {nextSteps.map((step, index) => (
                    <li
                      key={step.title}
                      className="flex items-start gap-4"
                    >
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#fd684a]/20 bg-[#fd684a]/10 text-sm font-semibold text-[#ff947b]">
                        {String(index + 1).padStart(2, "0")}
                      </span>

                      <div>
                        <h3 className="text-sm font-semibold">
                          {step.title}
                        </h3>

                        <p className="mt-2 text-sm leading-6 text-slate-300">
                          {step.description}
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>

              <div className={`${panel} p-6`}>
                <div className="flex items-center gap-3">
                  <CheckCircle2
                    className="h-5 w-5 shrink-0 text-[#ff947b]"
                    aria-hidden="true"
                  />
                  <h3 className="font-semibold">
                    Clear project scope
                  </h3>
                </div>

                <p className="mt-4 text-sm leading-7 text-slate-300">
                  Deliverables, professional fees, timelines and
                  external costs are agreed before execution
                  begins.
                </p>
              </div>
            </aside>
          </div>
        </section>

        <section className={`${panel} relative mt-16 p-6 md:mt-24 md:p-10`}>
          <p className={eyebrow}>Explore GID Technologies</p>

          <h2 className="mt-4 text-2xl font-semibold tracking-tight md:text-3xl">
            More than a technology service.
          </h2>

          <p className="mt-4 max-w-2xl leading-7 text-slate-300">
            Discover our business solutions, product ecosystem
            and opportunities to collaborate.
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            <Link href="/solutions" className={secondaryButton}>
              Our Services
              <ArrowRight
                className="h-4 w-4"
                aria-hidden="true"
              />
            </Link>

            <Link
              href="/build-with-gid"
              className={secondaryButton}
            >
              Build With GID
              <ArrowRight
                className="h-4 w-4"
                aria-hidden="true"
              />
            </Link>

            <a
              href="https://statbet.gidtechnologies.com/"
              target="_blank"
              rel="noopener noreferrer"
              className={secondaryButton}
            >
              Explore StatBet
              <ExternalLink
                className="h-4 w-4"
                aria-hidden="true"
              />
            </a>
          </div>
        </section>
      </section>
    </main>
  );
}
