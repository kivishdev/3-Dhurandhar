import { motion } from "motion/react";
import { Star, Quote } from "lucide-react";

const TESTIMONIALS = [
  {
    name: "Aryan Sharma",
    role: "Computer Science Student",
    text: "The Dhanundhar team built my portfolio in record time. The quality of code and the design aesthetic surpassed my expectations completely.",
    rating: 5,
  },
  {
    name: "Sneha Patel",
    role: "Business Major",
    text: "I needed a landing page for my startup project. They took my rough requirements and turned them into a stunning website that helped me win a pitch contest!",
    rating: 5,
  },
  {
    name: "Vikram Singh",
    role: "Independent Creator",
    text: "Professional, communicative, and skilled. They understood the 'freelancing' mindset and delivered exactly what I needed for my content hub.",
    rating: 4,
  },
];

export default function Testimonials() {
  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-sm font-bold text-brand uppercase tracking-widest mb-4 text-center">Testimonials</h2>
        <h3 className="text-4xl font-display font-bold text-center mb-16">What Our Clients Say</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((t, index) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white/5 border border-white/10 p-8 rounded-3xl relative"
            >
              <Quote size={40} className="absolute top-6 right-8 text-brand/10" />
              
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star 
                    key={i} 
                    size={16} 
                    fill={i < t.rating ? "var(--color-brand)" : "none"} 
                    className={i < t.rating ? "text-brand" : "text-white/20"} 
                  />
                ))}
              </div>
              
              <p className="text-white/70 italic mb-8 relative z-10 leading-relaxed">
                "{t.text}"
              </p>
              
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-brand/20 border border-brand/50 flex items-center justify-center text-brand font-bold">
                  {t.name[0]}
                </div>
                <div>
                  <h4 className="font-bold text-sm">{t.name}</h4>
                  <span className="text-xs text-white/40">{t.role}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
