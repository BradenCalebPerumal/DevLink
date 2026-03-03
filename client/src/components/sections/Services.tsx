import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Code2, Cloud, BrainCircuit, Smartphone, 
  Globe, Palette, Lock, GitMerge, X, ArrowRight
} from "lucide-react";

const services = [
  { id: 'custom-dev', icon: Code2, title: "Custom Software", desc: "Tailored applications built from the ground up for your specific business logic." },
  { id: 'cloud', icon: Cloud, title: "Cloud Architecture", desc: "Scalable, resilient AWS/GCP infrastructures that handle massive traffic effortlessly." },
  { id: 'ai', icon: BrainCircuit, title: "AI Integration", desc: "Embed LLMs and machine learning models to automate and innovate workflows." },
  { id: 'mobile', icon: Smartphone, title: "Mobile Apps", desc: "Native and cross-platform mobile experiences that users love." },
  { id: 'web', icon: Globe, title: "Web Platforms", desc: "High-performance, SEO-optimized web applications and portals." },
  { id: 'design', icon: Palette, title: "UI/UX Design", desc: "Striking interfaces that balance aesthetic beauty with usability." },
  { id: 'security', icon: Lock, title: "Cyber Security", desc: "Comprehensive audits and implementations to protect your digital assets." },
  { id: 'devops', icon: GitMerge, title: "DevOps", desc: "CI/CD pipelines that accelerate delivery while maintaining stability." },
];

export function Services() {
  const [activeService, setActiveService] = useState<string | null>(null);

  const handleCardClick = (id: string) => {
    setActiveService(id);
    setTimeout(() => {
      document.getElementById('service-detail')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 100);
  };

  const activeServiceData = services.find(s => s.id === activeService);

  return (
    <section id="services" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div>
            <h2 className="text-4xl md:text-5xl mb-4">Core <span className="text-gradient">Capabilities</span></h2>
            <p className="text-white/50 max-w-xl">Comprehensive technology solutions designed to solve complex challenges and drive growth.</p>
          </div>
        </div>

        {/* 8 Card Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-16">
          {services.map((service, i) => (
            <motion.button
              key={service.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              onClick={() => handleCardClick(service.id)}
              className={`text-left glass-panel p-6 rounded-xl transition-all duration-300 group
                ${activeService === service.id ? 'border-primary shadow-[0_0_20px_rgba(0,240,255,0.2)]' : 'hover:border-white/20'}
              `}
            >
              <service.icon className={`mb-4 transition-colors ${activeService === service.id ? 'text-primary' : 'text-white/60 group-hover:text-white'}`} size={32} />
              <h3 className="font-display font-semibold text-lg mb-2">{service.title}</h3>
              <p className="text-sm text-white/50 line-clamp-2">{service.desc}</p>
            </motion.button>
          ))}
        </div>

        {/* Detailed View Area */}
        <div id="service-detail" className="scroll-mt-32 min-h-[300px]">
          <AnimatePresence mode="wait">
            {activeServiceData ? (
              <motion.div
                key={activeServiceData.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="glass-panel rounded-2xl p-8 md:p-12 relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-[80px]" />
                
                <div className="flex justify-between items-start mb-8 relative z-10">
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 rounded-2xl bg-primary/20 flex items-center justify-center text-primary">
                      <activeServiceData.icon size={32} />
                    </div>
                    <h3 className="text-3xl font-display font-bold">{activeServiceData.title}</h3>
                  </div>
                  <button 
                    onClick={() => setActiveService(null)}
                    className="p-2 bg-white/5 hover:bg-white/10 rounded-full transition-colors"
                  >
                    <X size={20} className="text-white/60 hover:text-white" />
                  </button>
                </div>
                
                <div className="grid md:grid-cols-2 gap-12 relative z-10">
                  <div>
                    <p className="text-lg text-white/70 leading-relaxed mb-6">
                      {activeServiceData.desc} We dive deep into your requirements to architect a solution that not only meets today's needs but scales seamlessly for tomorrow's challenges.
                    </p>
                    <button className="flex items-center gap-2 text-primary font-medium hover:text-white transition-colors">
                      Discuss this service <ArrowRight size={16} />
                    </button>
                  </div>
                  <div className="space-y-4">
                    {/* Mock features list */}
                    {[1, 2, 3].map(item => (
                      <div key={item} className="flex items-center gap-3 p-4 rounded-lg bg-white/5 border border-white/5">
                        <div className="w-1.5 h-1.5 rounded-full bg-secondary" />
                        <span className="text-white/80">Premium feature integration block {item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            ) : (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="h-[300px] flex items-center justify-center border border-dashed border-white/10 rounded-2xl"
              >
                <p className="text-white/40 font-mono text-sm">Select a service to view details</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
}
