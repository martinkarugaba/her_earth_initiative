"use client";

import { motion } from "motion/react";

export function ClimateCta() {
  return (
    <motion.section 
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="py-32 px-8 lg:px-24 relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        <div className="rounded-[4rem] p-12 md:p-24 relative overflow-hidden shadow-2xl flex flex-col items-center text-center" style={{ backgroundColor: "#0F5238" }}>
          
          {/* Organic Accent Circles in CTA */}
          <div className="absolute -top-24 -left-24 w-80 h-80 rounded-full bg-white/10 blur-2xl"></div>
          <div className="absolute -bottom-32 -right-32 w-[30rem] h-[30rem] rounded-full bg-bpf-primary-container/20 blur-3xl"></div>
          
          <div className="relative z-10 max-w-3xl">
            <h2 className="text-white text-5xl md:text-7xl font-headline font-extrabold tracking-tight mb-8">
              Ready to plant the <span className="italic text-bpf-primary-fixed">seeds of change?</span>
            </h2>
            <p className="text-white/80 text-lg md:text-xl leading-relaxed mb-16 max-w-2xl mx-auto">
              Your support fuels the environmental revolution. Whether through donation or action, you are the pillar we need to protect Uganda's future.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <button className="bg-white text-bpf-primary px-12 py-5 rounded-full font-bold text-lg hover:bg-bpf-primary-fixed transition-all shadow-xl hover:-translate-y-1">
                Sponsor a Tree
              </button>
              <button className="bg-white/10 backdrop-blur-md border-2 border-white/20 text-white px-12 py-5 rounded-full font-bold text-lg hover:bg-white/20 transition-all hover:-translate-y-1">
                Join our Eco-Volunteers
              </button>
            </div>
          </div>
        </div>
      </div>
    </motion.section>
  );
}
