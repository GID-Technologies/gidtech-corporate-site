import type { Metadata } from "next";
import IdentityLab from "./IdentityLab";

export const metadata: Metadata = {
  title: "Visual Identity Lab — Internal experiment",
  robots: { index: false, follow: false },
};

export default function IdentityLabPage() {
  return <IdentityLab />;
}
