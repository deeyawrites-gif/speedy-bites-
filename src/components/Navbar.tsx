import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { ShoppingCart, Menu, X, Phone, Flame } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const Navbar: React.FC = () => {
  const { cartCount, setIsCartOpen } = useCart();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navLinks = [
    { name: 'Menu', href: '#menu' },
    { name: 'Why Choose Us', href: '#why-us' },
    { name: 'Reviews', href: '#reviews' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'About Us', href: '#about' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <header className="sticky top-0 z-40 w-full border-b border-neutral-900 bg-black/95 backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        
        {/* Logo Section */}
        <a href="#" className="flex items-center gap-2 group">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-neon-green text-black font-display font-extrabold text-xl tracking-tight rotate-12 transition-transform duration-300 group-hover:rotate-0">
            S
          </div>
          <div className="flex flex-col">
            <span className="font-display font-extrabold text-2xl tracking-tight text-white uppercase sm:text-3xl leading-none">
              SPEEDY BITE
            </span>
            <span className="font-display text-xs tracking-widest text-neon-green uppercase font-semibold leading-none mt-1">
              Bite • Pitampura
            </span>
          </div>
        </a>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-sm font-medium text-neutral-300 transition-colors hover:text-neon-green"
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* Action Buttons */}
        <div className="flex items-center gap-4">
          
          {/* Prominent Call Number */}
          <a
            href="tel:7827273152"
            className="hidden lg:flex items-center gap-2 rounded-full border border-neutral-800 bg-zinc-950 px-4 py-2 text-sm font-medium text-white transition-all hover:border-neon-green hover:bg-neutral-950"
          >
            <Phone className="h-4 w-4 text-neon-green" />
            <span>7827273152</span>
          </a>

          {/* Cart Icon button */}
          <button
            id="navbar-cart-btn"
            onClick={() => setIsCartOpen(true)}
            className="relative flex h-11 w-11 items-center justify-center rounded-full border border-neutral-800 bg-zinc-950 text-white transition-all hover:border-neon-green hover:text-neon-green"
            aria-label="Open Cart"
          >
            <ShoppingCart className="h-5 w-5" />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-neon-green text-[10px] font-bold text-black ring-2 ring-black">
                {cartCount}
              </span>
            )}
          </button>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-neutral-800 bg-zinc-950 text-white transition-all hover:border-neon-green md:hidden"
            aria-label="Toggle Menu"
          >
            {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="border-t border-neutral-900 bg-zinc-950 md:hidden"
          >
            <div className="space-y-1 px-4 py-6">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block rounded-lg px-4 py-3 text-base font-semibold text-neutral-300 hover:bg-neutral-900 hover:text-neon-green transition-all"
                >
                  {link.name}
                </a>
              ))}
              <div className="mt-6 pt-6 border-t border-neutral-900 px-4">
                <a
                  href="tel:7827273152"
                  className="flex w-full items-center justify-center gap-3 rounded-xl bg-neon-green py-4 text-center font-display font-extrabold text-black hover:bg-neon-green-dark transition-all"
                >
                  <Phone className="h-5 w-5" />
                  Call 7827273152
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
