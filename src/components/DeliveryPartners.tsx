import React from 'react';
import { ExternalLink, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';

export const DeliveryPartners: React.FC = () => {
  return (
    <section className="relative overflow-hidden bg-zinc-950 py-20 border-b border-neutral-900">
      {/* Background glowing dots */}
      <div className="absolute left-1/4 top-1/4 h-64 w-64 rounded-full bg-neon-green/5 blur-3xl" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-neutral-900 bg-black p-8 md:p-16 relative overflow-hidden neon-border">
          
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
            
            {/* Text details */}
            <div className="text-left">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-neon-green/10 px-3.5 py-1 text-xs font-bold text-neon-green uppercase tracking-wider">
                <Sparkles className="h-3.5 w-3.5" />
                <span>Super Fast Delivery</span>
              </span>
              
              <h2 className="mt-6 font-display text-3xl font-extrabold tracking-tight text-white uppercase sm:text-5xl">
                Available on Zomato & Swiggy
              </h2>
              
              <p className="mt-4 text-base text-neutral-400 sm:text-lg leading-relaxed max-w-lg">
                Get your favorite Speedy Bite delivered to your doorstep. Hot, crispy, and fresh from B Block Pitampura, directly to your couch.
              </p>
            </div>

            {/* Platform links cards */}
            <div className="flex flex-col sm:flex-row gap-6">
              
              {/* Zomato Card */}
              <motion.a
                whileHover={{ y: -5 }}
                href="https://www.zomato.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 flex flex-col justify-between rounded-2xl border border-neutral-950 bg-zinc-950 p-8 transition-all hover:border-red-500/30 group"
              >
                <div>
                  {/* Styled Logo Placeholder for Zomato */}
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-red-600 font-display font-black text-2xl text-white italic tracking-tighter">
                    z
                  </div>
                  <h3 className="mt-6 font-display text-2xl font-extrabold text-white tracking-tight uppercase group-hover:text-red-500 transition-colors">
                    Zomato
                  </h3>
                  <p className="mt-2 text-xs text-neutral-500 leading-relaxed">
                    Order from B Block Pitampura with top-rated delivery reviews and super-fast couriers.
                  </p>
                </div>
                
                <span className="mt-8 inline-flex items-center gap-2 font-display text-sm font-bold text-red-500">
                  <span>Order on Zomato</span>
                  <ExternalLink className="h-4 w-4" />
                </span>
              </motion.a>

              {/* Swiggy Card */}
              <motion.a
                whileHover={{ y: -5 }}
                href="https://www.swiggy.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 flex flex-col justify-between rounded-2xl border border-neutral-950 bg-zinc-950 p-8 transition-all hover:border-orange-500/30 group"
              >
                <div>
                  {/* Styled Logo Placeholder for Swiggy */}
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-orange-500 font-display font-black text-2xl text-white tracking-tight">
                    S
                  </div>
                  <h3 className="mt-6 font-display text-2xl font-extrabold text-white tracking-tight uppercase group-hover:text-orange-500 transition-colors">
                    Swiggy
                  </h3>
                  <p className="mt-2 text-xs text-neutral-500 leading-relaxed">
                    Track your orders real-time with Swiggy Instamart-level speed from Speedy Bite kitchen.
                  </p>
                </div>
                
                <span className="mt-8 inline-flex items-center gap-2 font-display text-sm font-bold text-orange-500">
                  <span>Order on Swiggy</span>
                  <ExternalLink className="h-4 w-4" />
                </span>
              </motion.a>

            </div>

          </div>
        </div>
      </div>
    </section>
  );
};
