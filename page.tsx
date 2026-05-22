"use client";
import { PRODUCTS } from '@/lib/data';
import ProductCard from '@/components/ProductCard';
import { Search, Filter } from 'lucide-react';
import { useState } from 'react';

export default function Shop() {
  const [category, setCategory] = useState('All');
  const categories = ['All', 'Tables', 'Storage', 'Chairs', 'Bedroom'];

  const filteredProducts = category === 'All' 
    ? PRODUCTS 
    : PRODUCTS.filter(p => p.category === category);

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <div className="bg-navy-deep py-16 text-white text-center">
        <h1 className="text-4xl font-bold">Furniture Shop</h1>
        <p className="text-gray-400 mt-4">Quality pieces handcrafted with passion</p>
      </div>

      <div className="max-w-7xl mx-auto px-4 mt-8">
        <div className="flex flex-col md:flex-row gap-4 items-center justify-between mb-12">
          <div className="relative w-full md:w-96">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input 
              type="text" 
              placeholder="Search furniture..." 
              className="w-full pl-11 pr-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-wood-primary outline-none"
            />
          </div>

          <div className="flex items-center gap-2 overflow-x-auto pb-2 w-full md:w-auto">
            <Filter className="w-5 h-5 text-gray-500 mr-2 shrink-0" />
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                className={`px-6 py-2 rounded-full whitespace-nowrap text-sm font-semibold transition ${
                  category === cat 
                  ? 'bg-wood-primary text-white' 
                  : 'bg-white text-gray-600 hover:bg-gray-100'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
          {filteredProducts.length === 0 && (
            <div className="col-span-full text-center py-20 bg-white rounded-2xl">
              <p className="text-gray-500">No products found in this category.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
