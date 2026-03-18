// src/app/(storefront)/about/page.tsx
export default function AboutPage() {
  return (
    <div className="bg-white min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[60vh] flex items-center justify-center bg-brown-900 border-b-4 border-gold">
        <div className="relative z-10 text-center px-4 max-w-3xl mx-auto drop-shadow-lg">
          <h1 className="text-5xl md:text-6xl font-serif text-gold-light mb-6 leading-tight">Our Story</h1>
          <p className="text-xl md:text-2xl text-cream-light font-light leading-relaxed">
            A journey of passion, precision, and the pursuit of chocolate perfection.
          </p>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-4xl font-serif text-brown-900 mb-6 group">
              The Philosophy of Taste
            </h2>
            <div className="w-16 h-1 bg-gold mb-8"></div>
            <p className="text-brown-600 font-light text-lg leading-relaxed mb-6">
              Founded in 2010 by Master Chocolatier Elena Rossi, Aura Chocolates was born from a simple belief: chocolate should not just be eaten, it should be experienced.
            </p>
            <p className="text-brown-600 font-light text-lg leading-relaxed mb-6">
              We travel the globe searching for the finest, ethically sourced cocoa beans. From the lush rainforests of Ecuador to the volcanic soils of Madagascar, each origin brings its own distinct melody of flavor notes.
            </p>
            <p className="text-brown-600 font-light text-lg leading-relaxed">
              In our artisan kitchen, we blend time-honored European techniques with innovative flavors, creating a symphony of taste in every bite. No artificial preservatives, no compromises. Just pure, unadulterated passion.
            </p>
          </div>
          <div className="relative aspect-[4/5] md:aspect-square bg-brown-50 border border-brown-100 flex items-center justify-center p-4 rounded-sm shadow-md hover:shadow-xl transition-shadow duration-500">
             <div className="w-full h-full border border-dashed border-brown-300 flex items-center justify-center text-brown-400 font-serif p-8 text-center bg-white shadow-inner">
               [Add your beautiful chocolate making process image here via CMS]
             </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-24 bg-brown-50 border-t border-brown-100">
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-4xl font-serif text-brown-900 mb-16 relative inline-block">
               Our Core Values
               <div className="w-2/3 h-1 bg-gold mx-auto mt-4 absolute left-1/2 -translate-x-1/2"></div>
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
               <div className="bg-white p-10 shadow-sm border border-brown-100 hover:shadow-lg transition-transform hover:-translate-y-2 duration-300 rounded-sm group">
                  <h3 className="text-2xl font-serif text-gold-dark mb-4 group-hover:text-brown-900 transition-colors">Ethical Sourcing</h3>
                  <p className="text-brown-600 font-light leading-relaxed">We build direct relationships with farmers, ensuring fair wages and sustainable agricultural practices that protect the rainforest.</p>
               </div>
               <div className="bg-white p-10 shadow-sm border border-brown-100 hover:shadow-lg transition-transform hover:-translate-y-2 duration-300 rounded-sm group">
                  <h3 className="text-2xl font-serif text-gold-dark mb-4 group-hover:text-brown-900 transition-colors">Artisanal Craft</h3>
                  <p className="text-brown-600 font-light leading-relaxed">Every truffle is hand-rolled, every bar hand-poured. We honor the heritage of chocolate making with meticulous attention to detail.</p>
               </div>
               <div className="bg-white p-10 shadow-sm border border-brown-100 hover:shadow-lg transition-transform hover:-translate-y-2 duration-300 rounded-sm group">
                  <h3 className="text-2xl font-serif text-gold-dark mb-4 group-hover:text-brown-900 transition-colors">Pure Ingredients</h3>
                  <p className="text-brown-600 font-light leading-relaxed">We use only 100% natural ingredients. Real vanilla bean, pure cocoa butter, and fresh local cream. No compromises.</p>
               </div>
            </div>
         </div>
      </section>
    </div>
  );
}
