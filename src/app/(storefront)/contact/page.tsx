"use client";

// src/app/(storefront)/contact/page.tsx
import { MapPin, Phone, Mail } from "lucide-react";

export default function ContactPage() {
  return (
    <div className="bg-brown-950 min-h-screen">
      {/* Header */}
      <div className="relative py-24 md:py-32 text-center px-4 overflow-hidden border-b border-gold/10">
        <div className="absolute inset-0 z-0">
          <div className="absolute top-0 right-1/4 w-96 h-96 bg-gold/5 rounded-full blur-[120px] -translate-y-1/2"></div>
        </div>
        
        <div className="relative z-10 space-y-6">
          <span className="text-gold tracking-[0.5em] uppercase text-[10px] font-black block mb-4 animate-fade-in">Consultation</span>
          <h1 className="text-5xl md:text-7xl font-serif text-gold-gradient tracking-tighter font-bold drop-shadow-2xl">Connect with Us</h1>
          <p className="text-brown-200 max-w-xl mx-auto font-light text-base leading-relaxed tracking-wide opacity-80">
            Reach out with questions about our chocolates, corporate gifting, or just to share your chocolate journey.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32">
        <div className="flex flex-col lg:flex-row gap-24 lg:gap-32">
           
           {/* Contact Info */}
           <div className="w-full lg:w-1/3 space-y-16">
               <div className="pt-8">
                 <h2 className="text-3xl font-serif text-cream-light mb-8 pb-6 border-b border-gold/10 font-bold uppercase tracking-widest leading-tight">Get in Touch</h2>
                 <div className="w-12 h-0.5 bg-gold opacity-30 mt-[-26px]"></div>
               </div>
              
              <div className="space-y-12">
                  <div className="flex items-start gap-8 group">
                     <div className="w-14 h-14 bg-brown-900 rounded-sm flex items-center justify-center text-gold group-hover:bg-gold-gradient group-hover:text-brown-950 transition-all duration-500 shadow-2xl shrink-0 border border-gold/10">
                        <MapPin className="w-6 h-6" />
                     </div>
                     <div className="space-y-2">
                        <h3 className="font-bold text-gold mb-1 uppercase tracking-[0.3em] text-[10px]">Location</h3>
                        <p className="text-brown-200 font-light leading-relaxed text-sm opacity-80 decoration-gold/10 underline underline-offset-4 tracking-widest uppercase">pallipalayam</p>
                     </div>
                  </div>
                                  <div className="flex items-start gap-8 group">
                     <div className="w-14 h-14 bg-brown-900 rounded-sm flex items-center justify-center text-gold group-hover:bg-gold-gradient group-hover:text-brown-950 transition-all duration-500 shadow-2xl shrink-0 border border-gold/10">
                        <Phone className="w-6 h-6" />
                     </div>
                     <div className="space-y-2">
                        <h3 className="font-bold text-gold mb-1 uppercase tracking-[0.3em] text-[10px]">Phone</h3>
                        <p className="text-brown-200 font-light text-sm opacity-80 decoration-gold/10 underline underline-offset-4 tracking-widest">6383532448</p>
                     </div>
                  </div>
                                  <div className="flex items-start gap-8 group">
                     <div className="w-14 h-14 bg-brown-900 rounded-sm flex items-center justify-center text-gold group-hover:bg-gold-gradient group-hover:text-brown-950 transition-all duration-500 shadow-2xl shrink-0 border border-gold/10">
                        <Mail className="w-6 h-6" />
                     </div>
                     <div className="space-y-2">
                        <h3 className="font-bold text-gold mb-1 uppercase tracking-[0.3em] text-[10px]">Email</h3>
                        <p className="text-brown-200 font-light text-sm opacity-80 decoration-gold/10 underline underline-offset-4 tracking-widest">indhumathisk396@gmail.com</p>
                     </div>
                  </div>
              </div>
           </div>
 
           {/* Contact Form */}
           <div className="w-full lg:w-2/3 glass-dark p-10 md:p-20 border border-gold/10 rounded-sm shadow-2xl relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-64 h-64 bg-gold/5 rounded-full blur-[100px] pointer-events-none -translate-y-1/2 translate-x-1/2"></div>
              <div className="space-y-2 mb-16">
                <span className="text-gold tracking-[0.5em] uppercase text-[10px] font-black block">Inquiry</span>
                <h2 className="text-4xl font-serif text-cream-light font-bold">The Manuscript</h2>
              </div>
              
              <form className="space-y-10 relative z-10" onSubmit={(e) => { e.preventDefault(); alert("Your message has been sealed and delivered to our concierge."); }}>
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                    <div className="space-y-3">
                       <label htmlFor="name" className="block text-[10px] font-black text-gold mb-2 uppercase tracking-[0.3em] drop-shadow-sm">Identity</label>
                       <input type="text" id="name" className="w-full px-6 py-4 bg-brown-950/50 border border-gold/10 focus:outline-none focus:border-gold transition-all rounded-sm text-sm text-cream-light font-light placeholder:text-brown-700" placeholder="Madame / Monsieur" required />
                    </div>
                    <div className="space-y-3">
                       <label htmlFor="email" className="block text-[10px] font-black text-gold mb-2 uppercase tracking-[0.3em] drop-shadow-sm">Coordinates</label>
                       <input type="email" id="email" className="w-full px-6 py-4 bg-brown-950/50 border border-gold/10 focus:outline-none focus:border-gold transition-all rounded-sm text-sm text-cream-light font-light placeholder:text-brown-700" placeholder="email@example.com" required />
                    </div>
                 </div>
                 <div className="space-y-3">
                    <label htmlFor="subject" className="block text-[10px] font-black text-gold mb-2 uppercase tracking-[0.3em] drop-shadow-sm">Intent</label>
                    <input type="text" id="subject" className="w-full px-6 py-4 bg-brown-950/50 border border-gold/10 focus:outline-none focus:border-gold transition-all rounded-sm text-sm text-cream-light font-light placeholder:text-brown-700" placeholder="Corporate / Press / Hello" required />
                 </div>
                 <div className="space-y-3">
                    <label htmlFor="message" className="block text-[10px] font-black text-gold mb-2 uppercase tracking-[0.3em] drop-shadow-sm">Message</label>
                    <textarea id="message" rows={6} className="w-full px-6 py-4 bg-brown-950/50 border border-gold/10 focus:outline-none focus:border-gold transition-all rounded-sm text-sm text-cream-light font-light placeholder:text-brown-700" placeholder="How may we elevate your experience?" required></textarea>
                 </div>
                 <div className="pt-6">
                   <button type="submit" className="bg-gold-gradient text-brown-950 px-16 py-5 uppercase tracking-[0.4em] text-[10px] font-black transition-all shadow-2xl hover:scale-[1.02] active:scale-95 w-full md:w-auto rounded-sm">
                      Deliver to Concierge
                   </button>
                 </div>
              </form>
           </div>
 
        </div>
      </div>
    </div>
  );
}
