import React from 'react';
import { reviews } from '../data/menuData';
import { Star, Quote, MessageSquare } from 'lucide-react';
import { motion } from 'motion/react';

export const Reviews: React.FC = () => {
  return (
    <section id="reviews" className="relative bg-zinc-950 py-20 border-t border-neutral-900 overflow-hidden">
      {/* Background radial glow */}
      <div className="absolute left-0 bottom-1/4 h-80 w-80 -translate-x-1/2 rounded-full bg-neon-green/5 blur-3xl" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center">
          <h2 className="font-display text-xs font-bold tracking-widest text-neon-green uppercase">
            DELHI'S WORD OF MOUTH
          </h2>
          <p className="mt-3 font-display text-3xl font-extrabold tracking-tight text-white uppercase sm:text-4xl">
            Customer Testimonials
          </p>
          <div className="mx-auto mt-4 h-1 w-12 rounded-full bg-neon-green" />
        </div>

        {/* Reviews Cards Grid */}
        <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {reviews.map((review, index) => (
            <motion.div
              key={review.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
              className="relative flex flex-col justify-between rounded-2xl border border-neutral-900 bg-black p-6 hover:border-neutral-800 transition-all group"
            >
              {/* Quote Mark Accent */}
              <div className="absolute right-6 top-6 text-neutral-800 transition-colors group-hover:text-neon-green/10">
                <Quote className="h-8 w-8" />
              </div>

              <div>
                {/* Rating Meter */}
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`h-4 w-4 ${
                        i < review.rating ? 'fill-neon-green text-neon-green' : 'text-neutral-700'
                      }`}
                    />
                  ))}
                </div>

                {/* Review comment */}
                <p className="mt-6 text-sm text-neutral-300 leading-relaxed italic">
                  "{review.comment}"
                </p>
              </div>

              {/* Reviewer Meta info */}
              <div className="mt-8 border-t border-neutral-950 pt-4 flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-neon-green/10 border border-neon-green/20 text-neon-green font-display font-extrabold text-sm">
                  {review.name.charAt(0)}
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white uppercase tracking-wide">
                    {review.name}
                  </h4>
                  <p className="text-[10px] text-neutral-500 mt-0.5 font-mono">
                    {review.date}
                  </p>
                </div>
              </div>

            </motion.div>
          ))}
        </div>

        {/* Interactive action to write a review via WhatsApp */}
        <div className="mt-16 text-center">
          <p className="text-sm text-neutral-500">Love our food or have feedback for our chefs?</p>
          <a
            href="https://wa.me/917827273152?text=Hi%20Speedy%20Bite%2C%20I%20wanted%20to%20share%20some%20feedback%20about%20my%20recent%20order%21"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex items-center gap-2 rounded-xl border border-neutral-900 bg-zinc-950 px-5 py-2.5 text-xs font-bold text-neutral-300 transition-all hover:border-neon-green hover:text-neon-green"
          >
            <MessageSquare className="h-3.5 w-3.5" />
            <span>Send Us Your Feedback</span>
          </a>
        </div>

      </div>
    </section>
  );
};
