"use client";

import { useState } from "react";

export default function NewsletterForm() {
  const [email, setEmail] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Welcome to the Indhu elite circle!");
    setEmail("");
  };

  return (
    <form 
      className="flex flex-col sm:flex-row gap-0 justify-center max-w-lg mx-auto shadow-2xl rounded-sm overflow-hidden" 
      onSubmit={handleSubmit}
    >
      <input 
        type="email" 
        placeholder="Your email address" 
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className="flex-grow bg-white/10 backdrop-blur-md border border-white/20 px-8 py-5 text-white placeholder:text-white/40 focus:outline-none focus:bg-white/20 transition-all font-light tracking-widest text-sm"
        required
      />
      <button 
        type="submit" 
        className="bg-gold-gradient text-brown-950 px-10 py-5 uppercase tracking-[0.4em] text-[10px] font-black hover:shadow-[0_0_30px_rgba(212,175,55,0.4)] transition-all active:scale-95 sm:w-auto w-full"
      >
        Join
      </button>
    </form>
  );
}
