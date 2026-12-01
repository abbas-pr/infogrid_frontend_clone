import { useState } from "react";
import video from "./assets/techvideo.mp4"
/**
 * Full-viewport looping background video with overlay + vignette.
 * Replace /public/videos/hero-background.mp4 with your own file.
 */
export default function VideoBackground() {
  const [failed, setFailed] = useState(false);
  const [ready, setReady] = useState(false);

  return (
    <div className="absolute inset-0 -z-10 overflow-hidden bg-slate-900" aria-hidden="true">
      {/* Fallback gradient (shown if video is missing / fails) */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-700 via-slate-900 to-black" />

      {!failed && (
        <video
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          onCanPlay={() => setReady(true)}
          onError={() => setFailed(true)}
          className={`absolute inset-0 h-full w-full animate-slowZoom object-cover object-center transition-opacity duration-1000 ${
            ready ? "opacity-100" : "opacity-0"
          }`}
        >
          <source
            src={video}
            type="video/mp4"
            onError={() => setFailed(true)}
          />
        </video>
      )}

      <div className="hero-overlay absolute inset-0" />
      <div className="hero-vignette absolute inset-0" />
    </div>
  );
}
