'use client';
import React from 'react';
import { motion } from 'motion/react';
import { Product } from '@/src/data/products';
import { Leaf, Award, Zap } from 'lucide-react';

interface ProductDetailsSectionProps {
  product: Product;
}

export function ProductDetailsSection({ product }: ProductDetailsSectionProps) {
  const icons = [Leaf, Award, Zap];

  return (
    <section className="relative bg-[#0a0705] py-16 md:py-24 lg:py-32 overflow-hidden">
      {/* Subtle ambient glow */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] rounded-full blur-[120px] opacity-20 pointer-events-none"
        style={{ background: product.themeColor }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12">
        {/* Section label */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7 }}
          className="flex items-center gap-4 mb-16"
        >
          <div
            className="h-px flex-1 max-w-[60px]"
            style={{ background: `linear-gradient(to right, ${product.themeColor}, transparent)` }}
          />
          <span
            className="text-xs uppercase tracking-[0.3em] font-semibold"
            style={{ color: product.themeColor }}
          >
            Origin & Craft
          </span>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Left: Image */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="relative"
          >
            <div className="relative rounded-[2.5rem] overflow-hidden aspect-[4/5] shadow-2xl">
              <img
                src={product.detailsSection.imageUrl}
                alt={product.detailsSection.imageAlt}
                className="w-full h-full object-cover"
              />
              {/* Overlay gradient */}
              <div
                className="absolute inset-0 opacity-30"
                style={{ background: product.gradient }}
              />
              {/* Price badge */}
              <div className="absolute top-6 right-6 rounded-2xl border border-white/10 bg-black/50 backdrop-blur-xl px-5 py-3">
                <p className="text-xs text-white/50 uppercase tracking-widest mb-0.5">From</p>
                <p className="text-2xl font-black text-white">{product.price}</p>
              </div>
            </div>

            {/* Floating stat cards */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 0.7 }}
              className="absolute -bottom-6 -left-6 rounded-2xl border border-white/10 bg-stone-950/90 backdrop-blur-xl p-5 shadow-2xl"
            >
              <div className="flex gap-6">
                {product.stats.map((stat) => (
                  <div key={stat.label} className="text-center">
                    <p className="text-xs uppercase tracking-widest text-white/30 mb-1">{stat.label}</p>
                    <p className="text-base font-bold" style={{ color: product.themeColor }}>{stat.val}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>

          {/* Right: Text content */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col gap-8"
          >
            <h2 className="text-3xl sm:text-4xl md:text-5xl xl:text-6xl font-black text-white tracking-tight leading-tight">
              {product.detailsSection.title}
            </h2>
            <p className="text-lg text-stone-400 leading-relaxed">
              {product.detailsSection.description}
            </p>

            {/* Freshness highlight */}
            <div
              className="rounded-2xl p-6 border"
              style={{
                background: `${product.themeColor}10`,
                borderColor: `${product.themeColor}30`,
              }}
            >
              <h4 className="text-base font-bold text-white mb-2">{product.freshnessSection.title}</h4>
              <p className="text-sm text-stone-400 leading-relaxed">{product.freshnessSection.description}</p>
            </div>

            {/* Feature icons */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {product.features.map((feature, i) => {
                const Icon = icons[i % icons.length];
                return (
                  <motion.div
                    key={feature}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.1 * i, duration: 0.5 }}
                    className="flex flex-col items-center gap-2 rounded-2xl border border-white/5 bg-white/5 p-4 text-center"
                  >
                    <Icon className="size-5" style={{ color: product.themeColor }} />
                    <span className="text-xs font-semibold text-white/70">{feature}</span>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
