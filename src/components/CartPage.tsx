import React from 'react';
import { motion } from 'motion/react';
import { Trash2, Plus, Minus, ArrowRight, ShoppingBag } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { Product, ListedProduct } from '../types';

interface CartPageProps {
  onCheckout: () => void;
  onContinueShopping: () => void;
}

export const CartPage: React.FC<CartPageProps> = ({ onCheckout, onContinueShopping }) => {
  const { cart: items, removeFromCart, updateCartQuantity: updateQuantity, totalCartPrice: totalPrice, clearCart } = useStore();

  if (items.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <div className="p-6 bg-slate-100 rounded-full mb-6">
          <ShoppingBag className="w-12 h-12 text-slate-400" />
        </div>
        <h2 className="text-2xl font-black text-slate-900 mb-2">Your cart is empty</h2>
        <p className="text-slate-500 mb-8 max-w-xs">Looks like you haven't added any items to your cart yet.</p>
        <button
          onClick={onContinueShopping}
          className="px-8 py-3 bg-slate-900 text-white rounded-xl font-bold text-sm uppercase tracking-widest hover:bg-black transition-all"
        >
          Start Shopping
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto py-12 px-4">
      <div className="flex items-end justify-between mb-10">
        <div>
          <h1 className="text-4xl font-black text-slate-900 tracking-tight italic">My Cart.</h1>
          <p className="text-slate-500 font-medium">You have {items.length} items in your bag.</p>
        </div>
        <button
          onClick={clearCart}
          className="text-xs font-bold text-red-500 uppercase tracking-widest hover:text-red-600 transition-all flex items-center gap-1.5"
        >
          <Trash2 className="w-3.5 h-3.5" />
          Clear Cart
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2 space-y-4">
          {items.map((item) => {
            const price = 'finalPrice' in item.product ? item.product.finalPrice : item.product.basePrice;
            return (
              <motion.div
                layout
                key={(item.product as Product).id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="bg-white border border-slate-200 rounded-2xl p-4 flex items-center gap-6 shadow-sm hover:shadow-md transition-all"
              >
                <div className="w-24 h-24 rounded-xl bg-slate-50 overflow-hidden flex-shrink-0 border border-slate-100">
                  <img
                    src={(item.product as Product).image}
                    alt={(item.product as Product).title}
                    className="w-full h-full object-cover"
                  />
                </div>
                
                <div className="flex-1 min-w-0">
                  <h3 className="font-bold text-slate-900 truncate">{(item.product as Product).title}</h3>
                  <p className="text-xs text-slate-400 font-medium mb-2">{(item.product as Product).category}</p>
                  <p className="text-lg font-black text-slate-900">₹{price.toLocaleString()}</p>
                </div>

                <div className="flex items-center gap-3 bg-slate-50 p-2 rounded-xl border border-slate-100">
                  <button
                    onClick={() => updateQuantity((item.product as Product).id, item.quantity - 1)}
                    className="p-1 hover:bg-white rounded-lg transition-all text-slate-400 hover:text-slate-900"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="w-8 text-center font-black text-sm">{item.quantity}</span>
                  <button
                    onClick={() => updateQuantity((item.product as Product).id, item.quantity + 1)}
                    className="p-1 hover:bg-white rounded-lg transition-all text-slate-400 hover:text-slate-900"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>

                <button
                  onClick={() => removeFromCart((item.product as Product).id)}
                  className="p-2 text-slate-300 hover:text-red-500 transition-all"
                >
                  <Trash2 className="w-5 h-5" />
                </button>
              </motion.div>
            );
          })}
        </div>

        <div className="lg:col-span-1">
          <div className="bg-slate-900 text-white rounded-3xl p-8 sticky top-8 shadow-xl shadow-slate-900/20">
            <h3 className="text-xl font-black mb-8 italic tracking-tight">Order Summary</h3>
            
            <div className="space-y-4 mb-10">
              <div className="flex justify-between text-slate-400 text-sm font-bold uppercase tracking-widest">
                <span>Subtotal</span>
                <span className="text-white">₹{totalPrice.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-slate-400 text-sm font-bold uppercase tracking-widest">
                <span>Shipping</span>
                <span className="text-green-400">FREE</span>
              </div>
              <div className="h-px bg-slate-800 my-6" />
              <div className="flex justify-between items-end">
                <span className="text-slate-400 text-[10px] font-black uppercase tracking-[0.2em]">Total Amount</span>
                <span className="text-3xl font-black italic">₹{totalPrice.toLocaleString()}</span>
              </div>
            </div>

            <button
              onClick={onCheckout}
              className="w-full py-4 bg-white text-slate-900 rounded-xl font-black text-xs uppercase tracking-[0.2em] hover:bg-amber-400 transition-all flex items-center justify-center gap-2 group"
            >
              Checkout Now
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
            <p className="text-[10px] text-slate-500 text-center mt-6 font-medium leading-relaxed">
              By proceeding, you agree to our Terms of Service and Privacy Policy. Secure payment guaranteed.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
