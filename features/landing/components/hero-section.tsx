"use client";

import Image from "next/image";
import Link from 'next/link';
import { motion } from "motion/react";

export function HeroSection() {
  return (
    <motion.section 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="relative max-w-7xl mx-auto px-8 py-16 md:py-32 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center"
    >
      {/* Text Column */}
      <div className="z-10">
        <div className="inline-block px-4 py-1.5 bg-bpf-primary-fixed text-bpf-on-primary-fixed rounded-full text-xs font-bold tracking-widest uppercase mb-6">
          Youth & Women Focus
        </div>
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight leading-[1.1] mb-8 text-bpf-on-surface font-headline">
          Beacons of{" "}
          <span className="text-bpf-primary italic">hope</span> and
          compassion.
        </h1>
        <p className="text-lg md:text-xl text-bpf-on-surface-variant leading-relaxed max-w-xl mb-10">
          Blessed Pillars Foundation empowers communities in the Rwenzori region—including Fort Portal, Kyenjojo, Kabarole, and Bunyangabu—with a special focus on youth, women, and girls.
        </p>
        <div className="flex flex-wrap gap-4">
          <button className="px-8 py-4 bg-bpf-primary text-bpf-on-primary rounded-full font-bold signature-gradient editorial-shadow hover:opacity-90 transition-opacity">
            Join Our Mission
          </button>
          <Link
            className="px-8 py-4 text-bpf-primary font-bold flex items-center gap-2 hover:translate-x-1 transition-transform"
            href="#programs"
          >
            Explore Our Programs
            <span className="material-symbols-outlined">arrow_forward</span>
          </Link>
        </div>
      </div>

      {/* Asymmetric Hero Visuals */}
      <div className="relative">
        {/* Background blur blob */}
        <div className="absolute -top-12 -right-12 w-64 h-64 bg-bpf-secondary-fixed rounded-full mix-blend-multiply blur-3xl opacity-30" />

        <div className="relative z-10 grid grid-cols-2 gap-4">
          <div className="leaf-shape-tl-br overflow-hidden editorial-shadow h-80">
            <img
              alt="Confident woman professional in community leadership"
              className="w-full h-full object-cover"
              src="/images/childrenreceiveshoolmaterials.jpeg"
            />
          </div>
          <div className="leaf-shape-tr-bl overflow-hidden editorial-shadow h-64 mt-12">
            <img
              alt="Lush green garden representing sustainable growth"
              className="w-full h-full object-cover"
              src="/images/women-farming.jpeg"
            />
          </div>
        </div>

        {/* Impact Chip Overlap */}
        <div className="absolute bottom-8 left-8 md:-left-8 z-20 bg-bpf-surface-container-highest p-6 rounded-[1.5rem] editorial-shadow max-w-[240px]">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 bg-bpf-primary-fixed rounded-full flex items-center justify-center">
              <span className="material-symbols-outlined text-bpf-on-primary-fixed">
                face_3
              </span>
            </div>
            <span className="text-2xl font-bold font-headline text-bpf-on-surface">
              60%+
            </span>
          </div>
          <p className="text-sm text-bpf-on-surface-variant font-medium">
            Targeting girls and young women in our empowerment initiatives.
          </p>
        </div>
      </div>
    </motion.section>
  );
}
