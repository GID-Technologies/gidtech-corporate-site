
"use client";

import Image from "next/image";
import { Pause, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

/**
 * GID Technologies
 * Cinematic Business World — V2.0
 *
 * Blender supplies the cinematic environment.
 * React supplies the business intelligence interface.
 *
 * Motion controls are rendered above the atmospheric
 * overlays to preserve visibility and accessibility.
 */

const DESKTOP_VIDEO =
  "/visuals/hero-v2/gid-hero-desktop.mp4";

const POSTER_IMAGE =
  "/visuals/hero-v2/gid-hero-poster-0001.png";

export default function HeroWorld() {
  const worldRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const [controlHost, setControlHost] =
    useState<HTMLElement | null>(null);

  const [motionAllowed, setMotionAllowed] =
    useState(false);

  const [videoVisible, setVideoVisible] =
    useState(false);

  const [isPlaying, setIsPlaying] =
    useState(false);

  const [videoFailed, setVideoFailed] =
    useState(false);

  useEffect(() => {
    const hero = worldRef.current?.closest(
      "#gid-hero-v2"
    );

    if (hero instanceof HTMLElement) {
      setControlHost(hero);
    }

    const preference = window.matchMedia(
      "(min-width: 768px) and (prefers-reduced-motion: no-preference)"
    );

    const synchronize = () => {
      setMotionAllowed(preference.matches);

      if (!preference.matches) {
        videoRef.current?.pause();
        setVideoVisible(false);
        setIsPlaying(false);
      }
    };

    synchronize();

    preference.addEventListener(
      "change",
      synchronize
    );

    return () => {
      preference.removeEventListener(
        "change",
        synchronize
      );
    };
  }, []);

  async function togglePlayback() {
    const video = videoRef.current;

    if (!video || videoFailed) {
      return;
    }

    if (!video.paused) {
      video.pause();
      return;
    }

    try {
      await video.play();
    } catch {
      setIsPlaying(false);
    }
  }

  function handlePlaying() {
    setVideoVisible(true);
    setIsPlaying(true);
  }

  function handleError() {
    setVideoFailed(true);
    setVideoVisible(false);
    setIsPlaying(false);
  }

  const motionControl = (
    <button
      type="button"
      onClick={togglePlayback}
      aria-label={
        isPlaying
          ? "Pause cinematic animation"
          : "Play cinematic animation"
      }
      className={[
        "pointer-events-auto absolute z-50",
        controlHost
          ? "right-4 top-[737px] xl:bottom-4 xl:right-6 xl:top-auto"
          : "bottom-4 right-4",
        "inline-flex min-h-11 items-center justify-center",
        "gap-2 rounded-full",
        "border border-cyan-100/35",
        "bg-[#0d2029] px-4 py-2.5",
        "text-xs font-medium text-[#F2EEE5]",
        "shadow-[0_4px_20px_rgba(0,0,0,0.45)]",
        "transition-colors",
        "hover:border-cyan-200/70 hover:bg-[#17323d]",
        "focus-visible:outline focus-visible:outline-2",
        "focus-visible:outline-offset-4",
        "focus-visible:outline-cyan-200",
      ].join(" ")}
    >
      {isPlaying ? (
        <Pause
          size={14}
          className="text-cyan-100"
          aria-hidden="true"
        />
      ) : (
        <Play
          size={14}
          className="text-cyan-100"
          aria-hidden="true"
        />
      )}

      {isPlaying ? "Pause motion" : "Play motion"}
    </button>
  );

  return (
    <div
      ref={worldRef}
      data-gid-world
      className="absolute inset-0 isolate overflow-hidden bg-[#020407]"
    >
      {/* Static visual foundation */}

      <Image
        src={POSTER_IMAGE}
        alt=""
        fill
        priority
        sizes="100vw"
        className="pointer-events-none select-none object-cover object-center"
        draggable={false}
      />

      {/* Cinematic desktop environment */}

      {motionAllowed && !videoFailed && (
        <video
          ref={videoRef}
          src={DESKTOP_VIDEO}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          aria-hidden="true"
          tabIndex={-1}
          disablePictureInPicture
          disableRemotePlayback
          onPlaying={handlePlaying}
          onPause={() => setIsPlaying(false)}
          onError={handleError}
          className={[
            "pointer-events-none absolute inset-0",
            "h-full w-full object-cover object-center",
            "transition-opacity duration-500",
            "motion-reduce:hidden",
            videoVisible
              ? "opacity-100"
              : "opacity-0",
          ].join(" ")}
        />
      )}

      {/* Controlled cinematic contrast */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_38%,rgba(2,4,7,0.16)_68%,rgba(2,4,7,0.82)_100%)]"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-[#020407]/75 to-transparent"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#020407]/80 to-transparent"
      />

      {/* Accessible foreground motion control */}

      {motionAllowed &&
        !videoFailed &&
        (controlHost
          ? createPortal(motionControl, controlHost)
          : motionControl)}
    </div>
  );
}
