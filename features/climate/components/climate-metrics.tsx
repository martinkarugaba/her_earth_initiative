"use client";

import { motion } from "motion/react";

export function ClimateMetrics() {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const item = {
    hidden: { opacity: 0, scale: 0.95 },
    show: { opacity: 1, scale: 1, transition: { duration: 0.5, ease: "easeOut" } }
  };

  return (
    <motion.section 
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="px-8 lg:px-24 py-32 bg-bpf-surface overflow-hidden relative"
    >
      <div className="max-w-7xl mx-auto relative">
        <motion.div 
          variants={container as any}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-0 items-center"
        >
          {/* Metric 1: Arched Overlap */}
          <motion.div variants={item as any} className="relative z-10 group">
            <div className="arch-mask bg-bpf-surface-container-high p-12 aspect-[4/5] flex flex-col justify-end transform hover:-translate-y-4 transition-transform duration-500 shadow-xl">
              <span className="material-symbols-outlined text-bpf-primary text-5xl mb-6">forest</span>
              <div className="text-6xl font-black text-bpf-on-surface mb-2 tracking-tighter">50,000+</div>
              <p className="text-sm font-bold uppercase tracking-[0.3em] text-bpf-on-surface-variant">Tree Planting Goal</p>
            </div>
          </motion.div>
          
          {/* Metric 2: Floating Circular Shape */}
          <motion.div variants={item as any} className="relative z-20 -mx-4 md:-mx-12 group">
            <div className="w-full aspect-square rounded-full bg-bpf-primary text-bpf-on-primary p-12 flex flex-col items-center justify-center text-center shadow-2xl md:scale-110">
              <span className="material-symbols-outlined text-bpf-primary-fixed text-5xl mb-6">campaign</span>
              <div className="text-6xl font-black mb-2 tracking-tighter">125k</div>
              <p className="text-sm font-bold uppercase tracking-[0.3em] opacity-80">Awareness Reach</p>
            </div>
          </motion.div>
          
          {/* Metric 3: Inverse Arched Overlap */}
          <motion.div variants={item as any} className="relative z-10 group mt-12 md:mt-0">
            <div className="rounded-b-[12rem] rounded-t-[2rem] bg-bpf-secondary-container/40 p-12 aspect-[4/5] flex flex-col transform hover:translate-y-4 transition-transform duration-500 shadow-xl">
              <span className="material-symbols-outlined text-bpf-secondary text-5xl mb-6">area_chart</span>
              <div className="text-6xl font-black text-bpf-on-surface mb-2 tracking-tighter">850</div>
              <p className="text-sm font-bold uppercase tracking-[0.3em] text-bpf-on-surface-variant">Hectares Restored</p>
            </div>
          </motion.div>
        </motion.div>
      </div>
      
      {/* Ambient Background shapes */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-96 h-96 organic-blob bg-bpf-primary/5 blur-3xl -z-10"></div>
      <div className="absolute bottom-0 right-0 w-80 h-80 organic-blob bg-bpf-secondary/5 blur-3xl -z-10"></div>
    </motion.section>
  );
}
