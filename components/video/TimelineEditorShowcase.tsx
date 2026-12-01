"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform, useReducedMotion } from "motion/react";
import {
  Play,
  Pause,
  RotateCcw,
  Volume2,
  Film,
  Sparkles,
  Layers,
  Globe,
  Smartphone,
  Video,
  ArrowRight,
  Sliders,
} from "lucide-react";

interface TimelineClip {
  id: string;
  title: string;
  category: string;
  track: "V1" | "V2";
  startPercent: number;
  widthPercent: number;
  color: string;
  description: string;
  stats: string;
  icon: typeof Film;
  previewImage: string;
}

const TIMELINE_CLIPS: TimelineClip[] = [
  {
    id: "clip-promo",
    title: "Cinematic Brand Teaser",
    category: "Promotional Videos",
    track: "V1",
    startPercent: 3,
    widthPercent: 24,
    color: "from-brand-royal to-brand-primary",
    description: "4K commercial narrative with bespoke AI visual pacing and sound design.",
    stats: "4K HDR • 60 FPS • Sound Scored",
    icon: Film,
    previewImage: "/assets/portfolio/ai-videos/ai-aurora-spokesperson-poster.svg",
  },
  {
    id: "clip-spokesperson",
    title: "AI Executive Spokesperson",
    category: "AI Spokesperson",
    track: "V2",
    startPercent: 22,
    widthPercent: 26,
    color: "from-brand-azure to-brand-royal",
    description: "Ultra-photorealistic digital avatar presenting company insights with natural gestures.",
    stats: "Sub-pixel Lip Sync • 1080p Master",
    icon: Video,
    previewImage: "/assets/portfolio/ai-videos/ai-aurora-spokesperson-poster.svg",
  },
  {
    id: "clip-reels",
    title: "Viral Hook Instagram Reel",
    category: "Social Media Reels",
    track: "V1",
    startPercent: 32,
    widthPercent: 22,
    color: "from-brand-orange to-brand-amber",
    description: "9:16 vertical edit engineered to capture thumb attention in the first 1.8 seconds.",
    stats: "9:16 Vertical • Dynamic Captions",
    icon: Smartphone,
    previewImage: "/assets/portfolio/social-media/reel-urban-athletics-poster.svg",
  },
  {
    id: "clip-product",
    title: "3D Product Motion Renders",
    category: "Product Videos",
    track: "V2",
    startPercent: 52,
    widthPercent: 25,
    color: "from-brand-primary to-brand-azure",
    description: "Photorealistic lighting, macro camera zooms, and exploding feature breakdown.",
    stats: "3D Composite • Studio Lighting",
    icon: Layers,
    previewImage: "/assets/portfolio/graphic-design/graphic-velocity-brochure.svg",
  },
  {
    id: "clip-multilingual",
    title: "Global Multilingual Dubbing",
    category: "Multilingual Content",
    track: "V1",
    startPercent: 62,
    widthPercent: 34,
    color: "from-brand-red to-brand-orange",
    description: "Voice-matched dubbing in French, German, Spanish, Arabic, and Mandarin.",
    stats: "Voice Clone • 28+ Languages",
    icon: Globe,
    previewImage: "/assets/portfolio/branding/brand-kensington-mercantile.svg",
  },
];

export function TimelineEditorShowcase() {
  const [isPlaying, setIsPlaying] = useState(true);
  const [playheadPercent, setPlayheadPercent] = useState(15);
  const [selectedClip, setSelectedClip] = useState<TimelineClip>(TIMELINE_CLIPS[0]);
  const animationFrameRef = useRef<number | null>(null);
  const prefersReducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLDivElement>(null);

  // Smooth scroll transitions into the statement section
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const statementOpacity = useTransform(scrollYProgress, [0.3, 0.55], [0.3, 1]);
  const cardsScale = useTransform(scrollYProgress, [0.35, 0.65], [0.94, 1]);

  // Smooth playhead animation loop
  useEffect(() => {
    if (!isPlaying || prefersReducedMotion) {
      if (animationFrameRef.current) cancelAnimationFrame(animationFrameRef.current);
      return;
    }

    let lastTime = performance.now();
    const updatePlayhead = (currentTime: number) => {
      const delta = (currentTime - lastTime) / 1000;
      lastTime = currentTime;

      setPlayheadPercent((prev) => {
        const next = prev + delta * 7; // ~14 seconds for complete loop
        const loopPercent = next > 98 ? 2 : next;

        // Auto-select active clip under playhead
        const active = TIMELINE_CLIPS.find(
          (c) => loopPercent >= c.startPercent && loopPercent <= c.startPercent + c.widthPercent
        );
        if (active) setSelectedClip(active);

        return loopPercent;
      });

      animationFrameRef.current = requestAnimationFrame(updatePlayhead);
    };

    animationFrameRef.current = requestAnimationFrame(updatePlayhead);

    return () => {
      if (animationFrameRef.current) cancelAnimationFrame(animationFrameRef.current);
    };
  }, [isPlaying, prefersReducedMotion]);

  // Formatted SMPTE timecode calculation
  const totalFrames = Math.floor((playheadPercent / 100) * 14 * 24);
  const seconds = Math.floor(totalFrames / 24);
  const frames = totalFrames % 24;
  const timecode = `00:00:${seconds.toString().padStart(2, "0")}:${frames.toString().padStart(2, "0")}`;

  return (
    <div ref={sectionRef} className="relative bg-brand-navy py-24 overflow-hidden border-t border-b border-white/10">
      {/* Background Lighting Accents */}
      <div className="absolute top-0 right-1/4 w-[500px] h-[300px] bg-brand-primary/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-[400px] h-[300px] bg-brand-orange/10 rounded-full blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-semibold uppercase tracking-wider text-brand-orange mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Studio Production Workflow</span>
          </div>
          <h2 className="fluid-section-heading font-extrabold text-white tracking-tight">
            From a single idea to a{" "}
            <span className="font-serif italic font-normal text-blue-300">
              complete visual story.
            </span>
          </h2>
          <p className="text-slate-400 mt-4 text-base sm:text-lg">
            Experience our multi-track timeline workflow. Every frame, transition, voice clone, and motion asset is calibrated for maximum audience engagement.
          </p>
        </div>

        {/* The Interactive Video Editing Timeline Panel */}
        <div className="w-full rounded-2xl border border-white/10 bg-brand-black/95 shadow-2xl overflow-hidden glass-panel">
          {/* Editor Header Bar */}
          <div className="px-5 py-3.5 border-b border-white/10 flex flex-wrap items-center justify-between gap-4 bg-white/[0.02]">
            <div className="flex items-center gap-3">
              <span className="w-3 h-3 rounded-full bg-red-500/80 inline-block" />
              <span className="w-3 h-3 rounded-full bg-amber-500/80 inline-block" />
              <span className="w-3 h-3 rounded-full bg-emerald-500/80 inline-block" />
              <span className="text-xs font-mono font-medium text-slate-400 pl-2">
                BIGBEN_STUDIO_TIMELINE.proj
              </span>
            </div>

            {/* Timecode & Playhead Controls */}
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 font-mono text-xs sm:text-sm bg-black px-3 py-1 rounded-md border border-white/10 text-brand-orange font-bold tracking-widest">
                <span>REC</span>
                <span className="text-white">{timecode}</span>
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setIsPlaying(!isPlaying)}
                  aria-label={isPlaying ? "Pause timeline demo" : "Play timeline demo"}
                  className="w-8 h-8 rounded-lg bg-white/10 hover:bg-brand-primary text-white flex items-center justify-center transition-colors"
                >
                  {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 fill-white" />}
                </button>
                <button
                  type="button"
                  onClick={() => setPlayheadPercent(2)}
                  aria-label="Reset timeline playhead"
                  className="w-8 h-8 rounded-lg bg-white/5 hover:bg-white/15 text-slate-300 flex items-center justify-center transition-colors"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>

          {/* Active Clip Preview Inspector */}
          <div className="p-4 sm:p-6 border-b border-white/10 bg-gradient-to-r from-brand-navy/60 to-brand-black flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-xl overflow-hidden bg-brand-surfaceDark border border-white/15 shrink-0 relative">
                <img
                  src={selectedClip.previewImage}
                  alt={selectedClip.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                  <Play className="w-5 h-5 text-white/90 fill-white/80" />
                </div>
              </div>
              <div>
                <span className="text-xs font-semibold uppercase text-brand-orange">
                  {selectedClip.category}
                </span>
                <h3 className="text-lg sm:text-xl font-bold text-white">{selectedClip.title}</h3>
                <p className="text-xs sm:text-sm text-slate-400 mt-0.5">{selectedClip.description}</p>
              </div>
            </div>

            <div className="flex items-center gap-3 self-end md:self-auto shrink-0">
              <span className="text-xs font-mono px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-slate-300">
                {selectedClip.stats}
              </span>
              <Link
                href={`/contact?service=${selectedClip.id.replace("clip-", "")}`}
                className="text-xs font-bold px-3.5 py-1.5 rounded-lg bg-brand-orange hover:bg-brand-orangeHover text-white transition-colors"
              >
                Quote This
              </Link>
            </div>
          </div>

          {/* Timeline Tracks Workspace */}
          <div className="p-4 sm:p-6 select-none overflow-x-auto">
            {/* Time Ruler */}
            <div className="relative h-6 border-b border-white/10 flex items-center text-[10px] font-mono text-slate-500 mb-2 min-w-[700px]">
              <span className="absolute left-0">00:00</span>
              <span className="absolute left-1/4">00:03</span>
              <span className="absolute left-1/2">00:07</span>
              <span className="absolute left-3/4">00:10</span>
              <span className="absolute right-0">00:14</span>
            </div>

            {/* Tracks Container with Playhead */}
            <div className="relative space-y-2.5 min-w-[700px] py-1">
              {/* Playhead Vertical Line */}
              <div
                className="absolute top-0 bottom-0 w-0.5 bg-brand-orange z-30 pointer-events-none shadow-[0_0_12px_rgba(255,101,31,0.9)]"
                style={{ left: `${playheadPercent}%` }}
              >
                <div className="absolute -top-3 -translate-x-1/2 w-3.5 h-3.5 bg-brand-orange rotate-45 border-2 border-white" />
              </div>

              {/* Track V2 */}
              <div className="flex items-center gap-3">
                <span className="w-9 text-xs font-mono text-slate-400 font-bold shrink-0">
                  V2
                </span>
                <div className="relative h-12 flex-1 bg-white/[0.03] rounded-lg border border-white/5 overflow-hidden">
                  {TIMELINE_CLIPS.filter((c) => c.track === "V2").map((clip) => {
                    const isSelected = selectedClip.id === clip.id;
                    return (
                      <button
                        key={clip.id}
                        type="button"
                        onClick={() => setSelectedClip(clip)}
                        style={{
                          left: `${clip.startPercent}%`,
                          width: `${clip.widthPercent}%`,
                        }}
                        className={`absolute top-1 bottom-1 rounded-md px-3 flex items-center justify-between text-left transition-all bg-gradient-to-r ${
                          clip.color
                        } text-white shadow-md border ${
                          isSelected ? "border-white ring-2 ring-brand-orange" : "border-white/20"
                        }`}
                      >
                        <span className="text-xs font-bold truncate pr-1">{clip.title}</span>
                        <clip.icon className="w-3.5 h-3.5 shrink-0 opacity-80" />
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Track V1 */}
              <div className="flex items-center gap-3">
                <span className="w-9 text-xs font-mono text-slate-400 font-bold shrink-0">
                  V1
                </span>
                <div className="relative h-12 flex-1 bg-white/[0.03] rounded-lg border border-white/5 overflow-hidden">
                  {TIMELINE_CLIPS.filter((c) => c.track === "V1").map((clip) => {
                    const isSelected = selectedClip.id === clip.id;
                    return (
                      <button
                        key={clip.id}
                        type="button"
                        onClick={() => setSelectedClip(clip)}
                        style={{
                          left: `${clip.startPercent}%`,
                          width: `${clip.widthPercent}%`,
                        }}
                        className={`absolute top-1 bottom-1 rounded-md px-3 flex items-center justify-between text-left transition-all bg-gradient-to-r ${
                          clip.color
                        } text-white shadow-md border ${
                          isSelected ? "border-white ring-2 ring-brand-orange" : "border-white/20"
                        }`}
                      >
                        <span className="text-xs font-bold truncate pr-1">{clip.title}</span>
                        <clip.icon className="w-3.5 h-3.5 shrink-0 opacity-80" />
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Track A1 (Audio Waveform track) */}
              <div className="flex items-center gap-3">
                <span className="w-9 text-xs font-mono text-slate-400 font-bold shrink-0 flex items-center gap-1">
                  <Volume2 className="w-3 h-3 text-slate-500" />
                  <span>A1</span>
                </span>
                <div className="h-7 flex-1 bg-white/[0.02] rounded-lg border border-white/5 flex items-center px-2 gap-1 overflow-hidden opacity-60">
                  {Array.from({ length: 48 }).map((_, i) => (
                    <div
                      key={i}
                      className="flex-1 bg-slate-500 rounded-full"
                      style={{ height: `${20 + ((i * 17) % 80)}%` }}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll-Triggered Statement Section */}
        <motion.div
          style={{ opacity: statementOpacity, scale: cardsScale }}
          className="mt-28 text-center"
        >
          <div className="max-w-3xl mx-auto mb-16">
            <span className="text-xs font-bold uppercase tracking-widest text-brand-orange">
              THE BIGBEN STANDARD
            </span>
            <h2 className="fluid-section-heading font-extrabold text-white mt-3">
              &ldquo;Your ideas deserve more than{" "}
              <span className="font-serif italic font-normal text-blue-300">
                ordinary content.
              </span>
              &rdquo;
            </h2>
            <p className="text-slate-300 mt-4 text-base sm:text-lg">
              Generic stock footage and uninspired video templates kill conversion rates. We engineer custom visual pacing, photorealistic generative AI, and cinematic audio designed to captivate your market.
            </p>
          </div>

          {/* 5 Expanded Visual Demonstration Slots */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 text-left">
            {TIMELINE_CLIPS.map((clip, index) => (
              <div
                key={clip.id}
                className={`rounded-2xl border border-white/10 bg-brand-black/80 p-6 flex flex-col justify-between transition-all duration-300 hover:border-brand-primary/50 group ${
                  index === 0 ? "lg:col-span-2" : ""
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-semibold uppercase text-brand-orange">
                      {clip.category}
                    </span>
                    <clip.icon className="w-5 h-5 text-slate-400 group-hover:text-brand-primary transition-colors" />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2">{clip.title}</h3>
                  <p className="text-sm text-slate-300 leading-relaxed mb-6">
                    {clip.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                  <span className="text-xs font-mono text-slate-400">{clip.stats}</span>
                  <Link
                    href={`/contact?service=${clip.id.replace("clip-", "")}`}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-orange hover:text-white transition-colors"
                  >
                    <span>Request Demo</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}

