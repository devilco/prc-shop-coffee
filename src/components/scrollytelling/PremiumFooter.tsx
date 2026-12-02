'use client';
import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Coffee, Instagram, Twitter, Youtube, Send, MapPin, Phone, Mail, ChevronRight } from 'lucide-react';

interface PremiumFooterProps {
  onSubscriptionClick?: () => void;
  onLocationClick?: () => void;
  onLoginClick?: () => void;
}

export function PremiumFooter({ onSubscriptionClick, onLocationClick, onLoginClick }: PremiumFooterProps) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer className="relative bg-[#050403] border-t border-white/5 overflow-hidden">
      {/* Grain overlay */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='1'/%3E%3C/svg%3E")`,
        }}
      />

      {/* Top CTA banner */}
      <div className="relative border-b border-white/5 py-20 px-6 text-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-amber-950/20 via-stone-950 to-amber-950/20" />
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative z-10 max-w-2xl mx-auto"
        >
          <h2 className="text-4xl md:text-5xl font-black text-white tracking-tight mb-4">
            Start Your <span className="text-amber-500">Coffee Journey</span>
          </h2>
          <p className="text-stone-400 mb-8">
            Subscribe to our newsletter for exclusive roasts, brewing guides, and early access to limited releases.
          </p>
          {subscribed ? (
            <div className="inline-flex items-center gap-2 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 px-6 py-3 text-emerald-400 font-semibold">
              ✓ You're on the list! Welcome to PRC.
            </div>
          ) : (
            <form onSubmit={handleNewsletterSubmit} className="flex gap-3 max-w-md mx-auto">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your@email.com"
                className="flex-1 h-12 rounded-2xl bg-white/5 border border-white/10 px-5 text-white placeholder:text-stone-600 focus:outline-none focus:border-amber-500/50 transition-colors text-sm"
              />
              <button
                type="submit"
                className="h-12 px-6 rounded-2xl bg-amber-600 hover:bg-amber-700 text-white font-semibold flex items-center gap-2 transition-colors flex-shrink-0"
              >
                <Send className="size-4" />
                Subscribe
              </button>
            </form>
          )}
        </motion.div>
      </div>

      {/* Main footer grid */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 py-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-8">
          {/* Brand column */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-6">
              <div className="size-10 rounded-xl bg-amber-600 flex items-center justify-center overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?q=80&w=80&h=80&auto=format&fit=crop"
                  alt="PRC Shop"
                  className="h-full w-full object-cover"
                />
              </div>
              <div>
                <p className="font-black text-white tracking-tight text-lg leading-none">PRC Shop</p>
                <p className="text-xs text-stone-500">Artisan Coffee</p>
              </div>
            </div>
            <p className="text-sm text-stone-500 leading-relaxed mb-6">
              Ethically sourced. Artisan roasted. Delivered to your door. The perfect brew for every moment.
            </p>
            <div className="flex gap-3">
              {[Instagram, Twitter, Youtube].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="size-9 rounded-xl border border-white/10 bg-white/5 flex items-center justify-center text-stone-500 hover:text-amber-400 hover:border-amber-500/30 transition-all duration-200"
                >
                  <Icon className="size-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Shop column */}
          <div>
            <h4 className="text-xs uppercase tracking-[0.2em] text-stone-500 font-semibold mb-5">Shop</h4>
            <ul className="space-y-3">
              {[
                'Ethiopian Yirgacheffe',
                'Midnight Espresso Blend',
                'Cold Brew Reserve',
                'Gift Sets',
                'Brewing Equipment',
              ].map((item) => (
                <li key={item}>
                  <a href="#shop" className="text-sm text-stone-400 hover:text-amber-400 transition-colors flex items-center gap-1 group">
                    <ChevronRight className="size-3 opacity-0 group-hover:opacity-100 -ml-1 transition-all" />
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company column */}
          <div>
            <h4 className="text-xs uppercase tracking-[0.2em] text-stone-500 font-semibold mb-5">Company</h4>
            <ul className="space-y-3">
              {[
                { label: 'Subscription Plans', action: onSubscriptionClick },
                { label: 'Flagship Location', action: onLocationClick },
                { label: 'Our Story', action: undefined },
                { label: 'Sustainability', action: undefined },
                { label: 'Login / Sign Up', action: onLoginClick },
              ].map((item) => (
                <li key={item.label}>
                  <button
                    onClick={item.action}
                    className="text-sm text-stone-400 hover:text-amber-400 transition-colors flex items-center gap-1 group text-left"
                  >
                    <ChevronRight className="size-3 opacity-0 group-hover:opacity-100 -ml-1 transition-all" />
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact column */}
          <div>
            <h4 className="text-xs uppercase tracking-[0.2em] text-stone-500 font-semibold mb-5">Contact</h4>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <MapPin className="size-4 text-amber-600 mt-0.5 flex-shrink-0" />
                <p className="text-sm text-stone-400">123 Artisan Way, Downtown<br />Coffee Valley, CA 90210</p>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="size-4 text-amber-600 flex-shrink-0" />
                <a href="tel:+15550100199" className="text-sm text-stone-400 hover:text-amber-400 transition-colors">+1 (555) 010-0199</a>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="size-4 text-amber-600 flex-shrink-0" />
                <a href="mailto:hello@prc-shop-demo.example" className="text-sm text-stone-400 hover:text-amber-400 transition-colors">hello@prc-shop-demo.example</a>
              </div>
            </div>

            {/* Hours */}
            <div className="mt-6 rounded-2xl border border-white/5 bg-white/3 p-4">
              <p className="text-xs uppercase tracking-widest text-stone-600 mb-2">Roastery Hours</p>
              <p className="text-sm text-stone-400">Mon–Fri: 7am – 6pm</p>
              <p className="text-sm text-stone-400">Sat–Sun: 8am – 4pm</p>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-16 pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-stone-600">
            © {new Date().getFullYear()} PRC Shop. All rights reserved. Artisan coffee, roasted with love.
          </p>
          <div className="flex gap-6">
            {['Privacy Policy', 'Terms of Service', 'Cookie Policy'].map((link) => (
              <a key={link} href="#" className="text-xs text-stone-600 hover:text-stone-400 transition-colors">
                {link}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
