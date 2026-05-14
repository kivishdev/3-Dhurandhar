import { Instagram, Twitter, Linkedin, Github } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 bg-brand rounded-lg flex items-center justify-center font-display font-bold italic text-white">
                3D
              </div>
              <span className="font-display font-bold text-xl tracking-tight">
                3 <span className="text-brand text-sm italic">Dhurandhar</span>
              </span>
            </div>
            <p className="text-white/50 max-w-sm mb-6 leading-relaxed">
              Crafting premium digital experiences for the next generation of students and entrepreneurs. 
              The student freelancing agency you can trust.
            </p>
            <div className="flex gap-4">
              {[Twitter, Instagram, Linkedin, Github].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center hover:bg-brand hover:text-white transition-all">
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>
          
          <div>
            <h4 className="font-bold mb-6 text-sm uppercase tracking-wider text-white/40">Quick Links</h4>
            <ul className="space-y-4 text-sm text-white/60">
              <li><a href="#portfolio" className="hover:text-brand transition-colors">Portfolio</a></li>
              <li><a href="#services" className="hover:text-brand transition-colors">Services</a></li>
              <li><a href="#order" className="hover:text-brand transition-colors">Order Now</a></li>
              <li><a href="#" className="hover:text-brand transition-colors">About Us</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-bold mb-6 text-sm uppercase tracking-wider text-white/40">Contact Us</h4>
            <ul className="space-y-4 text-sm text-white/60">
              <li>contact@3dhurandhar.com</li>
              <li>+91 (800) 123-4567</li>
              <li>New Delhi, India</li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-white/5 pt-10 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-white/30">
          <p>© 2024 3 Dhurandhar Agency. Built with ❤️ by Students for Students.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
