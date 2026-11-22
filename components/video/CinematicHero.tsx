"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { Play, Sparkles, ArrowRight, Film, ChevronDown, CheckCircle2 } from "lucide-react";
import Hls from "hls.js";

interface CinematicHeroProps {
  streamUrl?: string;
  posterUrl?: string;
}

export function CinematicHero({
  streamUrl = "https://stream.mux.com/T6oQJQ02cQ6N01TR6iHwZkKFkbepS34dkkIc9iukgy400g.m3u8",
  posterUrl = "/assets/video/hero-poster.jpg",
}: CinematicHeroProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isVideoLoaded, setIsVideoLoaded] = useState(false);
  const [streamFailed, setStreamFailed] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !streamUrl || prefersReducedMotion) return;

    let hls: Hls | null = null;

    if (streamUrl.endsWith(".m3u8")) {
      if (Hls.isSupported()) {
        hls = new Hls({
          enableWorker: true,
          lowLatencyMode: true,
          backBufferLength: 30,
        });
        hls.loadSource(streamUrl);
        hls.attachMedia(video);

        hls.on(Hls.Events.MANIFEST_PARSED, () => {
          video.play().then(() => setIsVideoLoaded(true)).catch(() => {
            // Autoplay rejected or policy block: keep poster visible
            setIsVideoLoaded(false);
          });
        });

        hls.on(Hls.Events.ERROR, (_event, data) => {
          if (data.fatal) {
            // Mux sample 403 or network error - graceful fallback to local poster
            setStreamFailed(true);
            setIsVideoLoaded(false);
            if (hls) hls.destroy();
          }
        });
      } else if (video.canPlayType("application/vnd.apple.mpegurl")) {
        // Native Safari HLS
        video.src = streamUrl;
        video.addEventListener("loadedmetadata", () => {
          video.play().then(() => setIsVideoLoaded(true)).catch(() => {});
        });
        video.addEventListener("error", () => {
          setStreamFailed(true);
        });
      }
    } else {
      video.src = streamUrl;
    }

    return () => {
      if (hls) {
        hls.destroy();
      }
    };
  }, [streamUrl, prefersReducedMotion]);

  return (
    <section className="relative min-h-[92vh] flex items-center justify-center overflow-hidden bg-brand-black pt-28 pb-20">
      {/* Background Media Layer */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        {/* Background Poster (Instant load) */}
        <img
          src={posterUrl}
          alt="Cinematic production studio background"
          className="absolute inset-0 w-full h-full object-cover opacity-60 filter brightness-75 scale-105"
        />

        {/* Streaming Video Layer (when authorized and available) */}
        {!streamFailed && !prefersReducedMotion && (
          <video
            ref={videoRef}
            poster={posterUrl}
            playsInline
            muted
            loop
            aria-hidden="true"
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${
              isVideoLoaded ? "opacity-60" : "opacity-0"
            }`}
          />
        )}

        {/* Black Vignette & Multi-layer Lighting */}
        <div className="absolute inset-0 bg-gradient-to-t from-brand-black via-brand-black/60 to-brand-black/80" />
        <div className="absolute inset-0 bg-gradient-to-r from-brand-black via-transparent to-brand-black" />

        {/* Ambient Glow Orbs */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[700px] h-[450px] bg-brand-primary/25 rounded-full blur-[140px] pointer-events-none animate-pulse-glow" />
        <div className="absolute top-1/3 right-10 w-[350px] h-[350px] bg-brand-orange/15 rounded-full blur-[120px] pointer-events-none" />

        {/* Analog Film Grain Texture */}
        <div className="absolute inset-0 bg-grain opacity-40 pointer-events-none" />
      </div>

      {/* Hero Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center">
        {/* Eyebrow */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 backdrop-blur-md mb-6"
        >
          <Film className="w-3.5 h-3.5 text-brand-orange" />
          <span className="text-xs font-bold tracking-widest uppercase text-white/90">
            CREATIVE VIDEO STUDIO
          </span>
          <span className="w-1.5 h-1.5 rounded-full bg-brand-orange animate-ping" />
        </motion.div>

        {/* Pre-headline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="font-serif italic text-xl sm:text-2xl md:text-3xl text-blue-200/90 mb-3"
        >
          &ldquo;Turn ideas into visual experiences.&rdquo;
        </motion.p>

        {/* Main Headline */}
        <motion.h1
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="fluid-hero-headline font-extrabold text-white tracking-tight mb-6"
        >
          <span className="bg-gradient-to-b from-white via-slate-100 to-blue-200 bg-clip-text text-transparent">
            Create. Move. Inspire.
          </span>
        </motion.h1>

        {/* Supporting Text */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="text-base sm:text-lg md:text-xl text-slate-300 max-w-2xl mx-auto leading-relaxed mb-10"
        >
          AI-powered promotional videos, creative editing and social content designed to make your business stand out.
        </motion.p>

        {/* Staggered CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto"
        >
          <a
            href="#video-services"
            className="w-full sm:w-auto px-8 py-4 rounded-xl bg-brand-orange hover:bg-brand-orangeHover text-white font-bold text-base transition-all duration-300 shadow-[0_0_30px_rgba(255,101,31,0.4)] flex items-center justify-center gap-2 group"
          >
            <span>Explore Video Services</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </a>

          <Link
            href="/portfolio"
            className="w-full sm:w-auto px-8 py-4 rounded-xl glass-panel hover:bg-white/10 text-white font-medium text-base transition-all duration-300 flex items-center justify-center gap-2"
          >
            <Play className="w-4 h-4 text-brand-primary fill-brand-primary" />
            <span>View Our Work</span>
          </Link>
        </motion.div>

        {/* Feature Badges */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-14 pt-8 border-t border-white/10 grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-8 text-left max-w-4xl w-full"
        >
          <div className="flex items-center gap-2 text-xs text-slate-300">
            <CheckCircle2 className="w-4 h-4 text-brand-orange shrink-0" />
            <span>4K Master Export</span>
          </div>
          <div className="flex items-center gap-2 text-xs text-slate-300">
            <CheckCircle2 className="w-4 h-4 text-brand-orange shrink-0" />
            <span>Multi-Language Dubbing</span>
          </div>
          <div className="flex items-center gap-2 text-xs text-slate-300">
            <CheckCircle2 className="w-4 h-4 text-brand-orange shrink-0" />
            <span>9:16 & 16:9 Ratios</span>
          </div>
          <div className="flex items-center gap-2 text-xs text-slate-300">
            <CheckCircle2 className="w-4 h-4 text-brand-orange shrink-0" />
            <span>Commercial Rights</span>
          </div>
        </motion.div>

        {/* Scroll Indicator */}
        <div className="mt-10 animate-bounce text-slate-400">
          <ChevronDown className="w-5 h-5 mx-auto opacity-60" />
        </div>
      </div>
    </section>
  );
}

