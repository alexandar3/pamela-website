"use client";

import { useEffect, useRef, useState } from "react";
import clsx from "clsx";
import { useMediaQuery } from "@/lib/useMediaQuery";

/**
 * Fills its positioned parent. Muted looping video that doesn't download until it's near the viewport.
 * The poster is a real <img>, so it can be the LCP element and paints
 * without waiting for JS.
 *
 * `playing` — when given, playback is controlled (e.g. play on tile hover);
 * otherwise it plays while in view. With prefers-reduced-motion it stays on
 * the poster unless `respectReducedMotion` is false (user-started playback).
 */
export default function LazyVideo({
  src,
  poster,
  alt = "",
  playing,
  muted = true,
  priority = false,
  respectReducedMotion = true,
  className,
  mediaClassName,
}: {
  src: string;
  poster: string;
  alt?: string;
  playing?: boolean;
  muted?: boolean;
  priority?: boolean;
  respectReducedMotion?: boolean;
  className?: string;
  mediaClassName?: string;
}) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLVideoElement | null>(null);
  const [inView, setInView] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [ready, setReady] = useState(false);
  const reduced = useMediaQuery("(prefers-reduced-motion: reduce)");

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), {
      rootMargin: "200px 0px",
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const shouldPlay = (playing ?? inView) && !(respectReducedMotion && reduced);

  // Attach the source the first time playback is wanted (latched).
  if (shouldPlay && !loaded) setLoaded(true);

  useEffect(() => {
    const v = innerRef.current;
    if (!v || !loaded) return;
    if (shouldPlay) v.play().catch(() => {});
    else v.pause();
  }, [shouldPlay, loaded]);

  useEffect(() => {
    if (innerRef.current) innerRef.current.muted = muted;
  }, [muted]);

  return (
    <div ref={wrapRef} className={clsx("absolute inset-0 overflow-hidden", className)}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={poster}
        alt={alt}
        fetchPriority={priority ? "high" : undefined}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        className={clsx("absolute inset-0 h-full w-full object-cover", mediaClassName)}
      />
      <video
        ref={innerRef}
        src={loaded ? src : undefined}
        poster={poster}
        muted={muted}
        loop
        playsInline
        preload="none"
        aria-hidden={alt ? undefined : true}
        onPlaying={() => setReady(true)}
        className={clsx(
          "absolute inset-0 h-full w-full object-cover transition-opacity duration-700",
          ready ? "opacity-100" : "opacity-0",
          mediaClassName,
        )}
      />
    </div>
  );
}
