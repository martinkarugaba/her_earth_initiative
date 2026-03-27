"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";

export function EmpowermentHero() {
  return (
    <motion.header 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="relative pt-32 pb-20 px-8 max-w-7xl mx-auto min-h-[921px] flex flex-col md:flex-row items-center gap-12 overflow-hidden"
    >
      <div className="absolute inset-0 paper-overlay pointer-events-none"></div>
      
      {/* Background Organic Blob */}
      <div className="absolute -top-20 -left-20 w-[40rem] h-[40rem] organic-blob bg-bpf-primary/5 -z-10"></div>
      
      <div className="w-full md:w-1/2 z-10">
        <span className="inline-block text-[11px] font-bold uppercase tracking-[0.4em] text-bpf-secondary mb-6">
          Empathetic Growth
        </span>
        <h1 className="text-5xl md:text-7xl font-extrabold leading-[1.1] tracking-tighter text-bpf-on-surface mb-8 font-headline">
          Empowering the <br />Next Generation of <br />
          <span className="text-bpf-primary italic">Female Leaders</span>
        </h1>
        <p className="text-lg text-bpf-on-surface-variant max-w-md leading-relaxed mb-10">
          In the heart of Uganda, we are nurturing the roots of change by providing young women with the tools, wisdom, and resources to rewrite their own stories.
        </p>
        <div className="flex gap-4">
          <button className="signature-gradient text-bpf-on-primary-container px-10 py-5 rounded-full font-bold shadow-xl hover:scale-95 transition-transform">
            Get Involved
          </button>
          <button className="bg-bpf-surface-container-highest text-bpf-on-surface px-10 py-5 rounded-full font-bold hover:scale-95 transition-transform">
            Our Impact
          </button>
        </div>
      </div>
      
      <div className="w-full md:w-1/2 relative">
        <div className="relative z-10 arch-mask overflow-hidden aspect-[4/5] shadow-2xl">
          <img 
            alt="Ugandan woman portrait" 
            className="w-full h-full object-cover" 
            src="/images/childrenreceiveshoolmaterials.jpeg"
          />
        </div>
        
        {/* Decorative Layers */}
        <div className="absolute -bottom-6 -right-6 w-full h-full arch-mask border-2 border-bpf-primary/20 -z-10"></div>
        <div className="absolute -top-10 -left-10 w-32 h-32 organic-blob bg-bpf-secondary/10 -z-10"></div>
      </div>
    </motion.header>
  );
}
