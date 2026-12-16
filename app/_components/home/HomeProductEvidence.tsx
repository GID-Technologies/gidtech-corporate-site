
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import ProductScreenshot from "../ProductScreenshot";

/**
 * GID Technologies
 *
 * Homepage Product Evidence
 *
 * Owner: Product & Portfolio Workstream
 *
 * Only genuine product evidence should be presented
 * as live or publicly available software.
 */

function Arrow() {
  return (
    <ArrowRight
      className="h-4 w-4 shrink-0"
      aria-hidden="true"
    />
  );
}

export default function HomeProductEvidence() {
  return (
    <section
      id="work"
      aria-labelledby="home-work-title"
      className="ember-section ember-section-alt border-y border-white/10 px-5 py-16 md:px-8 md:py-24"
    >
      <div className="ember-panel mx-auto grid max-w-7xl overflow-hidden lg:grid-cols-[0.9fr_1.1fr]">
        <div className="flex min-w-0 flex-col justify-center p-7 md:p-10">
          <p className="ember-kicker">
            Proof of work
          </p>

          <h2
            id="home-work-title"
            className="ember-title mt-5 text-3xl font-semibold md:text-4xl"
          >
            Built, launched and available to explore.
          </h2>

          <p className="ember-copy mt-5 max-w-md text-sm leading-7 md:text-base">
            StatBet is a live football-intelligence
            platform built by GID Technologies. Explore
            the product or see how we present our work.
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
  );
}
