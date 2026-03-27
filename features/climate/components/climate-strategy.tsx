"use client";

import Image from "next/image";
import { motion } from "motion/react";

export function ClimateStrategy() {
  return (
    <motion.section 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="bg-bpf-surface-container-low py-32 px-8 lg:px-24 relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="mb-24 flex flex-col md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <span className="text-[11px] font-bold uppercase tracking-[0.4em] text-bpf-secondary">Our Strategy</span>
            <h2 className="text-4xl md:text-6xl font-headline font-extrabold text-bpf-on-background mt-4">
              Pillars of <span className="italic text-bpf-primary">Impact</span>
            </h2>
          </div>
          <p className="text-bpf-on-surface-variant text-lg mt-6 md:mt-0 md:max-w-xs leading-relaxed">
            A holistic approach to weaving environmental health back into the community fabric.
          </p>
        </div>
        <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-start">
          
          {/* Climate-Resilient Practices (Arched Large Card) */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-6 relative z-10 group"
          >
            <div className="arch-mask overflow-hidden bg-white shadow-2xl hover:shadow-bpf-primary/10 transition-shadow duration-500">
              <div className="aspect-[4/5] relative overflow-hidden">
                <img 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
                  data-alt="Sustainable terrace farming in Uganda" 
                  src="/images/women-farming.jpeg"
                  alt="Terrace farming"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
                <div className="absolute bottom-12 left-10 right-10 text-white">
                  <div className="w-14 h-14 rounded-full bg-bpf-primary flex items-center justify-center mb-6">
                    <span className="material-symbols-outlined text-white text-3xl">eco</span>
                  </div>
                  <h3 className="text-3xl font-headline font-bold mb-4">Climate-Resilient Practices</h3>
                  <p className="text-white/80 leading-relaxed mb-6">Training smallholders in agroecology and sustainable water management for food security.</p>
                  <div className="flex gap-4">
                    <span className="px-3 py-1 bg-white/10 backdrop-blur-md rounded-full text-xs font-bold uppercase tracking-wider">Permaculture</span>
                    <span className="px-3 py-1 bg-white/10 backdrop-blur-md rounded-full text-xs font-bold uppercase tracking-wider">Irrigation</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column content */}
          <div className="lg:col-span-6 lg:mt-32 space-y-12">
            
            {/* Eco-Friendly Livelihoods */}
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-bpf-secondary-container/20 p-8 rounded-[4rem] flex flex-col md:flex-row gap-8 items-center relative overflow-hidden group"
            >
              <div className="absolute -right-12 -top-12 w-32 h-32 organic-blob bg-bpf-secondary/10"></div>
              <div className="w-48 h-48 shrink-0 pill-mask overflow-hidden border-8 border-white/50 shadow-xl z-20">
                <img 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
                  data-alt="Beekeeping project" 
                  src="/images/women-farming.jpeg"
                  alt="Beekeeping project"
                />
              </div>
              <div className="z-10">
                <h3 className="text-2xl font-headline font-bold mb-3 text-bpf-on-surface">Eco-Friendly Livelihoods</h3>
                <p className="text-bpf-on-surface-variant mb-6 text-sm leading-relaxed">Green jobs through beekeeping and solar energy cooperatives that protect forests while building wealth.</p>
                <button className="flex items-center gap-2 text-bpf-secondary font-bold text-sm uppercase tracking-widest hover:gap-4 transition-all">
                  View Cooperatives <span className="material-symbols-outlined text-lg">arrow_forward</span>
                </button>
              </div>
            </motion.div>

            {/* Youth-Led Advocacy */}
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="leaf-card bg-bpf-primary-container p-12 text-bpf-on-primary-container relative shadow-xl hover:-translate-y-2 transition-transform duration-300"
            >
              <span className="material-symbols-outlined text-5xl opacity-30 mb-6 block">campaign</span>
              <h3 className="text-2xl font-headline font-bold mb-4">Youth-Led Advocacy</h3>
              <p className="text-bpf-on-primary-container/80 leading-relaxed text-lg mb-8">
                Empowering the next generation to influence climate policy and lead mass community reforestation efforts.
              </p>
              <div className="flex -space-x-3 overflow-hidden">
                <div className="inline-block h-10 w-10 rounded-full ring-2 ring-bpf-primary-container bg-bpf-surface-container"></div>
                <div className="inline-block h-10 w-10 rounded-full ring-2 ring-bpf-primary-container bg-bpf-surface-container-high"></div>
                <div className="inline-block h-10 w-10 rounded-full ring-2 ring-bpf-primary-container bg-bpf-surface-container-highest"></div>
                <div className="flex items-center justify-center h-10 w-10 rounded-full ring-2 ring-bpf-primary-container bg-white text-[10px] font-bold text-bpf-primary">+2k</div>
              </div>
            </motion.div>

          </div>
          
        </div>
      </div>
      
      {/* Background Decorative Image */}
      <div className="hidden lg:block absolute -left-20 bottom-0 w-64 h-64 opacity-20 pointer-events-none">
        <img 
          className="w-full h-full object-contain mix-blend-multiply" 
          src="/images/women-farming.jpeg"
          alt="Decorative leaf"
        />
      </div>
    </motion.section>
  );
}
