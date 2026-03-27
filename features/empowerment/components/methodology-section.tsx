"use client";

import { motion } from "motion/react";

export function MethodologySection() {
  return (
    <motion.section 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="bg-bpf-surface-container-low py-32 px-8"
    >
      <div className="max-w-7xl mx-auto">
        <div className="mb-20">
          <span className="text-[11px] font-bold uppercase tracking-[0.4em] text-bpf-primary mb-4 block">Our Methodology</span>
          <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight text-bpf-on-surface font-headline">
            A Three-Fold <span className="italic font-normal">Foundation</span> for Growth
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          
          {/* Pillar 1: Educational Excellence */}
          <div className="leaf-card bg-bpf-surface-container-lowest p-10 flex flex-col gap-6 editorial-shadow translate-y-0 md:translate-y-8">
            <div className="w-16 h-16 bg-bpf-primary-container/20 rounded-full flex items-center justify-center">
              <span className="material-symbols-outlined text-bpf-primary">school</span>
            </div>
            <h3 className="text-2xl font-bold text-bpf-on-surface font-headline">Educational Excellence</h3>
            <p className="text-bpf-on-surface-variant leading-relaxed">
              Beyond textbooks, we provide comprehensive scholarships and digital materials to ensure no young mind is left behind due to economic barriers.
            </p>
            <ul className="space-y-3 mt-4">
              <li className="flex items-center gap-3 text-sm font-bold text-bpf-primary">
                <span className="material-symbols-outlined text-sm">check_circle</span> 
                Tuition Coverage
              </li>
              <li className="flex items-center gap-3 text-sm font-bold text-bpf-primary">
                <span className="material-symbols-outlined text-sm">check_circle</span> 
                STEM Resources
              </li>
            </ul>
          </div>

          {/* Pillar 2: Vocational Skilling */}
          <div className="leaf-card-reverse bg-bpf-surface-container-lowest p-10 flex flex-col gap-6 editorial-shadow">
            <div className="w-16 h-16 bg-bpf-secondary-container/20 rounded-full flex items-center justify-center">
              <span className="material-symbols-outlined text-bpf-secondary">handyman</span>
            </div>
            <h3 className="text-2xl font-bold text-bpf-on-surface font-headline">Vocational Skilling</h3>
            <p className="text-bpf-on-surface-variant leading-relaxed">
              Hands-on mentorship that bridges the gap between learning and earning. We foster economic independence through mastery of market-ready skills.
            </p>
            <ul className="space-y-3 mt-4">
              <li className="flex items-center gap-3 text-sm font-bold text-bpf-secondary">
                <span className="material-symbols-outlined text-sm">check_circle</span> 
                Artisanship Mentorship
              </li>
              <li className="flex items-center gap-3 text-sm font-bold text-bpf-secondary">
                <span className="material-symbols-outlined text-sm">check_circle</span> 
                Digital Literacy
              </li>
            </ul>
          </div>

          {/* Pillar 3: Financial Foundations */}
          <div className="leaf-card bg-bpf-surface-container-lowest p-10 flex flex-col gap-6 editorial-shadow translate-y-0 md:translate-y-16">
            <div className="w-16 h-16 bg-bpf-tertiary-container/20 rounded-full flex items-center justify-center">
              <span className="material-symbols-outlined text-bpf-tertiary">payments</span>
            </div>
            <h3 className="text-2xl font-bold text-bpf-on-surface font-headline">Financial Foundations</h3>
            <p className="text-bpf-on-surface-variant leading-relaxed">
              Embedding financial resilience through Village Savings and Loan Associations (VSLA) and micro-savings programs for long-term security.
            </p>
            <ul className="space-y-3 mt-4">
              <li className="flex items-center gap-3 text-sm font-bold text-bpf-tertiary">
                <span className="material-symbols-outlined text-sm">check_circle</span> 
                VSLA Group Support
              </li>
              <li className="flex items-center gap-3 text-sm font-bold text-bpf-tertiary">
                <span className="material-symbols-outlined text-sm">check_circle</span> 
                Micro-grant Access
              </li>
            </ul>
          </div>

        </div>
      </div>
    </motion.section>
  );
}
