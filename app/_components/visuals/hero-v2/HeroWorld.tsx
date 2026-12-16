
"use client";

import Image from "next/image";
import { Pause, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const DESKTOP_VIDEO =
  "/visuals/hero-v2/gid-hero-desktop.mp4";

const POSTER_IMAGE =
  "/visuals/hero-v2/gid-hero-poster-0001.png";

/**
 * GID Technologies
 * Cinematic Business World V2.1
 *
 * Desktop: wider cinematic landscape composition.
 * Mobile/tablet: uncropped static landscape.
 * Reduced motion: static visual foundation.
 *
 * Desktop media scale: 80%.
 *
 * Motion control remains unchanged.
 */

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
      className="absolute inset-0"
    >
      {/* Continuous cinematic atmosphere */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
        style={{
          background:
            "radial-gradient(ellipse at 60% 45%, rgba(9,42,58,0.55), transparent 68%), linear-gradient(180deg,#020407,#061018 60%,#020407)",
        }}
      />

      {/* Wider desktop cinematic composition */}

      <div className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden">

        <div
          data-gid-cinematic-media
          className={[
            "relative aspect-video w-full",
            "xl:h-full xl:w-auto xl:max-w-full",
            "xl:translate-x-[3%]",
            "xl:scale-[0.8]",
            "xl:origin-center",
            "xl:[mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent),linear-gradient(to_bottom,transparent,black_5%,black_95%,transparent)]",
            "xl:[mask-composite:intersect]",
          ].join(" ")}
        >

          <Image
            src={POSTER_IMAGE}
            alt=""
            fill
            priority
            sizes="100vw"
            className="select-none object-contain object-center"
            draggable={false}
          />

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
                "object-contain object-center",
                "transition-opacity duration-500",
                "motion-reduce:hidden",
                videoVisible
                  ? "opacity-100"
                  : "opacity-0",
              ].join(" ")}
            />
          )}

        </div>
      </div>

      {/* Soft cinematic transitions */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-8 bg-gradient-to-b from-[#020407] to-transparent xl:h-20"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-8 bg-gradient-to-t from-[#020407] to-transparent xl:h-20"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 hidden xl:block"
        style={{
          background:
            "linear-gradient(90deg,rgba(2,4,7,0.98) 0%,rgba(2,4,7,0.88) 17%,rgba(2,4,7,0.4) 32%,transparent 46%,transparent 77%,rgba(2,4,7,0.58) 100%)",
        }}
      />

      {/* Approved motion control — unchanged */}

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
