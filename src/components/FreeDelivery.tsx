import React from 'react';
import { Phone, Truck, Gift } from 'lucide-react';
import { motion } from 'motion/react';

export const FreeDelivery: React.FC = () => {
  return (
    <section className="relative overflow-hidden bg-black py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          whileHover={{ scale: 1.01 }}
          className="relative overflow-hidden rounded-3xl bg-neon-green px-8 py-10 md:p-12 text-black shadow-xl"
        >
          {/* Background decorative illustrations */}
          <div className="absolute right-0 top-0 h-40 w-40 -translate-y-6 translate-x-6 rounded-full bg-black/5 blur-xl" />
          <div className="absolute left-1/3 bottom-0 h-28 w-28 translate-y-12 rounded-full bg-black/10 blur-lg" />

          <div className="relative flex flex-col md:flex-row md:items-center md:justify-between gap-8 z-10">
            
            {/* Left promo details */}
            <div className="flex flex-col md:flex-row md:items-center gap-6">
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-black text-neon-green shadow-lg shadow-black/25">
                <Truck className="h-8 w-8" />
              </div>
              <div>
                <span className="inline-flex items-center gap-1 rounded-full bg-black px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-neon-green">
                  <Gift className="h-3 w-3" />
                  <span>DIRECT CALL SPECIAL</span>
                </span>
                
                <h2 className="mt-3 font-display text-3xl font-black uppercase tracking-tight sm:text-4xl">
                  FREE Delivery Available
                </h2>
                
                <p className="mt-1 text-sm font-semibold text-neutral-900 md:text-base leading-relaxed">
                  Call us directly for free delivery on selected orders in Pitampura! No platform commissions, full savings for you.
                </p>
              </div>
            </div>

            {/* Right Quick Action */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 shrink-0">
              <div className="bg-black/10 rounded-2xl px-6 py-4 flex flex-col justify-center border border-black/10">
                <span className="text-[10px] font-bold uppercase tracking-wider text-black/65 leading-none">ORDER DIRECTLY AT</span>
                <span className="font-mono text-xl md:text-2xl font-black text-black leading-none mt-1">
                  7827273152
                </span>
              </div>
              
              <a
                href="tel:7827273152"
                className="flex items-center justify-center gap-2 rounded-2xl bg-black px-6 py-4 text-center font-display font-bold text-neon-green transition-all hover:bg-neutral-900 hover:text-white"
              >
                <Phone className="h-5 w-5 fill-neon-green" />
                <span>Call Now</span>
              </a>
            </div>

          </div>
        </motion.div>
      </div>
    </section>
  );
};
