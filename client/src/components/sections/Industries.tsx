import { motion } from "framer-motion";
import { LineChart, Stethoscope, ShoppingCart } from "lucide-react";

export function Industries() {
  const industries = [
    { icon: LineChart, title: "FinTech", desc: "Secure trading platforms, payment gateways, and blockchain solutions." },
    { icon: Stethoscope, title: "Healthcare", desc: "HIPAA-compliant patient portals, telehealth, and data management." },
    { icon: ShoppingCart, title: "E-Commerce", desc: "High-conversion storefronts, inventory systems, and custom checkout flows." },
  ];

  return (
    <section className="py-24 relative overflow-hidden">
      
      {/* Abstract Background */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full max-w-[1000px] max-h-[500px] bg-secondary/10 blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="grid lg:grid-cols-3 gap-12 items-center mb-16">
          <div className="lg:col-span-1">
            <h2 className="text-4xl md:text-5xl mb-6 leading-tight">Expertise <br/>Across <span className="text-gradient">Sectors</span></h2>
            <p className="text-white/70">We adapt our technological prowess to solve the unique regulatory and scaling challenges of your specific industry.</p>
          </div>
          
          <div className="lg:col-span-2 grid sm:grid-cols-3 gap-4">
            {industries.map((ind, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass-panel p-6 rounded-2xl flex flex-col items-center text-center hover:-translate-y-2 transition-transform duration-300"
              >
                <div className="w-12 h-12 rounded-full bg-white/10 border border-white/20 flex items-center justify-center mb-4 text-white">
                  <ind.icon size={24} />
                </div>
                <h3 className="font-display font-semibold mb-2 text-white">{ind.title}</h3>
                <p className="text-xs text-white/70">{ind.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>

      </div>

      {/* Endless Industry Ticker */}
      <div className="w-full border-y border-white/10 bg-white/[0.02] py-6 flex overflow-hidden">
        <div className="flex whitespace-nowrap animate-marquee-slow">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="flex items-center text-4xl font-display font-bold text-white/20 uppercase tracking-tighter">
              <span className="mx-12">Finance</span>
              <span className="mx-12 text-transparent text-stroke outline-text border-white/40">Healthcare</span>
              <span className="mx-12">Logistics</span>
              <span className="mx-12 text-transparent text-stroke outline-text border-white/40">Retail</span>
              <span className="mx-12">Education</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
