import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { menuItems } from '../data/menuData';
import { MenuItem, FoodCustomization } from '../types';
import { Search, Plus, Minus, Check, Flame, Star, ShoppingBag } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { CustomizationModal } from './CustomizationModal';

export const Menu: React.FC = () => {
  const { cart, addToCart } = useCart();
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);

  const categories = [
    { id: 'all', name: 'All Cravings' },
    { id: 'veg-momos', name: 'Veg Momos' },
    { id: 'chicken-momos', name: 'Chicken Momos' },
    { id: 'chicken-starters', name: 'Chicken Starters' },
    { id: 'veg-starters', name: 'Veg Starters' },
    { id: 'rolls', name: 'Rolls & Wraps' },
  ];

  // Filter items based on selected category and search input
  const filteredItems = menuItems.filter((item) => {
    const matchesCategory = activeCategory === 'all' || item.category === activeCategory;
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          item.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const getCartQuantity = (itemId: string) => {
    return cart.reduce((total, item) => item.menuItem.id === itemId ? total + item.quantity : total, 0);
  };

  const handleCustomizationConfirm = (customization: FoodCustomization, quantity: number) => {
    if (selectedItem) {
      addToCart(selectedItem, quantity, customization);
    }
  };


  return (
    <section id="menu" className="relative bg-black py-20 overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-0 right-1/4 h-72 w-72 rounded-full bg-neon-green/5 blur-3xl" />
      <div className="absolute bottom-0 left-1/4 h-72 w-72 rounded-full bg-neon-green/5 blur-3xl" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center">
          <h2 className="font-display text-xs font-bold tracking-widest text-neon-green uppercase">
            CRAFTED TO CRUSH HUNGER
          </h2>
          <p className="mt-3 font-display text-3xl font-extrabold tracking-tight text-white uppercase sm:text-5xl">
            Our Popular Menu
          </p>
          <div className="mx-auto mt-4 h-1 w-12 rounded-full bg-neon-green" />
        </div>

        {/* Search & Filters Container */}
        <div className="mt-12 flex flex-col gap-6 md:flex-row md:items-center md:justify-between border-b border-neutral-950 pb-6">
          
          {/* Categories Horizontal Tabs */}
          <div className="flex overflow-x-auto pb-2 scrollbar-none gap-2 -mx-4 px-4 md:mx-0 md:px-0">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`whitespace-nowrap rounded-xl px-5 py-3 font-display text-sm font-bold uppercase tracking-tight transition-all ${
                  activeCategory === category.id
                    ? 'bg-neon-green text-black neon-btn-glow'
                    : 'bg-zinc-950 border border-neutral-900 text-neutral-400 hover:text-white hover:border-neutral-800'
                }`}
              >
                {category.name}
              </button>
            ))}
          </div>

          {/* Styled Search Input */}
          <div className="relative w-full max-w-xs self-start md:self-auto">
            <Search className="absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-neutral-500" />
            <input
              type="text"
              placeholder="Search items..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full rounded-xl border border-neutral-900 bg-zinc-950 py-3 pl-11 pr-4 text-sm text-white placeholder-neutral-500 outline-none transition-all focus:border-neon-green focus:ring-1 focus:ring-neon-green"
            />
          </div>
        </div>

        {/* Menu Items Grid */}
        <motion.div
          layout
          className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => {
              const qty = getCartQuantity(item.id);
              const isVeg = item.category === 'veg-momos' || item.category === 'veg-starters' || item.name.toLowerCase().includes('veg');
              
              return (
                <motion.div
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                  key={item.id}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-neutral-900 bg-zinc-950 transition-all hover:border-neon-green/30"
                >
                  
                  {/* Food Image Container */}
                  <div className="relative aspect-video w-full overflow-hidden bg-neutral-900">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      referrerPolicy="no-referrer"
                      loading="lazy"
                      onError={(e) => {
                        e.currentTarget.onerror = null;
                        e.currentTarget.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='600' height='400'%3E%3Crect width='100%25' height='100%25' fill='%2309090b'/%3E%3Ccircle cx='300' cy='200' r='80' fill='none' stroke='%2339ff14' stroke-width='1.5' opacity='0.2'/%3E%3Ccircle cx='300' cy='200' r='45' fill='%2339ff14' opacity='0.08'/%3E%3C/svg%3E";
                      }}
                    />

                    {/* Left Badges: Veg/Non-Veg & Popular */}
                    <div className="absolute top-4 left-4 flex flex-col gap-2">
                      {/* Veg / Non-Veg Indicator */}
                      <span className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider backdrop-blur-md bg-black/80 text-white border ${isVeg ? 'border-green-500/50' : 'border-red-500/50'}`}>
                        <span className={`h-2.5 w-2.5 flex items-center justify-center border ${isVeg ? 'border-green-500' : 'border-red-500'}`}>
                          <span className={`h-1.5 w-1.5 rounded-full ${isVeg ? 'bg-green-500' : 'bg-red-500'}`} />
                        </span>
                        <span>{isVeg ? 'Veg' : 'Chicken'}</span>
                      </span>

                      {item.popular && (
                        <span className="inline-flex items-center gap-1 rounded-lg bg-neon-green px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-black">
                          <Flame className="h-3 w-3 fill-black" />
                          <span>POPULAR</span>
                        </span>
                      )}
                    </div>

                    {/* Right Badge: Pieces count */}
                    {item.countInfo && (
                      <span className="absolute top-4 right-4 rounded-lg bg-black/85 border border-neutral-800 px-2.5 py-1 text-[10px] font-mono font-bold text-neutral-300 uppercase tracking-wider">
                        {item.countInfo}
                      </span>
                    )}

                    {/* Food rating layer */}
                    <div className="absolute bottom-4 left-4 flex items-center gap-1 rounded-lg bg-black/80 px-2 py-1 text-xs font-semibold text-white">
                      <Star className="h-3.5 w-3.5 fill-neon-green text-neon-green" />
                      <span>{item.rating}</span>
                    </div>
                  </div>

                  {/* Food Card Contents */}
                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex items-start justify-between">
                      <h3 className="font-display text-xl font-bold text-white transition-colors group-hover:text-neon-green">
                        {item.name}
                      </h3>
                    </div>

                    <p className="mt-2 text-sm text-neutral-400 line-clamp-2 leading-relaxed flex-1">
                      {item.description}
                    </p>

                    {/* Price and Cart Controller row */}
                    <div className="mt-6 flex items-center justify-between border-t border-neutral-900 pt-4">
                      <div>
                        <span className="text-[10px] font-semibold uppercase tracking-wider text-neutral-500 leading-none">Price</span>
                        <p className="font-mono text-2xl font-bold text-white leading-none mt-1">
                          ₹{item.price}
                        </p>
                      </div>

                      {/* Add/Quantity Buttons */}
                      <div className="flex items-center gap-2">
                        {qty > 0 && (
                          <div className="flex items-center gap-1.5 px-3 py-1.5 bg-neon-green/10 border border-neon-green/20 text-neon-green text-xs font-black">
                            <ShoppingBag className="h-3 w-3" />
                            <span>{qty}</span>
                          </div>
                        )}
                        <button
                          onClick={() => setSelectedItem(item)}
                          className={`flex h-10 items-center justify-center gap-2 border-2 px-4 text-xs font-black transition-all ${
                            qty > 0
                              ? 'border-neon-green bg-neon-green text-black hover:bg-white hover:border-white hover:shadow-[3px_3px_0px_#39FF14]'
                              : 'border-neutral-800 bg-zinc-950 text-white hover:border-neon-green hover:text-neon-green hover:shadow-[3px_3px_0px_rgba(57,255,20,0.2)]'
                          }`}
                          style={{ borderRadius: '0px' }}
                        >
                          <Plus className="h-4 w-4" />
                          <span>{qty > 0 ? 'ADD MORE' : 'CUSTOMIZE & ADD'}</span>
                        </button>
                      </div>
                    </div>

                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {/* Zero Results State */}
        {filteredItems.length === 0 && (
          <div className="mt-16 text-center">
            <p className="text-lg text-neutral-400">No delicious matches found for "{searchQuery}".</p>
            <button
              onClick={() => {
                setActiveCategory('all');
                setSearchQuery('');
              }}
              className="mt-4 text-sm font-bold text-neon-green underline"
            >
              Reset Filters
            </button>
          </div>
        )}

      </div>

      {/* Customization Modal */}
      <AnimatePresence>
        {selectedItem && (
          <CustomizationModal
            item={selectedItem}
            isOpen={true}
            onClose={() => setSelectedItem(null)}
            onConfirm={handleCustomizationConfirm}
          />
        )}
      </AnimatePresence>
    </section>
  );
};
