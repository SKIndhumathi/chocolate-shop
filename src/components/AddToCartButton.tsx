"use client";

import { ShoppingBag } from "lucide-react";
import { useCartStore } from "@/lib/cartStore";
import toast from "react-hot-toast";

export default function AddToCartButton({ product, disabled }: { product: any, disabled?: boolean }) {
  const addItem = useCartStore((state) => state.addItem);

  const handleAddToCart = () => {
    addItem(product);
    toast.success(`${product.name} added to your Indhu bag!`, {
      style: {
        background: '#452c1e',
        color: '#fdf6e3',
        border: '1px solid #d4af37',
      },
      iconTheme: {
        primary: '#d4af37',
        secondary: '#452c1e',
      },
    });
  };

  return (
    <button 
      onClick={handleAddToCart}
      disabled={disabled}
      className={`w-full py-5 px-10 uppercase tracking-[0.3em] text-[10px] font-black transition-all duration-700 flex items-center justify-center gap-4 shadow-2xl relative overflow-hidden group/btn
        ${!disabled 
          ? 'bg-gold-gradient text-brown-950 hover:shadow-[0_20px_50px_rgba(212,175,55,0.3)] hover:-translate-y-1 active:scale-95' 
          : 'bg-brown-900 text-brown-600 cursor-not-allowed opacity-50'
        }`}
    >
      <ShoppingBag className={`w-4 h-4 transition-transform duration-500 ${!disabled ? 'group-hover/btn:scale-110 group-hover/btn:rotate-12' : ''}`} /> 
      {!disabled ? 'Secure this Selection' : 'Currently Unavailable'}
      
      {/* Shine effect on hover */}
      {!disabled && (
        <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover/btn:translate-x-full transition-transform duration-1000"></div>
      )}
    </button>
  );
}
