"use client";

import Link from "next/link";
import { Instagram, Facebook, Twitter, Mail, MapPin, Phone } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-brown-950 border-t border-gold/10 text-brown-100 py-20 font-sans relative overflow-hidden">
      {/* Decorative texture or glow */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-gold/5 rounded-full blur-[100px] -translate-y-1/2 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16">
          {/* Brand & Story */}
          <div className="col-span-1 md:col-span-2 space-y-8">
            <h2 className="text-4xl font-serif text-gold-gradient tracking-[0.4em] font-black uppercase">INDHU</h2>
            <p className="text-brown-300 font-light leading-relaxed max-w-xs text-sm italic">
              "keep calm and eat chocolate"
            </p>
            <p className="text-brown-200 leading-relaxed font-light text-sm">
              Packed with sweetness. We believe chocolate is more than just a treat—it's a way to express happiness, love, and care.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full border border-gold/20 flex items-center justify-center text-gold hover:bg-gold hover:text-brown-900 transition-all duration-500 shadow-lg"><Instagram className="w-5 h-5" /></a>
              <a href="#" className="w-10 h-10 rounded-full border border-gold/20 flex items-center justify-center text-gold hover:bg-gold hover:text-brown-900 transition-all duration-500 shadow-lg"><Facebook className="w-5 h-5" /></a>
              <a href="#" className="w-10 h-10 rounded-full border border-gold/20 flex items-center justify-center text-gold hover:bg-gold hover:text-brown-900 transition-all duration-500 shadow-lg"><Twitter className="w-5 h-5" /></a>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="font-serif text-sm text-gold mb-8 uppercase tracking-[0.3em] font-bold border-b border-gold/10 pb-3 inline-block">Explore</h4>
            <ul className="space-y-4 font-light text-sm">
              <li><Link href="/shop" className="hover:text-gold transition-colors block tracking-wide">Our Chocolates</Link></li>
              <li><Link href="/contact" className="hover:text-gold transition-colors block tracking-wide">Wholesale Inquiry</Link></li>
              <li><Link href="/shop?category=seasonal" className="hover:text-gold transition-colors block tracking-wide">Seasonal Collections</Link></li>
              <li><Link href="/cart" className="hover:text-gold transition-colors block tracking-wide">Shopping Bag</Link></li>
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h4 className="font-serif text-sm text-gold mb-8 uppercase tracking-[0.3em] font-bold border-b border-gold/10 pb-3 inline-block">Visit Us</h4>
            <ul className="space-y-6 font-light text-sm">
              <li className="flex items-start gap-4">
                <MapPin className="w-5 h-5 text-gold shrink-0 mt-0.5" />
                <span className="text-brown-200 uppercase text-[10px] tracking-[0.2em] leading-relaxed">
                  koyilangadu, pallipalayam,<br />Erode.
                </span>
              </li>
              <li className="flex items-center gap-4">
                <Phone className="w-5 h-5 text-gold shrink-0" />
                <span className="text-brown-200 tracking-wider">6383532448</span>
              </li>
              <li className="flex items-center gap-4">
                <Mail className="w-5 h-5 text-gold shrink-0" />
                <span className="text-brown-200 tracking-wider">indhumathisk396@gmail.com</span>
              </li>
            </ul>
          </div>

          {/* Newsletter Recap */}
          <div className="bg-brown-900/50 p-6 rounded-sm border border-gold/5 shadow-inner">
            <h4 className="font-serif text-sm text-gold mb-6 uppercase tracking-[0.3em] font-bold">The Insider</h4>
            <p className="text-brown-300 mb-6 font-light text-xs italic leading-relaxed">
              Subscribe for exclusive access to limited-edition truffles and private event invitations.
            </p>
            <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); alert("Welcome to the inner circle at Indhu!"); }}>
              <input 
                type="email" 
                placeholder="Email Address" 
                className="w-full bg-brown-950/50 border border-gold/10 px-4 py-3 text-white focus:outline-none focus:border-gold transition-all rounded-sm text-xs placeholder:text-brown-500 font-light"
                required
              />
              <button type="submit" className="w-full bg-gold-gradient text-brown-950 py-3 uppercase tracking-[0.2em] text-[10px] font-black transition-all shadow-xl hover:scale-[1.02] active:scale-95 rounded-sm">
                Join the Circle
              </button>
            </form>
          </div>
        </div>
        
        <div className="mt-20 pt-8 border-t border-gold/5 flex flex-col md:flex-row justify-between items-center gap-6 text-[10px] text-brown-500 uppercase tracking-[0.3em] font-medium">
          <p>&copy; {new Date().getFullYear()} Indhu Choco Heaven. Crafted with passion.</p>
          <div className="flex gap-10">
            <Link href="#" className="hover:text-gold transition-colors">Privacy</Link>
            <Link href="#" className="hover:text-gold transition-colors">Terms</Link>
            <Link href="/studio" className="text-gold/40 hover:text-gold transition-all border border-gold/20 px-4 py-1.5 rounded-full hover:bg-gold/5">Admin</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
