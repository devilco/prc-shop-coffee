'use client';

import React from 'react';
import { motion } from 'motion/react';
import { MapPin, Clock, Phone, Navigation } from 'lucide-react';

export function LocationSection() {
  return (
    <section id="locations" className="py-24 bg-[#0c0a09] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="order-2 lg:order-1">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-4xl md:text-6xl font-bold text-white mb-8 tracking-tight">
                Visit Our <span className="text-amber-500">Flagship</span>
              </h2>
              <p className="text-stone-400 text-lg mb-12 leading-relaxed">
                Experience the art of coffee in our architectural masterpiece. Located in the heart of the city, our flagship store is more than just a cafe—it's a sanctuary for the senses.
              </p>

              <div className="space-y-8">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-amber-600/20 rounded-2xl text-amber-500">
                    <MapPin className="size-6" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white mb-1">The Amur Cliff Plaza</h3>
                    <p className="text-stone-500">123 Artisan Way, Suite 500, Downtown</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-3 bg-amber-600/20 rounded-2xl text-amber-500">
                    <Clock className="size-6" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white mb-1">Opening Hours</h3>
                    <p className="text-stone-500">Mon - Fri: 7:00 AM - 8:00 PM</p>
                    <p className="text-stone-500">Sat - Sun: 8:00 AM - 9:00 PM</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-3 bg-amber-600/20 rounded-2xl text-amber-500">
                    <Phone className="size-6" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white mb-1">Contact Us</h3>
                    <p className="text-stone-500">+1 (555) 010-0199</p>
                    <p className="text-stone-500">hello@prc-shop-demo.example</p>
                  </div>
                </div>
              </div>

              <div className="mt-12">
                <a
                  href="https://www.google.com/maps/search/?api=1&query=123+Artisan+Way+Downtown"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-8 py-4 bg-stone-900 border border-stone-800 text-white rounded-2xl font-bold hover:border-amber-500/50 transition-all duration-300 group"
                >
                  <Navigation className="size-5 text-amber-500 group-hover:translate-x-1 transition-transform" />
                  Get Directions
                </a>
              </div>
            </motion.div>
          </div>

          {/* Image / "Landing Page" Visual */}
          <div className="order-1 lg:order-2 relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
              className="relative aspect-[3/4] md:aspect-square lg:aspect-[4/5] rounded-[3rem] overflow-hidden border border-stone-800 shadow-2xl"
            >
              {/* This image matches the "Amur Cliff" architectural vibe */}
              <img 
                src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop" 
                alt="Flagship Location" 
                className="w-full h-full object-cover opacity-80"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-linear-to-t from-black/80 via-transparent to-black/20"></div>
              
              {/* Floating UI Elements to mimic the "Landing Page" feel */}
              <div className="absolute bottom-8 left-8 right-8 p-6 rounded-3xl bg-stone-950/60 backdrop-blur-xl border border-white/10">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-bold text-amber-500 uppercase tracking-widest">Now Open</span>
                  <div className="flex gap-1">
                    {[1, 2, 3, 4, 5].map((i) => (
                      <div key={i} className="size-1 rounded-full bg-amber-500"></div>
                    ))}
                  </div>
                </div>
                <h4 className="text-2xl font-bold text-white mb-2">Architectural Excellence</h4>
                <p className="text-stone-400 text-sm">Designed by award-winning architects to provide the ultimate coffee atmosphere.</p>
              </div>
            </motion.div>

            {/* Decorative Elements */}
            <div className="absolute -top-6 -right-6 size-32 bg-amber-600/20 rounded-full blur-3xl -z-10"></div>
            <div className="absolute -bottom-12 -left-12 size-48 bg-amber-600/10 rounded-full blur-3xl -z-10"></div>
          </div>
        </div>
      </div>
    </section>
  );
}
