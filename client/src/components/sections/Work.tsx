import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

export function Work() {
  const projects = [
    {
      title: "Nexus Global",
      category: "FinTech Platform",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1000&auto=format&fit=crop", // abstract data dashboard
      color: "from-cyan-500/80"
    },
    {
      title: "Aura Health",
      category: "Mobile App",
      image: "https://images.unsplash.com/photo-1616077168712-fc6c788db4af?q=80&w=1000&auto=format&fit=crop", // abstract clean minimal structure
      color: "from-purple-500/80"
    },
    {
      title: "Vortex Analytics",
      category: "AI Data Viz",
      image: "https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?q=80&w=1000&auto=format&fit=crop", // abstract tech chart
      color: "from-blue-500/80"
    },
    {
      title: "Omni Store",
      category: "E-Commerce Headless",
      image: "https://images.unsplash.com/photo-1558655146-d09347e92766?q=80&w=1000&auto=format&fit=crop", // abstract geometric
      color: "from-indigo-500/80"
    }
  ];

  return (
    <section id="work" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex justify-between items-end mb-16">
          <div>
            <h2 className="text-4xl md:text-5xl mb-4">Featured <span className="text-gradient">Work</span></h2>
            <p className="text-white/50">A glimpse into the digital products we've brought to life.</p>
          </div>
          <button className="hidden md:flex items-center gap-2 text-sm font-medium hover:text-primary transition-colors">
            View All Projects <ArrowUpRight size={16} />
          </button>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={`relative group rounded-3xl overflow-hidden aspect-[4/3] sm:aspect-[16/9] cursor-pointer`}
            >
              {/* Image */}
              <div className="absolute inset-0 bg-zinc-900">
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover opacity-50 mix-blend-luminosity group-hover:scale-105 group-hover:opacity-70 transition-all duration-700"
                />
              </div>
              
              {/* Gradient Overlay */}
              <div className={`absolute inset-0 bg-gradient-to-t ${project.color} to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-500`} />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />

              {/* Content */}
              <div className="absolute inset-0 p-8 flex flex-col justify-end">
                <div className="translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  <p className="text-white/70 font-mono text-sm mb-2">{project.category}</p>
                  <div className="flex justify-between items-center">
                    <h3 className="text-3xl font-display font-bold text-white">{project.title}</h3>
                    <div className="w-12 h-12 rounded-full glass-panel flex items-center justify-center opacity-0 group-hover:opacity-100 -translate-x-4 group-hover:translate-x-0 transition-all duration-500 delay-100">
                      <ArrowUpRight className="text-white" />
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        
        <button className="md:hidden mt-8 w-full py-4 rounded-xl border border-white/10 text-white/70 hover:text-white flex items-center justify-center gap-2">
          View All Projects <ArrowUpRight size={16} />
        </button>

      </div>
    </section>
  );
}
