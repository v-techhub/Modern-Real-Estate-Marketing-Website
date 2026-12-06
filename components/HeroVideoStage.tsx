"use client";

import { useState } from "react";

interface HeroVideoStageProps {
  desktopSrc?: string;
  mobileSrc?: string;
  fallbackSrc?: string;
}

export function HeroVideoStage({
  desktopSrc = "/videos/villa.mp4",
  mobileSrc = "/videos/villa-mobile.mp4",
  fallbackSrc = "/images/hero-villa-finished.jpg",
}: HeroVideoStageProps) {
  const [desktopError, setDesktopError] = useState(false);
  const [mobileError, setMobileError] = useState(false);

  return (
    <div
      className="pointer-events-none relative w-full overflow-hidden select-none md:absolute md:inset-0 md:z-0 md:flex md:items-end md:justify-center"
      aria-label="Architectural residence construction timelapse"
    >
      {/* Desktop Video: hugs exact 16:9 video bounds so soft white fades eliminate any TV-frame edge */}
      <div
        className="relative hidden md:block aspect-[16/9] h-full max-w-full mx-auto"
        style={{
          WebkitMaskImage:
            "radial-gradient(ellipse 84% 82% at 50% 56%, black 56%, transparent 98%)",
          maskImage:
            "radial-gradient(ellipse 84% 82% at 50% 56%, black 56%, transparent 98%)",
        }}
      >
        {desktopError ? (
          <img
            src={fallbackSrc}
            alt="Modern dark glass and concrete architectural villa"
            className="h-full w-full object-cover object-bottom brightness-[1.04]"
          />
        ) : (
          <video
            autoPlay
            muted
            playsInline
            preload="auto"
            onError={() => setDesktopError(true)}
            className="h-full w-full object-cover object-bottom brightness-[1.04]"
          >
            <source
              src={desktopSrc}
              type="video/mp4"
              onError={() => setDesktopError(true)}
            />
          </video>
        )}

        {/* Soft white directional edge fades directly on the video bounds */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-28 bg-gradient-to-r from-white via-white/60 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 w-28 bg-gradient-to-l from-white via-white/60 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-white via-white/55 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-white via-white/45 to-transparent"
        />
      </div>

      {/* Mobile Video */}
      <div
        className="relative block md:hidden w-full aspect-[4/3] max-h-[48svh]"
        style={{
          WebkitMaskImage:
            "linear-gradient(to bottom, transparent 0%, black 12%, black 92%, transparent 100%)",
          maskImage:
            "linear-gradient(to bottom, transparent 0%, black 12%, black 92%, transparent 100%)",
        }}
      >
        {mobileError ? (
          <img
            src={fallbackSrc}
            alt="Modern dark glass and concrete architectural villa"
            className="h-full w-full object-cover object-center brightness-[1.04]"
          />
        ) : (
          <video
            autoPlay
            muted
            playsInline
            preload="auto"
            onError={() => setMobileError(true)}
            className="h-full w-full object-cover object-center brightness-[1.04]"
          >
            <source
              src={mobileSrc}
              type="video/mp4"
              onError={() => setMobileError(true)}
            />
          </video>
        )}
      </div>
    </div>
  );
}
