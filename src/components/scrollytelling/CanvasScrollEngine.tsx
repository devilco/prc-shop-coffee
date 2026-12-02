'use client';
/**
 * CanvasScrollEngine
 *
 * Renders a 240-frame image sequence onto an HTML5 Canvas, scrubbing
 * frame-by-frame as the user scrolls through the parent sticky container.
 *
 * Frame naming: ezgif-frame-001.jpg … ezgif-frame-240.jpg
 * Frames live at: /images/coffee/ezgif-frame-NNN.jpg
 *
 * Layout: "contain" fit — the image is centred and scaled to fit the
 * viewport without cropping, preserving the full composition at all sizes.
 */

import React, { useRef, useEffect, useState, useCallback } from 'react';
import { MotionValue, useTransform } from 'motion/react';

interface CanvasScrollEngineProps {
  /** Folder path under /public e.g. "/images/coffee" */
  folderPath: string;
  /** Total number of frames */
  frameCount: number;
  /** Zero-based frame-file index starts at 1 (e.g. "001") */
  frameStart?: number;
  /** Motion value 0→1 from parent useScroll */
  scrollProgress: MotionValue<number>;
  /** Overlay copy shown at the very start before scroll begins */
  heroTitle?: string;
  heroSubtitle?: string;
  heroCta?: { label: string; onClick: () => void };
}

function pad(n: number, width = 3): string {
  return String(n).padStart(width, '0');
}

export function CanvasScrollEngine({
  folderPath,
  frameCount,
  frameStart = 1,
  scrollProgress,
  heroTitle,
  heroSubtitle,
  heroCta,
}: CanvasScrollEngineProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const currentFrameRef = useRef(0);
  const rafRef = useRef<number | null>(null);
  const [loaded, setLoaded] = useState(false);
  const [loadProgress, setLoadProgress] = useState(0);
  const [heroVisible, setHeroVisible] = useState(true);

  // ── Resize canvas to fill viewport, maintain contain-fit drawing ──────────
  const drawFrame = useCallback((index: number) => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    const img = imagesRef.current[index];
    if (!canvas || !ctx || !img || !img.complete) return;

    const cw = canvas.width;
    const ch = canvas.height;
    const iw = img.naturalWidth;
    const ih = img.naturalHeight;

    // "contain" fit
    const scale = Math.min(cw / iw, ch / ih);
    const dw = iw * scale;
    const dh = ih * scale;
    const dx = (cw - dw) / 2;
    const dy = (ch - dh) / 2;

    ctx.clearRect(0, 0, cw, ch);
    ctx.drawImage(img, dx, dy, dw, dh);
  }, []);

  const scheduleFrame = useCallback((index: number) => {
    if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => {
      drawFrame(index);
      rafRef.current = null;
    });
  }, [drawFrame]);

  // ── Resize handler ─────────────────────────────────────────────────────────
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      drawFrame(currentFrameRef.current);
    };

    resize();
    window.addEventListener('resize', resize);
    return () => window.removeEventListener('resize', resize);
  }, [drawFrame]);

  // ── Preload frames in two passes: first 40 immediately, rest in background ──
  useEffect(() => {
    const images: HTMLImageElement[] = new Array(frameCount);
    imagesRef.current = images;
    let loadedCount = 0;
    const PRIORITY_FRAMES = Math.min(40, frameCount);

    const onLoad = (i: number) => () => {
      loadedCount++;
      setLoadProgress(Math.round((loadedCount / frameCount) * 100));
      // Draw frame 0 as soon as it's ready
      if (i === 0) {
        drawFrame(0);
        setLoaded(true); // allow interaction as soon as frame 0 is ready
      }
    };
    const onError = () => {
      loadedCount++;
    };

    // Pass 1 — priority frames (0 to PRIORITY_FRAMES-1)
    for (let i = 0; i < PRIORITY_FRAMES; i++) {
      const img = new Image();
      const frameNumber = pad(frameStart + i);
      img.src = `${folderPath}/ezgif-frame-${frameNumber}.jpg`;
      img.onload = onLoad(i);
      img.onerror = onError;
      images[i] = img;
    }

    // Pass 2 — remaining frames loaded after a short delay so they don't
    // compete with the priority frames on the network
    const bg = setTimeout(() => {
      for (let i = PRIORITY_FRAMES; i < frameCount; i++) {
        const img = new Image();
        const frameNumber = pad(frameStart + i);
        img.src = `${folderPath}/ezgif-frame-${frameNumber}.jpg`;
        img.onload = onLoad(i);
        img.onerror = onError;
        images[i] = img;
      }
    }, 800);

    return () => clearTimeout(bg);
  }, [folderPath, frameCount, frameStart, drawFrame]);

  // ── Subscribe to scroll progress and scrub frames ─────────────────────────
  useEffect(() => {
    const unsubscribe = scrollProgress.on('change', (progress) => {
      const clamped = Math.max(0, Math.min(1, progress));
      const frameIndex = Math.min(
        Math.round(clamped * (frameCount - 1)),
        frameCount - 1
      );

      // Hero copy visible until 8% scroll
      setHeroVisible(clamped < 0.08);

      // Only draw if frame changed AND image is loaded
      if (frameIndex !== currentFrameRef.current) {
        currentFrameRef.current = frameIndex;
        const img = imagesRef.current[frameIndex];
        if (img && img.complete && img.naturalWidth > 0) {
          scheduleFrame(frameIndex);
        } else if (img) {
          // Image not yet loaded — wait for it then draw
          img.onload = () => scheduleFrame(frameIndex);
        }
      }
    });
    return () => unsubscribe();
  }, [scrollProgress, frameCount, scheduleFrame]);

  return (
    <div className="relative w-full h-full bg-[#0a0705]">
      {/* Canvas — fills entire sticky viewport */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full"
      />

      {/* Loading overlay — shown until frame 0 is ready */}
      {!loaded && (
        <div className="absolute inset-0 flex flex-col items-center justify-center z-50 bg-[#0a0705]">
          <div
            className="w-40 sm:w-48 h-1 bg-stone-800 rounded-full overflow-hidden mb-4"
            role="progressbar"
            aria-valuenow={loadProgress}
            aria-valuemin={0}
            aria-valuemax={100}
          >
            <div
              className="h-full bg-amber-500 rounded-full transition-all duration-200"
              style={{ width: `${loadProgress}%` }}
            />
          </div>
          <p className="text-xs uppercase tracking-widest text-stone-500">
            Loading… {loadProgress}%
          </p>
        </div>
      )}

      {/* Vignette overlays — always on top of canvas for text legibility */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black/80 pointer-events-none z-10" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/50 via-transparent to-transparent pointer-events-none z-10" />

      {/* Hero copy — stays visible at top, fades as user scrolls past 8% */}
      {(heroTitle || heroSubtitle) && (
        <div
          className="absolute inset-0 z-20 flex flex-col justify-center px-6 sm:px-10 md:px-20 pointer-events-none"
          style={{
            opacity: heroVisible ? 1 : 0,
            transition: 'opacity 0.6s ease',
          }}
        >
          <div className="max-w-4xl">
            {heroTitle && (
              <h1 className="text-4xl sm:text-5xl md:text-7xl xl:text-8xl font-black text-white tracking-tighter leading-none mb-4 md:mb-6 drop-shadow-2xl">
                {heroTitle.split(' ').map((word, i) =>
                  ['brew', 'perfect'].includes(word.toLowerCase()) ? (
                    <span key={i} className="text-amber-400">{word} </span>
                  ) : (
                    <span key={i}>{word} </span>
                  )
                )}
              </h1>
            )}
            {heroSubtitle && (
              <p className="text-base sm:text-lg md:text-xl text-stone-300 max-w-2xl leading-relaxed mb-8 md:mb-10 drop-shadow-md">
                {heroSubtitle}
              </p>
            )}
            {heroCta && (
              <button
                onClick={heroCta.onClick}
                className="pointer-events-auto inline-flex items-center gap-3 px-6 sm:px-8 py-3 sm:py-4 rounded-full bg-amber-600 hover:bg-amber-700 text-white font-bold text-sm sm:text-base transition-all duration-300 shadow-xl shadow-amber-900/40 hover:shadow-amber-900/60 hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
                aria-label={heroCta.label}
              >
                {heroCta.label}
                <svg className="size-4 sm:size-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </button>
            )}
          </div>
        </div>
      )}

      {/* Scroll indicator — fades with hero */}
      <div
        className="absolute bottom-6 sm:bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2"
        aria-hidden="true"
        style={{
          opacity: heroVisible && loaded ? 1 : 0,
          transition: 'opacity 0.6s ease',
        }}
      >
        <span className="text-[10px] sm:text-xs uppercase tracking-widest text-white/50">Scroll to explore</span>
        <div className="w-px h-8 sm:h-10 bg-gradient-to-b from-amber-400/60 to-transparent animate-pulse" />
      </div>
    </div>
  );
}
