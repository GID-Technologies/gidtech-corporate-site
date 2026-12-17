
"use client";

import Image from "next/image";
import { Pause, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";

/**
 * GID TECHNOLOGIES
 *
 * Cinematic Business World V2.2
 * BOUNDLESS CITY
 *
 * Desktop:
 * - Native 2.4:1 cinematic production asset.
 * - Full-bleed environment.
 * - No artificial media boundaries.
 * - No scale transforms.
 * - No edge masks.
 *
 * Mobile and tablet:
 * - Preserve the existing responsive composition.
 * - Static landscape presentation.
 *
 * Accessibility:
 * - Respect reduced-motion preferences.
 * - Preserve the approved playback control.
 *
 * Ownership: Cinematic Hero Workstream.
 */

const DESKTOP_VIDEO =
  "/visuals/hero-v2-2/gid-hero-desktop.mp4";

const POSTER_IMAGE =
  "/visuals/hero-v2-2/gid-hero-poster.png";

export default function HeroWorld() {
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const [motionAllowed, setMotionAllowed] =
    useState(false);

  const [videoVisible, setVideoVisible] =
    useState(false);

  const [isPlaying, setIsPlaying] =
    useState(false);

  const [videoFailed, setVideoFailed] =
    useState(false);

  useEffect(() => {
    const preference = window.matchMedia(
      "(min-width: 1280px) and (prefers-reduced-motion: no-preference)"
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

    if (!video || videoFailed) return;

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

  return (
    <div
      data-gid-world
      data-gid-world-version="2.2"
      className="absolute inset-0 bg-[#020407]"
    >
      {/* =================================================
          BOUNDLESS CINEMATIC ENVIRONMENT

          The Blender camera defines the composition.

          The website fills the available stage without
          shrinking or artificially masking the city.
          ================================================= */}

      <div
        data-gid-cinematic-media
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        {/* Matching static foundation */}

        <Image
          src={POSTER_IMAGE}
          alt=""
          fill
          priority
          sizes="100vw"
          draggable={false}
          className="select-none object-cover object-center"
        />

        {/* Desktop cinematic animation */}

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
              "absolute inset-0 h-full w-full",
              "object-cover object-center",
              "transition-opacity duration-500",
              "motion-reduce:hidden",
              videoVisible
                ? "opacity-100"
                : "opacity-0",
            ].join(" ")}
          />
        )}
      </div>

      {/* =================================================
          CONTENT READABILITY

          These are full-stage contrast treatments,
          not masks around a smaller media rectangle.

          Preserve the city across the entire stage,
          while keeping the company message and
          business benefits comfortably readable.
          ================================================= */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 hidden xl:block"
        style={{
          background:
            "linear-gradient(90deg, rgba(2,4,7,0.82) 0%, rgba(2,4,7,0.65) 15%, rgba(2,4,7,0.20) 30%, transparent 43%, transparent 76%, rgba(2,4,7,0.22) 87%, rgba(2,4,7,0.55) 100%)",
        }}
      />

      {/* =================================================
          APPROVED MOTION CONTROL

          Appearance, position and playback behaviour
          preserved from the approved V2.1 implementation.
          ================================================= */}

      {motionAllowed && !videoFailed && (
        <button
          type="button"
          onClick={togglePlayback}
          aria-label={
            isPlaying
              ? "Pause cinematic animation"
              : "Play cinematic animation"
          }
          className="pointer-events-auto absolute bottom-4 right-6 z-50 inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-cyan-100/35 bg-[#0d2029] px-4 py-2.5 text-xs font-medium text-[#F2EEE5] shadow-lg transition-colors hover:border-cyan-200/70 hover:bg-[#17323d] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-200"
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
      )}
    </div>
  );
}
