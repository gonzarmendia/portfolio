"use client";

import { useEffect, useRef, useState } from "react";

type BackgroundVideoProps = {
  src?: string | null;
  youtubeId?: string | null;
  poster: string;
};

export function BackgroundVideo({
  src,
  youtubeId,
  poster,
}: BackgroundVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [motionAllowed, setMotionAllowed] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isEmbedLoaded, setIsEmbedLoaded] = useState(false);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncMotionPreference = () => {
      setMotionAllowed(!preference.matches);
    };

    syncMotionPreference();
    preference.addEventListener("change", syncMotionPreference);

    return () => {
      preference.removeEventListener("change", syncMotionPreference);
    };
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !src) return;

    if (!motionAllowed) {
      video.pause();
      return;
    }

    const playRequest = video.play();
    if (playRequest) {
      void playRequest.catch(() => {
        // The local poster remains visible if autoplay is blocked.
      });
    }

    return () => video.pause();
  }, [motionAllowed, src]);

  if (youtubeId) {
    const embedParams = new URLSearchParams({
      autoplay: "1",
      mute: "1",
      loop: "1",
      playlist: youtubeId,
      controls: "0",
      showinfo: "0",
      rel: "0",
      modestbranding: "1",
      iv_load_policy: "3",
      disablekb: "1",
      fs: "0",
      playsinline: "1",
    });

    return (
      <div
        className="cinematic-backdrop__embed-wrap"
        data-loaded={isEmbedLoaded}
        aria-hidden="true"
      >
        <iframe
          className="cinematic-backdrop__iframe"
          src={`https://www.youtube.com/embed/${youtubeId}?${embedParams.toString()}`}
          title="Showreel background video"
          allow="autoplay; encrypted-media; picture-in-picture"
          referrerPolicy="strict-origin-when-cross-origin"
          tabIndex={-1}
          aria-hidden="true"
          onLoad={() => setIsEmbedLoaded(true)}
        />
      </div>
    );
  }

  if (!src) return null;

  return (
    <video
      ref={videoRef}
      className="cinematic-backdrop__video"
      autoPlay={motionAllowed}
      muted
      loop
      playsInline
      preload={motionAllowed ? "metadata" : "none"}
      poster={poster}
      aria-hidden="true"
      tabIndex={-1}
      data-playing={isPlaying}
      onPlaying={() => setIsPlaying(true)}
      onPause={() => setIsPlaying(false)}
      onError={() => setIsPlaying(false)}
    >
      <source src={src} type="video/mp4" />
    </video>
  );
}
