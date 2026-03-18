
import Link from "next/link";
import { getFeaturedProducts, getCategories, getTestimonials } from "@/lib/notion";
import ProductCard, { ProductType } from "@/components/ProductCard";
import { Star } from "lucide-react";

export const revalidate = 60; // Allow Notion refetching periodically

export default async function HomePage() {
  let featuredProducts: ProductType[] = [];
  let categories: any[] = [];
  let testimonials: any[] = [];

  try {
    [featuredProducts, categories, testimonials] = await Promise.all([
      getFeaturedProducts(),
      getCategories(),
      getTestimonials()
    ]);
  } catch (e) {
    console.error("Notion fetch failed:", e);
  }

  // Fallbacks
  const heroTitle = "Artisanal Chocolate Crafted with Passion";
  const heroSubtitle = "Experience the perfect harmony of rich cocoa, exotic flavors, and masterful craftsmanship in every bite.";
  const heroBtnText = "Shop Collection";
  const heroBtnLink = "/shop";
  const heroBannerImg = null; // Can be added via CMS if needed later

  return (
    <div>
      {/* 1. HERO SECTION */}
      <section className="relative h-[80vh] flex items-center justify-center bg-brown-900 overflow-hidden">
        <div className="absolute inset-0 z-0">
          {heroBannerImg ? (
             <img src={heroBannerImg} alt="Hero Banner" className="w-full h-full object-cover opacity-50" />
          ) : (
            <div className="w-full h-full bg-gradient-to-r from-brown-900 via-brown-800 to-brown-900 opacity-90"></div>
          )}
        </div>
        
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-7xl font-serif text-gold-light mb-6 drop-shadow-lg leading-tight">
            {heroTitle}
          </h1>
          <p className="text-xl md:text-2xl text-cream-light mb-10 font-light max-w-2xl mx-auto drop-shadow-md">
            {heroSubtitle}
          </p>
          <Link 
            href={heroBtnLink} 
            className="inline-block bg-gold hover:bg-gold-light text-brown-900 font-semibold px-8 py-4 rounded-sm transition-colors duration-300 uppercase tracking-widest text-sm"
          >
            {heroBtnText}
          </Link>
        </div>
      </section>

      {/* 2. FEATURED CHOCOLATES */}
      <section className="py-24 bg-cream-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif text-brown-900 mb-4">Signature Collection</h2>
            <div className="w-24 h-1 bg-gold mx-auto"></div>
            <p className="mt-4 text-brown-600 max-w-2xl mx-auto text-lg">
              Discover our most beloved handcrafted creations, made from ethically sourced cocoa.
            </p>
          </div>

          {featuredProducts && featuredProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {featuredProducts.map((product) => (
                <ProductCard key={product._id} product={product} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12 text-brown-400 font-serif border border-dashed border-brown-200 rounded-lg bg-white/50">
              Check off "Featured" on a product in Notion to display it here!
            </div>
          )}
          
          <div className="text-center mt-12">
            <Link href="/shop" className="inline-block border border-brown text-brown hover:bg-brown hover:text-white px-8 py-3 transition-colors duration-300 tracking-wider uppercase text-sm">
              View All Chocolates
            </Link>
          </div>
        </div>
      </section>

      {/* 3. CATEGORIES SECTION */}
      <section className="py-24 bg-brown-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif text-brown-900 mb-4">Shop By Category</h2>
            <div className="w-24 h-1 bg-gold mx-auto"></div>
          </div>

          {categories && categories.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {categories.map((category) => (
                 <Link 
                  key={category._id} 
                  href={`/shop?category=${category.slug?.current}`}
                  className="group relative h-80 overflow-hidden shadow-lg block rounded-sm"
                 >
                   {category.image ? (
                     <img 
                       src={category.image} 
                       alt={category.name} 
                       className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 absolute inset-0"
                     />
                   ) : (
                     <div className="w-full h-full bg-brown-200"></div>
                   )}
                   <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors duration-300"></div>
                   <div className="absolute inset-0 flex items-center justify-center">
                     <h3 className="text-3xl font-serif text-white tracking-wider drop-shadow-md">{category.name}</h3>
                   </div>
                 </Link>
              ))}
            </div>
          ) : (
            <div className="text-center py-12 text-brown-400 font-serif border border-dashed border-brown-200 rounded-lg bg-white/50">
              No categories found. Adding categories in Notion will make them appear here.
            </div>
          )}
        </div>
      </section>

      {/* 4. ABOUT SECTION */}
      <section className="py-24 bg-brown-900 text-cream-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-center gap-16">
          <div className="lg:w-1/2">
            <div className="relative w-full aspect-square md:aspect-[4/3] rounded-lg overflow-hidden shadow-2xl border-4 border-brown-800">
              <div className="absolute inset-0 flex items-center justify-center bg-brown-800 text-brown-400 font-serif text-xl border border-dashed border-brown-700 m-4">
                 [Brand Story Image]
              </div>
            </div>
          </div>
          <div className="lg:w-1/2 space-y-6">
            <h2 className="text-4xl md:text-5xl font-serif text-gold-light">The Aura Difference</h2>
            <div className="w-24 h-1 bg-gold"></div>
            <p className="text-lg text-brown-200 font-light leading-relaxed">
              Every piece of Aura Chocolate is a meticulously crafted work of art. We source only the finest, ethically traded cocoa beans from sustainable farms around the equator.
            </p>
            <p className="text-lg text-brown-200 font-light leading-relaxed">
              Our master chocolatiers blend traditional European techniques with innovative modern flavor profiles to create an unforgettable tasting experience. From bean to bar, we pour our passion into every step.
            </p>
            <div className="pt-4">
              <Link href="/about" className="inline-block border border-gold text-gold hover:bg-gold hover:text-brown-900 px-8 py-3 transition-colors duration-300 tracking-wider uppercase text-sm font-semibold">
                Read Our Full Story
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 5. TESTIMONIALS SECTION */}
      <section className="py-24 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif text-brown-900 mb-4">What Our Clients Say</h2>
            <div className="w-24 h-1 bg-gold mx-auto"></div>
          </div>

          {testimonials && testimonials.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {testimonials.map((test) => (
                <div key={test._id} className="bg-white p-8 rounded-lg shadow-sm border border-brown-100 relative">
                  <div className="text-gold flex mb-4">
                    {[...Array(test.rating || 5)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-current" />
                    ))}
                  </div>
                  <p className="text-brown-700 italic mb-6 leading-relaxed">"{test.review}"</p>
                  <p className="font-serif font-semibold text-brown-900">— {test.customerName}</p>
                </div>
              ))}
            </div>
          ) : (
             <div className="text-center py-12 text-brown-400 font-serif border border-dashed border-brown-200 rounded-lg">
                Add reviews in Notion to build trust with your customers!
             </div>
          )}
        </div>
      </section>

      {/* 6. CONTACT CTA SECTION */}
      <section className="py-20 bg-gold-dark text-white text-center">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-4xl font-serif mb-6 drop-shadow-sm">Ready to indulge?</h2>
          <p className="text-xl mb-10 font-light drop-shadow-sm">Join our newsletter to receive exclusive offers and first access to new seasonal collections.</p>
          <form className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
            <input 
              type="email" 
              placeholder="Your email address" 
              className="px-6 py-4 w-full text-brown-900 focus:outline-none rounded-sm"
              required
            />
            <button type="submit" className="bg-brown hover:bg-brown-800 text-white px-8 py-4 uppercase tracking-wider text-sm font-semibold transition-colors whitespace-nowrap rounded-sm shadow-md">
              Subscribe
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}
