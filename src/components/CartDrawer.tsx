import React, { useState, useEffect } from 'react';
import { useCart } from '../context/CartContext';
import {
  X,
  Trash2,
  Plus,
  Minus,
  ArrowRight,
  MessageSquare,
  Phone,
  MapPin,
  CreditCard,
  QrCode,
  ShoppingBag,
  Lock,
  CheckCircle2,
  Truck,
  ChevronLeft,
  AlertCircle,
  Clock,
  CircleDot
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { OrderDetails } from '../types';

type CheckoutStep = 'cart' | 'details' | 'payment' | 'confirmation';

export const CartDrawer: React.FC = () => {
  const {
    cart,
    isCartOpen,
    setIsCartOpen,
    updateQuantity,
    removeFromCart,
    cartTotal,
    placeOrder,
    generateWhatsAppLink,
    clearCart,
  } = useCart();

  // Navigation state
  const [step, setStep] = useState<CheckoutStep>('cart');

  // Order state
  const [orderType, setOrderType] = useState<'delivery' | 'pickup'>('delivery');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [instructions, setInstructions] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'upi' | 'card' | 'cod'>('upi');
  
  // Credit Card Form State
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvv, setCardCvv] = useState('');
  const [cardName, setCardName] = useState('');
  const [cardFocused, setCardFocused] = useState(false);

  // Status flags
  const [isProcessingPayment, setIsProcessingPayment] = useState(false);
  const [paymentError, setPaymentError] = useState('');
  const [currentOrder, setCurrentOrder] = useState<OrderDetails | null>(null);

  // Load saved contact details from localStorage
  useEffect(() => {
    const savedName = localStorage.getItem('speedybite_customer_name');
    const savedPhone = localStorage.getItem('speedybite_customer_phone');
    const savedAddress = localStorage.getItem('speedybite_customer_address');
    if (savedName) setName(savedName);
    if (savedPhone) setPhone(savedPhone);
    if (savedAddress) setAddress(savedAddress);
  }, []);

  // Save details to localStorage
  const handleDetailsChange = (field: string, val: string) => {
    if (field === 'name') {
      setName(val);
      localStorage.setItem('speedybite_customer_name', val);
    } else if (field === 'phone') {
      setPhone(val);
      localStorage.setItem('speedybite_customer_phone', val);
    } else if (field === 'address') {
      setAddress(val);
      localStorage.setItem('speedybite_customer_address', val);
    }
  };

  // Reset checkout when drawer closes/reopens
  useEffect(() => {
    if (!isCartOpen) {
      // Don't reset if we are viewing active confirmation
      if (step !== 'confirmation') {
        setStep('cart');
      }
    }
  }, [isCartOpen]);

  const handleDetailsSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || (orderType === 'delivery' && !address.trim())) {
      setPaymentError('Please fill in all required fields!');
      return;
    }
    setPaymentError('');
    setStep('payment');
  };

  const handlePayAndComplete = async () => {
    if (paymentMethod === 'card') {
      // Basic credit card validation
      if (cardNumber.replace(/\s/g, '').length < 16 || cardExpiry.length < 5 || cardCvv.length < 3 || !cardName.trim()) {
        setPaymentError('Please fill out all card details correctly.');
        return;
      }
    }

    setPaymentError('');
    setIsProcessingPayment(true);

    // Simulate direct secure payment verification
    await new Promise((resolve) => setTimeout(resolve, 2000));

    setIsProcessingPayment(false);

    // Record the order
    const orderRecord = await placeOrder({
      name,
      phone,
      address: orderType === 'delivery' ? address : 'Self-Pickup from Pitampura kitchen',
      orderType,
      paymentMethod,
      paymentCompleted: paymentMethod !== 'cod',
      instructions,
    });

    setCurrentOrder(orderRecord);
    clearCart();
    setStep('confirmation');
  };

  const formattedCardNumber = (value: string) => {
    const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    const matches = v.match(/\d{4,16}/g);
    const match = (matches && matches[0]) || '';
    const parts = [];

    for (let i = 0, len = match.length; i < len; i += 4) {
      parts.push(match.substring(i, i + 4));
    }

    if (parts.length > 0) {
      return parts.join(' ');
    } else {
      return v;
    }
  };

  const formattedExpiry = (value: string) => {
    const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    if (v.length >= 2) {
      return `${v.substring(0, 2)}/${v.substring(2, 4)}`;
    }
    return v;
  };

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          {/* Backdrop Blur */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.6 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsCartOpen(false)}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm"
          />

          {/* Drawer Container */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'tween', duration: 0.35 }}
            className="fixed inset-y-0 right-0 z-50 flex h-full w-full flex-col bg-zinc-950 border-l border-neutral-900 shadow-2xl sm:max-w-md overflow-hidden text-white"
          >
            {/* 1. CART TRAY HEADER */}
            <div className="flex h-20 items-center justify-between border-b border-neutral-900 px-6">
              <div className="flex items-center gap-2">
                {step !== 'cart' && step !== 'confirmation' && (
                  <button
                    onClick={() => {
                      if (step === 'details') setStep('cart');
                      if (step === 'payment') setStep('details');
                    }}
                    className="mr-2 text-neutral-400 hover:text-neon-green transition-colors"
                  >
                    <ChevronLeft className="h-6 w-6" />
                  </button>
                )}
                <span className="font-display font-extrabold text-lg text-white uppercase tracking-tight">
                  {step === 'cart' && 'Your Food Tray'}
                  {step === 'details' && 'Direct Order Checkout'}
                  {step === 'payment' && 'Secure Payment'}
                  {step === 'confirmation' && 'Order Placed!'}
                </span>
                {step === 'cart' && cart.length > 0 && (
                  <span className="bg-neon-green/20 px-2.5 py-0.5 text-xs font-bold text-neon-green">
                    {cart.reduce((sum, i) => sum + i.quantity, 0)} items
                  </span>
                )}
              </div>
              <button
                onClick={() => setIsCartOpen(false)}
                className="flex h-10 w-10 items-center justify-center border border-neutral-900 bg-black text-neutral-400 hover:border-neon-green hover:text-neon-green transition-all rounded-full-force"
                aria-label="Close cart"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* 2. BODY CHANGER BASED ON STEP */}
            <div className="flex-1 overflow-y-auto px-6 py-5 scrollbar-thin">
              
              {/* === STEP A: CART VIEW === */}
              {step === 'cart' && (
                cart.length === 0 ? (
                  <div className="flex h-full flex-col items-center justify-center text-center">
                    <div className="flex h-16 w-16 items-center justify-center border border-neutral-800 bg-neutral-900 text-3xl mb-6 rounded-full-force">
                      🛍️
                    </div>
                    <h3 className="font-display text-xl font-bold text-white uppercase tracking-tight">Your tray is empty</h3>
                    <p className="mt-2 text-sm text-neutral-400 max-w-xs mx-auto">
                      No customized Speedy Bite delights in your tray yet.
                    </p>
                    <button
                      onClick={() => setIsCartOpen(false)}
                      className="mt-8 bg-neon-green px-6 py-3 font-display font-bold text-xs uppercase text-black hover:bg-white hover:shadow-[3px_3px_0px_#39FF14] transition-all"
                    >
                      Explore Menu
                    </button>
                  </div>
                ) : (
                  <div className="space-y-6">
                    <p className="text-xs font-bold tracking-wider text-neutral-500 uppercase">Selected Masterpieces</p>
                    <div className="space-y-3">
                      {cart.map((item) => (
                        <div
                          key={item.cartId}
                          className="flex flex-col border border-neutral-900 bg-black p-4"
                        >
                          <div className="flex items-start gap-4">
                            <img
                              src={item.menuItem.image}
                              alt={item.menuItem.name}
                              className="h-14 w-14 object-cover bg-neutral-950 border border-neutral-900"
                              referrerPolicy="no-referrer"
                              onError={(e) => {
                                e.currentTarget.onerror = null;
                                e.currentTarget.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='56' height='56'%3E%3Crect width='100%25' height='100%25' fill='%2309090b'/%3E%3Ccircle cx='28' cy='28' r='14' fill='none' stroke='%2339ff14' stroke-width='1' opacity='0.3'/%3E%3C/svg%3E";
                              }}
                            />
                            <div className="flex-1 min-w-0">
                              <h4 className="text-sm font-bold text-white leading-tight uppercase">
                                {item.menuItem.name}
                              </h4>
                              {/* Customization Details */}
                              <div className="mt-1 flex flex-wrap gap-1">
                                {item.customization.momoType && (
                                  <span className="text-[10px] font-semibold bg-neutral-900 text-neutral-300 px-1.5 py-0.5 border border-neutral-800">
                                    {item.customization.momoType}
                                  </span>
                                )}
                                <span className="text-[10px] font-semibold bg-red-950/40 text-red-400 px-1.5 py-0.5 border border-red-900/30">
                                  {item.customization.spiceLevel}
                                </span>
                                {item.customization.addOns.map((add, idx) => (
                                  <span key={idx} className="text-[10px] font-semibold bg-neon-green/5 text-neon-green/80 px-1.5 py-0.5 border border-neon-green/10">
                                    + {add}
                                  </span>
                                ))}
                              </div>
                              <p className="font-mono text-xs text-neon-green font-medium mt-2">
                                ₹{item.menuItem.price} each
                              </p>
                            </div>

                            {/* Trash Button */}
                            <button
                              onClick={() => removeFromCart(item.cartId)}
                              className="text-neutral-500 hover:text-red-500 transition-colors"
                              aria-label="Remove item"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>

                          <div className="mt-4 flex items-center justify-between border-t border-neutral-950 pt-3">
                            <span className="text-xs text-neutral-500 uppercase font-bold">Quantity</span>
                            <div className="flex items-center gap-1.5 border border-neutral-900 bg-zinc-950 p-0.5">
                              <button
                                onClick={() => updateQuantity(item.cartId, item.quantity - 1)}
                                className="flex h-6 w-6 items-center justify-center text-neutral-400 hover:bg-neutral-800 hover:text-white"
                              >
                                <Minus className="h-3 w-3" />
                              </button>
                              <span className="w-5 text-center font-mono text-xs font-bold text-white">
                                {item.quantity}
                              </span>
                              <button
                                onClick={() => updateQuantity(item.cartId, item.quantity + 1)}
                                className="flex h-6 w-6 items-center justify-center text-neutral-400 hover:bg-neutral-800 hover:text-white"
                              >
                                <Plus className="h-3 w-3" />
                              </button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="border-t border-neutral-900 pt-4 space-y-3">
                      <div className="flex justify-between text-xs text-neutral-400 uppercase font-bold">
                        <span>Cart Subtotal</span>
                        <span>₹{cartTotal}</span>
                      </div>
                      <div className="flex justify-between text-xs text-neutral-400 uppercase font-bold">
                        <span>Delivery / Packing Fee</span>
                        <span className="text-neon-green">FREE</span>
                      </div>
                      <div className="flex justify-between items-center border-t border-neutral-900 pt-3">
                        <span className="text-sm font-black uppercase text-white">Total Amount</span>
                        <span className="font-mono text-2xl font-black text-neon-green">₹{cartTotal}</span>
                      </div>
                    </div>

                    <button
                      onClick={() => setStep('details')}
                      className="flex w-full items-center justify-center gap-3 bg-neon-green py-4 font-display font-black text-sm uppercase text-black hover:bg-white hover:shadow-[4px_4px_0px_#39FF14] transition-all"
                    >
                      <span>PROCEED TO SECURE CHECKOUT</span>
                      <ArrowRight className="h-4 w-4 stroke-[3px]" />
                    </button>
                  </div>
                )
              )}

              {/* === STEP B: DELIVERY/CONTACT DETAILS === */}
              {step === 'details' && (
                <form onSubmit={handleDetailsSubmit} className="space-y-5">
                  <p className="text-xs font-bold tracking-wider text-neutral-500 uppercase">Where & Who</p>

                  {/* Pickup vs Delivery Toggle */}
                  <div className="grid grid-cols-2 gap-2 border-2 border-neutral-900 p-1 bg-black">
                    <button
                      type="button"
                      onClick={() => setOrderType('delivery')}
                      className={`py-3 text-xs font-bold uppercase transition-all flex items-center justify-center gap-2 ${
                        orderType === 'delivery'
                          ? 'bg-neon-green text-black'
                          : 'text-neutral-400 hover:text-white'
                      }`}
                    >
                      <Truck className="h-4 w-4" />
                      <span>Home Delivery</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setOrderType('pickup')}
                      className={`py-3 text-xs font-bold uppercase transition-all flex items-center justify-center gap-2 ${
                        orderType === 'pickup'
                          ? 'bg-neon-green text-black'
                          : 'text-neutral-400 hover:text-white'
                      }`}
                    >
                      <MapPin className="h-4 w-4" />
                      <span>Self Pickup</span>
                    </button>
                  </div>

                  <div>
                    <label className="block text-xs font-black text-neutral-400 mb-1.5 uppercase">Full Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Rohit Sharma"
                      value={name}
                      onChange={(e) => handleDetailsChange('name', e.target.value)}
                      className="w-full border border-neutral-900 bg-black p-3.5 text-sm text-white placeholder-neutral-700 outline-none transition-all focus:border-neon-green"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-black text-neutral-400 mb-1.5 uppercase">Mobile Number *</label>
                    <input
                      type="tel"
                      required
                      placeholder="e.g. 9876543210"
                      value={phone}
                      onChange={(e) => handleDetailsChange('phone', e.target.value)}
                      className="w-full border border-neutral-900 bg-black p-3.5 text-sm text-white placeholder-neutral-700 outline-none transition-all focus:border-neon-green"
                    />
                  </div>

                  {orderType === 'delivery' ? (
                    <div>
                      <label className="block text-xs font-black text-neutral-400 mb-1.5 uppercase">Delivery Address *</label>
                      <textarea
                        required
                        rows={3}
                        placeholder="e.g. Flat 4B, Pocket C, Pitampura, New Delhi"
                        value={address}
                        onChange={(e) => handleDetailsChange('address', e.target.value)}
                        className="w-full border border-neutral-900 bg-black p-3.5 text-sm text-white placeholder-neutral-700 outline-none transition-all focus:border-neon-green resize-none"
                      />
                    </div>
                  ) : (
                    <div className="p-4 border border-neon-green/20 bg-neon-green/5 space-y-1">
                      <p className="text-xs font-black text-neon-green uppercase">Pickup Location:</p>
                      <p className="text-sm text-white font-bold">Speedy Bite Pitampura Hub</p>
                      <p className="text-xs text-neutral-400">ED Block, near Metro Pillar 340, Pitampura, Delhi</p>
                    </div>
                  )}

                  <div>
                    <label className="block text-xs font-black text-neutral-400 mb-1.5 uppercase">Special Kitchen Instructions</label>
                    <input
                      type="text"
                      placeholder="e.g. Make it extra hot, send double green chutney"
                      value={instructions}
                      onChange={(e) => setInstructions(e.target.value)}
                      className="w-full border border-neutral-900 bg-black p-3.5 text-sm text-white placeholder-neutral-700 outline-none transition-all focus:border-neon-green"
                    />
                  </div>

                  {paymentError && (
                    <div className="flex items-center gap-2 p-3 bg-red-950/50 border border-red-900/50 text-red-400 text-xs font-bold">
                      <AlertCircle className="h-4 w-4" />
                      <span>{paymentError}</span>
                    </div>
                  )}

                  <button
                    type="submit"
                    className="flex w-full items-center justify-center gap-3 bg-neon-green py-4 font-display font-black text-sm uppercase text-black hover:bg-white hover:shadow-[4px_4px_0px_#39FF14] transition-all"
                  >
                    <span>CHOOSE PAYMENT METHOD</span>
                    <ArrowRight className="h-4 w-4 stroke-[3px]" />
                  </button>
                </form>
              )}

              {/* === STEP C: SECURE PAYMENT GATEWAY === */}
              {step === 'payment' && (
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <p className="text-xs font-bold tracking-wider text-neutral-500 uppercase">Secure Gateway</p>
                    <div className="flex items-center gap-1 text-[10px] text-neon-green bg-neon-green/10 px-2 py-0.5 font-bold">
                      <Lock className="h-3 w-3" />
                      <span>256-BIT SSL SECURED</span>
                    </div>
                  </div>

                  {/* Payment Method Tabs */}
                  <div className="grid grid-cols-3 gap-1.5 border border-neutral-900 p-1 bg-black">
                    <button
                      onClick={() => {
                        setPaymentMethod('upi');
                        setPaymentError('');
                      }}
                      className={`py-3 text-[10px] font-black uppercase transition-all flex flex-col items-center gap-1 ${
                        paymentMethod === 'upi' ? 'bg-neon-green text-black' : 'text-neutral-400 hover:text-white'
                      }`}
                    >
                      <QrCode className="h-4 w-4" />
                      <span>UPI Scan</span>
                    </button>
                    <button
                      onClick={() => {
                        setPaymentMethod('card');
                        setPaymentError('');
                      }}
                      className={`py-3 text-[10px] font-black uppercase transition-all flex flex-col items-center gap-1 ${
                        paymentMethod === 'card' ? 'bg-neon-green text-black' : 'text-neutral-400 hover:text-white'
                      }`}
                    >
                      <CreditCard className="h-4 w-4" />
                      <span>Card Pay</span>
                    </button>
                    <button
                      onClick={() => {
                        setPaymentMethod('cod');
                        setPaymentError('');
                      }}
                      className={`py-3 text-[10px] font-black uppercase transition-all flex flex-col items-center gap-1 ${
                        paymentMethod === 'cod' ? 'bg-neon-green text-black' : 'text-neutral-400 hover:text-white'
                      }`}
                    >
                      <Truck className="h-4 w-4" />
                      <span>{orderType === 'delivery' ? 'COD' : 'Pay Pickup'}</span>
                    </button>
                  </div>

                  {/* PAYMENT DETAILS SWITCH */}
                  <div className="border border-neutral-900 p-4 bg-black/50">
                    {paymentMethod === 'upi' && (
                      <div className="text-center space-y-4">
                        <p className="text-xs font-bold text-neutral-400 uppercase tracking-widest">
                          Scan to Pay via any UPI App (GPay, PhonePe, Paytm)
                        </p>
                        
                        {/* Styled QR Code Box */}
                        <div className="mx-auto w-48 h-48 border-2 border-neon-green bg-white p-2.5 flex flex-col items-center justify-center relative">
                          <img
                            src={`https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=upi://pay?pa=speedybite@upi%26pn=SpeedyBite%26am=${cartTotal}%26cu=INR`}
                            alt="Payment QR Code"
                            className="w-full h-full object-contain"
                          />
                        </div>

                        <div className="space-y-1">
                          <p className="font-mono text-xl font-black text-white">₹{cartTotal}</p>
                          <p className="text-[10px] text-neutral-500">Merchant: SPEEDY BITE FOODS</p>
                        </div>
                        <div className="rounded bg-neon-green/10 border border-neon-green/20 p-2 text-[10px] text-neon-green">
                          Scan QR with your favorite app or copy UPI ID: <strong>speedybite@upi</strong>
                        </div>
                      </div>
                    )}

                    {paymentMethod === 'card' && (
                      <div className="space-y-4">
                        {/* Interactive Credit Card Widget */}
                        <div className="relative h-40 w-full bg-gradient-to-br from-neutral-900 to-black border-2 border-neon-green p-4 flex flex-col justify-between">
                          <div className="flex justify-between items-start">
                            <span className="text-xs font-bold text-neon-green uppercase tracking-widest">SPEEDY SECURE</span>
                            <CreditCard className="h-6 w-6 text-neutral-600" />
                          </div>
                          
                          <div className="space-y-1">
                            <p className="font-mono text-base tracking-widest text-white">
                              {cardNumber || '•••• •••• •••• ••••'}
                            </p>
                            <div className="flex justify-between font-mono text-[9px] text-neutral-500">
                              <span>HOLDER: {cardName.toUpperCase() || 'YOUR NAME'}</span>
                              <span>EXP: {cardExpiry || 'MM/YY'}</span>
                            </div>
                          </div>
                        </div>

                        {/* Card Inputs */}
                        <div className="space-y-3">
                          <div>
                            <label className="block text-[10px] font-black uppercase text-neutral-400 mb-1">Cardholder Name</label>
                            <input
                              type="text"
                              placeholder="e.g. ROHIT SHARMA"
                              value={cardName}
                              onChange={(e) => setCardName(e.target.value)}
                              className="w-full border border-neutral-900 bg-black p-2.5 text-xs text-white placeholder-neutral-800 outline-none transition-all focus:border-neon-green"
                            />
                          </div>

                          <div>
                            <label className="block text-[10px] font-black uppercase text-neutral-400 mb-1">Card Number</label>
                            <input
                              type="text"
                              maxLength={19}
                              placeholder="4111 2222 3333 4444"
                              value={cardNumber}
                              onChange={(e) => setCardNumber(formattedCardNumber(e.target.value))}
                              className="w-full border border-neutral-900 bg-black p-2.5 text-xs text-white placeholder-neutral-800 outline-none transition-all focus:border-neon-green font-mono"
                            />
                          </div>

                          <div className="grid grid-cols-2 gap-2">
                            <div>
                              <label className="block text-[10px] font-black uppercase text-neutral-400 mb-1">Expiry Date</label>
                              <input
                                type="text"
                                maxLength={5}
                                placeholder="MM/YY"
                                value={cardExpiry}
                                onChange={(e) => setCardExpiry(formattedExpiry(e.target.value))}
                                className="w-full border border-neutral-900 bg-black p-2.5 text-xs text-white placeholder-neutral-800 outline-none transition-all focus:border-neon-green font-mono"
                              />
                            </div>
                            <div>
                              <label className="block text-[10px] font-black uppercase text-neutral-400 mb-1">CVV Security</label>
                              <input
                                type="password"
                                maxLength={3}
                                placeholder="•••"
                                value={cardCvv}
                                onChange={(e) => setCardCvv(e.target.value.replace(/\D/g,''))}
                                className="w-full border border-neutral-900 bg-black p-2.5 text-xs text-white placeholder-neutral-800 outline-none transition-all focus:border-neon-green font-mono"
                              />
                            </div>
                          </div>
                        </div>
                      </div>
                    )}

                    {paymentMethod === 'cod' && (
                      <div className="text-center py-4 space-y-3">
                        <div className="mx-auto h-12 w-12 border border-dashed border-neon-green/30 bg-neon-green/5 text-neon-green flex items-center justify-center rounded-full-force">
                          💵
                        </div>
                        <div>
                          <p className="text-sm font-black text-white uppercase">
                            {orderType === 'delivery' ? 'CASH ON DELIVERY (COD)' : 'PAY AT COUNTER'}
                          </p>
                          <p className="text-xs text-neutral-400 mt-1">
                            {orderType === 'delivery' 
                              ? 'Pay with Cash or UPI upon receiving your steaming hot food!' 
                              : 'Pay when picking up your fresh masterclass order from our Pitampura outlet.'}
                          </p>
                        </div>
                      </div>
                    )}
                  </div>

                  {paymentError && (
                    <div className="flex items-center gap-2 p-3 bg-red-950/50 border border-red-900/50 text-red-400 text-xs font-bold">
                      <AlertCircle className="h-4 w-4" />
                      <span>{paymentError}</span>
                    </div>
                  )}

                  <button
                    onClick={handlePayAndComplete}
                    disabled={isProcessingPayment}
                    className="flex w-full items-center justify-center gap-3 bg-neon-green py-4 font-display font-black text-sm uppercase text-black hover:bg-white hover:shadow-[4px_4px_0px_#39FF14] transition-all disabled:opacity-50"
                  >
                    {isProcessingPayment ? (
                      <span className="animate-pulse">VERIFYING TRANSACTION SAFETY...</span>
                    ) : (
                      <>
                        <span>
                          {paymentMethod === 'cod' ? 'CONFIRM ORDER' : `PAY SECURELY ₹${cartTotal}`}
                        </span>
                        <Lock className="h-4 w-4 stroke-[3px]" />
                      </>
                    )}
                  </button>
                </div>
              )}

              {/* === STEP D: ORDER CONFIRMED RECEIPT & TRACKING === */}
              {step === 'confirmation' && currentOrder && (
                <div className="space-y-6">
                  {/* Confirmed Alert Card */}
                  <div className="border border-neon-green bg-neon-green/5 p-5 text-center space-y-3">
                    <div className="mx-auto h-12 w-12 bg-neon-green text-black flex items-center justify-center rounded-full-force">
                      <CheckCircle2 className="h-6 w-6 stroke-[3px]" />
                    </div>
                    <div>
                      <h3 className="font-display text-lg font-black uppercase text-neon-green">
                        {currentOrder.paymentMethod === 'cod' ? 'ORDER PLACED SUCCESSFULLY!' : 'TRANSACTION APPROVED!'}
                      </h3>
                      <p className="text-[11px] text-neutral-400 mt-1">
                        Your Order ID is <strong className="font-mono text-white text-xs">{currentOrder.orderId}</strong>
                      </p>
                    </div>
                  </div>

                  {/* Live Tracking Timeline */}
                  <div className="border border-neutral-900 p-4 bg-black/60 space-y-4">
                    <p className="text-xs font-bold text-neutral-500 uppercase tracking-wider">Live Status Tracking</p>
                    
                    <div className="space-y-4">
                      {/* Timeline Node 1 */}
                      <div className="flex gap-3">
                        <div className="flex flex-col items-center">
                          <CircleDot className="h-4 w-4 text-neon-green fill-neon-green" />
                          <div className="w-0.5 h-6 bg-neon-green" />
                        </div>
                        <div>
                          <p className="text-xs font-black text-white uppercase">Order Placed & Secured</p>
                          <p className="text-[10px] text-neutral-500">Just now • Prepared directly at Pitampura kitchen</p>
                        </div>
                      </div>

                      {/* Timeline Node 2 */}
                      <div className="flex gap-3">
                        <div className="flex flex-col items-center">
                          <CircleDot className="h-4 w-4 text-neon-green animate-pulse" />
                          <div className="w-0.5 h-6 bg-neutral-800" />
                        </div>
                        <div>
                          <p className="text-xs font-black text-neon-green uppercase animate-pulse">Wok Fired & Rolling</p>
                          <p className="text-[10px] text-neutral-400">Our chefs are preparing your fresh order</p>
                        </div>
                      </div>

                      {/* Timeline Node 3 */}
                      <div className="flex gap-3">
                        <div className="flex flex-col items-center">
                          <Clock className="h-4 w-4 text-neutral-700" />
                        </div>
                        <div>
                          <p className="text-xs font-black text-neutral-500 uppercase">
                            {currentOrder.orderType === 'delivery' ? 'Out For Fresh Delivery' : 'Ready for hot pick-up'}
                          </p>
                          <p className="text-[10px] text-neutral-600">ETA: ~25 minutes</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Order Invoice Details */}
                  <div className="border border-neutral-900 p-4 space-y-3 bg-black">
                    <p className="text-xs font-bold text-neutral-500 uppercase tracking-wider">Receipt Summary</p>
                    
                    <div className="divide-y divide-neutral-950">
                      {currentOrder.items.map((item, idx) => (
                        <div key={idx} className="py-2.5 text-xs flex justify-between">
                          <div>
                            <p className="font-bold text-white uppercase">{item.menuItem.name} x {item.quantity}</p>
                            <p className="text-[10px] text-neutral-500">
                              Spice: {item.customization.spiceLevel}
                              {item.customization.momoType ? ` | Type: ${item.customization.momoType}` : ''}
                            </p>
                          </div>
                          <span className="font-mono font-bold text-neutral-300">₹{item.menuItem.price * item.quantity}</span>
                        </div>
                      ))}
                    </div>

                    <div className="border-t border-neutral-900 pt-3 flex justify-between items-center text-sm">
                      <span className="font-black text-neutral-400 uppercase">
                        {currentOrder.paymentMethod === 'cod'
                          ? (currentOrder.orderType === 'delivery' ? 'Amount to pay (COD):' : 'Amount to pay at pickup:')
                          : 'Paid amount:'}
                      </span>
                      <span className="font-mono text-lg font-black text-neon-green font-bold">₹{currentOrder.total}</span>
                    </div>
                  </div>

                  {/* Dual Notification Options */}
                  <div className="space-y-2">
                    <a
                      href={generateWhatsAppLink(currentOrder)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex w-full items-center justify-center gap-3 bg-neon-green py-4 font-display font-black text-sm uppercase text-black hover:bg-white hover:shadow-[4px_4px_0px_#39FF14] transition-all"
                    >
                      <MessageSquare className="h-4 w-4 fill-black" />
                      <span>SHARE TRACKING TO KITCHEN WHATSAPP</span>
                    </a>
                    
                    <button
                      onClick={() => {
                        setStep('cart');
                        setIsCartOpen(false);
                      }}
                      className="flex w-full items-center justify-center border border-neutral-800 bg-zinc-950 py-3 text-xs font-bold hover:border-white transition-all"
                    >
                      Done & Close
                    </button>
                  </div>
                </div>
              )}

            </div>

            {/* 3. PERMANENT BACK BAR */}
            {step !== 'cart' && step !== 'confirmation' && (
              <div className="border-t border-neutral-900 bg-black px-6 py-4 flex items-center justify-between text-xs text-neutral-400 font-bold uppercase">
                <span>Secure direct checkout system</span>
                <span className="text-neon-green">Speedy Bite Direct</span>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
