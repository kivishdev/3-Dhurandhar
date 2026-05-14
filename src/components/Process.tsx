import { motion } from "motion/react";
import { ClipboardList, Code, Search, Headphones } from "lucide-react";

export default function Process() {
  const steps = [
    {
      icon: ClipboardList,
      title: "1. Requirements",
      description: "You share your vision and expectations. We listen and understand the 'why' behind your project."
    },
    {
      icon: Code,
      title: "2. The Build",
      description: "Our 'Teen Dhurandhar' team starts the development using modern tech stacks for speed and stability."
    },
    {
      icon: Search,
      title: "3. Rigorous Review",
      description: "We don't just finish; we refine. Every project goes through deep testing for UI and logic."
    },
    {
      icon: Headphones,
      title: "4. Future Support",
      description: "Even after delivery, we're here for revisions and updates to ensure long-term success."
    }
  ];

  return (
    <section className="py-24 bg-white/[0.02] border-y border-white/5">
      <div className="max-w-7xl mx-auto px-4 text-center">
        <h2 className="text-sm font-bold text-brand uppercase tracking-widest mb-4">Our Methodology</h2>
        <h3 className="text-4xl font-display font-bold mb-16">The Dhurandhar Workflow</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="relative"
            >
              <div className="w-16 h-16 bg-brand/10 text-brand rounded-full flex items-center justify-center mx-auto mb-6 relative z-10 border border-brand/20">
                <step.icon size={28} />
              </div>
              
              {index < steps.length - 1 && (
                <div className="hidden md:block absolute top-8 left-1/2 w-full h-px bg-gradient-to-r from-brand/20 to-transparent -z-0" />
              )}
              
              <h4 className="text-xl font-bold mb-3">{step.title}</h4>
              <p className="text-sm text-white/50 leading-relaxed">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
