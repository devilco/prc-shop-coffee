'use client';
import React from 'react';
import { motion, useTransform, useSpring, MotionValue } from 'motion/react';
import { Product } from '@/src/data/products';

// Augment Product type locally to avoid interface circular dependency
type ProductWithCanvas = Product & { folderPath?: string; frameCount?: number };

interface ProductTextOverlaysProps {
  product: ProductWithCanvas;
  scrollProgress: MotionValue<number>;
}

/**
 * Four cinematic text overlays that fade in and out as the user scrolls
 * through the product's sticky section.
 *
 * Progress bands (each section occupies ~20% of total scroll range):
 *   0.00–0.25  → section 1
 *   0.25–0.45  → section 2
 *   0.45–0.65  → section 3
 *   0.65–0.85  → section 4
 */

function TextSection({
  title,
  subtitle,
  themeColor,
  inStart,
  inEnd,
  outStart,
  outEnd,
  scrollProgress,
  align = 'left',
}: {
  title: string;
  subtitle: string;
  themeColor: string;
  inStart: number;
  inEnd: number;
  outStart: number;
  outEnd: number;
  scrollProgress: MotionValue<number>;
  align?: 'left' | 'right' | 'center';
}) {
  const smoothProgress = useSpring(scrollProgress, { stiffness: 55, damping: 18 });

  const opacity = useTransform(
    smoothProgress,
    [inStart, inEnd, outStart, outEnd],
    [0, 1, 1, 0]
  );
  const y = useTransform(
    smoothProgress,
    [inStart, inEnd, outStart, outEnd],
    [50, 0, 0, -50]
  );

  const alignClass =
    align === 'right'
      ? 'text-right items-end ml-auto'
      : align === 'center'
      ? 'text-center items-center mx-auto'
      : 'text-left items-start';

  return (
    <motion.div
      className={`absolute inset-0 flex flex-col justify-center px-8 md:px-20 pointer-events-none z-40 ${alignClass}`}
      style={{ opacity, y }}
    >
      <div className={`max-w-2xl flex flex-col gap-4 ${alignClass}`}>
        <h2
          className="text-5xl md:text-7xl xl:text-8xl font-black tracking-tighter leading-none text-white"
          style={{ textShadow: '0 4px 40px rgba(0,0,0,0.8)' }}
        >
          {title}
        </h2>
        {subtitle && (
          <p
            className="text-xl md:text-2xl font-medium"
            style={{ color: themeColor, textShadow: '0 2px 20px rgba(0,0,0,0.6)' }}
          >
            {subtitle}
          </p>
        )}
      </div>
    </motion.div>
  );
}

export function ProductTextOverlays({ product, scrollProgress }: ProductTextOverlaysProps) {
  // If this product uses canvas frame scrubbing, the CanvasScrollEngine
  // handles its own hero copy. We still show section2–4 overlays after the
  // initial hero band (progress > 0.25) to narrate the scroll story.
  const hasCanvas = !!(product.folderPath && product.frameCount);

  return (
    <div className="absolute inset-0 z-40 pointer-events-none">
      {!hasCanvas && (
        <TextSection
          title={product.section1.title}
          subtitle={product.section1.subtitle}
          themeColor={product.accentColor}
          inStart={0.05} inEnd={0.18}
          outStart={0.22} outEnd={0.30}
          scrollProgress={scrollProgress}
          align="left"
        />
      )}
      <TextSection
        title={product.section2.title}
        subtitle={product.section2.subtitle}
        themeColor={product.accentColor}
        inStart={hasCanvas ? 0.20 : 0.30}
        inEnd={hasCanvas ? 0.32 : 0.42}
        outStart={hasCanvas ? 0.38 : 0.46}
        outEnd={hasCanvas ? 0.46 : 0.54}
        scrollProgress={scrollProgress}
        align="right"
      />
      <TextSection
        title={product.section3.title}
        subtitle={product.section3.subtitle}
        themeColor={product.accentColor}
        inStart={hasCanvas ? 0.46 : 0.54}
        inEnd={hasCanvas ? 0.56 : 0.65}
        outStart={hasCanvas ? 0.62 : 0.70}
        outEnd={hasCanvas ? 0.70 : 0.77}
        scrollProgress={scrollProgress}
        align="center"
      />
      <TextSection
        title={product.section4.title}
        subtitle={product.section4.subtitle}
        themeColor={product.accentColor}
        inStart={hasCanvas ? 0.70 : 0.77}
        inEnd={hasCanvas ? 0.79 : 0.87}
        outStart={hasCanvas ? 0.84 : 0.91}
        outEnd={hasCanvas ? 0.92 : 0.97}
        scrollProgress={scrollProgress}
        align="left"
      />
    </div>
  );
}
