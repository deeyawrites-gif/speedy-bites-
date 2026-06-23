/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { CartProvider } from './context/CartContext';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { WhyChooseUs } from './components/WhyChooseUs';
import { Menu } from './components/Menu';
import { DeliveryPartners } from './components/DeliveryPartners';
import { FreeDelivery } from './components/FreeDelivery';
import { Reviews } from './components/Reviews';
import { Gallery } from './components/Gallery';
import { AboutUs } from './components/AboutUs';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { CartDrawer } from './components/CartDrawer';
import { FloatingActions } from './components/FloatingActions';

export default function App() {
  return (
    <CartProvider>
      <div className="min-h-screen bg-black text-white antialiased selection:bg-neon-green selection:text-black">
        {/* Navigation Bar */}
        <Navbar />

        <main>
          {/* Hero Branding & Visual Banner */}
          <Hero />

          {/* Why Choose Speedy Bite Grid */}
          <WhyChooseUs />

          {/* Sizzling Digital Food Menu */}
          <Menu />

          {/* Zomato & Swiggy Badging Section */}
          <DeliveryPartners />

          {/* Neon Free Delivery Promo Callout */}
          <FreeDelivery />

          {/* Social Proof & Testimonials */}
          <Reviews />

          {/* Interactive Photography Gallery */}
          <Gallery />

          {/* Detailed About Us */}
          <AboutUs />

          {/* Google Maps & Click-To-Call Contact Center */}
          <Contact />
        </main>

        {/* Global Footer */}
        <Footer />

        {/* Cart Drawer Panel */}
        <CartDrawer />

        {/* Sticky Mobile Calls & WhatsApp Triggers */}
        <FloatingActions />
      </div>
    </CartProvider>
  );
}
