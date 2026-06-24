import React, { useState } from 'react';
import { galleryItems } from '../data/menuData';
import { GalleryItem } from '../types';
import { X, ZoomIn, Eye } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const Gallery: React.FC = () => {
  const [activePhoto, setActivePhoto] = useState<GalleryItem | null>(null);

  return (
    <section id="gallery" className="relative bg-black py-20 overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center">
          <h2 className="font-display text-xs font-bold tracking-widest text-neon-green uppercase">
            FEAST WITH YOUR EYES
          </h2>
          <p className="mt-3 font-display text-3xl font-extrabold tracking-tight text-white uppercase sm:text-4xl">
            Food Photo Gallery
          </p>
          <div className="mx-auto mt-4 h-1 w-12 rounded-full bg-neon-green" />
        </div>

        {/* Gallery Grid */}
        <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {galleryItems.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
              onClick={() => setActivePhoto(item)}
              className="group relative aspect-square overflow-hidden rounded-2xl border border-neutral-900 bg-zinc-950 cursor-pointer neon-border-hover"
            >
              {/* Food Image */}
              <img
                src={item.image}
                alt={item.title}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                referrerPolicy="no-referrer"
                loading="lazy"
                onError={(e) => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='600' height='600'%3E%3Crect width='100%25' height='100%25' fill='%2309090b'/%3E%3Ccircle cx='300' cy='280' r='90' fill='none' stroke='%2339ff14' stroke-width='1.5' opacity='0.2'/%3E%3Ccircle cx='300' cy='280' r='50' fill='%2339ff14' opacity='0.08'/%3E%3C/svg%3E";
                }}
              />

              {/* Hover Overlay with Icons */}
              <div className="absolute inset-0 bg-black/60 opacity-0 transition-opacity duration-300 group-hover:opacity-100 flex flex-col items-center justify-center p-6 text-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-neon-green text-black transform scale-90 transition-transform duration-300 group-hover:scale-100 shadow-lg shadow-neon-green/30">
                  <Eye className="h-5 w-5" />
                </div>
                
                <h4 className="mt-4 font-display text-lg font-bold text-white uppercase tracking-tight">
                  {item.title}
                </h4>
                
                <span className="mt-1 font-mono text-[10px] font-semibold text-neon-green uppercase tracking-widest">
                  {item.category}
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Lightbox Overlay */}
        <AnimatePresence>
          {activePhoto && (
            <>
              {/* Backdrop */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.9 }}
                exit={{ opacity: 0 }}
                onClick={() => setActivePhoto(null)}
                className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4 backdrop-blur-sm"
              />

              {/* Lightbox Content */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="fixed inset-0 z-50 flex items-center justify-center pointer-events-none p-4"
              >
                <div className="relative max-w-3xl w-full bg-zinc-950 border border-neutral-900 rounded-3xl overflow-hidden pointer-events-auto shadow-2xl">
                  {/* Close button */}
                  <button
                    onClick={() => setActivePhoto(null)}
                    className="absolute top-4 right-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-black/85 border border-neutral-800 text-white hover:text-neon-green transition-all"
                    aria-label="Close photo"
                  >
                    <X className="h-5 w-5" />
                  </button>

                  <div className="aspect-video w-full bg-black">
                    <img
                      src={activePhoto.image}
                      alt={activePhoto.title}
                      className="h-full w-full object-cover"
                      referrerPolicy="no-referrer"
                      onError={(e) => {
                        e.currentTarget.onerror = null;
                        e.currentTarget.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='800' height='450'%3E%3Crect width='100%25' height='100%25' fill='%2309090b'/%3E%3Ccircle cx='400' cy='220' r='100' fill='none' stroke='%2339ff14' stroke-width='1.5' opacity='0.2'/%3E%3Ccircle cx='400' cy='220' r='55' fill='%2339ff14' opacity='0.08'/%3E%3C/svg%3E";
                      }}
                    />
                  </div>

                  <div className="p-6 md:p-8 bg-zinc-950">
                    <span className="font-mono text-xs font-semibold text-neon-green uppercase tracking-widest">
                      {activePhoto.category}
                    </span>
                    <h3 className="mt-2 font-display text-2xl font-extrabold text-white uppercase tracking-tight">
                      {activePhoto.title}
                    </h3>
                    <p className="mt-2 text-sm text-neutral-400">
                      Cooked fresh on high-heat wok burners. Hand-wrapped and served hot with spicy house chutney at B Block, Pitampura, Delhi.
                    </p>
                  </div>
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
};
