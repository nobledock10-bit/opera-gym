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
        video.playbackRate = 1.3;
        video.play().catch(() => {});
      }
    };

    handleMotion();
    video.addEventListener("loadedmetadata", handleMotion);
    mq.addEventListener("change", handleMotion);
    return () => {
      video.removeEventListener("loadedmetadata", handleMotion);
      mq.removeEventListener("change", handleMotion);
    };
  }, []);

  return (
    <div className="relative h-full w-full overflow-hidden bg-[#0d0d0d]">
      <video
        ref={videoRef}
        className="h-full w-full object-cover object-[72%_center] opacity-90 sm:object-center"
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        poster="/images/hero-poster.jpg"
        aria-label="Fast-paced battle ropes conditioning footage inside Opera Gym"
      >
        <source src="/videos/hero-gym.mp4" type="video/mp4" />
      </video>
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(13,13,13,0.34) 0%, rgba(13,13,13,0.28) 45%, rgba(13,13,13,0.82) 100%)",
        }}
        aria-hidden="true"
      />
    </div>
  );
}