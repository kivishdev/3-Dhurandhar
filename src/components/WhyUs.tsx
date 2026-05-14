import { motion } from "motion/react";
import { ShieldCheck, Zap, Users, HeartHandshake } from "lucide-react";

export default function WhyUs() {
  const points = [
    {
      icon: ShieldCheck,
      title: "Built on Trust",
      description: "We might be new, but our foundation is built on transparency. Every milestone is verified by the client before we move forward."
    },
    {
      icon: Zap,
      title: "Student-Led Excellence",
      description: "Fresh perspectives meet modern tech stacks. We bring the latest industry standards to your projects without the corporate overhead."
    },
    {
      icon: Users,
      title: "3 Dhurandhar Mastery",
      description: "Our 'Teen Dhurandhar' (Three Masters) philosophy means every project gets eyes from three distinct experts: Design, Code, and Logic."
    },
    {
      icon: HeartHandshake,
      title: "Real Revisions",
      description: "We don't just deliver and disappear. Our revision process ensures that the final product is exactly what you envisioned."
    }
  ];

  return (
    <section className="py-24 relative overflow-hidden bg-white/[0.01]">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-sm font-bold text-brand uppercase tracking-widest mb-4">Why Choose Us?</h2>
            <h3 className="text-4xl md:text-5xl font-display font-bold mb-8 leading-tight">
              A New Kind of <br />
              <span className="text-brand">Creative Force.</span>
            </h3>
            <p className="text-white/60 text-lg mb-8 leading-relaxed">
              We understand that choosing a new agency requires trust. That's why we've built our process around absolute clarity and "Teen Dhurandhar" oversight. We're not just freelancers; we're your digital partners.
            </p>
            <div className="flex flex-wrap gap-4">
              <div className="px-4 py-2 bg-brand/10 border border-brand/20 rounded-lg text-sm font-bold text-brand italic">
                #Trustworthy
              </div>
              <div className="px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-sm font-bold text-white/70 italic">
                #Innovative
              </div>
              <div className="px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-sm font-bold text-white/70 italic">
                #StudentLed
              </div>
            </div>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {points.map((point, index) => (
              <motion.div
                key={point.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="p-6 bg-white/5 border border-white/10 rounded-3xl hover:bg-white/[0.08] transition-all"
              >
                <div className="w-12 h-12 bg-brand/20 text-brand rounded-2xl flex items-center justify-center mb-4">
                  <point.icon size={24} />
                </div>
                <h4 className="text-lg font-bold mb-2">{point.title}</h4>
                <p className="text-sm text-white/50 leading-relaxed">
                  {point.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
