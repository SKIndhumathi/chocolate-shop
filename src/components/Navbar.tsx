"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X, ShoppingBag } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const links = [
    { name: "Home", href: "/" },
    { name: "Shop", href: "/shop" },
    { name: "About", href: "/about" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <nav className="bg-brown text-cream-light sticky top-0 z-50 shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          {/* Logo */}
          <Link href="/" className="font-serif text-2xl font-bold tracking-wider text-gold-light">
            AURA
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-8 items-center">
            {links.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="hover:text-gold transition-colors duration-300 font-medium tracking-wide uppercase text-sm"
              >
                {link.name}
              </Link>
            ))}
            <button className="relative p-2 hover:text-gold transition-colors" aria-label="Cart">
              <ShoppingBag className="w-6 h-6" />
              <span className="absolute top-0 right-0 bg-gold-dark text-white text-xs rounded-full w-4 h-4 flex items-center justify-center">
                0
              </span>
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-cream-light hover:text-gold"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-brown-800 pb-4 px-4 space-y-2">
          {links.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="block py-2 text-cream hover:text-gold uppercase tracking-widest text-sm"
            >
              {link.name}
            </Link>
          ))}
          <button className="flex items-center gap-2 py-2 text-cream hover:text-gold uppercase tracking-widest text-sm w-full text-left">
            <ShoppingBag className="w-5 h-5" /> Cart (0)
          </button>
        </div>
      )}
    </nav>
  );
}
