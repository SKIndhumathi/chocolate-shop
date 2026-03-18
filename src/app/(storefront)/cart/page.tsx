"use client";

import { useCartStore } from "@/lib/cartStore";
import Link from "next/link";
import { Trash2, Minus, Plus, ShoppingBag, ArrowLeft } from "lucide-react";
import { useEffect, useState } from "react";

export default function CartPage() {
  const { items, updateQuantity, removeItem, getTotalPrice, getTotalItems } = useCartStore();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  if (items.length === 0) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center px-4 bg-brown-950 relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gold/5 rounded-full blur-[150px] pointer-events-none"></div>
        
        <div className="glass-dark p-16 rounded-sm shadow-2xl border border-gold/10 text-center max-w-lg w-full relative z-10 group">
          <div className="w-24 h-24 bg-brown-900 rounded-sm flex items-center justify-center mx-auto mb-10 border border-gold/10 shadow-inner group-hover:scale-110 transition-transform duration-500">
            <ShoppingBag className="w-10 h-10 text-gold/30" />
          </div>
          <h2 className="text-4xl font-serif text-cream-light mb-6 font-bold tracking-tight">The Selection is Clear</h2>
          <p className="text-brown-300 mb-12 font-light leading-relaxed italic">
            "It looks like you haven't added any artisanal delights to your collection yet."
          </p>
          <Link 
            href="/shop" 
            className="inline-block bg-gold-gradient text-brown-950 px-10 py-5 uppercase tracking-[0.4em] text-[10px] font-black transition-all w-full rounded-sm hover:shadow-[0_20px_50px_rgba(212,175,55,0.3)] shadow-2xl active:scale-95"
          >
            Explore the Atelier
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-brown-950 min-h-screen py-24 md:py-32 px-4 relative overflow-hidden">
      {/* Decorative background element */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-gold/5 rounded-full blur-[150px] -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>
      
      <div className="max-w-6xl mx-auto relative z-10">
        <div className="mb-16 space-y-4">
          <span className="text-gold tracking-[0.5em] uppercase text-[10px] font-black block mb-4">Your Selection</span>
          <h1 className="text-5xl md:text-7xl font-serif text-gold-gradient tracking-tighter font-bold drop-shadow-2xl flex items-center gap-6">
            <ShoppingBag className="w-10 h-10 text-gold/30" />
            The Bag
          </h1>
          <div className="w-20 h-1 bg-gold opacity-30"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          {/* Cart Items */}
          <div className="lg:col-span-8 space-y-6">
            {items.map((item) => (
              <div 
                key={item._id} 
                className="glass-dark p-8 rounded-sm shadow-2xl border border-gold/5 flex flex-col sm:flex-row gap-8 items-center group hover:border-gold/20 transition-all duration-500"
              >
                <div className="w-32 h-32 bg-brown-900 rounded-sm overflow-hidden flex-shrink-0 border border-gold/10 shadow-xl group-hover:scale-105 transition-transform duration-700">
                  {item.image ? (
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover grayscale-[0.2] group-hover:grayscale-0 transition-all" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-[10px] text-brown-600 font-black uppercase tracking-widest p-4 text-center">No Image Available</div>
                  )}
                </div>
                
                <div className="flex-grow w-full">
                  <div className="flex justify-between items-start mb-4">
                    <div className="space-y-1">
                       <Link href={`/shop/${item.slug}`} className="block group/link">
                         <h3 className="text-2xl font-serif text-cream-light group-hover/link:text-gold transition-colors font-bold tracking-tight">{item.name}</h3>
                       </Link>
                       <span className="text-[10px] text-gold/60 font-black uppercase tracking-[0.2em]">Artisanal Selection</span>
                    </div>
                    <p className="font-serif text-2xl text-gold-light font-bold tracking-tighter">${(item.price * item.quantity).toFixed(2)}</p>
                  </div>
                  
                  <div className="flex justify-between items-center mt-8 pt-6 border-t border-gold/5">
                    <div className="flex items-center bg-brown-950/50 border border-gold/10 rounded-sm overflow-hidden shadow-inner">
                      <button 
                        onClick={() => updateQuantity(item._id, item.quantity - 1)}
                        className="p-3 hover:bg-gold-gradient hover:text-brown-950 text-gold transition-all duration-300"
                        aria-label="Decrease quantity"
                      >
                        <Minus className="w-4 h-4" />
                      </button>
                      <span className="px-6 py-1 text-sm font-black text-cream-light min-w-12 text-center tracking-widest">
                        {item.quantity}
                      </span>
                      <button 
                        onClick={() => updateQuantity(item._id, item.quantity + 1)}
                        className="p-3 hover:bg-gold-gradient hover:text-brown-950 text-gold transition-all duration-300"
                        aria-label="Increase quantity"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>
                    
                    <button 
                      onClick={() => removeItem(item._id)}
                      className="text-brown-600 hover:text-red-500 transition-all duration-300 p-2 hover:bg-red-500/5 rounded-full"
                      title="Remove from selection"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
            
            <div className="pt-10">
              <Link href="/shop" className="group inline-flex items-center gap-4 text-gold hover:text-gold-light transition-all duration-500 font-black uppercase tracking-[0.4em] text-[10px]">
                <ArrowLeft className="w-4 h-4 group-hover:-translate-x-2 transition-transform" />
                Return to Atelier
              </Link>
            </div>
          </div>

          {/* Summary Card */}
          <div className="lg:col-span-4 lg:sticky lg:top-32">
            <div className="glass-dark p-10 rounded-sm shadow-[0_30px_100px_rgba(0,0,0,0.5)] border border-gold/10 relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-gold/5 rounded-full blur-3xl pointer-events-none"></div>
              
              <h2 className="text-2xl font-serif text-cream-light mb-10 border-b border-gold/10 pb-6 font-bold uppercase tracking-widest">Order Summary</h2>
              
              <div className="space-y-6 mb-12">
                <div className="flex justify-between text-xs uppercase tracking-[0.2em] font-bold text-brown-400">
                  <span>Total Items</span>
                  <span className="text-cream-light">{getTotalItems()}</span>
                </div>
                <div className="flex justify-between text-xs uppercase tracking-[0.2em] font-bold text-brown-400">
                  <span>Subtotal</span>
                  <span className="text-cream-light">${getTotalPrice().toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-xs uppercase tracking-[0.2em] font-bold text-brown-400">
                  <span>Logistics</span>
                  <span className="text-gold tracking-widest font-black italic">Complimentary</span>
                </div>
                <div className="border-t border-gold/10 pt-8 flex justify-between items-end">
                  <span className="text-xs uppercase tracking-[0.3em] font-black text-gold">Grand Total</span>
                  <span className="text-4xl font-serif text-gold-gradient font-bold tracking-tighter drop-shadow-lg">${getTotalPrice().toFixed(2)}</span>
                </div>
              </div>

              <button 
                className="w-full bg-gold-gradient hover:shadow-[0_20px_50px_rgba(212,175,55,0.3)] text-brown-950 py-5 font-black uppercase tracking-[0.3em] text-[10px] transition-all duration-700 active:scale-95 shadow-2xl relative overflow-hidden group/btn"
                onClick={() => alert("Checkout functionality is being prepared in the private vault.")}
              >
                <span className="relative z-10 transition-transform duration-500 group-hover/btn:tracking-[0.4em]">Finalize Acquisition</span>
                <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover/btn:translate-x-full transition-transform duration-1000"></div>
              </button>
              
              <div className="mt-10 pt-10 border-t border-gold/5 space-y-6 opacity-30 group-hover:opacity-60 transition-opacity">
                <p className="text-[8px] uppercase tracking-[0.3em] text-center text-brown-400 font-bold">Secure Global Payments</p>
                <div className="flex items-center justify-center gap-6 grayscale">
                   <img src="https://upload.wikimedia.org/wikipedia/commons/b/b5/PayPal.svg" alt="PayPal" className="h-3" />
                   <img src="https://upload.wikimedia.org/wikipedia/commons/5/5e/Visa_Inc._logo.svg" alt="Visa" className="h-3" />
                   <img src="https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg" alt="Mastercard" className="h-3" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
