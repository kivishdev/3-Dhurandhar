import { motion } from "motion/react";
import { ArrowRight, Sparkles, Code, Layout } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative pt-32 pb-20 overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[600px] bg-brand/10 blur-[120px] rounded-full -z-10 opacity-50" />
      
      <div className="max-w-7xl mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="mb-8 flex justify-center"
        >
          <div className="relative">
            <div className="absolute inset-0 bg-brand/20 blur-2xl rounded-full" />
            <div className="relative w-24 h-24 bg-gradient-to-br from-brand to-brand-dark rounded-[2rem] flex items-center justify-center text-4xl font-display font-bold italic shadow-2xl shadow-brand/40 ring-1 ring-white/20">
              3D
            </div>
            <div className="absolute -bottom-2 -right-2 bg-white text-black px-2 py-1 rounded-md text-[10px] font-black uppercase tracking-tighter ring-1 ring-black/10">
              Agency
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="inline-flex items-center gap-2 px-3 py-1 bg-white/5 border border-white/10 rounded-full text-xs font-semibold text-brand mb-6"
        >
          <Sparkles size={12} />
          <span>Top-Tier Student Freelancers</span>
        </motion.div>
        
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-5xl md:text-7xl font-display font-bold mb-6 leading-tight"
        >
          Your Vision, Our <br />
          <span className="text-brand">Digital Craftsmanship</span>
        </motion.h1>
        
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="max-w-2xl mx-auto text-white/60 text-lg mb-10 leading-relaxed"
        >
          From concept to code, 3 Dhurandhar helps you bridge the gap between ideas and reality. 
          Expert student developers ready to build your next big thing.
        </motion.p>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a href="#order" className="w-full sm:w-auto bg-white text-black px-8 py-4 rounded-full font-bold flex items-center justify-center gap-2 hover:bg-white/90 transition-all group">
            Start Your Project
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </a>
          <a href="#portfolio" className="w-full sm:w-auto px-8 py-4 rounded-full font-bold border border-white/10 hover:bg-white/5 transition-all">
            View Our Work
          </a>
        </motion.div>
        
        <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { icon: Layout, label: "UI/UX Design" },
            { icon: Code, label: "Web Development" },
            { icon: Sparkles, label: "SEO Optimized" },
            { icon: ArrowRight, label: "Custom Solutions" },
          ].map((item, index) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.4 + index * 0.1 }}
              className="p-6 bg-white/5 order border-white/10 rounded-2xl flex flex-col items-center gap-3 backdrop-blur-sm"
            >
              <item.icon size={24} className="text-brand" />
              <span className="text-sm font-semibold">{item.label}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
