import Link from "next/link";
import { Instagram, Facebook, Twitter } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-brown-900 border-t border-brown-700 text-brown-100 py-12 md:py-16 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 hover:text-white gap-8 md:gap-12">
        {/* Brand */}
        <div>
          <h3 className="font-serif text-2xl text-gold-light mb-4">AURA</h3>
          <p className="text-brown-200 leading-relaxed max-w-sm">
            Crafting the finest artisanal chocolates since 2010. Experience the rich, indulgent taste of premium cocoa.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="font-serif text-lg text-gold mb-4 uppercase tracking-widest">Quick Links</h4>
          <ul className="space-y-2">
            <li><Link href="/shop" className="hover:text-gold transition-colors">Our Chocolates</Link></li>
            <li><Link href="/about" className="hover:text-gold transition-colors">Our Story</Link></li>
            <li><Link href="/contact" className="hover:text-gold transition-colors">Contact Us</Link></li>
            <li><Link href="/studio" className="hover:text-gold transition-colors">Admin Login</Link></li>
          </ul>
        </div>

        {/* Social & Contact */}
        <div>
          <h4 className="font-serif text-lg text-gold mb-4 uppercase tracking-widest">Connect With Us</h4>
          <div className="flex gap-4 mb-6">
            <a href="#" className="hover:text-gold transition-transform hover:scale-110"><Instagram className="w-5 h-5" /></a>
            <a href="#" className="hover:text-gold transition-transform hover:scale-110"><Facebook className="w-5 h-5" /></a>
            <a href="#" className="hover:text-gold transition-transform hover:scale-110"><Twitter className="w-5 h-5" /></a>
          </div>
          <p className="text-sm text-brown-300">Email: hello@aurachocolates.com</p>
          <p className="text-sm text-brown-300">Phone: +1 (555) 123-4567</p>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 pt-8 border-t border-brown-800 text-center text-sm text-brown-400">
        <p>&copy; {new Date().getFullYear()} Aura Chocolates. All rights reserved.</p>
      </div>
    </footer>
  );
}
