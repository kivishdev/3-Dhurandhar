import { useState, FormEvent } from "react";
import { motion } from "motion/react";
import { Send, CheckCircle, Clock, AlertCircle } from "lucide-react";

export default function OrderForm() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1500);
  };

  if (submitted) {
    return (
      <section id="order" className="py-20 scroll-mt-20">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <motion.div 
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="p-12 bg-white/5 border border-brand/20 rounded-[3rem] backdrop-blur-xl"
          >
            <div className="w-20 h-20 bg-brand/10 text-brand rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle size={40} />
            </div>
            <h3 className="text-3xl font-display font-bold mb-4">Request Received!</h3>
            <p className="text-white/60 mb-8">
              The Dhurandhar team will review your requirements and get back to you within 24 hours to discuss the next steps and provide a quote.
            </p>
            <button 
              onClick={() => setSubmitted(false)}
              className="text-brand font-semibold hover:underline"
            >
              Submit another request
            </button>
          </motion.div>
        </div>
      </section>
    );
  }

  return (
    <section id="order" className="py-20 scroll-mt-20 relative">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          <div>
            <h2 className="text-sm font-bold text-brand uppercase tracking-widest mb-4 text-center lg:text-left">Get Started</h2>
            <h3 className="text-4xl font-display font-bold mb-6 text-center lg:text-left">Kickstart Your Project</h3>
            <p className="text-white/60 text-lg mb-10 text-center lg:text-left leading-relaxed">
              Tell us about your project, expectations, and budget. Our team of expert student developers will turn your requirements into a production-ready reality.
            </p>
            
            <div className="space-y-6">
              {[
                { icon: Clock, title: "24h Response Time", desc: "We review every project within one business day." },
                { icon: AlertCircle, title: "Custom Requirements", desc: "No project is too complex for our specialized team." },
                { icon: CheckCircle, title: "Milestone Revisions", desc: "Iterative feedback keeps your project on track." },
              ].map((feature) => (
                <div key={feature.title} className="flex gap-4">
                  <div className="w-10 h-10 shrink-0 bg-brand/10 text-brand rounded-xl flex items-center justify-center">
                    <feature.icon size={20} />
                  </div>
                  <div>
                    <h4 className="font-bold mb-1">{feature.title}</h4>
                    <p className="text-sm text-white/50">{feature.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <motion.form 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            onSubmit={handleSubmit}
            className="p-8 md:p-10 bg-white/5 border border-white/10 rounded-[2.5rem] backdrop-blur-xl space-y-6 shadow-2xl"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-wider text-white/40 ml-1">Your Name</label>
                <input required type="text" placeholder="John Doe" className="w-full bg-white/5 border border-white/10 rounded-2xl px-4 py-3 outline-none focus:border-brand/50 transition-colors" />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-wider text-white/40 ml-1">Email Address</label>
                <input required type="email" placeholder="john@example.com" className="w-full bg-white/5 border border-white/10 rounded-2xl px-4 py-3 outline-none focus:border-brand/50 transition-colors" />
              </div>
            </div>
            
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider text-white/40 ml-1">Project Name</label>
              <input required type="text" placeholder="e.g. My Freelance Website" className="w-full bg-white/5 border border-white/10 rounded-2xl px-4 py-3 outline-none focus:border-brand/50 transition-colors" />
            </div>
            
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider text-white/40 ml-1">Requirements & Expectations</label>
              <textarea 
                required
                rows={4} 
                placeholder="Describe what you want to build and your expectations..." 
                className="w-full bg-white/5 border border-white/10 rounded-2xl px-4 py-3 outline-none focus:border-brand/50 transition-colors resize-none"
              />
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-wider text-white/40 ml-1">Expected Timeline</label>
                <select className="w-full bg-[#151515] border border-white/10 rounded-2xl px-4 py-3 outline-none focus:border-brand/50 transition-colors appearance-none">
                  <option>1-2 Weeks</option>
                  <option>2-4 Weeks</option>
                  <option>1-2 Months</option>
                  <option>Large Project (2+ Months)</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-wider text-white/40 ml-1">Estimated Budget</label>
                <input type="text" placeholder="e.g. $500 - $1000" className="w-full bg-white/5 border border-white/10 rounded-2xl px-4 py-3 outline-none focus:border-brand/50 transition-colors" />
              </div>
            </div>
            
            <button 
              disabled={loading}
              className="w-full bg-brand hover:bg-brand-dark text-white font-bold py-4 rounded-xl transition-all shadow-lg shadow-brand/20 flex items-center justify-center gap-3 disabled:opacity-50"
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <>
                  Submit Project Order
                  <Send size={18} />
                </>
              )}
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
