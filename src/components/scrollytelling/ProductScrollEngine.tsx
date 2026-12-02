'use client';
import React from 'react';
import { useTransform, useSpring, motion, MotionValue } from 'motion/react';
import { Product } from '@/src/data/products';

interface ProductScrollEngineProps {
  product: Product;
  scrollProgress: MotionValue<number>;
}

export function ProductScrollEngine({ product, scrollProgress }: ProductScrollEngineProps) {
  const smoothProgress = useSpring(scrollProgress, { stiffness: 60, damping: 18 });

  // All transforms declared at top level — no hooks in JSX
  const imageY = useTransform(smoothProgress, [0, 1], ['0%', '-18%']);
  const imageScale = useTransform(smoothProgress, [0, 1], [1.08, 1.22]);
  const overlayOpacity = useTransform(smoothProgress, [0, 0.25], [0.85, 0]);
  const cardY = useTransform(smoothProgress, [0, 0.4], [60, 0]);
  const cardOpacity = useTransform(smoothProgress, [0, 0.3], [0, 1]);
  const scrollIndicatorOpacity = useTransform(smoothProgress, [0, 0.15], [1, 0]);

  return (
    // Fills the sticky container provided by ProductScrollSection — no extra sticky here
    <div className="absolute inset-0 w-full h-full overflow-hidden">
      {/* Background image with parallax + Ken-Burns zoom */}
      <motion.div
        className="absolute inset-0 will-change-transform"
        style={{ y: imageY, scale: imageScale }}
      >
        <img
          src={product.detailsSection.imageUrl}
          alt={product.detailsSection.imageAlt}
          className="h-full w-full object-cover"
          loading="eager"
        />
      </motion.div>

      {/* Dark gradient overlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/30 to-black/80 z-10" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-transparent to-transparent z-10" />

      {/* Reveal overlay — fades out as scroll starts */}
      <motion.div
        className="absolute inset-0 z-20"
        style={{ opacity: overlayOpacity, background: product.gradient }}
      />

      {/* Floating product info card */}
      <motion.div
        className="absolute left-8 right-8 bottom-16 md:left-16 md:right-auto md:bottom-24 md:max-w-md z-30"
        style={{ y: cardY, opacity: cardOpacity }}
      >
        <div className="rounded-3xl border border-white/10 bg-black/40 backdrop-blur-2xl p-8 shadow-2xl">
          <div className="flex gap-6 mb-6">
            {product.stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="text-xs uppercase tracking-widest text-white/40 mb-1">{stat.label}</p>
                <p className="text-lg font-bold" style={{ color: product.themeColor }}>{stat.val}</p>
              </div>
            ))}
          </div>

          <h2 className="text-3xl md:text-4xl font-black text-white leading-tight tracking-tight mb-2">
            {product.name}
          </h2>
          <p className="text-sm font-medium mb-4" style={{ color: product.accentColor }}>
            {product.subName}
          </p>
          <p className="text-xs text-white/50 tracking-wider uppercase">{product.description}</p>

          <div className="flex flex-wrap gap-2 mt-5">
            {product.features.map((f) => (
              <span
                key={f}
                className="px-3 py-1 rounded-full text-xs font-semibold border"
                style={{
                  color: product.accentColor,
                  borderColor: `${product.themeColor}40`,
                  background: `${product.themeColor}15`,
                }}
              >
                {f}
              </span>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Scroll indicator — fades out on scroll */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-30 flex flex-col items-center gap-2"
        style={{ opacity: scrollIndicatorOpacity }}
      >
        <span className="text-xs uppercase tracking-widest text-white/40">Scroll to explore</span>
        <div className="w-px h-12 bg-gradient-to-b from-white/30 to-transparent animate-pulse" />
      </motion.div>
    </div>
  );
}
