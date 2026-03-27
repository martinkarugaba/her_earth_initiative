"use client";

import Image from "next/image";
import { motion } from "motion/react";

export function ClimateHero() {
  return (
    <motion.section 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="relative px-6 lg:px-12 py-16 lg:py-24 max-w-7xl mx-auto pt-32 lg:pt-40"
    >
      <div className="grid lg:grid-cols-2 gap-12 items-center">
        <div className="z-10">
          <span className="text-bpf-primary font-bold tracking-[0.4em] text-[10px] uppercase block mb-4">
            ENVIRONMENTAL STEWARDSHIP
          </span>
          <h1 className="text-bpf-on-surface font-headline font-extrabold text-5xl lg:text-7xl leading-[1.1] tracking-tight mb-8">
            Cultivating Resilience, <span className="text-bpf-primary italic">Protecting Our Roots</span>
          </h1>
          <p className="text-bpf-on-surface-variant text-lg lg:text-xl leading-relaxed max-w-xl mb-10">
            At Blessed Pillars Foundation, we integrate environmental stewardship into our core work to safeguard health, food security, and the future of Uganda’s ecosystems.
          </p>
          <div className="flex flex-wrap gap-4">
            <button className="signature-gradient text-bpf-on-primary px-8 py-4 rounded-full font-bold shadow-xl hover:scale-95 transition-transform active:scale-90 flex items-center gap-2">
              <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>park</span>
              Sponsor a Tree
            </button>
            <button className="bg-bpf-surface-container-high text-bpf-primary px-8 py-4 rounded-full font-bold hover:bg-bpf-surface-container-highest transition-colors active:scale-95">
              Join our Eco-Volunteers
            </button>
          </div>
        </div>
        <div className="relative">
          <div className="rounded-tl-[8rem] rounded-tr-[1.5rem] rounded-br-[8rem] rounded-bl-[1.5rem] overflow-hidden shadow-2xl aspect-[4/5] bg-bpf-surface-container relative z-10 border-8 border-white/50">
            <img 
              className="w-full h-full object-cover" 
              data-alt="Lush green Ugandan forest restoration landscape" 
              src="/images/women-farming.jpeg"
              alt="Ugandan forest restoration"
            />
          </div>
          <div className="absolute -bottom-10 -left-10 w-48 h-48 rounded-full bg-[#fcdbc3] -z-10"></div>
        </div>
      </div>
    </motion.section>
  );
}
