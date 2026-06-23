import React, { useState } from 'react';
import { MenuItem, FoodCustomization } from '../types';
import { X, Flame, Check, Plus } from 'lucide-react';
import { motion } from 'motion/react';

interface CustomizationModalProps {
  item: MenuItem;
  isOpen: boolean;
  onClose: () => void;
  onConfirm: (customization: FoodCustomization, quantity: number) => void;
}

export const CustomizationModal: React.FC<CustomizationModalProps> = ({
  item,
  isOpen,
  onClose,
  onConfirm,
}) => {
  const isMomo = item.category.includes('momos') || item.name.toLowerCase().includes('momo');

  const [momoType, setMomoType] = useState<'Steam' | 'Fry' | 'Chilli Garlic' | undefined>(
    isMomo ? 'Steam' : undefined
  );
  const [spiceLevel, setSpiceLevel] = useState<FoodCustomization['spiceLevel']>('Medium');
  const [selectedAddOns, setSelectedAddOns] = useState<string[]>([]);
  const [quantity, setQuantity] = useState(1);

  if (!isOpen) return null;

  const typeOptions = [
    { id: 'Steam', name: 'Steam', desc: 'Classic healthy steam momos', price: 0 },
    { id: 'Fry', name: 'Crispy Fried', desc: 'Golden fried crunch', price: 15 },
    { id: 'Chilli Garlic', name: 'Chilli Garlic Tossed', desc: 'Tossed in hot wok glaze', price: 30 },
  ] as const;

  const spiceOptions = [
    { id: 'Mild', label: 'Mild', desc: 'Zero heat, full flavor' },
    { id: 'Medium', label: 'Medium 🔥', desc: 'The balanced standard bite' },
    { id: 'Extra Spicy 🔥', label: 'Extra Spicy 🌶️', desc: 'Serious fiery heat wave' },
    { id: 'Legendary 🌶️🌶️🌶️', label: 'Legendary 🥵', desc: 'Tears of pure happiness' },
  ] as const;

  const addOnOptions = [
    { id: 'Extra Schezwan Dip', name: 'Extra Schezwan Dip', price: 15 },
    { id: 'Mint Garlic Mayo', name: 'Creamy Mint Garlic Mayo', price: 15 },
    { id: 'Cheese Dip', name: 'Molten Cheese Dip', price: 20 },
    { id: 'Cold Drink Can', name: 'Thums Up Can (250ml)', price: 40 },
  ];

  // Calculate current subtotal including customization choices
  const basePrice = item.price;
  const typeExtra = momoType === 'Fry' ? 15 : momoType === 'Chilli Garlic' ? 30 : 0;
  const addOnsExtra = selectedAddOns.reduce((sum, addOnId) => {
    const option = addOnOptions.find((o) => o.id === addOnId);
    return sum + (option ? option.price : 0);
  }, 0);
  
  const unitPrice = basePrice + typeExtra + addOnsExtra;
  const totalPrice = unitPrice * quantity;

  const handleAddOnToggle = (addOnId: string) => {
    setSelectedAddOns((prev) =>
      prev.includes(addOnId) ? prev.filter((id) => id !== addOnId) : [...prev, addOnId]
    );
  };

  const handleConfirm = () => {
    // Return a modified item if add-ons or types altered the price
    const customizedItem: MenuItem = {
      ...item,
      price: unitPrice,
      name: momoType && momoType !== 'Steam' ? `${momoType} ${item.name}` : item.name,
    };

    onConfirm(
      {
        momoType,
        spiceLevel,
        addOns: selectedAddOns.map((id) => {
          const opt = addOnOptions.find((o) => o.id === id);
          return opt ? opt.name : id;
        }),
      },
      quantity
    );
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-black/80 backdrop-blur-md"
      />

      {/* Modal Box */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        className="relative w-full max-w-lg border-2 border-neon-green bg-neutral-950 p-6 shadow-2xl overflow-y-auto max-h-[90vh] text-white"
        style={{ borderRadius: '0px' }} // Brutalist look
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-neutral-400 hover:text-neon-green transition-colors"
        >
          <X className="h-6 w-6" />
        </button>

        {/* Header */}
        <div className="mb-6">
          <span className="text-[10px] font-bold tracking-widest text-neon-green uppercase bg-neon-green/10 px-2 py-1">
            CUSTOMIZE YOUR BITE
          </span>
          <h3 className="mt-3 font-display text-2xl font-black uppercase text-white leading-tight">
            {item.name}
          </h3>
          <p className="mt-1 text-sm text-neutral-400">{item.description}</p>
        </div>

        {/* Customization Options */}
        <div className="space-y-6">
          {/* 1. Momo Type Selection */}
          {isMomo && (
            <div>
              <h4 className="font-display text-xs font-black uppercase tracking-wider text-neutral-400 mb-3">
                1. SELECT PREPARATION TYPE
              </h4>
              <div className="grid grid-cols-1 gap-2">
                {typeOptions.map((opt) => (
                  <button
                    key={opt.id}
                    onClick={() => setMomoType(opt.id)}
                    className={`flex items-center justify-between border-2 p-3 text-left transition-all ${
                      momoType === opt.id
                        ? 'border-neon-green bg-neon-green/5 text-white'
                        : 'border-neutral-900 bg-neutral-950 text-neutral-400 hover:border-neutral-800'
                    }`}
                  >
                    <div>
                      <p className="font-bold uppercase text-sm">{opt.name}</p>
                      <p className="text-xs opacity-75">{opt.desc}</p>
                    </div>
                    <span className="font-mono font-bold text-sm text-neon-green">
                      {opt.price > 0 ? `+₹${opt.price}` : 'FREE'}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* 2. Spice Level */}
          <div>
            <h4 className="font-display text-xs font-black uppercase tracking-wider text-neutral-400 mb-3">
              {isMomo ? '2.' : '1.'} CHOOSE SPICE LEVEL
            </h4>
            <div className="grid grid-cols-2 gap-2">
              {spiceOptions.map((opt) => (
                <button
                  key={opt.id}
                  onClick={() => setSpiceLevel(opt.id)}
                  className={`border-2 p-3 text-center transition-all ${
                    spiceLevel === opt.id
                      ? 'border-neon-green bg-neon-green/5 text-white font-bold'
                      : 'border-neutral-900 bg-neutral-950 text-neutral-400 hover:border-neutral-800'
                  }`}
                >
                  <p className="text-sm uppercase font-black">{opt.label}</p>
                  <p className="text-[10px] opacity-75 mt-0.5">{opt.desc}</p>
                </button>
              ))}
            </div>
          </div>

          {/* 3. Add-ons */}
          <div>
            <h4 className="font-display text-xs font-black uppercase tracking-wider text-neutral-400 mb-3">
              {isMomo ? '3.' : '2.'} UPGRADE WITH ADD-ONS (OPTIONAL)
            </h4>
            <div className="space-y-2">
              {addOnOptions.map((opt) => {
                const isSelected = selectedAddOns.includes(opt.id);
                return (
                  <button
                    key={opt.id}
                    onClick={() => handleAddOnToggle(opt.id)}
                    className={`flex w-full items-center justify-between border-2 p-3 text-left transition-all ${
                      isSelected
                        ? 'border-neon-green bg-neon-green/5 text-white'
                        : 'border-neutral-900 bg-neutral-950 text-neutral-400 hover:border-neutral-800'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`flex h-4 w-4 items-center justify-center border ${isSelected ? 'border-neon-green bg-neon-green' : 'border-neutral-700'}`}>
                        {isSelected && <Check className="h-3 w-3 text-black stroke-[3px]" />}
                      </div>
                      <span className="text-sm font-bold uppercase">{opt.name}</span>
                    </div>
                    <span className="font-mono font-bold text-sm text-neon-green">+₹{opt.price}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Footer controls: Quantity & Add to Cart */}
        <div className="mt-8 border-t border-neutral-900 pt-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="font-display text-xs font-black uppercase text-neutral-400">QTY:</span>
            <div className="flex items-center border-2 border-neutral-800 bg-neutral-950 p-1">
              <button
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="h-8 w-8 text-neutral-400 hover:text-white flex items-center justify-center font-bold"
              >
                -
              </button>
              <span className="w-8 text-center font-mono font-bold">{quantity}</span>
              <button
                onClick={() => setQuantity((q) => q + 1)}
                className="h-8 w-8 text-neutral-400 hover:text-white flex items-center justify-center font-bold"
              >
                +
              </button>
            </div>
          </div>

          <button
            onClick={handleConfirm}
            className="flex-1 sm:flex-initial flex items-center justify-center gap-2 bg-neon-green px-6 py-4 font-display font-black text-sm uppercase text-black hover:bg-white hover:shadow-[4px_4px_0px_#39FF14] transition-all"
          >
            <span>ADD TO CART</span>
            <span className="font-mono text-xs opacity-75">|</span>
            <span className="font-mono">₹{totalPrice}</span>
          </button>
        </div>
      </motion.div>
    </div>
  );
};
