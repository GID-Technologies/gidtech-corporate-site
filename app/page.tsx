
import type { Metadata } from "next";

import HomeHero from "./_components/home/HomeHero";

import {
  CommercialServices,
  DeliveryProcess,
  CommercialCTA,
} from "./_components/home/HomeCommercialSections";

import HomeProductEvidence from "./_components/home/HomeProductEvidence";

import "./_design/ember-arrival.css";

/**
 * GID TECHNOLOGIES
 *
 * Unified Production Homepage
 *
 * This file is a stable composition contract.
 *
 * Hero development belongs in HomeHero and its modules.
 * Commercial development belongs in HomeCommercialSections.
 * Product evidence belongs in HomeProductEvidence.
 * Visual identity belongs in the shared design system.
 *
 * Do not replace independent workstream implementations
 * inside this composition file.
 */

export const metadata: Metadata = {
  title: "Business Websites, Software & Digital Solutions",
  description:
    "GID Technologies builds professional business websites, custom software and practical digital solutions for growing organisations.",
  alternates: {
    canonical: "/",
  },
};

export default function Home() {
  return (
    <main className="gid-ember-home">
      <HomeHero />

      <CommercialServices />

      <HomeProductEvidence />

      <DeliveryProcess />

      <CommercialCTA />
    </main>
  );
}
