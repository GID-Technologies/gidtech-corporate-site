"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";

import SiteFooter from "./SiteFooter";
import SiteHeader from "./SiteHeader";

import "../_design/ember-chrome.css";

type SiteChromeProps = {
  children: ReactNode;
};

export default function SiteChrome({
  children,
}: SiteChromeProps) {
  const pathname = usePathname();

  /*
   * Preserve existing presentation-route behaviour.
   * These routes manage their own presentation layout.
   */
  const isPresentationRoute =
    pathname === "/graduation/present" ||
    pathname.startsWith("/graduation/present/");

  if (isPresentationRoute) {
    return <>{children}</>;
  }

  return (
    <>
      <div className="gid-ember-header">
        <SiteHeader />
      </div>

      {children}

      <div className="gid-ember-footer">
        <SiteFooter />
      </div>
    </>
  );
}