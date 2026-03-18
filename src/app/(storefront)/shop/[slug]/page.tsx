
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronRight, ShoppingBag, Truck, ShieldCheck } from "lucide-react";

import { getProductBySlug } from "@/lib/notion";

export const revalidate = 60;

export default async function ProductDetailsPage(
  props: { params: Promise<{ slug: string }> }
) {
  const params = await props.params;
  let product = null;
  
  try {
    product = await getProductBySlug(params.slug);
  } catch (e) {
    console.error("Notion fetch failed:", e);
  }

  if (!product) {
    notFound();
  }

  const imageUrl = product.image;

  return (
    <div className="bg-white min-h-screen">
      {/* Breadcrumb */}
      <div className="bg-brown-50 py-4 px-4 border-b border-brown-100">
        <div className="max-w-7xl mx-auto flex items-center text-sm text-brown-500 font-medium">
          <Link href="/" className="hover:text-gold transition-colors">Home</Link>
          <ChevronRight className="w-4 h-4 mx-2" />
          <Link href="/shop" className="hover:text-gold transition-colors">Shop</Link>
          {product.category && (
            <>
              <ChevronRight className="w-4 h-4 mx-2" />
              <Link href={`/shop?category=${product.category.name.toLowerCase()}`} className="hover:text-gold transition-colors">
                {product.category.name}
              </Link>
            </>
          )}
          <ChevronRight className="w-4 h-4 mx-2" />
          <span className="text-brown-900">{product.name}</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex flex-col md:flex-row gap-12 lg:gap-20">
          {/* Product Image */}
          <div className="w-full md:w-1/2">
            <div className="relative aspect-square md:aspect-[4/5] bg-brown-50 rounded-sm overflow-hidden border border-brown-100 shadow-sm group">
              {imageUrl ? (
                <img
                  src={imageUrl}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 absolute inset-0"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-brown-300 font-serif text-xl border border-dashed border-brown-200 m-4">
                  No Image Available
                </div>
              )}
            </div>
          </div>

          {/* Product Info */}
          <div className="w-full md:w-1/2 flex flex-col justify-center">
            {product.category && (
               <span className="text-gold-dark uppercase tracking-widest text-sm font-semibold mb-3">
                 {product.category.name}
               </span>
            )}
            <h1 className="text-4xl md:text-5xl font-serif text-brown-900 mb-4 leading-tight">{product.name}</h1>
            
            <div className="text-2xl font-serif text-brown-800 mb-6 flex items-center gap-4">
               ${product.price ? product.price.toFixed(2) : "0.00"}
               {product.inStock ? (
                  <span className="text-sm px-3 py-1 bg-green-50 text-green-700 border border-green-200 rounded-sm font-sans tracking-wide">In Stock</span>
               ) : (
                  <span className="text-sm px-3 py-1 bg-red-50 text-red-700 border border-red-200 rounded-sm font-sans tracking-wide">Out of Stock</span>
               )}
            </div>

            <div className="text-brown-600 font-light text-lg mb-8 leading-relaxed">
              {product.shortDescription}
            </div>

            <div className="mb-10">
              <button 
                disabled={!product.inStock}
                className={`w-full py-4 px-8 uppercase tracking-widest text-sm font-semibold transition-all duration-300 flex items-center justify-center gap-3 shadow-md
                  ${product.inStock 
                    ? 'bg-brown hover:bg-brown-900 text-white hover:shadow-lg' 
                    : 'bg-brown-200 text-brown-400 cursor-not-allowed'
                  }`}
              >
                <ShoppingBag className="w-5 h-5" /> 
                {product.inStock ? 'Add to Cart' : 'Sold Out'}
              </button>
            </div>

            {/* Value Props */}
            <div className="grid grid-cols-2 gap-4 mb-10 border-t border-b border-brown-100 py-6">
               <div className="flex items-start gap-3">
                  <Truck className="w-5 h-5 text-gold shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-sm font-semibold text-brown-900">Express Delivery</h4>
                    <p className="text-xs text-brown-500">Free over $75</p>
                  </div>
               </div>
               <div className="flex items-start gap-3">
                  <ShieldCheck className="w-5 h-5 text-gold shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-sm font-semibold text-brown-900">Premium Quality</h4>
                    <p className="text-xs text-brown-500">Ethically sourced</p>
                  </div>
               </div>
            </div>

            {/* Full Description */}
            {product.fullDescription && (
              <div className="prose prose-brown text-brown-700 font-light leading-loose max-w-none mt-6">
                <h3 className="font-serif text-2xl text-brown-900 mb-4">About this chocolate</h3>
                <p className="whitespace-pre-wrap">{product.fullDescription as string}</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
