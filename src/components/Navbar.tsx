"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, ShoppingBag } from "lucide-react";
import { useCartStore } from "@/lib/cartStore";

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [cartAnimated, setCartAnimated] = useState(false);
  
  const cartItemsCount = useCartStore((state) => state.getTotalItems());

  useEffect(() => {
    setMounted(true);
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (mounted) {
      setCartAnimated(true);
      const timer = setTimeout(() => setCartAnimated(false), 500);
      return () => clearTimeout(timer);
    }
  }, [cartItemsCount, mounted]);

  return (
    <nav 
      className={`fixed w-full z-50 transition-all duration-500 ${
        scrolled ? "glass-dark py-4 shadow-2xl border-b border-gold/10" : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <Link href="/" className="flex-shrink-0">
              <span className="text-3xl font-serif text-gold-gradient tracking-[0.3em] font-bold uppercase transition-transform hover:scale-105 inline-block">INDHU</span>
            </Link>
          </div>
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-10">
              <Link href="/shop" className="text-cream-light hover:text-gold transition-all duration-300 text-sm font-medium uppercase tracking-[0.2em]">Shop</Link>
              <Link href="/about" className="text-cream-light hover:text-gold transition-all duration-300 text-sm font-medium uppercase tracking-[0.2em]">Our Story</Link>
              <Link href="/contact" className="text-cream-light hover:text-gold transition-all duration-300 text-sm font-medium uppercase tracking-[0.2em]">Contact</Link>
            </div>
          </div>
          <div className="flex items-center gap-6">
            <Link 
              href="/cart" 
              className="relative p-2 text-cream-light hover:text-gold transition-all duration-300 group"
            >
              <ShoppingBag className={`w-6 h-6 transition-transform group-hover:scale-110 ${cartAnimated ? 'animate-bounce' : ''}`} />
              {mounted && cartItemsCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-gold text-brown-900 text-[10px] font-bold h-5 w-5 rounded-full flex items-center justify-center border-2 border-brown-900 shadow-lg">
                  {cartItemsCount}
                </span>
              )}
            </Link>
            <div className="md:hidden">
              <button 
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="text-gold hover:text-gold-light transition-colors"
                aria-label="Toggle Menu"
              >
                {isMenuOpen ? <X className="w-8 h-8" /> : <Menu className="w-8 h-8" />}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden glass-dark border-b border-gold/10 animate-fade-in shadow-2xl">
          <div className="px-4 pt-4 pb-10 space-y-4 text-center">
            <Link href="/shop" className="text-cream-light hover:text-gold block py-3 text-lg font-serif tracking-widest border-b border-gold/5" onClick={() => setIsMenuOpen(false)}>Shop</Link>
            <Link href="/contact" className="text-cream-light hover:text-gold block py-3 text-lg font-serif tracking-widest border-b border-gold/5" onClick={() => setIsMenuOpen(false)}>Contact</Link>
            <Link 
              href="/cart"
              onClick={() => setIsMenuOpen(false)}
              className="flex items-center justify-center gap-3 py-4 text-gold hover:text-gold-light uppercase tracking-[0.2em] text-sm font-bold w-full bg-brown-900/50 rounded-sm mt-4 border border-gold/20"
            >
              <ShoppingBag className="w-5 h-5" /> Shopping Bag ({mounted ? cartItemsCount : 0})
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
