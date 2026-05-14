import { motion } from "motion/react";
import { ExternalLink, Tag } from "lucide-react";

const PROJECTS = [
  {
    title: "EcoTrack",
    category: "SaaS Dashboard",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800",
    description: "A sustainability tracking platform for small enterprises.",
  },
  {
    title: "Nova Bloom",
    category: "E-commerce",
    image: "https://images.unsplash.com/photo-1556742044-3c52d6e88c02?auto=format&fit=crop&q=80&w=800",
    description: "Modern floral delivery service with custom build logic.",
  },
  {
    title: "Zenith Portfolio",
    category: "Creative Site",
    image: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&q=80&w=800",
    description: "Minimalist portfolio for high-end photography studio.",
  }
];

export default function Portfolio() {
  return (
    <section id="portfolio" className="py-20 bg-white/[0.02]">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div className="max-w-xl">
            <h2 className="text-sm font-bold text-brand uppercase tracking-widest mb-4">Portfolio</h2>
            <h3 className="text-4xl font-display font-bold">Recent Projects</h3>
            <p className="mt-4 text-white/60">A showcase of the diverse projects we've brought to life for our clients.</p>
          </div>
          <a href="#" className="text-sm font-semibold text-brand flex items-center gap-2 hover:underline">
            View All Projects
            <ExternalLink size={14} />
          </a>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {PROJECTS.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group bg-[#111] rounded-3xl overflow-hidden border border-white/10 hover:border-brand/30 transition-all shadow-xl"
            >
              <div className="relative aspect-video overflow-hidden">
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex items-end p-6 opacity-0 group-hover:opacity-100 transition-opacity">
                   <button className="bg-white text-black text-xs font-bold px-4 py-2 rounded-full uppercase tracking-wider">
                     View Case Study
                   </button>
                </div>
              </div>
              <div className="p-6">
                <div className="flex items-center gap-2 text-brand text-xs font-bold uppercase mb-3 ring-1 ring-brand/20 w-fit px-2 py-0.5 rounded">
                  <Tag size={10} />
                  {project.category}
                </div>
                <h4 className="text-xl font-display font-bold mb-2">{project.title}</h4>
                <p className="text-sm text-white/50 leading-relaxed">{project.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
