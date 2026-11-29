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
} from "lucide-react";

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
  partnership: "Business partnership",
  other: "Other business enquiry",
};

const nextSteps = [
  "Send us your project or business requirements.",
  "We review the details and clarify what is needed.",
  "We discuss scope, delivery and the appropriate next step.",
];

function getFirst(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] : value;
}

export default async function ContactPage({ searchParams }: PageProps) {
  const params = await searchParams;
  const requestedService = getFirst(params.service);

  const selectedService =
    requestedService && serviceLabels[requestedService]
      ? serviceLabels[requestedService]
      : "General business enquiry";

  const subject = `GIDTech — ${selectedService}`;

  const body = [
    "Hello GID Technologies,",
    "",
    `I'm contacting you about: ${selectedService}`,
    "",
    "My name:",
    "",
    "Business or organisation:",
    "",
    "What I need:",
    "",
    "Preferred contact method:",
    "",
    "Thank you.",
  ].join("\n");

  const emailHref =
    `mailto:gidtech8@gmail.com` +
    `?subject=${encodeURIComponent(subject)}` +
    `&body=${encodeURIComponent(body)}`;

  return (
    <main className="min-h-screen bg-black text-white">
      <section className="section-shell mx-auto max-w-7xl px-5 pb-24 pt-32 md:px-8 md:pb-28 md:pt-40">
        {/* INTRODUCTION */}
        <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.25em] text-neutral-500">
              Contact GID Technologies
            </p>

            <h1 className="max-w-3xl text-balance text-4xl font-semibold tracking-[-0.05em] text-white sm:text-5xl lg:text-6xl">
              Have a project in mind?
              <span className="block text-neutral-400">
                Let's talk about it.
              </span>
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-8 text-neutral-400 md:text-lg">
              Tell us what your business needs. We work on professional
              websites, custom software, business visibility and practical
              digital solutions.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href={emailHref}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-black transition hover:bg-neutral-200"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                Email Your Enquiry
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href="#contact-form"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/[0.08]"
              >
                How to Get Started
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* COMPANY DETAILS */}
          <aside className="rounded-[1.75rem] border border-white/10 bg-white/[0.035] p-6 md:p-8">
            <div className="flex items-center gap-3">
              <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-white/[0.05]">
                <Building2 className="h-5 w-5 text-white" aria-hidden="true" />
              </span>

              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-neutral-500">
                  Company Contact
                </p>
                <p className="mt-1 font-semibold text-white">
                  GID Technologies
                </p>
              </div>
            </div>

            <div className="mt-7 space-y-5 border-t border-white/10 pt-6">
              <div>
                <p className="mb-2 flex items-center gap-2 text-xs text-neutral-500">
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  Business enquiries
                </p>

                <a
                  href="mailto:gidtech8@gmail.com"
                  className="break-all font-medium text-white transition hover:text-neutral-300"
                >
                  gidtech8@gmail.com
                </a>
              </div>

              <div>
                <p className="mb-2 flex items-center gap-2 text-xs text-neutral-500">
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                  Location
                </p>

                <p className="font-medium text-white">Lagos, Nigeria</p>
              </div>

              <div>
                <p className="mb-2 flex items-center gap-2 text-xs text-neutral-500">
                  <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                  Company registration
                </p>

                <p className="font-medium text-white">RC 9595315</p>
              </div>
            </div>
          </aside>
        </div>

        {/* KEEP EXISTING CONTACT DEEP LINKS WORKING */}
        <section
          id="contact-form"
          aria-labelledby="contact-method-title"
          className="mt-16 scroll-mt-28 md:mt-24"
        >
          <div className="mb-8 max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-neutral-500">
              Start a business conversation
            </p>

            <h2
              id="contact-method-title"
              className="mt-4 text-balance text-3xl font-semibold tracking-[-0.04em] text-white md:text-4xl"
            >
              Tell us what you're working on.
            </h2>

            <p className="mt-4 text-sm leading-7 text-neutral-400 md:text-base">
              Send your enquiry directly to our business email. You can share
              your requirements even if the project is still at an early stage.
            </p>
          </div>

          <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
            {/* EMAIL-FIRST ENQUIRY */}
            <div className="rounded-[2rem] border border-white/10 bg-white/[0.035] p-7 md:p-10">
              <span className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/15 bg-white/[0.06]">
                <Mail className="h-6 w-6 text-white" aria-hidden="true" />
              </span>

              <h3 className="mt-7 text-2xl font-semibold tracking-[-0.03em] text-white md:text-3xl">
                Email GID Technologies
              </h3>

              <p className="mt-4 max-w-xl text-sm leading-7 text-neutral-400 md:text-base">
                Use our official company email to discuss your business, service
                requirements, proposed project or collaboration.
              </p>

              <div className="mt-7 rounded-2xl border border-white/10 bg-black/50 p-5">
                <p className="text-xs font-medium uppercase tracking-[0.18em] text-neutral-500">
                  Enquiry category
                </p>

                <p className="mt-2 text-sm font-semibold text-white">
                  {selectedService}
                </p>
              </div>

              <div className="mt-5 rounded-2xl border border-white/10 bg-black/50 p-5">
                <p className="text-xs font-medium uppercase tracking-[0.18em] text-neutral-500">
                  Send to
                </p>

                <a
                  href={emailHref}
                  className="mt-2 block break-all text-lg font-semibold text-white transition hover:text-neutral-300"
                >
                  gidtech8@gmail.com
                </a>
              </div>

              <a
                href={emailHref}
                className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-black transition hover:bg-neutral-200 sm:w-auto"
              >
                Compose Your Enquiry
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <p className="mt-5 max-w-lg text-xs leading-6 text-neutral-500">
                This button opens your device's email application with an
                enquiry template. Alternatively, copy the address above into
                your preferred email service.
              </p>
            </div>

            {/* CUSTOMER GUIDANCE */}
            <aside className="space-y-5">
              <div className="rounded-[1.75rem] border border-white/10 bg-white/[0.03] p-6">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-neutral-500">
                  What happens next?
                </p>

                <div className="mt-6 space-y-5">
                  {nextSteps.map((step, index) => (
                    <div key={step} className="flex items-start gap-3">
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-white/10 text-xs font-semibold text-neutral-300">
                        {index + 1}
                      </span>

                      <p className="text-sm leading-6 text-neutral-300">
                        {step}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-[1.75rem] border border-white/10 bg-white/[0.03] p-6">
                <div className="flex items-center gap-2">
                  <CheckCircle2
                    className="h-4 w-4 text-neutral-400"
                    aria-hidden="true"
                  />

                  <p className="text-sm font-semibold text-white">
                    Clear project scope
                  </p>
                </div>

                <p className="mt-3 text-sm leading-7 text-neutral-400">
                  Deliverables, professional fees, timelines and external costs
                  are agreed before execution begins.
                </p>
              </div>
            </aside>
          </div>
        </section>

        {/* CONTINUE EXPLORING */}
        <div className="mt-16 flex flex-col justify-between gap-6 border-t border-white/10 pt-8 sm:flex-row sm:items-center">
          <div>
            <p className="text-sm font-semibold text-white">
              Explore GID Technologies
            </p>

            <p className="mt-2 text-sm text-neutral-400">
              Learn about our services and working digital products.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <Link
              href="/solutions"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-3 text-sm font-medium text-white transition hover:bg-white/[0.07]"
            >
              Our Services
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>

            <a
              href="https://statbet.gidtechnologies.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-3 text-sm font-medium text-white transition hover:bg-white/[0.07]"
            >
              View StatBet
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
