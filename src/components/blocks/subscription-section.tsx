'use client';

import React from 'react';
import { InteractivePricingCard } from '@/src/components/ui/pricing';
import { motion } from 'motion/react';
import { ShieldAlert } from 'lucide-react';

export function SubscriptionSection() {
  const proPlanFeatures = [
    'Unlimited Artisan Blends',
    'Team Coffee Tastings',
    'Priority Masterclass Access',
    'Advanced Brewing Analytics',
    '10kg Monthly Supply',
  ];

  const basicPlanFeatures = [
    '3 Signature Blends',
    'Monthly Coffee Newsletter',
    'Email Brewing Support',
    'Basic Flavor Profiles',
    '2kg Monthly Supply',
  ];

  return (
    <section id="subscription" className="py-24 bg-[#0c0a09] relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-amber-600/5 rounded-full blur-[120px] -z-10"></div>
      
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-6xl font-bold text-white mb-6 tracking-tight">
              Choose Your <span className="text-amber-500">Experience</span>
            </h2>
            <p className="text-stone-400 max-w-2xl mx-auto text-lg">
              Elevate your daily ritual with our curated subscription plans. Tailored for enthusiasts and professionals alike.
            </p>
          </motion.div>
        </div>

        <div className="flex flex-col items-center justify-center gap-8 md:flex-row">
          {/* Standard Plan */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="w-full max-w-sm"
          >
            <InteractivePricingCard
              planName="Enthusiast"
              planDescription="Perfect for individuals starting their specialty coffee journey."
              pricePerUnit={12}
              unitName="bag"
              minUnits={1}
              maxUnits={5}
              initialUnits={2}
              features={basicPlanFeatures}
              ctaText="Start Brewing"
              onCtaClick={() => document.getElementById('shop')?.scrollIntoView({ behavior: 'smooth' })}
            />
          </motion.div>

          {/* Highlighted Plan */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="w-full max-w-sm"
          >
            <InteractivePricingCard
              planName="Connoisseur"
              planDescription="For those who demand the finest beans and exclusive access."
              pricePerUnit={18}
              unitName="bag"
              minUnits={3}
              maxUnits={12}
              initialUnits={6}
              features={proPlanFeatures}
              ctaText="Join the Elite"
              highlighted={true}
              onCtaClick={() => document.getElementById('shop')?.scrollIntoView({ behavior: 'smooth' })}
            />
          </motion.div>
        </div>

        {/* Disclaimer */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.6 }}
          className="mt-16 max-w-2xl mx-auto p-6 rounded-3xl bg-amber-600/5 border border-amber-600/10 flex items-start gap-4"
        >
          <ShieldAlert className="size-6 text-amber-500 shrink-0 mt-1" />
          <div className="text-sm text-stone-400 leading-relaxed">
            <p className="font-bold text-amber-500 uppercase tracking-widest mb-1">Subscription Disclaimer</p>
            PRC Shop subscriptions are currently in a demonstration phase. By subscribing, you agree that this is a demo environment. No real recurring charges will be applied, and no physical products will be shipped. This feature is for showcase purposes only.
          </div>
        </motion.div>
      </div>
    </section>
  );
}
