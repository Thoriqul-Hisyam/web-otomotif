"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export default function FooterCTA() {
  return (
    <footer className="relative bg-[#030303] py-32 px-6 border-t border-white/5 overflow-hidden">
      {/* Background flare */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 w-[800px] h-[800px] bg-accent/10 blur-[150px] rounded-full pointer-events-none" />

      <div className="container mx-auto max-w-5xl relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-7xl font-secondary font-bold uppercase tracking-tight mb-4">
            Claim Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-orange-500">Aura</span>
          </h2>
          <p className="text-gray-400 font-light text-xl max-w-2xl mx-auto">
            Production is strictly limited to 500 units globally. Secure your allocation and join the apex of automotive engineering.
          </p>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="glass border border-white/10 rounded-2xl p-8 md:p-12 max-w-3xl mx-auto"
        >
          <form className="flex flex-col gap-6" onSubmit={(e) => e.preventDefault()}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex flex-col gap-2">
                <label className="text-sm font-secondary uppercase text-gray-400 tracking-widest">First Name</label>
                <input 
                  type="text" 
                  className="bg-white/5 border border-white/10 rounded-none px-4 py-3 text-white focus:outline-none focus:border-accent transition-colors"
                  placeholder="John"
                />
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-sm font-secondary uppercase text-gray-400 tracking-widest">Last Name</label>
                <input 
                  type="text" 
                  className="bg-white/5 border border-white/10 rounded-none px-4 py-3 text-white focus:outline-none focus:border-accent transition-colors"
                  placeholder="Doe"
                />
              </div>
            </div>
            
            <div className="flex flex-col gap-2">
              <label className="text-sm font-secondary uppercase text-gray-400 tracking-widest">Email Address</label>
              <input 
                type="email" 
                className="bg-white/5 border border-white/10 rounded-none px-4 py-3 text-white focus:outline-none focus:border-accent transition-colors"
                placeholder="john.doe@executive.com"
              />
            </div>

            <button className="mt-4 bg-white text-black font-secondary uppercase font-bold tracking-widest py-4 px-8 flex items-center justify-center gap-4 hover:bg-accent hover:text-white transition-all duration-300 group">
              Submit Inquiry
              <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
            </button>
          </form>
        </motion.div>

        <div className="mt-32 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-500 font-secondary uppercase tracking-widest">
          <p>© 2026 Aura Automotive. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">Instagram</a>
            <a href="#" className="hover:text-white transition-colors">Twitter</a>
            <a href="#" className="hover:text-white transition-colors">Legal</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
