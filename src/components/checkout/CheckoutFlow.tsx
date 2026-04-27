import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Product, ShippingAddress, PaymentMethod, CartItem } from '../../types';
import { ShoppingCart, MapPin, CreditCard, CheckCircle2, ChevronLeft, ArrowRight, Loader2, ShieldCheck } from 'lucide-react';
import { useStore } from '../../context/StoreContext';

interface Props {
  items: CartItem[];
  onBack: () => void;
  onSuccess: (orderId: string) => void;
}

type Step = 'cart' | 'address' | 'payment' | 'processing';

export const CheckoutFlow: React.FC<Props> = ({ items, onBack, onSuccess }) => {
  const { placeBuyerOrder, clearCart } = useStore();
  const [step, setStep] = useState<Step>('cart');
  const [address, setAddress] = useState<ShippingAddress>({
    fullName: '', phone: '', address: '', city: '', state: '', pincode: ''
  });
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('UPI');
  const [error, setError] = useState<string | null>(null);

  const totalPrice = items.reduce((acc, item) => {
    const price = 'finalPrice' in item.product ? (item.product as any).finalPrice : item.product.basePrice;
    return acc + price * item.quantity;
  }, 0);

  const steps = [
    { id: 'cart', label: 'Cart', icon: ShoppingCart },
    { id: 'address', label: 'Address', icon: MapPin },
    { id: 'payment', label: 'Payment', icon: CreditCard },
  ];

  const handlePlaceOrder = async () => {
    setStep('processing');
    setError(null);
    try {
      const orderId = await placeBuyerOrder({
        items,
        totalAmount: totalPrice,
        shippingAddress: address,
        paymentMethod: paymentMethod
      });
      clearCart();
      onSuccess(orderId);
    } catch (err: any) {
      setError(err.message);
      setStep('payment');
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 py-12 px-4 md:px-8">
      <div className="max-w-5xl mx-auto">
        <button onClick={onBack} className="flex items-center gap-2 text-slate-500 font-bold text-xs uppercase tracking-widest mb-8 hover:text-slate-900 transition-colors">
          <ChevronLeft className="w-4 h-4" /> Back to Store
        </button>

        {/* Step Indicator */}
        <div className="flex items-center justify-center gap-4 md:gap-12 mb-12">
          {steps.map((s, i) => {
            const isActive = step === s.id;
            const isDone = steps.findIndex(x => x.id === step) > i;
            return (
              <div key={s.id} className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-2xl flex items-center justify-center transition-all ${isActive ? 'bg-slate-900 text-white shadow-xl shadow-slate-900/20' : isDone ? 'bg-green-500 text-white' : 'bg-white text-slate-400 border border-slate-200'}`}>
                  {isDone ? <CheckCircle2 className="w-5 h-5" /> : <s.icon className="w-4 h-4" />}
                </div>
                <span className={`text-[10px] font-black uppercase tracking-widest hidden md:block ${isActive ? 'text-slate-900' : 'text-slate-400'}`}>{s.label}</span>
                {i < steps.length - 1 && <div className="w-8 md:w-16 h-px bg-slate-200 mr-[-1rem] md:mr-0" />}
              </div>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <AnimatePresence mode="wait">
              {step === 'cart' && (
                <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }} className="bg-white rounded-[40px] p-8 md:p-12 border border-slate-100 shadow-sm">
                  <h2 className="text-2xl font-black text-slate-900 mb-8 italic">Review Order.</h2>
                  <div className="space-y-4 mb-8">
                    {items.map((item) => {
                      const price = 'finalPrice' in item.product ? (item.product as any).finalPrice : item.product.basePrice;
                      return (
                        <div key={item.id} className="flex items-center gap-6 p-4 bg-slate-50 rounded-3xl border border-slate-200/50">
                          <img src={item.product.image} className="w-16 h-16 rounded-xl object-cover border border-slate-200" />
                          <div className="flex-1">
                            <h3 className="text-sm font-black text-slate-950 mb-0.5">{item.product.title}</h3>
                            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Qty: {item.quantity}</p>
                          </div>
                          <div className="text-right">
                            <span className="text-sm font-black text-slate-900 italic">₹{(price * item.quantity).toLocaleString()}</span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                  <button onClick={() => setStep('address')} className="w-full py-5 bg-slate-950 text-white rounded-[30px] font-black text-xs uppercase tracking-widest shadow-2xl shadow-slate-950/20 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2">
                    Continue to Address <ArrowRight className="w-4 h-4" />
                  </button>
                </motion.div>
              )}

              {step === 'address' && (
                <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }} className="bg-white rounded-[40px] p-8 md:p-12 border border-slate-100 shadow-sm">
                  <h2 className="text-2xl font-black text-slate-900 mb-8 italic">Shipping Address.</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="col-span-full">
                      <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3">Full Name</label>
                      <input value={address.fullName} onChange={e => setAddress({...address, fullName: e.target.value})} className="w-full px-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl text-sm font-bold outline-none focus:border-slate-900 focus:ring-4 focus:ring-slate-900/5 transition-all" placeholder="John Doe" />
                    </div>
                    <div>
                      <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3">Phone Number</label>
                      <input value={address.phone} onChange={e => setAddress({...address, phone: e.target.value})} className="w-full px-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl text-sm font-bold outline-none focus:border-slate-900 transition-all" placeholder="+91 XXXXX XXXXX" />
                    </div>
                    <div className="col-span-full">
                      <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3">Stress Address</label>
                      <textarea value={address.address} onChange={e => setAddress({...address, address: e.target.value})} className="w-full px-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl text-sm font-bold outline-none focus:border-slate-900 transition-all h-24" placeholder="Flat, House no, Building, Company, Apartment" />
                    </div>
                    <div>
                      <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3">City</label>
                      <input value={address.city} onChange={e => setAddress({...address, city: e.target.value})} className="w-full px-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl text-sm font-bold outline-none focus:border-slate-900 transition-all" />
                    </div>
                    <div>
                      <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3">Pincode</label>
                      <input value={address.pincode} onChange={e => setAddress({...address, pincode: e.target.value})} className="w-full px-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl text-sm font-bold outline-none focus:border-slate-900 transition-all" />
                    </div>
                  </div>
                  <button onClick={() => setStep('payment')} className="w-full mt-10 py-5 bg-slate-950 text-white rounded-[30px] font-black text-xs uppercase tracking-widest shadow-2xl shadow-slate-950/20 hover:scale-[1.02] transition-all flex items-center justify-center gap-2">
                    Payment Selection <ArrowRight className="w-4 h-4" />
                  </button>
                </motion.div>
              )}

              {step === 'payment' && (
                <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }} className="bg-white rounded-[40px] p-8 md:p-12 border border-slate-100 shadow-sm">
                  <h2 className="text-2xl font-black text-slate-900 mb-8 italic">Choose Payment.</h2>
                  {error && <div className="mb-6 p-4 bg-red-50 border border-red-100 rounded-2xl text-red-600 text-xs font-bold">{error}</div>}
                  <div className="space-y-4">
                    {['UPI', 'Card', 'COD'].map(m => (
                      <button key={m} onClick={() => setPaymentMethod(m as PaymentMethod)} className={`w-full flex items-center justify-between p-6 rounded-3xl border-2 transition-all ${paymentMethod === m ? 'border-slate-950 bg-slate-50 shadow-lg' : 'border-slate-100 hover:border-slate-200'}`}>
                        <div className="flex items-center gap-4">
                          <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${paymentMethod === m ? 'border-slate-950' : 'border-slate-200'}`}>
                            {paymentMethod === m && <div className="w-3 h-3 bg-slate-950 rounded-full" />}
                          </div>
                          <span className="text-sm font-black uppercase tracking-widest text-slate-900">{m === 'COD' ? 'Cash on Delivery' : m}</span>
                        </div>
                        {m === 'Card' && <div className="flex gap-2"><CreditCard className="w-5 h-5 text-slate-400" /></div>}
                      </button>
                    ))}
                  </div>

                  {paymentMethod === 'Card' && (
                    <div className="mt-8 p-6 bg-slate-50 rounded-3xl border border-slate-100 space-y-4">
                       <div>
                         <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Card Number</label>
                         <input className="w-full bg-white border border-slate-200 px-4 py-2 rounded-xl text-sm font-bold" placeholder="XXXX XXXX XXXX XXXX" />
                       </div>
                    </div>
                  )}

                  <button onClick={handlePlaceOrder} className="w-full mt-10 py-5 bg-blue-600 text-white rounded-[30px] font-black text-xs uppercase tracking-widest shadow-2xl shadow-blue-500/20 hover:scale-[1.02] transition-all flex items-center justify-center gap-2">
                    Complete Purchase <ShieldCheck className="w-4 h-4" />
                  </button>
                </motion.div>
              )}

              {step === 'processing' && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="bg-white rounded-[40px] p-20 border border-slate-100 shadow-sm text-center">
                  <Loader2 className="w-20 h-20 text-blue-600 animate-spin mx-auto mb-8" />
                  <h2 className="text-3xl font-black text-slate-900 mb-4 italic">Securing Your Hub Account...</h2>
                  <p className="text-slate-500 font-medium max-w-xs mx-auto">Please do not refresh. We are processing your request via the bank gateway.</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Sticky Summary */}
          <div className="lg:col-span-1">
            <div className="sticky top-12 bg-slate-900 text-white rounded-[40px] p-8 shadow-2xl">
              <h3 className="text-lg font-black italic mb-8 border-b border-white/10 pb-4">Order Summary.</h3>
              <div className="space-y-6">
                <div className="space-y-4 max-h-48 overflow-y-auto pr-2 custom-scrollbar">
                  {items.map(item => {
                    const price = 'finalPrice' in item.product ? (item.product as any).finalPrice : item.product.basePrice;
                    return (
                      <div key={item.id} className="flex justify-between items-start gap-4">
                        <div className="flex-1 min-w-0">
                          <p className="text-[10px] font-bold text-white/50 uppercase tracking-widest mb-0.5 truncate">{item.product.title}</p>
                          <p className="text-[10px] font-black text-amber-500">x{item.quantity}</p>
                        </div>
                        <span className="text-xs font-black italic">₹{(price * item.quantity).toLocaleString()}</span>
                      </div>
                    );
                  })}
                </div>
                <div className="space-y-3 pt-6 border-t border-white/5">
                  <div className="flex justify-between text-xs font-bold text-white/50">
                    <span>Subtotal</span>
                    <span>₹{totalPrice.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-xs font-bold text-white/50">
                    <span>Shipping</span>
                    <span className="text-green-400">FREE</span>
                  </div>
                  <div className="flex justify-between items-center bg-white/5 p-4 rounded-2xl mt-6">
                    <span className="text-[10px] font-black uppercase tracking-[0.2em] text-white/40">Total</span>
                    <span className="text-2xl font-black text-amber-500 italic">₹{totalPrice.toLocaleString()}</span>
                  </div>
                </div>
              </div>
              <div className="mt-8 flex items-center gap-3 text-[10px] font-black uppercase tracking-[0.1em] text-white/30">
                 <ShieldCheck className="w-4 h-4 text-green-500" /> Secure SSL Encryption Active
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
