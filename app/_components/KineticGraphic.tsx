"use client";

import { useEffect, useRef, useState } from "react";

import SignatureGraphic, {
  type GraphicKind,
} from "../visual-lab/identity/SignatureGraphic";

import styles from "./kinetic-graphic.module.css";

type KineticGraphicProps = {
  kind: GraphicKind;
  compact?: boolean;
};

export default function KineticGraphic({
  kind,
  compact = false,
}: KineticGraphicProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  const [inView, setInView] = useState(false);
  const [pageVisible, setPageVisible] = useState(false);
  const [motionAllowed, setMotionAllowed] = useState(false);

  useEffect(() => {
    const element = containerRef.current;

    if (!element) return;

    if (!("IntersectionObserver" in window)) {
      setInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
      },
      {
        threshold: 0.05,
        rootMargin: "40px 0px",
      }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const preference = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    function updatePreference() {
      setMotionAllowed(!preference.matches);
    }

    function updateVisibility() {
      setPageVisible(
        document.visibilityState === "visible"
      );
    }

    updatePreference();
    updateVisibility();

    preference.addEventListener(
      "change",
      updatePreference
    );

    document.addEventListener(
      "visibilitychange",
      updateVisibility
    );

    return () => {
      preference.removeEventListener(
        "change",
        updatePreference
      );

      document.removeEventListener(
        "visibilitychange",
        updateVisibility
      );
    };
  }, []);

  const active =
    inView && pageVisible && motionAllowed;

  return (
    <div
      ref={containerRef}
      className={styles.frame}
      data-compact={compact ? "true" : "false"}
      data-motion-active={active ? "true" : "false"}
      aria-hidden="true"
    >
      <div className={styles.atmosphere} />

      <div className={styles.artwork}>
        <SignatureGraphic
          kind={kind}
          treatment="kinetic"
        />
      </div>

      <div className={styles.baseline} />
    </div>
  );
}