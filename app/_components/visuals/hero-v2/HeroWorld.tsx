"use client";

import Image from "next/image";
import { Pause, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";

/**
 * GID Technologies
 * Hero V2 — Cinematic Business World
 *
 * Blender supplies the cinematic environment.
 * React supplies the surrounding intelligence interface.
 *
 * The static poster remains available when:
 * - Video is loading
 * - Autoplay is unavailable
 * - Video playback fails
 * - Reduced motion is requested
 * - A small-screen device is being used
 *
 * Visual laboratory only.
 */

const DESKTOP_VIDEO = "/visuals/hero-v2/gid-hero-desktop.mp4";

const POSTER_IMAGE = "/visuals/hero-v2/gid-hero-poster-0001.png";

export default function HeroWorld() {
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const [motionAllowed, setMotionAllowed] = useState(false);
  const [videoVisible, setVideoVisible] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);

  useEffect(() => {
    const preference = window.matchMedia(
      "(min-width: 768px) and (prefers-reduced-motion: no-preference)",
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

    preference.addEventListener("change", synchronize);

    return () => {
      preference.removeEventListener("change", synchronize);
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

  return (
    <div
      data-gid-world
      className="absolute inset-0 isolate overflow-hidden bg-[#020407]"
    >
      {/* Static visual foundation */}
      <Image
        src={POSTER_IMAGE}
        alt=""
        fill
        priority
        sizes="(max-width: 767px) 100vw, (max-width: 1535px) 70vw, 65vw"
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
            videoVisible ? "opacity-100" : "opacity-0",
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

      {/* Accessible motion control */}
      {motionAllowed && !videoFailed && (
        <button
          type="button"
          onClick={togglePlayback}
          aria-label={
            isPlaying ? "Pause cinematic animation" : "Play cinematic animation"
          }
          className="absolute bottom-3 left-1/2 z-30 inline-flex -translate-x-1/2 items-center gap-2 rounded-full border border-white/15 bg-[#030a10]/85 px-3 py-2 text-[10px] text-white/70 backdrop-blur-md transition hover:border-cyan-300/50 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-300"
        >
          {isPlaying ? <Pause size={12} /> : <Play size={12} />}

          {isPlaying ? "Pause motion" : "Play motion"}
        </button>
      )}
    </div>
  );
}
