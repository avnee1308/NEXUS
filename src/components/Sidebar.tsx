import React from 'react';
import { useStore } from '../context/StoreContext';
import { Filter, ChevronRight } from 'lucide-react';

interface SidebarProps {
  selectedCategory: string;
  onSelectCategory: (category: string) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ selectedCategory, onSelectCategory }) => {
  const { products } = useStore();
  const categories = ['All', ...new Set(products.map(p => p.category))];

  return (
    <aside className="w-64 flex-shrink-0 hidden md:block" id="sidebar">
      <div className="sticky top-20 bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm">
        <div className="p-4 border-b border-gray-100 bg-gray-50/50 flex items-center justify-between">
          <h2 className="font-semibold text-gray-900 flex items-center gap-2 text-sm">
            <Filter className="w-4 h-4" />
            Filters
          </h2>
          <button className="text-xs text-blue-600 font-medium hover:underline">Clear All</button>
        </div>

        <div className="p-2">
          <div className="px-3 py-2 text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">
            Categories
          </div>
          <nav className="space-y-1">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => onSelectCategory(category)}
                className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-sm transition-all group ${
                  selectedCategory === category
                    ? 'bg-blue-50 text-blue-700 font-medium'
                    : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
                }`}
              >
                {category}
                {selectedCategory === category && <ChevronRight className="w-4 h-4" />}
              </button>
            ))}
          </nav>
        </div>

        <div className="p-4 border-t border-gray-100 mt-2">
          <div className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-4">
            Price Range
          </div>
          <div className="space-y-3">
            <div className="flex gap-2 items-center">
              <input 
                type="number" 
                placeholder="Min" 
                className="w-full text-xs p-2 border border-gray-200 rounded-md focus:border-blue-500 focus:ring-0"
              />
              <span className="text-gray-300"></span>
              <input 
                type="number" 
                placeholder="Max" 
                className="w-full text-xs p-2 border border-gray-200 rounded-md focus:border-blue-500 focus:ring-0"
              />
            </div>
            <button className="w-full py-2 bg-gray-900 text-white text-xs font-bold rounded-lg hover:bg-black transition-colors">
              Apply Filter
            </button>
          </div>
        </div>
      </div>

      <div className="mt-4 p-4 rounded-xl border border-blue-100 bg-blue-50/50">
        <h3 className="text-sm font-semibold text-blue-900 mb-1">Become a Reseller</h3>
        <p className="text-xs text-blue-700 mb-3 leading-relaxed">
          Unlock exclusive wholesale pricing and powerful marketing tools for your business.
        </p>
        <button className="text-xs font-bold text-blue-600 flex items-center gap-1 hover:gap-2 transition-all">
          Learn More <ChevronRight className="w-3 h-3" />
        </button>
      </div>
    </aside>
  );
};