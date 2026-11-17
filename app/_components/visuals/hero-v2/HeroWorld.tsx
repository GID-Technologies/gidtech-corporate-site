"use client";

/**
 * GID Hero V2 — Spline Business World
 *
 * Local visual-lab integration.
 *
 * This uses Spline's published Public URL inside an iframe.
 * The previous React Three Fiber scene remains available in
 * HeroWorldCanvas.tsx and has not been deleted.
 *
 * Future enhancement:
 * Move to native Spline runtime integration when we need
 * direct 3D events, camera controls and GSAP choreography.
 */

const SPLINE_PUBLIC_URL =
  "https://my.spline.design/herov2businessworld-X0hj5SPWLx1JhTtdXBEN4hEt/";

export default function HeroWorld() {
  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 z-0 overflow-hidden bg-[#020407]"
    >
      <iframe
        title="GID Technologies Business World"
        src={SPLINE_PUBLIC_URL}
        loading="eager"
        allow="fullscreen"
        tabIndex={-1}
        className="pointer-events-none absolute inset-0 h-full w-full border-0"
      />
    </div>
  );
}
