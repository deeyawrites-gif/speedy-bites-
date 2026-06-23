import React from 'react';
import { useCart } from '../context/CartContext';
import { ArrowUp, Instagram, Facebook, Flame } from 'lucide-react';

export const Footer: React.FC = () => {
  const { setIsCartOpen } = useCart();

  const handleScrollTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative border-t border-neutral-900 bg-black py-12 text-neutral-400">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 md:grid-cols-4">
          
          {/* Column 1: Brand details */}
          <div className="flex flex-col gap-4">
            <a href="#" className="flex items-center gap-2 group self-start">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-neon-green text-black font-display font-extrabold text-base tracking-tight rotate-12 transition-transform duration-300 group-hover:rotate-0">
                S
              </div>
              <span className="font-display font-black text-xl tracking-tight text-white uppercase leading-none">
                SPEEDY BITE
              </span>
            </a>
            
            <p className="text-xs text-neutral-500 leading-relaxed">
              Serving Delhi's most satisfying hand-wrapped momos, fiery woks, and hot rolls directly to Pitampura food lovers.
            </p>

            {/* Social media icons */}
            <div className="flex items-center gap-4 mt-2 text-neutral-500">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-neon-green transition-colors"
                aria-label="Instagram Profile"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-neon-green transition-colors"
                aria-label="Facebook Page"
              >
                <Facebook className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4 className="font-display text-sm font-bold text-white uppercase tracking-wider mb-4">Quick Links</h4>
            <ul className="space-y-2 text-xs">
              <li>
                <a href="#menu" className="hover:text-neon-green transition-colors">Popular Menu</a>
              </li>
              <li>
                <a href="#why-us" className="hover:text-neon-green transition-colors">Our Promise</a>
              </li>
              <li>
                <a href="#reviews" className="hover:text-neon-green transition-colors">Testimonials</a>
              </li>
              <li>
                <a href="#gallery" className="hover:text-neon-green transition-colors">Food Gallery</a>
              </li>
              <li>
                <a href="#about" className="hover:text-neon-green transition-colors">About Us</a>
              </li>
            </ul>
          </div>

          {/* Column 3: Menu Shortcuts */}
          <div>
            <h4 className="font-display text-sm font-bold text-white uppercase tracking-wider mb-4">Popular Cravings</h4>
            <ul className="space-y-2 text-xs">
              <li>
                <a href="#menu" className="hover:text-neon-green transition-colors">Veg Chilli Garlic Momos</a>
              </li>
              <li>
                <a href="#menu" className="hover:text-neon-green transition-colors">Chicken Steam Momos</a>
              </li>
              <li>
                <a href="#menu" className="hover:text-neon-green transition-colors">Chicken Wings Schezwan</a>
              </li>
              <li>
                <a href="#menu" className="hover:text-neon-green transition-colors">Chilli Paneer Wok</a>
              </li>
              <li>
                <a href="#menu" className="hover:text-neon-green transition-colors">Crispy Chicken Spring Roll</a>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact & Partners */}
          <div>
            <h4 className="font-display text-sm font-bold text-white uppercase tracking-wider mb-4">Delivery & Contact</h4>
            <ul className="space-y-3 text-xs">
              <li className="text-neutral-500">
                <span className="font-bold text-white">Call Support:</span> <br />
                <a href="tel:7827273152" className="text-neon-green hover:underline">7827273152</a>
              </li>
              <li>
                <a
                  href="https://www.zomato.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-red-500 transition-colors"
                >
                  Order Zomato
                </a>
              </li>
              <li>
                <a
                  href="https://www.swiggy.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-orange-500 transition-colors"
                >
                  Order Swiggy
                </a>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom copyright details & back to top */}
        <div className="mt-12 border-t border-neutral-900 pt-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <p className="text-[10px] text-neutral-600 uppercase tracking-wider">
            &copy; {new Date().getFullYear()} Speedy Bite. All rights reserved. <br />
            B Block, Pitampura, Delhi - 110034.
          </p>

          <button
            onClick={handleScrollTop}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-neutral-850 bg-zinc-950 text-neutral-400 hover:border-neon-green hover:text-neon-green transition-all self-start sm:self-auto"
            aria-label="Scroll to top"
          >
            <ArrowUp className="h-4 w-4" />
          </button>
        </div>

      </div>
    </footer>
  );
};
