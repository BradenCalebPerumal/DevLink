import { motion } from "framer-motion";
import { Target, Zap, ShieldCheck } from "lucide-react";

export function About() {
  const cards = [
    {
      icon: Target,
      title: "Our Mission",
      desc: "To empower businesses with scalable, high-performance technology that turns complex problems into elegant digital solutions.",
      color: "text-primary"
    },
    {
      icon: Zap,
      title: "Our Approach",
      desc: "We combine engineering rigor with design excellence, ensuring every line of code contributes to a frictionless user experience.",
      color: "text-secondary"
    },
    {
      icon: ShieldCheck,
      title: "Our Guarantee",
      desc: "Uncompromising quality, military-grade security, and architecture built to handle tomorrow's scale today.",
      color: "text-white"
    }
  ];

  return (
    <section id="about" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl mb-4"
          >
            Engineering <span className="text-gradient">Excellence</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg text-white/50 max-w-2xl mx-auto"
          >
            We don't just write code; we architect solutions that become the backbone of your digital business.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {cards.map((card, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="glass-panel p-8 rounded-2xl group hover:border-primary/30 transition-colors duration-500 relative overflow-hidden"
            >
              {/* Subtle hover background glow */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <div className={`w-14 h-14 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center mb-6 ${card.color}`}>
                <card.icon size={28} />
              </div>
              
              <h3 className="text-xl font-display font-semibold mb-3 relative z-10">{card.title}</h3>
              <p className="text-white/60 leading-relaxed relative z-10">
                {card.desc}
              </p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
