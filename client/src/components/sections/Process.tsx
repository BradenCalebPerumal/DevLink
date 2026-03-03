import { motion } from "framer-motion";

const steps = [
  { num: "01", title: "Discovery", desc: "Deep dive into requirements, architecture planning, and strategy." },
  { num: "02", title: "Design", desc: "Crafting intuitive UX/UI and establishing design systems." },
  { num: "03", title: "Develop", desc: "Agile sprints, robust coding, and continuous integration." },
  { num: "04", title: "Deploy", desc: "Rigorous QA testing followed by scalable production launch." },
];

export function Process() {
  return (
    <section id="process" className="py-24 relative bg-black/40 border-y border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl mb-4">How We <span className="text-gradient-primary">Build</span></h2>
          <p className="text-white/50 max-w-2xl mx-auto">A streamlined, transparent methodology engineered for rapid delivery without compromising quality.</p>
        </div>

        <div className="relative">
          {/* Connecting Line (Horizontal on md+, vertical on mobile) */}
          <div className="absolute top-12 left-0 w-full h-[1px] bg-white/10 hidden md:block" />
          <div className="absolute top-0 left-6 w-[1px] h-full bg-white/10 md:hidden" />

          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8">
            {steps.map((step, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
                className="relative flex md:flex-col items-start gap-6 md:gap-0"
              >
                {/* Node */}
                <div className="relative z-10 w-12 h-12 md:mb-8 rounded-full bg-background border-2 border-primary/50 flex items-center justify-center shadow-[0_0_15px_rgba(0,240,255,0.3)] shrink-0">
                  <span className="font-mono text-sm text-primary">{step.num}</span>
                </div>
                
                {/* Content */}
                <div>
                  <h3 className="text-xl font-display font-bold mb-2">{step.title}</h3>
                  <p className="text-white/50 text-sm leading-relaxed">{step.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
