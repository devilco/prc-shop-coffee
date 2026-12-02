'use client';
import React, { useRef } from 'react';
import { useScroll } from 'motion/react';
import { Product } from '@/src/data/products';
import { ProductScrollEngine } from './ProductScrollEngine';
import { CanvasScrollEngine } from './CanvasScrollEngine';
import { ProductTextOverlays } from './ProductTextOverlays';
import { ProductDetailsSection } from './ProductDetailsSection';
import { BuyNowSection } from './BuyNowSection';

interface ProductScrollSectionProps {
  product: Product;
  onAddToCart: (product: Product, qty: number) => void;
}

/**
 * Architecture:
 *
 *  ┌─ scrollRef (h-[600vh]) ──────────────────────────────────┐
 *  │  ┌─ sticky top-0 h-screen ─────────────────────────────┐ │
 *  │  │  Canvas scrubs frames 001→240 as scroll goes 0→1    │ │
 *  │  │  Hero text visible at 0%, fades out by 8%           │ │
 *  │  │  Text overlays appear/disappear mid-scroll          │ │
 *  │  └─────────────────────────────────────────────────────┘ │
 *  └──────────────────────────────────────────────────────────┘
 *  ┌─ Below-fold (outside scroll container, normal flow) ─────┐
 *  │  ProductDetailsSection                                    │
 *  │  BuyNowSection                                           │
 *  └──────────────────────────────────────────────────────────┘
 *
 * KEY FIX: Below-fold content is rendered OUTSIDE the scrollRef
 * container so it does NOT eat into the canvas scroll range.
 * The canvas gets the full 600vh of scroll travel.
 */
export function ProductScrollSection({ product, onAddToCart }: ProductScrollSectionProps) {
  // Only the sticky canvas section is inside this ref
  const scrollRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: scrollRef,
    offset: ['start start', 'end end'],
  });

  const hasCanvasFrames = !!(product.folderPath && product.frameCount);

  return (
    <>
      {/* ── Scroll-scrubbing zone ── 600vh gives generous scroll travel ── */}
      <div ref={scrollRef} style={{ height: '600vh' }}>
        <div className="sticky top-0 h-screen w-full overflow-hidden">
          {hasCanvasFrames ? (
            <CanvasScrollEngine
              folderPath={product.folderPath!}
              frameCount={product.frameCount!}
              scrollProgress={scrollYProgress}
              heroTitle="The Perfect Brew for Every Moment"
              heroSubtitle="Experience the rich, bold flavors of ethically sourced beans, roasted to perfection by our master craftsmen. From farm to cup, we bring you the ultimate coffee experience."
              heroCta={{
                label: 'Shop Our Blends',
                onClick: () => document.getElementById('shop-grid')?.scrollIntoView({ behavior: 'smooth' }),
              }}
            />
          ) : (
            <ProductScrollEngine product={product} scrollProgress={scrollYProgress} />
          )}
          <ProductTextOverlays product={product} scrollProgress={scrollYProgress} />
        </div>
      </div>

      {/* ── Below-fold content — outside scroll container ── */}
      <ProductDetailsSection product={product} />
      <BuyNowSection product={product} onAddToCart={onAddToCart} />
    </>
  );
}
