"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";

type NavigatorWithConnection = Navigator & {
  connection?: { saveData?: boolean };
};

function subscribeToPlaybackPreference(onStoreChange: () => void) {
  const query = window.matchMedia("(prefers-reduced-motion: reduce)");
  query.addEventListener("change", onStoreChange);
  return () => query.removeEventListener("change", onStoreChange);
}

function getPlaybackPreference() {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const saveData = (navigator as NavigatorWithConnection).connection?.saveData === true;
  return !reduceMotion && !saveData;
}

export function HeroBackgroundVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isReady, setIsReady] = useState(false);
  const shouldLoad = useSyncExternalStore(subscribeToPlaybackPreference, getPlaybackPreference, () => false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !shouldLoad) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          void video.play().catch(() => undefined);
        } else {
          video.pause();
        }
      },
      { threshold: 0.1 },
    );

    observer.observe(video);
    return () => observer.disconnect();
  }, [shouldLoad]);

  if (!shouldLoad) return null;

  return (
    <video
      ref={videoRef}
      aria-hidden="true"
      autoPlay
      className={`absolute inset-0 size-full object-cover object-center transition-opacity duration-700 ${isReady ? "opacity-100" : "opacity-0"}`}
      data-hero-video
      loop
      muted
      onCanPlay={() => setIsReady(true)}
      playsInline
      poster="/images/landscape/hero-taktsang.webp"
      preload="auto"
      tabIndex={-1}
    >
      <source src="/videos/paro-festival-hero.webm" type="video/webm" />
    </video>
  );
}
