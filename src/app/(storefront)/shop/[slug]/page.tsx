import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronRight, Truck, ShieldCheck } from "lucide-react";

import { getProductBySlug } from "@/lib/notion";
import AddToCartButton from "@/components/AddToCartButton";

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
    <div className="bg-brown-950 min-h-screen pb-32">
      {/* Breadcrumb */}
      <div className="bg-brown-900/30 py-6 px-4 border-b border-gold/10 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto flex items-center text-[10px] text-brown-400 font-bold uppercase tracking-[0.2em]">
          <Link href="/" className="hover:text-gold transition-all duration-300">Home</Link>
          <ChevronRight className="w-3 h-3 mx-4 text-gold/30" />
          <Link href="/shop" className="hover:text-gold transition-all duration-300">Atelier</Link>
          {product.category && (
            <>
              <ChevronRight className="w-3 h-3 mx-4 text-gold/30" />
              <Link href={`/shop?category=${product.category.name.toLowerCase()}`} className="hover:text-gold transition-all duration-300">
                {product.category.name}
              </Link>
            </>
          )}
          <ChevronRight className="w-3 h-3 mx-4 text-gold/30" />
          <span className="text-gold tracking-[0.3em] font-black">{product.name}</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="flex flex-col lg:flex-row gap-20 lg:gap-32">
          {/* Product Image */}
          <div className="w-full lg:w-1/2">
            <div className="relative aspect-[4/5] bg-brown-900/50 rounded-sm overflow-hidden border border-gold/10 shadow-[0_30px_100px_rgba(0,0,0,0.5)] group">
              {imageUrl ? (
                <>
                   <img
                    src={imageUrl}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000 grayscale-[0.2] group-hover:grayscale-0"
                   />
                   <div className="absolute inset-0 bg-gradient-to-t from-brown-950/40 to-transparent"></div>
                </>
              ) : (
                <div className="w-full h-full flex items-center justify-center text-brown-600 font-serif text-xl border border-dashed border-brown-800 m-8">
                  No Image Available
                </div>
              )}
            </div>
          </div>

          {/* Product Info */}
          <div className="w-full lg:w-1/2 flex flex-col justify-center space-y-10">
            <div className="space-y-4">
              {product.category && (
                 <span className="text-gold tracking-[0.4em] uppercase text-[10px] font-black drop-shadow-sm">
                   {product.category.name}
                 </span>
              )}
              <h1 className="text-5xl md:text-7xl font-serif text-cream-light leading-[1.1] tracking-tighter font-bold drop-shadow-2xl">
                {product.name}
              </h1>
              <div className="w-20 h-1 bg-gold opacity-30"></div>
            </div>
            
            <div className="flex items-center gap-8">
               <span className="text-4xl font-serif text-gold-gradient font-bold tracking-tight">
                 ${product.price ? product.price.toFixed(2) : "0.00"}
               </span>
               {product.inStock ? (
                  <span className="text-[10px] font-black uppercase tracking-[0.2em] px-4 py-1.5 bg-gold/10 text-gold border border-gold/20 rounded-full">In Stock</span>
               ) : (
                  <span className="text-[10px] font-black uppercase tracking-[0.2em] px-4 py-1.5 bg-red-950/30 text-red-500 border border-red-500/20 rounded-full">Reserve Only</span>
               )}
            </div>

            <div className="text-brown-200 font-light text-lg leading-relaxed opacity-80 italic italic">
              "{product.shortDescription}"
            </div>

            <div className="pt-6 border-t border-gold/5 mt-4">
              <AddToCartButton product={product} disabled={!product.inStock} />
            </div>

            {/* Value Props */}
            <div className="grid grid-cols-2 gap-10 border-y border-gold/10 py-10">
               <div className="flex items-start gap-5 group">
                  <div className="w-12 h-12 rounded-sm bg-brown-900 border border-gold/10 flex items-center justify-center text-gold group-hover:bg-gold-gradient group-hover:text-brown-950 transition-all duration-500 shadow-xl shrink-0">
                    <Truck className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-[10px] font-black text-gold uppercase tracking-[0.3em] mb-1">Priority Logistics</h4>
                    <p className="text-xs text-brown-400 font-light leading-relaxed">Swift continental transit</p>
                  </div>
               </div>
               <div className="flex items-start gap-5 group">
                  <div className="w-12 h-12 rounded-sm bg-brown-900 border border-gold/10 flex items-center justify-center text-gold group-hover:bg-gold-gradient group-hover:text-brown-950 transition-all duration-500 shadow-xl shrink-0">
                    <ShieldCheck className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-[10px] font-black text-gold uppercase tracking-[0.3em] mb-1">Authenticity</h4>
                    <p className="text-xs text-brown-400 font-light leading-relaxed">Certified single-estate origin</p>
                  </div>
               </div>
            </div>

            {/* Full Description */}
            {product.fullDescription && (
              <div className="prose prose-invert prose-brown max-w-none pt-4">
                <h3 className="font-serif text-2xl text-gold-light mb-6 tracking-tight font-bold">The Blend</h3>
                <p className="text-brown-200 font-light leading-[2] text-base opacity-80 whitespace-pre-wrap">{product.fullDescription as string}</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
