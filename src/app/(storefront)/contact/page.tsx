// src/app/(storefront)/contact/page.tsx
import { MapPin, Phone, Mail, Clock } from "lucide-react";

export default function ContactPage() {
  return (
    <div className="bg-white min-h-screen">
      {/* Header */}
      <div className="bg-brown-900 text-cream-light py-20 text-center px-4 border-b-4 border-gold">
        <h1 className="text-5xl font-serif text-gold-light mb-4 drop-shadow-md">Get in Touch</h1>
        <p className="text-lg text-brown-200 max-w-2xl mx-auto font-light">
          We'd love to hear from you. Reach out with questions about our chocolates, corporate gifting, or just to say hello.
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="flex flex-col lg:flex-row gap-16">
           
           {/* Contact Info */}
           <div className="w-full lg:w-1/3">
              <h2 className="text-3xl font-serif text-brown-900 mb-8 pb-4 border-b border-brown-100">Visit Our Boutique</h2>
              
              <div className="space-y-10 mt-8">
                 <div className="flex items-start gap-5 hover:bg-brown-50 p-3 rounded-sm transition-colors duration-300 -ml-3">
                    <div className="p-3 bg-gold-light/20 rounded-full shrink-0">
                       <MapPin className="w-6 h-6 text-gold-dark" />
                    </div>
                    <div>
                       <h3 className="font-semibold text-brown-900 mb-1 uppercase tracking-wider text-sm">Location</h3>
                       <p className="text-brown-600 font-light leading-relaxed">123 Artisan Way<br/>Chocolate District<br/>New York, NY 10012</p>
                    </div>
                 </div>
                 
                 <div className="flex items-start gap-5 hover:bg-brown-50 p-3 rounded-sm transition-colors duration-300 -ml-3">
                    <div className="p-3 bg-gold-light/20 rounded-full shrink-0">
                       <Phone className="w-6 h-6 text-gold-dark" />
                    </div>
                    <div>
                       <h3 className="font-semibold text-brown-900 mb-1 uppercase tracking-wider text-sm">Phone</h3>
                       <p className="text-brown-600 font-light">+1 (555) 123-4567</p>
                    </div>
                 </div>
                 
                 <div className="flex items-start gap-5 hover:bg-brown-50 p-3 rounded-sm transition-colors duration-300 -ml-3">
                    <div className="p-3 bg-gold-light/20 rounded-full shrink-0">
                       <Mail className="w-6 h-6 text-gold-dark" />
                    </div>
                    <div>
                       <h3 className="font-semibold text-brown-900 mb-1 uppercase tracking-wider text-sm">Email</h3>
                       <p className="text-brown-600 font-light">hello@aurachocolates.com</p>
                    </div>
                 </div>

                 <div className="flex items-start gap-5 hover:bg-brown-50 p-3 rounded-sm transition-colors duration-300 -ml-3">
                    <div className="p-3 bg-gold-light/20 rounded-full shrink-0">
                       <Clock className="w-6 h-6 text-gold-dark" />
                    </div>
                    <div>
                       <h3 className="font-semibold text-brown-900 mb-1 uppercase tracking-wider text-sm">Hours</h3>
                       <p className="text-brown-600 font-light leading-relaxed">Monday - Friday: 10am - 7pm<br/>Saturday: 10am - 8pm<br/>Sunday: Closed</p>
                    </div>
                 </div>
              </div>
           </div>

           {/* Contact Form */}
           <div className="w-full lg:w-2/3 bg-brown-50 p-8 md:p-12 border border-brown-100 rounded-sm shadow-sm relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-gold-light opacity-10 rounded-bl-full -z-0"></div>
              <h2 className="text-3xl font-serif text-brown-900 mb-8 relative z-10">Send a Message</h2>
              <form className="space-y-6 relative z-10">
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                       <label htmlFor="name" className="block text-sm font-semibold text-brown-800 mb-2 uppercase tracking-wide">Name</label>
                       <input type="text" id="name" className="w-full px-4 py-3 bg-white border border-brown-200 focus:outline-none focus:ring-2 focus:ring-gold focus:border-transparent transition-shadow rounded-sm" placeholder="John Doe" />
                    </div>
                    <div>
                       <label htmlFor="email" className="block text-sm font-semibold text-brown-800 mb-2 uppercase tracking-wide">Email</label>
                       <input type="email" id="email" className="w-full px-4 py-3 bg-white border border-brown-200 focus:outline-none focus:ring-2 focus:ring-gold focus:border-transparent transition-shadow rounded-sm" placeholder="john@example.com" />
                    </div>
                 </div>
                 <div>
                    <label htmlFor="subject" className="block text-sm font-semibold text-brown-800 mb-2 uppercase tracking-wide">Subject</label>
                    <input type="text" id="subject" className="w-full px-4 py-3 bg-white border border-brown-200 focus:outline-none focus:ring-2 focus:ring-gold focus:border-transparent transition-shadow rounded-sm" placeholder="Corporate Gifting Inquiry" />
                 </div>
                 <div>
                    <label htmlFor="message" className="block text-sm font-semibold text-brown-800 mb-2 uppercase tracking-wide">Message</label>
                    <textarea id="message" rows={6} className="w-full px-4 py-3 bg-white border border-brown-200 focus:outline-none focus:ring-2 focus:ring-gold focus:border-transparent transition-shadow rounded-sm" placeholder="How can we assist you today?"></textarea>
                 </div>
                 <button type="button" className="bg-brown hover:bg-brown-900 text-white px-10 py-4 uppercase tracking-widest text-sm font-semibold transition-all duration-300 shadow-md hover:shadow-lg w-full md:w-auto rounded-sm mt-4">
                    Send Message
                 </button>
              </form>
           </div>

        </div>
      </div>
    </div>
  );
}
