import React from 'react';
import { ChefHat, Heart, Award, Star } from 'lucide-react';
import { motion } from 'motion/react';

export const AboutUs: React.FC = () => {
  const stats = [
    { label: 'Momos Served', value: '50k+' },
    { label: 'Happy Foodies', value: '15k+' },
    { label: 'Secret Chutneys', value: '3' },
    { label: 'Avg Delivery Time', value: '25m' },
  ];

  return (
    <section id="about" className="relative bg-zinc-950 py-20 border-t border-neutral-900 overflow-hidden">
      {/* Background decorations */}
      <div className="absolute right-0 top-1/4 h-80 w-80 -translate-y-12 rounded-full bg-neon-green/5 blur-3xl" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          
          {/* Left Text Block */}
          <div className="lg:col-span-7 text-left">
            <span className="font-display text-xs font-bold tracking-widest text-neon-green uppercase">
              WHO WE ARE
            </span>
            
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-white uppercase sm:text-4xl lg:text-5xl">
              About Speedy Bite
            </h2>
            
            <p className="mt-6 text-base text-neutral-400 sm:text-lg leading-relaxed">
              Speedy Bite is a fast-growing fast-food destination in Pitampura, Delhi, serving delicious momos, chicken starters, rolls, and Indo-Chinese favorites. Our focus is fresh ingredients, great taste, affordable prices, and quick service.
            </p>

            <p className="mt-4 text-sm text-neutral-400 leading-relaxed">
              Started by passionate culinary experts who wanted to elevate Delhi's street food hygiene, Speedy Bite matches local flavor cravings with premium restaurant standard standards. We wrap each momo by hand, toss every starter on intense wok-fires, and deliver them fresh to you.
            </p>

            {/* Icons row */}
            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-3 border-t border-neutral-900 pt-8">
              <div className="flex gap-4">
                <ChefHat className="h-6 w-6 text-neon-green shrink-0" />
                <div>
                  <h4 className="text-sm font-bold text-white uppercase tracking-wide">Expert Chefs</h4>
                  <p className="text-xs text-neutral-500 mt-1">Mastering Indo-Chinese woks.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <Heart className="h-6 w-6 text-neon-green shrink-0" />
                <div>
                  <h4 className="text-sm font-bold text-white uppercase tracking-wide">Purity First</h4>
                  <p className="text-xs text-neutral-500 mt-1">100% fresh hygiene ingredients.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <Award className="h-6 w-6 text-neon-green shrink-0" />
                <div>
                  <h4 className="text-sm font-bold text-white uppercase tracking-wide">Award Flavor</h4>
                  <p className="text-xs text-neutral-500 mt-1">Rated best local street food.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Statistics Box */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-3xl border border-neutral-900 bg-black p-8 md:p-10 neon-border">
              
              <div className="absolute -top-4 -right-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-neon-green text-black font-display font-black text-xl rotate-12">
                #1
              </div>

              <h3 className="font-display text-xl font-bold text-white uppercase tracking-tight">
                Speedy Bite by Numbers
              </h3>
              
              <p className="mt-1 text-xs text-neutral-500 uppercase tracking-wider">
                Our legacy in Pitampura, Delhi
              </p>

              {/* Stats Grid */}
              <div className="mt-8 grid grid-cols-2 gap-6">
                {stats.map((stat) => (
                  <div key={stat.label} className="rounded-2xl bg-zinc-950 border border-neutral-950 p-4">
                    <span className="font-mono text-3xl font-black text-neon-green">
                      {stat.value}
                    </span>
                    <p className="mt-1 text-[11px] font-bold text-neutral-400 uppercase tracking-wide">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>

              {/* Glowing Review summary badge */}
              <div className="mt-8 rounded-2xl bg-neon-green/5 border border-neon-green/15 p-4 flex items-center justify-between">
                <div>
                  <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-3 w-3 fill-neon-green text-neon-green" />
                    ))}
                  </div>
                  <p className="text-xs font-bold text-white uppercase mt-1.5 leading-none">
                    4.9/5 overall rating
                  </p>
                </div>
                <span className="text-[10px] font-mono font-bold text-neon-green uppercase tracking-wider bg-neon-green/10 px-2 py-1 rounded-md">
                  Active
                </span>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
