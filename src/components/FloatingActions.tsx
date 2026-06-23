import React, { useState, useEffect } from 'react';
import { Phone, MessageCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const FloatingActions: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Show when user scrolls past 300px
      if (window.scrollY > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <div className="fixed bottom-6 right-6 z-40 flex flex-col gap-3 md:bottom-8 md:right-8 lg:hidden">
          
          {/* Floating WhatsApp Action */}
          <motion.a
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            href="https://wa.me/917827273152?text=Hi%20Speedy%20Bite%21%20I%27d%20like%20to%20order%20some%20delicious%20food."
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-12 w-12 items-center justify-center rounded-full bg-green-500 text-white shadow-xl hover:bg-green-600 focus:outline-none focus:ring-2 focus:ring-green-400 focus:ring-offset-2"
            aria-label="Order on WhatsApp"
          >
            <MessageCircle className="h-6 w-6 fill-white text-green-500" />
          </motion.a>

          {/* Floating Call Action */}
          <motion.a
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            transition={{ delay: 0.1 }}
            href="tel:7827273152"
            className="flex h-12 w-12 items-center justify-center rounded-full bg-neon-green text-black shadow-xl hover:bg-neon-green-dark focus:outline-none focus:ring-2 focus:ring-neon-green focus:ring-offset-2"
            aria-label="Call Speedy Bite"
          >
            <Phone className="h-6 w-6 fill-black" />
          </motion.a>

        </div>
      )}
    </AnimatePresence>
  );
};
