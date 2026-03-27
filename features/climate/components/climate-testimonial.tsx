"use client";

import Image from "next/image";
import { motion } from "motion/react";

export function ClimateTestimonial() {
  return (
    <motion.section 
      initial={{ opacity: 0, scale: 0.98 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="bg-bpf-surface-container-low py-32 px-8 lg:px-24 relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-12 gap-16 items-center">
          <div className="lg:col-span-5 relative">
            <div className="arched-portrait overflow-hidden shadow-2xl aspect-[3/4] bg-bpf-surface-container-highest border-8 border-white/50">
              <img 
                alt="Nalubega Sarah" 
                className="w-full h-full object-cover" 
                data-alt="Portrait of a smiling African woman in a rural setting" 
                src="/images/women-farming.jpeg"
              />
            </div>
            <div className="absolute -bottom-10 -right-10 w-40 h-40 organic-blob bg-bpf-primary/20 backdrop-blur-sm -z-10"></div>
          </div>
          <div className="lg:col-span-7">
            <span className="material-symbols-outlined text-bpf-primary text-7xl mb-10 opacity-40">format_quote</span>
            <blockquote className="text-3xl md:text-5xl font-headline font-extrabold text-bpf-on-surface leading-[1.2] mb-12 italic">
              "The climate training didn't just save my crops; it gave my children a future where they don't have to <span className="text-bpf-primary underline decoration-bpf-primary/30 underline-offset-8">fear the rain</span> or the drought. We are the guardians of our land now."
            </blockquote>
            <div className="flex items-center gap-6">
              <div className="h-px w-16 bg-bpf-primary/30"></div>
              <div>
                <div className="text-xl font-bold text-bpf-on-surface">Nalubega Sarah</div>
                <div className="text-sm font-bold text-bpf-secondary uppercase tracking-[0.3em]">Lead Farmer, Community Cooperative</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.section>
  );
}
