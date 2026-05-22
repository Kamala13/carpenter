"use client";
import Link from 'next/link';
import { ShoppingCart, User, Search, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { useCart } from '@/context/CartContext';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { itemCount } = useCart();

  return (
    <nav className="bg-navy-deep text-white sticky top-0 z-50 shadow-2xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center">
            <Link href="/" className="text-2xl font-bold text-wood-light flex items-center gap-2">
              <span className="w-8 h-8 bg-wood-primary rounded flex items-center justify-center text-white text-lg">W</span>
              WoodConnect
            </Link>
          </div>

          <div className="hidden md:flex space-x-8 font-medium">
            <Link href="/" className="hover:text-wood-light transition">Home</Link>
            <Link href="/carpenters" className="hover:text-wood-light transition">Carpenters</Link>
            <Link href="/shop" className="hover:text-wood-light transition">Furniture Shop</Link>
            <Link href="/services" className="hover:text-wood-light transition">Services</Link>
          </div>

          <div className="hidden md:flex items-center space-x-6">
            <button className="hover:text-wood-light transition">
              <Search className="w-5 h-5" />
            </button>
            <Link href="/cart" className="relative group">
              <ShoppingCart className="w-5 h-5 group-hover:text-wood-light transition" />
              {itemCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-wood-primary text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center border border-navy-deep">
                  {itemCount}
                </span>
              )}
            </Link>
            <button className="bg-wood-primary px-5 py-2 rounded-md hover:bg-wood-dark transition flex items-center gap-2 font-semibold">
              <User className="w-4 h-4" /> Login
            </button>
          </div>

          <div className="md:hidden flex items-center space-x-4">
             <Link href="/cart" className="relative group">
              <ShoppingCart className="w-5 h-5 group-hover:text-wood-light transition" />
              {itemCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-wood-primary text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center border border-navy-deep">
                  {itemCount}
                </span>
              )}
            </Link>
            <button onClick={() => setIsOpen(!isOpen)} className="text-gray-300">
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-navy-light border-t border-navy-deep p-4 space-y-4">
          <Link href="/" className="block py-2 hover:text-wood-light">Home</Link>
          <Link href="/carpenters" className="block py-2 hover:text-wood-light">Carpenters</Link>
          <Link href="/shop" className="block py-2 hover:text-wood-light">Furniture Shop</Link>
          <Link href="/services" className="block py-2 hover:text-wood-light">Services</Link>
          <button className="w-full bg-wood-primary px-5 py-3 rounded-md hover:bg-wood-dark transition flex items-center justify-center gap-2 font-semibold">
            <User className="w-4 h-4" /> Login
          </button>
        </div>
      )}
    </nav>
  );
}
