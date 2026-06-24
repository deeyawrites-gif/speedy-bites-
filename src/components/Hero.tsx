import React from 'react';
import { Phone, ArrowRight, Flame, MapPin } from 'lucide-react';
import { motion } from 'motion/react';
// @ts-ignore
import heroImage from '../assets/images/zigzag_hero_food_1782236797612.jpg';

export const Hero: React.FC = () => {
  return (
    <section className="relative overflow-hidden bg-black py-16 lg:py-24">
      {/* Dynamic background lights */}
      <div className="absolute top-1/4 left-0 h-96 w-96 -translate-x-1/2 rounded-full bg-neon-green/10 blur-3xl" />
      <div className="absolute bottom-1/4 right-0 h-96 w-96 translate-x-1/2 rounded-full bg-neon-green/5 blur-3xl" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-8">
          
          {/* Hero Text Content */}
          <div className="lg:col-span-7 flex flex-col justify-center text-left">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 self-start rounded-full border border-neutral-800 bg-zinc-950 px-3 py-1.5 text-xs font-semibold tracking-wide text-neon-green uppercase"
            >
              <Flame className="h-4 w-4 animate-pulse" />
              <span>DELHI'S CHILLI & MOMO MASTERCLASS</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="mt-6 font-display text-4xl font-extrabold tracking-tight text-white uppercase sm:text-6xl lg:text-7xl leading-[1.1]"
            >
              Delhi's Favorite Spot for <span className="text-neon-green neon-glow">Momos</span> & Fast Food
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="mt-6 text-lg text-neutral-400 sm:text-xl font-normal leading-relaxed max-w-2xl"
            >
              Freshly Prepared Momos, Chilli Potato, Spring Rolls, Chicken Starters & More. Hot, Fresh & Loaded with Flavor, crafted with passion at Pitampura.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="mt-4 flex items-center gap-2 text-sm text-neutral-400"
            >
              <MapPin className="h-4 w-4 text-neon-green" />
              <span>B Block, Pitampura, Delhi (Near B Block Market)</span>
            </motion.div>

            {/* Quick CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center"
            >
              <a
                href="#menu"
                className="flex items-center justify-center gap-2 rounded-xl bg-neon-green px-8 py-4 font-display font-bold text-black neon-btn-glow transition-all hover:bg-neon-green-dark"
              >
                <span>Explore Full Menu</span>
                <ArrowRight className="h-5 w-5" />
              </a>

              <a
                href="tel:7827273152"
                className="flex items-center justify-center gap-2 rounded-xl border border-neutral-800 bg-zinc-950 px-8 py-4 font-display font-semibold text-white transition-all hover:border-neon-green hover:bg-neutral-950"
              >
                <Phone className="h-5 w-5 text-neon-green" />
                <span>Call: 7827273152</span>
              </a>
            </motion.div>

            {/* Partner Direct Links */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="mt-8 border-t border-neutral-950 pt-8"
            >
              <p className="text-xs font-semibold tracking-wider text-neutral-500 uppercase">
                Order instantly via our Delivery Partners
              </p>
              <div className="mt-4 flex flex-wrap gap-4">
                <a
                  href="https://www.zomato.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-neutral-900 bg-neutral-950 px-4 py-2 text-xs font-medium text-neutral-300 transition-all hover:border-red-500 hover:text-white"
                >
                  <span className="h-2 w-2 rounded-full bg-red-500" />
                  Order on Zomato
                </a>
                <a
                  href="https://www.swiggy.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-neutral-900 bg-neutral-950 px-4 py-2 text-xs font-medium text-neutral-300 transition-all hover:border-orange-500 hover:text-white"
                >
                  <span className="h-2 w-2 rounded-full bg-orange-500" />
                  Order on Swiggy
                </a>
              </div>
            </motion.div>
          </div>

          {/* Hero Banner Image */}
          <div className="lg:col-span-5 relative mt-6 lg:mt-0 flex justify-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
              className="relative aspect-video w-full max-w-lg overflow-hidden rounded-3xl border border-neutral-800 bg-zinc-950 lg:aspect-square neon-border"
            >
              <img
                src={heroImage}
                alt="Delicious Speedy Bite Momos & chicken starters combo"
                className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                referrerPolicy="no-referrer"
                onError={(e) => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='600' height='600'%3E%3Crect width='100%25' height='100%25' fill='%2309090b'/%3E%3C/svg%3E";
                }}
              />
              {/* Overlaid neon ribbon */}
              <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between rounded-2xl bg-black/85 backdrop-blur-md border border-neutral-900 p-4">
                <div>
                  <p className="font-display font-extrabold text-neon-green tracking-tight uppercase leading-none">
                    Hot & Loaded
                  </p>
                  <p className="text-[10px] text-neutral-400 mt-1 uppercase tracking-wider">
                    Made Fresh in Pitampura
                  </p>
                </div>
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-neon-green text-black font-display font-black text-sm">
                  100%
                </div>
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
};
