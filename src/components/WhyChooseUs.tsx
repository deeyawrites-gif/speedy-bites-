import React from 'react';
import { Leaf, IndianRupee, Zap, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';

export const WhyChooseUs: React.FC = () => {
  const features = [
    {
      icon: <Leaf className="h-6 w-6 text-black" />,
      title: 'Fresh Ingredients',
      description: 'We source farm-fresh vegetables and premium chicken daily. No compromise on hygiene or freshness.',
    },
    {
      icon: <IndianRupee className="h-6 w-6 text-black" />,
      title: 'Affordable Prices',
      description: 'Get mouth-watering premium street flavors and generous portions without breaking your bank.',
    },
    {
      icon: <Zap className="h-6 w-6 text-black" />,
      title: 'Quick Delivery',
      description: 'Hot, freshly-made momos dispatched instantly. We ensure your food arrives piping hot.',
    },
    {
      icon: <Sparkles className="h-6 w-6 text-black" />,
      title: 'Delicious Taste',
      description: 'Loaded with authentic Indo-Chinese wok spices and our legendary high-heat garlic chutney.',
    },
  ];

  return (
    <section id="why-us" className="relative bg-zinc-950 py-20 border-y border-neutral-900 overflow-hidden">
      {/* Background neon glow */}
      <div className="absolute right-0 top-1/2 h-80 w-80 -translate-y-1/2 rounded-full bg-neon-green/5 blur-3xl" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center">
          <h2 className="font-display text-xs font-bold tracking-widest text-neon-green uppercase">
            THE SPEEDY BITE PROMISE
          </h2>
          <p className="mt-3 font-display text-3xl font-extrabold tracking-tight text-white uppercase sm:text-4xl">
            Why Delhi Chooses Us
          </p>
          <div className="mx-auto mt-4 h-1 w-12 rounded-full bg-neon-green" />
        </div>

        {/* Feature Grid */}
        <div className="mt-16 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative rounded-2xl border border-neutral-900 bg-black p-8 transition-all hover:border-neon-green/40 neon-border-hover"
            >
              {/* Animated Accent Line */}
              <div className="absolute top-0 left-0 h-[2px] w-0 bg-neon-green transition-all duration-300 group-hover:w-full rounded-t-2xl" />

              {/* Icon Container with custom rotators */}
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-neon-green transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6 shadow-md shadow-neon-green/20">
                {feature.icon}
              </div>

              <h3 className="mt-6 font-display text-xl font-bold text-white uppercase tracking-tight">
                {feature.title}
              </h3>
              
              <p className="mt-3 text-sm text-neutral-400 leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
