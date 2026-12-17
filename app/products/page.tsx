import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, Globe2, ShieldCheck } from "lucide-react";

import "../_design/ember-arrival.css";

export const metadata: Metadata = {
  title: "Our Work",
  description:
    "Explore StatBet, a live football intelligence platform built by GID Technologies, and discover the business services we provide.",
  alternates: {
    canonical: "/products",
  },
};

export default function ProductsPage() {
  return (
    <main className="gid-ember-home min-h-screen px-5 pb-24 pt-32 md:px-8 md:pt-40">
      <div className="mx-auto max-w-6xl">
        <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] ember-kicker">
          Our work
        </p>

        <h1 className="max-w-3xl text-balance text-4xl font-semibold tracking-[-0.05em] md:text-6xl">
          Technology you can see in action.
        </h1>

        <p className="mt-6 max-w-2xl text-base leading-8 ember-copy md:text-lg">
          We build digital products and business solutions with a focus on clear
          experiences and practical execution. Here&apos;s a product you can
          explore today.
        </p>

        <section
          aria-labelledby="statbet-product-title"
          className="ember-panel mt-12 grid gap-8 rounded-[2rem] p-7 md:p-10 lg:grid-cols-2 lg:items-center"
        >
          <div>
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/15 px-3 py-1.5 text-xs font-medium ember-copy">
              <Globe2 className="h-3.5 w-3.5" aria-hidden="true" />
              Live public product
            </div>

            <h2
              id="statbet-product-title"
              className="text-3xl font-semibold tracking-[-0.04em] text-white md:text-4xl"
            >
              StatBet
            </h2>

            <p className="mt-4 max-w-2xl text-base leading-7 ember-copy">
              A football-intelligence platform bringing match analysis, outcome
              review and performance tracking together in one public experience.
            </p>

            <p className="mt-5 flex items-start gap-2 text-sm leading-6 ember-copy">
              <ShieldCheck
                className="mt-0.5 h-4 w-4 shrink-0"
                aria-hidden="true"
              />
              Developed and operated under GID Technologies.
            </p>
          </div>

          <div className="min-w-0">
            <div className="relative mb-5 aspect-video overflow-hidden rounded-xl border border-white/10 bg-black">
              <Image src="/work/StatBet Homepage.png" alt="Recorded StatBet interface" fill sizes="(max-width: 1024px) 100vw, 600px" className="object-contain" />
            </div>
            <p className="ember-muted mb-4 text-xs">Recorded product screenshot — not live data.</p>
            <div className="flex flex-wrap gap-3">
            <a
              href="https://statbet.gidtechnologies.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="ember-button ember-button-primary "
            >
              Explore StatBet
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <Link
              href="/statbet"
              className="ember-button ember-button-secondary"
            >
              View case study
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            </div>
          </div>
        </section>

        <section id="active-development" aria-labelledby="development-title" className="ember-section ember-panel mt-8 p-7 md:p-10">
          <p className="ember-kicker">Product development</p>
          <h2 id="development-title" className="ember-title mt-4 text-3xl font-semibold">GID Business AI</h2>
          <p className="ember-copy mt-4 max-w-2xl leading-7">An executive intelligence product being developed to help businesses understand performance, identify risks and prioritise action. Not currently presented as a finished public product.</p>
          <Link href="/products/gid-business-ai" className="ember-link mt-6">Explore the product direction <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
        </section>
        <div className="mt-10 flex flex-col justify-between gap-5 border-t border-white/10 pt-8 sm:flex-row sm:items-center">
          <p className="max-w-xl text-sm leading-7 ember-copy">
            Need a website, a business tool or a custom digital solution?
          </p>

          <Link
            href="/solutions"
            className="ember-link "
          >
            Explore our services
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </main>
  );
}
