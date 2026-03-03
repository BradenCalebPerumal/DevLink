import { ArrowUpRight } from "lucide-react";
import logo from "@assets/PP_LOGO_1772544773702.png";

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative border-t border-white/10 bg-background/50 backdrop-blur-sm pt-20 pb-10 overflow-hidden">
      {/* Decorative glows */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full max-w-3xl h-[200px] bg-primary/10 blur-[100px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8 mb-16">
          
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-6">
              <img src={logo} alt="DevLinkSA Logo" className="h-10 w-auto grayscale brightness-200" />
              <span className="font-display font-bold text-2xl text-white">
                DevLink<span className="text-primary">SA</span>
              </span>
            </div>
            <p className="text-white/60 max-w-sm leading-relaxed mb-8">
              Architecting the future of digital experiences with cutting-edge technology, striking design, and scalable infrastructure.
            </p>
          </div>

          <div>
            <h4 className="font-display font-semibold text-white mb-6">Navigation</h4>
            <ul className="space-y-4">
              {['About', 'Services', 'Process', 'Work'].map(link => (
                <li key={link}>
                  <a href={`#${link.toLowerCase()}`} className="text-white/60 hover:text-primary transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display font-semibold text-white mb-6">Connect</h4>
            <ul className="space-y-4">
              <li>
                <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-white/60 hover:text-secondary transition-colors flex items-center gap-2 group">
                  Instagram <ArrowUpRight size={14} className="group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-transform" />
                </a>
              </li>
              <li>
                <a href="https://wa.me/27671370027" target="_blank" rel="noopener noreferrer" className="text-white/60 hover:text-secondary transition-colors flex items-center gap-2 group">
                  WhatsApp <ArrowUpRight size={14} className="group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-transform" />
                </a>
              </li>
              <li>
                <a href="https://tiktok.com" target="_blank" rel="noopener noreferrer" className="text-white/60 hover:text-secondary transition-colors flex items-center gap-2 group">
                  TikTok <ArrowUpRight size={14} className="group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-transform" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between pt-8 border-t border-white/10">
          <p className="text-white/40 text-sm mb-4 md:mb-0">
            © {new Date().getFullYear()} DevLinkSA. All rights reserved.
          </p>
          
          <button 
            onClick={scrollToTop}
            className="flex items-center gap-2 text-sm font-medium text-white/60 hover:text-white group"
          >
            Back to Top
            <div className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-primary/20 group-hover:border-primary/50 group-hover:text-primary transition-all">
              <ArrowUpRight size={16} className="-rotate-45" />
            </div>
          </button>
        </div>
      </div>
    </footer>
  );
}
