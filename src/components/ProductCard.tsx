"use client";

import Link from "next/link";
import { ShoppingCart } from "lucide-react";
import { useCartStore } from "@/lib/cartStore";
import toast from "react-hot-toast";

export interface ProductType {
  _id: string;
  name: string;
  slug: { current: string };
  price: number;
  image: string | null;
  category?: { name: string };
  shortDescription?: string;
  inStock?: boolean;
  featured?: boolean;
}

export default function ProductCard({ product }: { product: ProductType }) {
  const imageUrl = product.image;
  const addItem = useCartStore((state) => state.addItem);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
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
    <div className="group bg-[#2b1408] rounded-sm overflow-hidden shadow-2xl hover:shadow-[0_0_30px_rgba(212,175,55,0.15)] transition-all duration-500 border border-gold/5 flex flex-col h-full relative">
      {/* Premium Badge if featured (optional logic) */}
      {product.featured && (
        <div className="absolute top-4 left-4 z-20 bg-gold-gradient text-brown-950 text-[10px] font-black px-3 py-1 uppercase tracking-widest rounded-full shadow-lg">
          Featured
        </div>
      )}

      <Link href={`/shop/${product.slug.current}`} className="relative block h-72 overflow-hidden bg-brown-900/50">
        {imageUrl ? (
          <img
            src={imageUrl}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000 grayscale-[0.2] group-hover:grayscale-0"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-brown-600 font-serif border-dashed border border-brown-800 m-4">
            No Image
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-brown-950/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
      </Link>
      
      <div className="p-8 flex flex-col flex-grow">
        {product.category && (
          <span className="text-[10px] font-black text-gold uppercase tracking-[0.3em] mb-3 drop-shadow-sm">
            {product.category.name}
          </span>
        )}
        <Link href={`/shop/${product.slug.current}`} className="block mb-6 group-hover:translate-x-1 transition-transform duration-300">
          <h3 className="font-serif text-2xl text-cream-light line-clamp-2 leading-tight tracking-tight group-hover:text-gold transition-colors">{product.name}</h3>
        </Link>
        <div className="mt-auto flex items-center justify-between pt-6 border-t border-gold/5">
          <span className="font-serif font-bold text-xl text-gold-light tracking-wide">${product.price.toFixed(2)}</span>
          <button
            onClick={handleAddToCart}
            className="bg-transparent hover:bg-gold-gradient text-gold hover:text-brown-950 border border-gold/30 hover:border-gold px-5 py-2.5 transition-all duration-500 flex items-center gap-2 uppercase tracking-[0.2em] text-[10px] font-black shadow-lg"
            aria-label={`Add ${product.name} to cart`}
          >
            <ShoppingCart className="w-3.5 h-3.5" /> Add Bag
          </button>
        </div>
      </div>
    </div>
  );
}
