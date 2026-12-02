'use client';
import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Product } from '@/src/data/products';
import { ShoppingCart, Check, Truck, RefreshCw, ChevronRight } from 'lucide-react';

interface BuyNowSectionProps {
  product: Product;
  onAddToCart: (product: Product, qty: number) => void;
}

export function BuyNowSection({ product, onAddToCart }: BuyNowSectionProps) {
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    onAddToCart(product, qty);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  const unitPrice = parseFloat(product.buyNowSection.price.replace('$', ''));
  const total = (unitPrice * qty).toFixed(2);

  return (
    <section className="relative bg-[#080604] py-16 md:py-24 lg:py-32 overflow-hidden">
      {/* Ambient glow */}
      <div
        className="absolute bottom-0 right-0 w-[500px] h-[500px] rounded-full blur-[140px] opacity-15 pointer-events-none"
        style={{ background: product.themeColor }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left: Big CTA */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          >
            <span
              className="text-xs uppercase tracking-[0.3em] font-semibold mb-4 block"
              style={{ color: product.themeColor }}
            >
              Ready to Order
            </span>
            <h2 className="text-4xl sm:text-5xl md:text-6xl xl:text-7xl font-black text-white tracking-tighter leading-none mb-6">
              Taste the<br />
              <span style={{ color: product.themeColor }}>Difference.</span>
            </h2>
            <p className="text-lg text-stone-400 mb-10 max-w-md leading-relaxed">
              {product.freshnessSection.description}
            </p>

            {/* Trust signals */}
            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-3">
                <div
                  className="size-8 rounded-full flex items-center justify-center flex-shrink-0"
                  style={{ background: `${product.themeColor}20` }}
                >
                  <Truck className="size-4" style={{ color: product.themeColor }} />
                </div>
                <p className="text-sm text-stone-400">{product.buyNowSection.deliveryPromise}</p>
              </div>
              <div className="flex items-center gap-3">
                <div
                  className="size-8 rounded-full flex items-center justify-center flex-shrink-0"
                  style={{ background: `${product.themeColor}20` }}
                >
                  <RefreshCw className="size-4" style={{ color: product.themeColor }} />
                </div>
                <p className="text-sm text-stone-400">{product.buyNowSection.returnPolicy}</p>
              </div>
              {product.buyNowSection.processingParams.map((param) => (
                <div key={param} className="flex items-center gap-3">
                  <div
                    className="size-8 rounded-full flex items-center justify-center flex-shrink-0"
                    style={{ background: `${product.themeColor}20` }}
                  >
                    <Check className="size-4" style={{ color: product.themeColor }} />
                  </div>
                  <p className="text-sm text-stone-400">{param}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right: Purchase card */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.9, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="rounded-[2rem] border border-white/10 bg-white/5 backdrop-blur-2xl p-8 md:p-10 shadow-2xl">
              {/* Product header */}
              <div className="flex items-start justify-between mb-8">
                <div>
                  <h3 className="text-2xl font-black text-white mb-1">{product.name}</h3>
                  <p className="text-sm" style={{ color: product.accentColor }}>{product.subName}</p>
                </div>
                <div className="text-right">
                  <p className="text-3xl font-black text-white">{product.buyNowSection.price}</p>
                  <p className="text-xs text-stone-500">{product.buyNowSection.unit}</p>
                </div>
              </div>

              {/* Quantity selector */}
              <div className="mb-6">
                <label className="text-xs uppercase tracking-widest text-stone-500 mb-3 block">Quantity</label>
                <div className="flex items-center gap-4">
                  <div className="flex items-center rounded-2xl border border-white/10 bg-white/5 overflow-hidden">
                    <button
                      onClick={() => setQty(Math.max(1, qty - 1))}
                      className="px-5 py-4 text-white/60 hover:text-white hover:bg-white/10 transition-colors text-xl font-bold"
                    >
                      −
                    </button>
                    <span className="px-6 text-lg font-bold text-white min-w-[3rem] text-center">{qty}</span>
                    <button
                      onClick={() => setQty(Math.min(10, qty + 1))}
                      className="px-5 py-4 text-white/60 hover:text-white hover:bg-white/10 transition-colors text-xl font-bold"
                    >
                      +
                    </button>
                  </div>
                  <div>
                    <p className="text-xs text-stone-500 mb-0.5">Total</p>
                    <p className="text-2xl font-black text-white">${total}</p>
                  </div>
                </div>
              </div>

              {/* Grind preference */}
              <div className="mb-8">
                <label className="text-xs uppercase tracking-widest text-stone-500 mb-3 block">Grind</label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  {['Whole Bean', 'Medium', 'Fine'].map((grind) => (
                    <button
                      key={grind}
                      className="rounded-xl border border-white/10 bg-white/5 py-3 sm:py-2.5 text-xs font-semibold text-white/60 hover:border-amber-500/50 hover:text-white transition-all duration-200 min-h-[44px]"
                    >
                      {grind}
                    </button>
                  ))}
                </div>
              </div>

              {/* CTA Button */}
              <motion.button
                onClick={handleAdd}
                whileTap={{ scale: 0.97 }}
                className="w-full h-14 rounded-2xl font-bold text-base flex items-center justify-center gap-3 transition-all duration-300 relative overflow-hidden group"
                style={{
                  background: added
                    ? 'linear-gradient(135deg, #22c55e, #16a34a)'
                    : `linear-gradient(135deg, ${product.themeColor}, ${product.accentColor})`,
                  color: '#fff',
                  boxShadow: added
                    ? '0 8px 30px rgba(34,197,94,0.3)'
                    : `0 8px 30px ${product.themeColor}40`,
                }}
              >
                {added ? (
                  <>
                    <Check className="size-5" />
                    Added to Cart!
                  </>
                ) : (
                  <>
                    <ShoppingCart className="size-5" />
                    Add to Cart — ${total}
                    <ChevronRight className="size-4 group-hover:translate-x-1 transition-transform" />
                  </>
                )}
              </motion.button>

              {/* Sub-text */}
              <p className="text-center text-xs text-stone-600 mt-4">
                Free shipping on orders over $50 · Roasted to order
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
