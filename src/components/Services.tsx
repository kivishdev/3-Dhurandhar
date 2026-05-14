import { motion } from "motion/react";
import { Laptop, Palette, Search, Rocket, Braces, Layers } from "lucide-react";

const SERVICES = [
  {
    icon: Laptop,
    title: "Web Development",
    description: "Production-ready, responsive websites built with modern frameworks like React and Vite.",
    features: ["Custom Web Apps", "E-commerce Sites", "Landing Pages"]
  },
  {
    icon: Palette,
    title: "UI/UX Design",
    description: "User-centric designs that are both beautiful and functional, ensuring high conversion.",
    features: ["Wireframing", "Prototyping", "Visual Identity"]
  },
  {
    icon: Braces,
    title: "API Integration",
    description: "Seamlessly connecting your platform with third-party services like Stripe, Google, or AI APIs.",
    features: ["Custom Backends", "OAuth Flows", "Data Syncing"]
  },
  {
    icon: Search,
    title: "SEO Optimization",
    description: "Boosting your visibility on search engines with technical SEO and performance auditing.",
    features: ["Speed Audits", "Metadata Tuning", "Indexing Help"]
  },
  {
    icon: Layers,
    title: "Project Consultation",
    description: "Helping students structure their project requirements and technical architecture.",
    features: ["Tech Stack Selection", "Database Schema", "Architecture Review"]
  },
  {
    icon: Rocket,
    title: "Full-Stack Setup",
    description: "End-to-end deployment and scaling strategies for complex application needs.",
    features: ["Cloud Deployment", "Database Hosting", "CI/CD Support"]
  }
];

export default function Services() {
  return (
    <section id="services" className="py-24 bg-[#0a0a0a] relative overflow-hidden">
      {/* Decorative Gradient */}
      <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-brand/5 blur-[100px] rounded-full" />
      
      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-brand font-bold uppercase tracking-[0.2em] text-xs mb-4"
          >
            What we do
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-display font-bold mb-6"
          >
            Elite Solutions for <span className="text-brand">Every Challenge</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-white/60 text-lg"
          >
            We don't just write code; we build digital assets that drive results. 
            Leverage our expertise to build projects that stand out.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              className="p-8 bg-white/5 border border-white/10 rounded-3xl hover:border-brand/40 transition-all group"
            >
              <div className="w-14 h-14 bg-brand/10 text-brand rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-brand group-hover:text-white transition-all duration-300">
                <service.icon size={28} />
              </div>
              <h3 className="text-2xl font-display font-bold mb-4">{service.title}</h3>
              <p className="text-white/50 text-sm mb-6 leading-relaxed">
                {service.description}
              </p>
              <ul className="space-y-3">
                {service.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-3 text-xs font-semibold text-white/70">
                    <div className="w-1.5 h-1.5 bg-brand rounded-full" />
                    {feature}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
