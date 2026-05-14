import { motion } from "motion/react";
import { Laptop, Send, User } from "lucide-react";

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[#0a0a0a]/80 backdrop-blur-md border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="relative group">
            <div className="absolute inset-0 bg-brand/30 blur-md rounded-lg group-hover:bg-brand/50 transition-all" />
            <div className="relative w-10 h-10 bg-brand rounded-lg flex items-center justify-center font-display font-bold italic text-white ring-1 ring-white/20">
              3D
            </div>
          </div>
          <div className="flex flex-col -space-y-1">
            <span className="font-display font-bold text-xl tracking-tight hidden sm:block">
              3 Dhurandhar
            </span>
            <span className="text-[10px] font-black tracking-[0.2em] uppercase text-brand/80 hidden sm:block">
              Creative Agency
            </span>
          </div>
        </div>
        
        <div className="flex items-center gap-6">
          <a href="#portfolio" className="text-sm font-medium text-white/70 hover:text-white transition-colors">Portfolio</a>
          <a href="#services" className="text-sm font-medium text-white/70 hover:text-white transition-colors">Services</a>
          <a href="#order" className="bg-brand hover:bg-brand-dark px-4 py-2 rounded-full text-sm font-semibold transition-all shadow-lg shadow-brand/20 flex items-center gap-2">
            Order Now
            <Send size={14} />
          </a>
        </div>
      </div>
    </nav>
  );
}
