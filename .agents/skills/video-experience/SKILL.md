---
name: video-experience
description: Cinematic video streaming, HLS.js lifecycle, native Safari HLS fallback, IntersectionObserver autoplay, and performance optimization.
---

# Video Experience & Media Engineering — BIGBEN Designs Limited

This skill governs high-performance, battery-friendly, accessible video streaming and playback.

## 1. Technology Selection

- **HLS Streams (`.m3u8`):**
  - Use `hls.js` on modern browsers supporting MediaSource Extensions (MSE).
  - Use native Safari HLS playback where `video.canPlayType('application/vnd.apple.mpegurl')` returns `"maybe"` or `"probably"`.
- **Progressive MP4 / WebM:**
  - Use native `<video>` elements with `playsInline`, `muted`, `preload="metadata"`.

## 2. Critical Implementation Pattern

```tsx
"use client";
import { useEffect, useRef, useState } from "react";
import Hls from "hls.js";

interface CinematicVideoProps {
  src?: string;
  poster: string;
  className?: string;
}

export function CinematicVideo({ src, poster, className }: CinematicVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isLoaded, setIsLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !src) return;

    let hls: Hls | null = null;

    if (src.endsWith(".m3u8")) {
      if (Hls.isSupported()) {
        hls = new Hls({
          enableWorker: true,
          lowLatencyMode: true,
          backBufferLength: 30,
        });
        hls.loadSource(src);
        hls.attachMedia(video);
        hls.on(Hls.Events.MANIFEST_PARSED, () => {
          video.play().catch(() => {
            // Autoplay rejected: mute is already true
          });
          setIsLoaded(true);
        });
        hls.on(Hls.Events.ERROR, () => {
          setHasError(true);
        });
      } else if (video.canPlayType("application/vnd.apple.mpegurl")) {
        // Native Safari HLS
        video.src = src;
        video.addEventListener("loadedmetadata", () => {
          video.play().catch(() => {});
          setIsLoaded(true);
        });
      }
    } else {
      video.src = src;
    }

    return () => {
      if (hls) {
        hls.destroy();
      }
    };
  }, [src]);

  return (
    <div className="relative w-full h-full overflow-hidden">
      <video
        ref={videoRef}
        poster={poster}
        playsInline
        muted
        loop
        className={`w-full h-full object-cover transition-opacity duration-700 ${
          isLoaded ? "opacity-100" : "opacity-0"
        } ${className}`}
      />
      {(!isLoaded || hasError) && (
        <img
          src={poster}
          alt="Video preview poster"
          className="absolute inset-0 w-full h-full object-cover"
        />
      )}
    </div>
  );
}
```

## 3. Performance & Battery Rules

1. **Always Mute Background Videos:** Never autoplay unmuted audio.
2. **IntersectionObserver Pausing:** Pause offscreen videos when `isIntersecting === false` to preserve CPU and battery.
3. **Save-Data Header & Network Sensitivity:** Disable video autoplay if `navigator.connection?.saveData === true`.
4. **Poster Fallback:** Every video must have an optimized, high-fidelity poster image that displays immediately.
5. **Clean Up Resources:** Destroy all HLS instances on unmount to prevent memory leaks.

