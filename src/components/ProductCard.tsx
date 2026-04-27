import React from 'react';
import { Star, TrendingUp, ShoppingCart } from 'lucide-react';
import { motion } from 'motion/react';
import { Product } from '../types';
import { useStore } from '../context/StoreContext';

interface ProductCardProps {
  product: Product;
  onBuyClick: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onBuyClick }) => {
  const { addToCart } = useStore();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -4 }}
      className="bg-white border border-slate-200 rounded-lg overflow-hidden group shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col"
      id={`product-${product.id}`}
    >
      {/* Image Section */}
      <div className="relative aspect-[4/3] overflow-hidden bg-slate-50 border-b border-slate-100">
        <img
          src={product.image}
          alt={product.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
          referrerPolicy="no-referrer"
        />
        <div className="absolute top-3 left-3 flex flex-col gap-1.5">
          {product.rating >= 4.7 && (
            <span className="bg-amber-500 text-slate-900 text-[10px] font-bold px-2 py-1 rounded-sm uppercase tracking-wider flex items-center gap-1">
              <TrendingUp className="w-3 h-3" /> Best Seller
            </span>
          )}
          <span className="bg-slate-900/80 backdrop-blur-sm text-white text-[10px] font-bold px-2 py-1 rounded-sm uppercase tracking-wider">
            {product.category}
          </span>
        </div>
      </div>

      {/* Content Section */}
      <div className="p-5 flex flex-col flex-1">
        <div className="mb-2">
          <h3 className="font-bold text-slate-900 line-clamp-2 text-sm leading-tight group-hover:text-blue-600 transition-colors h-10">
            {product.title}
          </h3>
          <div className="flex items-center gap-1 mt-1.5">
            <div className="flex items-center gap-1 bg-green-600 px-1.5 py-0.5 rounded text-white font-bold text-[10px]">
              {product.rating}
              <Star className="w-2.5 h-2.5 fill-current" />
            </div>
            <span className="text-[10px] font-medium text-slate-400">({product.reviews.toLocaleString()} ratings)</span>
          </div>
        </div>

        <p className="text-slate-500 text-xs line-clamp-2 mb-6 h-8 leading-relaxed">
          {product.description}
        </p>

        <div className="mt-auto pt-4 border-t border-slate-100">
          <div className="flex items-end justify-between mb-5">
            <div>
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-1">Price</span>
              <div className="flex items-center gap-1 text-2xl font-black text-slate-900">
                <span className="text-sm font-medium self-start mt-1">₹</span>
                <span>{'finalPrice' in product ? (product as any).finalPrice.toLocaleString() : product.basePrice.toLocaleString()}</span>
              </div>
            </div>
          </div>

          <div className="flex gap-2">
            <motion.button
              whileTap={{ scale: 0.98 }}
              onClick={() => addToCart(product)}
              className="flex-1 bg-slate-100 hover:bg-slate-200 text-slate-900 py-3 rounded-md text-[10px] font-black uppercase tracking-widest flex items-center justify-center gap-2 transition-all"
            >
              <ShoppingCart className="w-3 h-3" />
              Add
            </motion.button>
            <motion.button
              whileTap={{ scale: 0.98 }}
              onClick={() => onBuyClick(product)}
              className="flex-[2] bg-slate-900 hover:bg-black text-white py-3 rounded-md text-[10px] font-black uppercase tracking-widest flex items-center justify-center gap-2 transition-all shadow-lg shadow-slate-900/10"
            >
              Buy Now
            </motion.button>
          </div>
        </div>
      </div>
    </motion.div>
  );
};
