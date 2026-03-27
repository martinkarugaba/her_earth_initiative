"use client";

import Image from "next/image";
import { motion } from "motion/react";

export function ImpactSpotlight() {
  return (
    <motion.section 
      initial={{ opacity: 0, scale: 0.98 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="py-32 px-8 bg-bpf-surface"
    >
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-16">
        <div className="w-full md:w-2/5">
          <div className="relative">
            <div className="leaf-card overflow-hidden aspect-square shadow-2xl">
              <img 
                alt="Amina K." 
                className="w-full h-full object-cover" 
                src="/images/childrenreceiveshoolmaterials.jpeg"
              />
            </div>
            <div className="absolute -bottom-8 -left-8 w-40 h-40 bg-bpf-secondary organic-blob opacity-20 -z-10"></div>
          </div>
        </div>
        <div className="w-full md:w-3/5">
          <span className="text-[11px] font-bold uppercase tracking-[0.4em] text-bpf-secondary mb-6 block">Knowledge Weaving in Action</span>
          <div className="relative">
            <span className="material-symbols-outlined text-bpf-primary/10 text-9xl absolute -top-12 -left-8 -z-10">format_quote</span>
            <blockquote className="text-3xl md:text-4xl font-extrabold leading-tight text-bpf-on-surface mb-8 font-headline">
              "Blessed Pillars didn't just give me a scholarship; they gave me a <span className="text-bpf-primary italic">voice</span>. I realized that my education is not just for me—it's a tool to uplift my entire community."
            </blockquote>
            <cite className="not-italic">
              <div className="text-lg font-bold text-bpf-on-surface">Amina K.</div>
              <div className="text-sm font-bold uppercase tracking-widest text-bpf-primary">Scholarship Alumna &amp; Community Lead</div>
            </cite>
          </div>
        </div>
      </div>
    </motion.section>
  );
}
