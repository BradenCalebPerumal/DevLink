import { motion } from "framer-motion";
import { GlowButton } from "@/components/ui/GlowButton";
import { Terminal, Database, Shield, Smartphone } from "lucide-react";

export function Hero() {
  const scrollToContact = () => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
  const scrollToServices = () => document.querySelector('#services')?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section className="relative min-h-screen flex flex-col justify-center pt-24 pb-16 overflow-hidden">
      {/* Background grid */}
      <div className="absolute inset-0 bg-grid-pattern opacity-40" />
      
      {/* Abstract Glowing Orbs */}
      <div className="absolute top-1/4 -left-32 w-96 h-96 bg-primary/20 rounded-full blur-[120px]" />
      <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-secondary/20 rounded-full blur-[120px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 flex-1 flex items-center">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center w-full">
          
          {/* Left Column: Copy */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="max-w-2xl"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass-panel mb-8 border-primary/30">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              <span className="text-xs font-medium text-primary uppercase tracking-wider">Next-Gen IT Solutions</span>
            </div>
            
            <h1 className="text-5xl sm:text-6xl lg:text-7xl leading-[1.1] mb-6">
              Building the Future of <br />
              <span className="text-gradient-primary glow-text-primary">Digital Experiences</span>
            </h1>
            
            <p className="text-lg sm:text-xl text-white/60 mb-10 leading-relaxed max-w-xl">
              We engineer ultra-modern software, robust cloud architectures, and seamless digital platforms that drive business transformation.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <GlowButton onClick={scrollToContact} variant="primary">
                Start a Project
              </GlowButton>
              <GlowButton onClick={scrollToServices} variant="glass">
                Explore Services
              </GlowButton>
            </div>
          </motion.div>

          {/* Right Column: Glass Tech Card */}
          <motion.div 
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="relative lg:ml-auto w-full max-w-md"
          >
            <div className="glass-panel p-6 rounded-2xl relative overflow-hidden aspect-[4/5] flex flex-col glow-box-primary">
              {/* Animated Scanline overlay */}
              <div className="absolute inset-0 scanline z-20 pointer-events-none" />
              
              <div className="flex items-center justify-between mb-8 pb-4 border-b border-white/10 z-10 relative">
                <div className="flex gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500/80" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                  <div className="w-3 h-3 rounded-full bg-green-500/80" />
                </div>
                <div className="text-xs text-white/40 font-mono">system_status.ts</div>
              </div>

              <div className="flex-1 font-mono text-sm space-y-4 z-10 relative text-white/70">
                <div className="flex items-center gap-3 bg-white/5 p-3 rounded-lg border border-white/5">
                  <Terminal size={18} className="text-primary" />
                  <span>Deployment ... <span className="text-green-400">Success</span></span>
                </div>
                <div className="flex items-center gap-3 bg-white/5 p-3 rounded-lg border border-white/5">
                  <Database size={18} className="text-secondary" />
                  <span>Data Sync ... <span className="text-green-400">Optimal</span></span>
                </div>
                <div className="flex items-center gap-3 bg-white/5 p-3 rounded-lg border border-white/5">
                  <Shield size={18} className="text-primary" />
                  <span>Security ... <span className="text-green-400">Active</span></span>
                </div>
                <div className="flex items-center gap-3 bg-white/5 p-3 rounded-lg border border-white/5 opacity-50">
                  <Smartphone size={18} />
                  <span>Mobile Build ... In Progress</span>
                </div>

                <div className="mt-8 pt-4 border-t border-white/5">
                  <p className="text-primary/80 animate-pulse">{'>'} system optimized for scale_</p>
                </div>
              </div>
            </div>
            
            {/* Floating decoration elements */}
            <div className="absolute -right-8 -bottom-8 w-24 h-24 bg-secondary/30 rounded-full blur-[40px]" />
          </motion.div>

        </div>
      </div>

      {/* Marquee Ticker at the bottom of hero */}
      <div className="absolute bottom-0 left-0 w-full border-t border-b border-white/5 bg-background/50 backdrop-blur-md overflow-hidden flex">
        <div className="flex whitespace-nowrap animate-marquee py-4">
          {[...Array(2)].map((_, i) => (
            <div key={i} className="flex items-center text-sm font-display uppercase tracking-widest text-white/40">
              <span className="mx-8">•</span>
              <span>Custom Software</span>
              <span className="mx-8">•</span>
              <span>Cloud Architecture</span>
              <span className="mx-8">•</span>
              <span>AI Integration</span>
              <span className="mx-8">•</span>
              <span>Mobile Apps</span>
              <span className="mx-8">•</span>
              <span>UI/UX Design</span>
              <span className="mx-8">•</span>
              <span>DevOps</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
