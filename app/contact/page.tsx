import Link from "next/link";
import type { Metadata } from "next";
import { Suspense } from "react";
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  ExternalLink,
  Mail,
  MapPin,
  ShieldCheck,
} from "lucide-react";
import ContactForm from "./ContactForm";

export const metadata: Metadata = {
  title: "Contact GID Technologies",
  description:
    "Contact GID Technologies in Lagos, Nigeria to discuss business websites, custom software, digital visibility and practical technology solutions.",
  alternates: {
    canonical: "/contact",
  },
};

const nextSteps = [
  "Tell us about your business and what you need.",
  "We review the enquiry and clarify the requirements.",
  "If there is a fit, we agree on scope and next steps.",
];

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-black text-white">
      {/* PAGE INTRODUCTION */}
      <section className="section-shell mx-auto max-w-7xl px-5 pb-24 pt-32 md:px-8 md:pb-28 md:pt-40">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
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
              Tell us what your business needs. Whether it's a professional
              website, custom software or a better way to manage your digital
              operations, we're ready to discuss the possibilities.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href="#contact-form"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-black transition hover:bg-neutral-200"
              >
                Start an Enquiry
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href="mailto:gidtech8@gmail.com?subject=GID%20Technologies%20Business%20Enquiry"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/[0.08]"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                Send an Email
              </a>
            </div>
          </div>

          {/* COMPANY CONTACT DETAILS */}
          <aside className="rounded-[1.75rem] border border-white/10 bg-white/[0.035] p-6 md:p-8">
            <div className="flex items-center gap-3">
              <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-white/[0.05]">
                <Building2 className="h-5 w-5 text-white" aria-hidden="true" />
              </span>

              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-neutral-500">
                  Company contact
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
                  Email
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

        {/* PRESERVE CONTACT FORM INTEGRATION */}
        <section
          id="contact-form"
          aria-labelledby="form-title"
          className="mt-16 scroll-mt-28 md:mt-24"
        >
          <div className="mb-8 max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-neutral-500">
              Project enquiry
            </p>

            <h2
              id="form-title"
              className="mt-4 text-balance text-3xl font-semibold tracking-[-0.04em] text-white md:text-4xl"
            >
              Tell us what you're working on.
            </h2>

            <p className="mt-4 text-sm leading-7 text-neutral-400 md:text-base">
              Share the details you have. You don't need a finished technical
              specification to start a conversation.
            </p>
          </div>

          <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_300px] lg:items-start">
            <div className="min-w-0">
              <Suspense
                fallback={
                  <div className="rounded-[2rem] border border-white/10 bg-white/[0.035] p-8 text-sm text-neutral-400">
                    Loading enquiry form…
                  </div>
                }
              >
                <ContactForm />
              </Suspense>
            </div>

            {/* SUPPORTING CONTEXT */}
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
                    A clear starting point
                  </p>
                </div>

                <p className="mt-3 text-sm leading-7 text-neutral-400">
                  Project scope, delivery terms and external expenses are
                  discussed before work begins.
                </p>
              </div>

              <div className="rounded-[1.75rem] border border-white/10 bg-white/[0.03] p-6">
                <p className="text-sm font-semibold text-white">
                  Prefer email?
                </p>

                <p className="mt-2 text-sm leading-7 text-neutral-400">
                  You can send your project details directly to our company
                  inbox.
                </p>

                <a
                  href="mailto:gidtech8@gmail.com?subject=New%20Project%20Enquiry"
                  className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-white transition hover:text-neutral-300"
                >
                  Email GIDTech
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </aside>
          </div>
        </section>

        {/* SECONDARY NAVIGATION */}
        <div className="mt-16 flex flex-col justify-between gap-6 border-t border-white/10 pt-8 sm:flex-row sm:items-center">
          <div>
            <p className="text-sm font-semibold text-white">
              Want to explore our work first?
            </p>

            <p className="mt-2 text-sm text-neutral-400">
              See our services or visit a working GID Technologies product.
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
