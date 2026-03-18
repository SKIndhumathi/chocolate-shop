"use client";

import { useState } from "react";
import ProductCard, { ProductType } from "@/components/ProductCard";
import { Search } from "lucide-react";
import Link from "next/link";

interface ProductGridProps {
  products: ProductType[];
  categories: any[];
  activeCategory?: string;
}

export default function ProductGrid({ products, categories, activeCategory }: ProductGridProps) {
  const [searchTerm, setSearchTerm] = useState("");

  const displayedProducts = products.filter((p) => 
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    p.shortDescription?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="flex flex-col md:flex-row gap-12 mt-16 pb-32">
      {/* Sidebar Filters */}
      <aside className="w-full md:w-72 flex-shrink-0 space-y-10">
        {/* Search Box */}
        <div className="bg-brown-900/40 p-8 rounded-sm shadow-2xl border border-gold/10 backdrop-blur-sm">
          <h3 className="font-serif text-xl tracking-widest uppercase border-b border-gold/10 pb-5 mb-6 text-gold font-bold">Search</h3>
          <div className="relative">
            <input 
              type="text" 
              placeholder="Find a chocolate..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-4 bg-brown-950/50 border border-gold/10 rounded-sm focus:outline-none focus:border-gold text-cream-light transition-all text-xs tracking-widest font-light"
            />
            <Search className="absolute left-4 top-4 w-4 h-4 text-gold/40" />
          </div>
        </div>

        <div className="bg-brown-900/40 p-8 rounded-sm shadow-2xl border border-gold/10 backdrop-blur-sm sticky top-28">
          <h3 className="font-serif text-xl tracking-widest uppercase border-b border-gold/10 pb-5 mb-6 text-gold font-bold">Categories</h3>
          <ul className="space-y-4 text-sm">
            <li>
              <Link 
                href="/shop" 
                className={`block transition-all duration-300 uppercase tracking-[0.2em] text-[11px] ${!activeCategory ? 'text-gold font-black translate-x-2' : 'text-brown-300 hover:text-gold hover:translate-x-1'}`}
              >
                All Collections
              </Link>
            </li>
            {categories?.map((cat) => (
              <li key={cat._id}>
                <Link 
                  href={`/shop?category=${cat.name?.toLowerCase()}`}
                  className={`block transition-all duration-300 uppercase tracking-[0.2em] text-[11px] ${activeCategory === cat.name?.toLowerCase() ? 'text-gold font-black translate-x-2' : 'text-brown-300 hover:text-gold hover:translate-x-1'}`}
                >
                  {cat.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </aside>

      {/* Product Grid */}
      <main className="flex-grow">
        <div className="mb-10 flex justify-between items-center text-brown-400 text-[10px] uppercase tracking-[0.3em] font-bold px-2">
          <p>Displaying <span className="text-gold">{displayedProducts.length}</span> artisanal choice(s)</p>
        </div>
        
        {displayedProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {displayedProducts.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        ) : (
          <div className="glass-dark p-20 text-center border-dashed border border-gold/20 rounded-sm">
            <h3 className="font-serif text-3xl text-gold-light mb-4 tracking-tight">An elusive selection</h3>
            <p className="text-brown-400 font-light mb-8 max-w-sm mx-auto leading-relaxed">We couldn't find any chocolates matching your criteria. Perhaps a different blend?</p>
            <button 
              onClick={() => setSearchTerm("")}
              className="inline-block text-gold hover:text-white uppercase tracking-widest text-[11px] font-black border-b border-gold pb-1 transition-all"
            >
              Reset Search
            </button>
          </div>
        )}
      </main>
    </div>
  );
}
