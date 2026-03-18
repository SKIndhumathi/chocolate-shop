// src/app/(storefront)/about/page.tsx
export default function AboutPage() {
  return (
    <div className="bg-brown-950 min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[70vh] flex items-center justify-center bg-brown-950 overflow-hidden border-b border-gold/10">
        <div className="absolute inset-0 z-0">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gold/5 rounded-full blur-[150px]"></div>
          <div className="w-full h-full bg-[url('https://images.unsplash.com/photo-1547046294-0136209b57bc?q=80&w=2000&auto=format&fit=crop')] bg-cover bg-center opacity-20 grayscale"></div>
          <div className="absolute inset-0 bg-gradient-to-b from-brown-950/40 via-transparent to-brown-950"></div>
        </div>
        
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto space-y-8">
          <span className="text-gold tracking-[0.8em] uppercase text-[10px] font-black block mb-4 animate-fade-in">Our Promise</span>
          <h1 className="text-6xl md:text-8xl font-serif text-gold-gradient mb-6 leading-tight font-bold tracking-tighter drop-shadow-2xl">Packed with love <br className="hidden md:block" /> and happiness</h1>
          <p className="text-lg md:text-xl text-brown-200 font-light max-w-2xl mx-auto drop-shadow-md leading-relaxed tracking-wide opacity-80 italic italic">
            "keep calm and eat chocolate"
          </p>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="py-40 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="absolute top-1/2 left-0 w-96 h-96 bg-gold/5 rounded-full blur-[120px] -translate-x-1/2 pointer-events-none"></div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
          <div className="space-y-10">
            <div>
              <span className="text-gold tracking-[0.4em] uppercase text-[10px] font-black mb-4 block">Philosophy</span>
              <h2 className="text-4xl md:text-5xl font-serif text-cream-light font-bold tracking-tight">The Art of the Indulgence</h2>
            </div>
            <div className="w-20 h-1 bg-gold opacity-30"></div>
            <div className="space-y-6 text-brown-200 font-light text-lg leading-[1.8] opacity-90">
              <p>
                Founded in 2010 by Master Chocolatier Elena Rossi, Indhu Chocolates was born from a simple belief: chocolate should not just be eaten, it should be experienced.
              </p>
              <p>
                We travel the globe searching for the finest, ethically sourced cocoa beans. From the lush rainforests of Ecuador to the volcanic soils of Madagascar, each origin brings its own distinct melody of flavor notes.
              </p>
              <p>
                In our artisan kitchen, we blend time-honored European techniques with innovative flavors, creating a symphony of taste in every bite. No artificial preservatives, no compromises. Just pure, unadulterated passion.
              </p>
            </div>
          </div>
          <div className="relative aspect-[4/5] bg-brown-900/50 border border-gold/10 rounded-sm shadow-[0_30px_60px_rgba(0,0,0,0.4)] overflow-hidden group">
             <div className="w-full h-full bg-[url('https://images.unsplash.com/photo-1511381939415-e44015466834?q=80&w=2000&auto=format&fit=crop')] bg-cover bg-center grayscale group-hover:grayscale-0 transition-all duration-1000 group-hover:scale-110"></div>
             <div className="absolute inset-0 bg-gradient-to-t from-brown-950 via-transparent to-transparent"></div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-40 bg-[#0d0501] border-t border-gold/5">
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <div className="mb-24 space-y-4">
              <span className="text-gold tracking-[0.5em] uppercase text-[10px] font-black">Foundation</span>
              <h2 className="text-4xl md:text-5xl font-serif text-cream-light font-bold tracking-tight">Guiding Principles</h2>
              <div className="w-24 h-px bg-gold mx-auto opacity-30 mt-8"></div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
               <div className="glass-dark p-12 shadow-2xl border border-gold/5 hover:border-gold/20 transition-all hover:-translate-y-2 duration-500 rounded-sm group">
                  <div className="w-12 h-px bg-gold/30 mx-auto mb-8 group-hover:w-20 transition-all"></div>
                  <h3 className="text-2xl font-serif text-gold mb-6 group-hover:text-gold-light transition-colors font-bold uppercase tracking-widest">Ethical Sourcing</h3>
                  <p className="text-brown-300 font-light leading-relaxed text-sm opacity-80 decoration-gold/10 underline underline-offset-8">We build direct relationships with farmers, ensuring fair wages and sustainable agricultural practices that protect the luxury of the rainforest.</p>
               </div>
               <div className="glass-dark p-12 shadow-2xl border border-gold/5 hover:border-gold/20 transition-all hover:-translate-y-2 duration-500 rounded-sm group">
                  <div className="w-12 h-px bg-gold/30 mx-auto mb-8 group-hover:w-20 transition-all"></div>
                  <h3 className="text-2xl font-serif text-gold mb-6 group-hover:text-gold-light transition-colors font-bold uppercase tracking-widest">Artisanal Craft</h3>
                  <p className="text-brown-300 font-light leading-relaxed text-sm opacity-80 decoration-gold/10 underline underline-offset-8">Every truffle is hand-rolled, every bar hand-poured. We honor the heritage of chocolate making with meticulous attention to detail.</p>
               </div>
               <div className="glass-dark p-12 shadow-2xl border border-gold/5 hover:border-gold/20 transition-all hover:-translate-y-2 duration-500 rounded-sm group">
                  <div className="w-12 h-px bg-gold/30 mx-auto mb-8 group-hover:w-20 transition-all"></div>
                  <h3 className="text-2xl font-serif text-gold mb-6 group-hover:text-gold-light transition-colors font-bold uppercase tracking-widest">Pure Ingredients</h3>
                  <p className="text-brown-300 font-light leading-relaxed text-sm opacity-80 decoration-gold/10 underline underline-offset-8">We use only 100% natural ingredients. Real vanilla bean, pure cocoa butter, and fresh local cream. No compromises, ever.</p>
               </div>
            </div>
         </div>
      </section>
    </div>
  );
}
