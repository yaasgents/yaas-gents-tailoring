"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./About.module.css";

export default function AboutVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [shouldLoad, setShouldLoad] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (!("IntersectionObserver" in window)) {
      const fallbackTimer = globalThis.setTimeout(() => setShouldLoad(true), 0);
      return () => globalThis.clearTimeout(fallbackTimer);
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setShouldLoad(true);
          observer.disconnect();
        }
      },
      { rootMargin: "200px 0px" },
    );

    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!shouldLoad) return;

    const video = videoRef.current;
    if (!video) return;

    video.load();
  }, [shouldLoad]);

  return (
    <video
      ref={videoRef}
      className={styles.videoElement}
      autoPlay={shouldLoad}
      muted
      loop
      playsInline
      preload={shouldLoad ? "metadata" : "none"}
      aria-label="YAAS Gents Tailoring workshop"
    >
      <source src={shouldLoad ? "/yaas/yaas-new.mp4" : undefined} type="video/mp4" />
      Your browser does not support embedded video.
    </video>
  );
}
