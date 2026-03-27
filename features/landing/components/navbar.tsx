"use client"

import Link from 'next/link';
import { useState } from 'react';

export function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md editorial-shadow">
      <div className="max-w-7xl mx-auto px-8 py-4 flex justify-between items-center relative">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3 text-2xl font-bold tracking-tighter text-[#0F5238] font-headline z-10 shrink-0">
          <img src="/logo/logo1.png" alt="Blessed Pillars Foundation Logo" className="h-10 md:h-12 w-10 md:w-12 object-cover rounded-full overflow-hidden shrink-0 bg-white" />
          <span className="hidden md:inline-block">Blessed Pillars Foundation</span>
        </Link>

        {/* Desktop Nav Links (Right-aligned) */}
        <div className="hidden lg:flex flex-1 justify-end gap-4 xl:gap-5 items-center z-0 font-medium text-[15px] tracking-wide text-bpf-on-surface-variant px-4 lg:px-6">
          <Link
            className="hover:text-[#0F5238] transition-colors duration-300"
            href="/"
          >
            Home
          </Link>
          <Link
            className="hover:text-[#0F5238] transition-colors duration-300"
            href="/our-story"
          >
            Our Story
          </Link>
          <div className="relative group">
            <button
              className="hover:text-[#0F5238] transition-colors duration-300 flex items-center gap-1 py-4 font-medium border-b-2 border-transparent hover:border-[#0F5238] mb-[-2px]"
              aria-expanded="false"
              aria-haspopup="true"
            >
              Programs
              <span className="material-symbols-outlined text-[16px] transition-transform duration-300 group-hover:rotate-180">expand_more</span>
            </button>
            <div className="absolute top-full left-1/2 -translate-x-1/2 pt-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible focus-within:opacity-100 focus-within:visible transition-all duration-300">
              <div className="bg-white/95 backdrop-blur-xl rounded-[1.5rem] editorial-shadow border border-white/20 p-3 w-[340px] flex flex-col gap-1 tracking-normal">
                <Link
                  href="/programs/empowerment"
                  className="px-4 py-3 hover:bg-bpf-surface-container-low rounded-xl text-sm font-medium text-bpf-on-surface transition-colors flex items-center justify-between group/link"
                >
                  <span className="flex-1">Empowerment of youth, women, & girls</span>
                  <span className="material-symbols-outlined text-[16px] opacity-0 -translate-x-2 group-hover/link:opacity-100 group-hover/link:translate-x-0 transition-all text-[#0F5238]">arrow_forward</span>
                </Link>
                <Link
                  href="/programs/climate"
                  className="px-4 py-3 hover:bg-bpf-surface-container-low rounded-xl text-sm font-medium text-bpf-on-surface transition-colors flex items-center justify-between group/link"
                >
                  <span className="flex-1">Climate Change & Environmental Protection</span>
                  <span className="material-symbols-outlined text-[16px] opacity-0 -translate-x-2 group-hover/link:opacity-100 group-hover/link:translate-x-0 transition-all text-[#0F5238]">arrow_forward</span>
                </Link>
                <Link
                  href="/programs/health"
                  className="px-4 py-3 hover:bg-bpf-surface-container-low rounded-xl text-sm font-medium text-bpf-on-surface transition-colors flex items-center justify-between group/link"
                >
                  <span className="flex-1">Health & Wellness Initiatives</span>
                  <span className="material-symbols-outlined text-[16px] opacity-0 -translate-x-2 group-hover/link:opacity-100 group-hover/link:translate-x-0 transition-all text-[#0F5238]">arrow_forward</span>
                </Link>
                <Link
                  href="/programs/development"
                  className="px-4 py-3 hover:bg-bpf-surface-container-low rounded-xl text-sm font-medium text-bpf-on-surface transition-colors flex items-center justify-between group/link"
                >
                  <span className="flex-1">Community Development Projects</span>
                  <span className="material-symbols-outlined text-[16px] opacity-0 -translate-x-2 group-hover/link:opacity-100 group-hover/link:translate-x-0 transition-all text-[#0F5238]">arrow_forward</span>
                </Link>
                <Link
                  href="/programs/capacity-building"
                  className="px-4 py-3 hover:bg-bpf-surface-container-low rounded-xl text-sm font-medium text-bpf-on-surface transition-colors flex items-center justify-between group/link"
                >
                  <span className="flex-1">Capacity Building</span>
                  <span className="material-symbols-outlined text-[16px] opacity-0 -translate-x-2 group-hover/link:opacity-100 group-hover/link:translate-x-0 transition-all text-[#0F5238]">arrow_forward</span>
                </Link>
                <Link
                  href="/programs/relief"
                  className="px-4 py-3 hover:bg-bpf-surface-container-low rounded-xl text-sm font-medium text-bpf-on-surface transition-colors flex items-center justify-between group/link"
                >
                  <span className="flex-1">Emergency Relief & Rehabilitation</span>
                  <span className="material-symbols-outlined text-[16px] opacity-0 -translate-x-2 group-hover/link:opacity-100 group-hover/link:translate-x-0 transition-all text-[#0F5238]">arrow_forward</span>
                </Link>
              </div>
            </div>
          </div>
          <Link
            className="hover:text-[#0F5238] transition-colors duration-300"
            href="/impact"
          >
            Impact
          </Link>
          <Link
            className="hover:text-[#0F5238] transition-colors duration-300"
            href="/community"
          >
            Community
          </Link>
          <Link
            className="hover:text-[#0F5238] transition-colors duration-300"
            href="/get-involved"
          >
            Get Involved
          </Link>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-6 z-10">
          <Link href="/donate" className="bg-[#0F5238] text-white px-6 py-2.5 rounded-full font-bold text-sm shadow hover:-translate-y-0.5 active:translate-y-0 hover:shadow-lg transition-all duration-300">
            Donate
          </Link>
          <button 
            className="lg:hidden text-[#0F5238]" 
            aria-label="Open menu"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            <span className="material-symbols-outlined">{isMobileMenuOpen ? 'close' : 'menu'}</span>
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      <div 
        className={`lg:hidden absolute top-full left-0 w-full bg-white/95 backdrop-blur-xl border-t border-bpf-surface-variant shadow-2xl transition-all duration-300 overflow-hidden ${
          isMobileMenuOpen ? 'max-h-screen py-6 opacity-100' : 'max-h-0 py-0 opacity-0'
        }`}
      >
        <div className="flex flex-col px-8 gap-6 text-[15px] font-medium text-bpf-on-surface-variant">
          <Link href="/" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-[#0F5238] transition-colors">Home</Link>
          <Link href="/our-story" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-[#0F5238] transition-colors">Our Story</Link>
          <Link href="/programs" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-[#0F5238] transition-colors">Programs</Link>
          <Link href="/impact" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-[#0F5238] transition-colors">Impact</Link>
          <Link href="/community" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-[#0F5238] transition-colors">Community</Link>
          <Link href="/get-involved" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-[#0F5238] transition-colors">Get Involved</Link>
        </div>
      </div>
    </nav>
  );
}
