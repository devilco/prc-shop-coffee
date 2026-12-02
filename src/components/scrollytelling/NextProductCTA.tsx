'use client';
import React from 'react';
import { motion } from 'motion/react';
import { Product } from '@/src/data/products';
import { ArrowRight } from 'lucide-react';

interface NextProductCTAProps {
  currentProduct: Product;
  nextProduct: Product;
  onNext: () => void;
}

export function NextProductCTA({ currentProduct, nextProduct, onNext }: NextProductCTAProps) {
  return (
    <section className="relative py-0 overflow-hidden">
      {/* Angled separator */}
      <div
        className="w-full h-[60vh] md:h-[70vh] relative flex items-center justify-center cursor-pointer group"
        onClick={onNext}
        style={{ background: '#050403' }}
      >
        {/* Background split: current colour left, next colour right */}
        <div className="absolute inset-0 grid grid-cols-2">
          <div
            className="h-full opacity-10 transition-opacity duration-500 group-hover:opacity-20"
            style={{ background: currentProduct.themeColor }}
          />
          <div
            className="h-full opacity-10 transition-opacity duration-500 group-hover:opacity-20"
            style={{ background: nextProduct.themeColor }}
          />
        </div>

        {/* Diagonal slash */}
        <div
          className="absolute inset-0 z-10 pointer-events-none"
          style={{
            background: `linear-gradient(105deg, #050403 49.5%, transparent 50.5%)`,
          }}
        />

        {/* Content */}
        <div className="relative z-20 flex flex-col md:flex-row items-center gap-8 md:gap-16 px-8 text-center md:text-left">
          <div>
            <p
              className="text-xs uppercase tracking-[0.3em] font-semibold mb-3 transition-colors"
              style={{ color: currentProduct.accentColor }}
            >
              Next Roast
            </p>
            <h2 className="text-3xl sm:text-4xl md:text-6xl xl:text-7xl font-black text-white tracking-tighter leading-none">
              {nextProduct.name}
            </h2>
            <p className="text-lg mt-3" style={{ color: nextProduct.accentColor }}>
              {nextProduct.subName}
            </p>
          </div>

          <motion.div
            animate={{ x: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
            className="size-20 md:size-24 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-all duration-300 group-hover:scale-110"
            style={{
              borderColor: nextProduct.themeColor,
              background: `${nextProduct.themeColor}15`,
              color: nextProduct.themeColor,
            }}
          >
            <ArrowRight className="size-8 md:size-10" />
          </motion.div>
        </div>

        {/* Price tag */}
        <div
          className="absolute bottom-8 right-8 rounded-2xl border border-white/10 bg-black/50 backdrop-blur-xl px-5 py-3 z-20"
        >
          <p className="text-xs text-white/40 uppercase tracking-widest mb-0.5">Starting at</p>
          <p className="text-2xl font-black text-white">{nextProduct.price}</p>
        </div>
      </div>
    </section>
  );
}
