"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play, Volume2, VolumeX } from "lucide-react";

export default function CinematicHeroVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [playing, setPlaying] = useState(true);
  const [muted, setMuted] = useState(true);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    const container = containerRef.current;
    if (!video || !container) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) {
      video.pause();
      queueMicrotask(() => setPlaying(false));
    }

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !reduceMotion) {
        video.play().catch(() => setPlaying(false));
      } else {
        video.pause();
        setPlaying(false);
      }
    }, { threshold: 0.25 });

    observer.observe(container);
    return () => observer.disconnect();
  }, []);

  const togglePlayback = async () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      await video.play().catch(() => setHasError(true));
      setPlaying(true);
    } else {
      video.pause();
      setPlaying(false);
    }
  };

  const toggleSound = () => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = !muted;
    setMuted(!muted);
  };

  return (
    <div ref={containerRef} className="absolute inset-0" aria-label="Cinematic property video">
      {!hasError && (
        <video
          ref={videoRef}
          className="h-full w-full object-cover"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster="/hero-fallback.jpg"
          onError={() => setHasError(true)}
        >
          <source src="/hero-home-tour.mp4" type="video/mp4" />
        </video>
      )}
      {hasError && (
        <div
          className="h-full w-full bg-cover bg-center"
          style={{ backgroundImage: "url('/hero-fallback.jpg')" }}
        />
      )}
      <div className="absolute right-4 top-20 z-20 flex gap-2 sm:right-8 sm:top-28 lg:bottom-32 lg:top-auto">
        <button
          type="button"
          onClick={togglePlayback}
          className="grid h-11 w-11 place-items-center border border-white/30 bg-[#142b26]/75 text-white backdrop-blur-sm transition hover:bg-[#142b26]"
          aria-label={playing ? "Pause background video" : "Play background video"}
        >
          {playing ? <Pause size={16} /> : <Play size={16} fill="currentColor" />}
        </button>
        <button
          type="button"
          onClick={toggleSound}
          className="grid h-11 w-11 place-items-center border border-white/30 bg-[#142b26]/75 text-white backdrop-blur-sm transition hover:bg-[#142b26]"
          aria-label={muted ? "Turn video sound on" : "Mute video"}
        >
          {muted ? <VolumeX size={16} /> : <Volume2 size={16} />}
        </button>
      </div>
    </div>
  );
}
