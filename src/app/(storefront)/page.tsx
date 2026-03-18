
import Link from "next/link";
import { getFeaturedProducts, getCategories, getTestimonials } from "@/lib/notion";
import ProductCard, { ProductType } from "@/components/ProductCard";
import NewsletterForm from "@/components/NewsletterForm";
import ScrollAnimation from "@/components/ScrollAnimation";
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
      <section className="relative h-screen flex items-center justify-center bg-brown-950 overflow-hidden">
        {/* Animated Background Elements */}
        <div className="absolute inset-0 z-0">
          <div className="absolute top-[-10%] left-[-10%] w-[60%] h-[60%] bg-gold/5 rounded-full blur-[150px] animate-pulse"></div>
          <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-brown-500/10 rounded-full blur-[120px] animate-pulse delay-1000"></div>
          {heroBannerImg ? (
             <img src={heroBannerImg} alt="Hero Banner" className="w-full h-full object-cover opacity-30 mix-blend-overlay" />
          ) : (
            <div className="w-full h-full bg-[url('https://images.unsplash.com/photo-1548907040-4baa42d10919?q=80&w=2000&auto=format&fit=crop')] bg-cover bg-center opacity-40 grayscale-[0.3]"></div>
          )}
          <div className="absolute inset-0 bg-gradient-to-b from-brown-950 via-brown-950/40 to-brown-950"></div>
        </div>
        
        <div className="relative z-10 text-center px-4 max-w-5xl mx-auto space-y-10">
          <div className="animate-fade-in-down">
            <span className="text-gold uppercase tracking-[0.8em] text-[10px] font-black mb-8 block drop-shadow-[0_0_10px_rgba(212,175,55,0.3)]">Artisanal Excellence</span>
            <h1 className="text-7xl md:text-9xl font-serif text-gold-gradient mb-8 leading-[1] tracking-tighter font-bold drop-shadow-2xl">
              Indhu choco heaven
            </h1>
          </div>
          <p className="text-lg md:text-xl text-brown-200 mb-12 font-light max-w-xl mx-auto drop-shadow-md leading-relaxed tracking-wide opacity-80 italic italic">
            "keep calm and eat chocolate"
          </p>
          <div className="flex flex-col sm:flex-row gap-8 justify-center items-center animate-fade-in-up">
            <Link 
              href="#featured"
              className="bg-gold-gradient text-brown-950 px-10 py-5 uppercase tracking-[0.4em] text-[10px] font-black hover:shadow-[0_0_30px_rgba(212,175,55,0.4)] transition-all rounded-sm shadow-2xl active:scale-95 group/btn overflow-hidden relative"
            >
              <span className="relative z-10">The Collection</span>
              <div className="absolute inset-0 bg-white/20 translate-y-full group-hover/btn:translate-y-0 transition-transform duration-500"></div>
            </Link>
            <Link 
              href="/shop"
              className="bg-white/10 backdrop-blur-md border border-white/20 text-white px-10 py-5 uppercase tracking-[0.4em] text-[10px] font-black hover:bg-white/20 transition-all rounded-sm shadow-2xl transition-all active:scale-95"
            >
              Our Collection
            </Link>
          </div>
        </div>
        
        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce opacity-40">
          <div className="w-0.5 h-16 bg-gradient-to-b from-transparent via-gold to-transparent"></div>
        </div>
      </section>

      {/* Cinematic Scroll Animation */}
      <ScrollAnimation />

      {/* Featured Products Collection */}
      <section id="featured" className="py-32 px-4 relative overflow-hidden bg-brown-950">
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-gold/20 to-transparent"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-24 space-y-4">
            <span className="text-gold tracking-[0.4em] uppercase text-[10px] font-black">Curation</span>
            <h2 className="text-5xl md:text-6xl font-serif text-cream-light mb-6 tracking-tighter font-bold">Love of Art</h2>
            <div className="w-20 h-0.5 bg-gold mx-auto mb-8 opacity-40"></div>
            <p className="mt-4 text-brown-300 max-w-2xl mx-auto text-base font-light leading-relaxed tracking-wide">
              Discover our most beloved handcrafted creations, meticulously fashioned from ethically sourced, single-origin cocoa.
            </p>
          </div>

          {featuredProducts && featuredProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
              {featuredProducts.map((product) => (
                <ProductCard key={product._id} product={product} />
              ))}
            </div>
          ) : (
            <div className="text-center py-20 text-brown-500 font-serif border border-gold/10 rounded-sm glass-dark">
              <p className="text-xl">The Indhu master suite is curating the next collection...</p>
            </div>
          )}
          
          <div className="text-center mt-24">
            <Link href="/shop" className="group relative inline-flex items-center gap-4 overflow-hidden border border-gold/30 text-gold hover:text-brown-950 px-16 py-5 transition-all duration-700 tracking-[0.4em] uppercase text-[10px] font-black rounded-sm shadow-xl">
              <span className="relative z-10">Discover More</span>
              <div className="absolute inset-0 bg-gold-gradient translate-y-full group-hover:translate-y-0 transition-transform duration-700"></div>
            </Link>
          </div>
        </div>
      </section>

      {/* 3. CATEGORIES SECTION */}
      <section className="py-32 bg-[#1a0a03] border-y border-gold/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
            <div className="max-w-xl">
              <span className="text-gold tracking-[0.4em] uppercase text-[10px] font-black mb-4 block">Origins</span>
              <h2 className="text-4xl md:text-5xl font-serif text-cream-light font-bold">Explore Our Worlds</h2>
            </div>
            <div className="w-full md:w-auto h-px md:h-20 bg-gold/20 flex-grow md:flex-none"></div>
          </div>

          {categories && categories.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
              {categories.map((category) => (
                 <Link 
                  key={category._id} 
                  href={`/shop?category=${category.slug?.current}`}
                  className="group relative h-[500px] overflow-hidden shadow-2xl block rounded-sm border border-gold/5"
                 >
                   {category.image ? (
                     <img 
                       src={category.image} 
                       alt={category.name} 
                       className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000 absolute inset-0 grayscale-[0.4] group-hover:grayscale-0"
                     />
                   ) : (
                     <div className="w-full h-full bg-brown-900 flex items-center justify-center font-serif text-brown-600">No Image</div>
                   )}
                   <div className="absolute inset-0 bg-gradient-to-t from-brown-950 via-brown-950/20 to-transparent opacity-80 group-hover:opacity-40 transition-all duration-700"></div>
                   <div className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center translate-y-8 group-hover:translate-y-0 transition-transform duration-700">
                     <h3 className="text-4xl font-serif text-gold-light tracking-widest drop-shadow-2xl font-bold mb-4">{category.name}</h3>
                     <span className="text-[10px] uppercase tracking-[0.5em] text-gold font-black opacity-0 group-hover:opacity-100 transition-opacity duration-700 delay-100">Browse Estate</span>
                   </div>
                 </Link>
              ))}
            </div>
          ) : (
            <div className="text-center py-12 text-brown-500 font-serif border border-gold/5 rounded-sm glass-dark">
              Gathering our origins...
            </div>
          )}
        </div>
      </section>

      {/* 4. ABOUT SECTION */}
      <section className="py-40 bg-brown-950 text-cream-light relative overflow-hidden">
        <div className="absolute top-1/2 right-0 w-[800px] h-[800px] bg-gold/5 rounded-full blur-[180px] -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-center gap-24 relative z-10">
          <div className="lg:w-1/2 group">
            <div className="relative w-full aspect-[4/5] rounded-sm overflow-hidden shadow-[0_30px_60px_rgba(0,0,0,0.8)] border border-gold/10 group-hover:border-gold/30 transition-all duration-700">
               <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1511381939415-e44015466834?q=80&w=2000&auto=format&fit=crop')] bg-cover bg-center grayscale group-hover:grayscale-0 transition-all duration-1000 group-hover:scale-105"></div>
            </div>
          </div>
          <div className="lg:w-1/2 space-y-10">
            <div>
              <span className="text-gold tracking-[0.5em] uppercase text-[10px] font-black mb-6 block">Our Legacy</span>
              <h2 className="text-5xl md:text-6xl font-serif text-gold-gradient font-bold drop-shadow-lg">Our Success Story</h2>
            </div>
            <div className="space-y-6 text-lg text-brown-200 font-light leading-relaxed tracking-wide opacity-90">
              <p>
                Every chocolate has a story, and ours began with love. We believe chocolates are not just sweets, but a way to express happiness, love, and care. 
              </p>
              <p>
                Our shop is created to make your moments more special and memorable. We pour our passion into every creation, ensuring that every bite tells a tale of devotion.
              </p>
            </div>
            <div className="pt-6">
              <Link href="/about" className="group flex items-center gap-6 text-gold hover:text-gold-light transition-all duration-300">
                <span className="uppercase tracking-[0.3em] text-[11px] font-black border-b border-gold/40 group-hover:border-gold pb-1 transition-all">Inside the Indhu Manuscript</span>
                <div className="w-12 h-px bg-gold/40 group-hover:w-20 transition-all"></div>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 5. TESTIMONIALS SECTION */}
      <section className="py-40 bg-[#0d0501]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-24 max-w-2xl mx-auto">
            <span className="text-gold tracking-[0.4em] uppercase text-[10px] font-black mb-4 block">Echoes</span>
            <h2 className="text-5xl font-serif text-cream-light mb-6 font-bold tracking-tight">Voices of Connoisseurs</h2>
            <div className="w-20 h-0.5 bg-gold mx-auto opacity-30"></div>
          </div>

          {testimonials && testimonials.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
              {testimonials.map((test) => (
                <div key={test._id} className="glass-dark p-12 rounded-sm border border-gold/5 shadow-2xl relative group hover:-translate-y-2 transition-transform duration-500">
                  <div className="text-gold flex mb-8 gap-1 opacity-50 group-hover:opacity-100 transition-opacity">
                    {[...Array(test.rating || 5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                  <p className="text-brown-200 italic mb-10 leading-[1.8] font-light text-lg opacity-80 group-hover:opacity-100 transition-opacity">"{test.review}"</p>
                  <div className="flex items-center gap-4 border-l border-gold/20 pl-6">
                    <p className="font-serif font-bold text-gold text-sm uppercase tracking-widest">{test.customerName}</p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
             <div className="text-center py-20 glass-dark rounded-sm border border-gold/5">
                Voices in the wait...
             </div>
          )}
        </div>
      </section>

      {/* 6. CONTACT CTA SECTION */}
      <section className="py-32 bg-gold-gradient text-brown-950 text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/dark-matter.png')] opacity-10"></div>
        <div className="max-w-3xl mx-auto px-4 relative z-10">
          <h2 className="text-5xl md:text-6xl font-serif mb-8 font-black tracking-tighter drop-shadow-sm leading-tight">Join the Elite Circle of Indulgence</h2>
          <p className="text-lg mb-12 font-medium opacity-80 tracking-wide max-w-xl mx-auto">Receive access to limited-edition truffles and private event invitations before the world discover us.</p>
          <NewsletterForm />
        </div>
      </section>
    </div>
  );
}
