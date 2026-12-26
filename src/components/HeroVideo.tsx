"use client";

import React, { useEffect, useRef } from "react";

export function HeroVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const handleMotion = () => {
      if (mq.matches) {
        video.pause();
      } else {
        video.play().catch(() => {});
      }
    };

    handleMotion();
    mq.addEventListener("change", handleMotion);
    return () => mq.removeEventListener("change", handleMotion);
  }, []);

  return (
    <div className="relative h-full w-full overflow-hidden bg-[#0d0d0d]">
      <video
        ref={videoRef}
        className="h-full w-full object-cover opacity-85"
        autoPlay
        loop
        muted
        playsInline
        preload="metadata"
        poster="/images/hero-poster.jpg"
        aria-label="Opera Gym athletic conditioning training footage"
      >
        <source src="/videos/hero-gym.mp4" type="video/mp4" />
      </video>
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(13,13,13,0.40) 0%, rgba(13,13,13,0.35) 40%, rgba(13,13,13,0.82) 100%)",
        }}
        aria-hidden="true"
      />
    </div>
  );
}