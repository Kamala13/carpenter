"use client";
import { Product } from '@/lib/types';
import { useCart } from '@/context/CartContext';
import { ShoppingCart } from 'lucide-react';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useCart();

  return (
    <div className="group bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 flex flex-col">
      <div className="h-64 overflow-hidden relative">
        <img 
          src={product.image} 
          alt={product.title} 
          className="w-full h-full object-cover group-hover:scale-110 transition duration-500" 
        />
        <span className="absolute top-3 left-3 bg-navy-deep/80 text-white text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded">
          {product.category}
        </span>
      </div>
      <div className="p-5 flex-1 flex flex-col">
        <h3 className="text-lg font-bold text-navy-deep line-clamp-1">{product.title}</h3>
        <p className="text-gray-500 text-sm mt-1 line-clamp-2">{product.description}</p>
        <div className="mt-auto pt-4 flex items-center justify-between">
          <span className="text-wood-primary font-bold text-xl">${product.price}</span>
          <button 
            onClick={() => addToCart(product)}
            className="p-2 bg-navy-deep text-white rounded-lg hover:bg-wood-primary transition flex items-center gap-2"
          >
            <ShoppingCart className="w-4 h-4" />
            <span className="text-sm font-medium">Add</span>
          </button>
        </div>
      </div>
    </div>
  );
}
