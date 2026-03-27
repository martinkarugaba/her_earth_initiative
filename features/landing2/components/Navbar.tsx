"use client";

import { useState } from "react";

export function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 w-full z-50 bg-surface/80 backdrop-blur-[20px]">
      <div className="max-w-7xl mx-auto px-8 py-4 flex justify-between items-center">
        <div className="text-2xl font-bold tracking-tighter text-primary font-headline">
          Blessed Pillars
        </div>
        <div className="hidden md:flex gap-8 items-center">
          <a
            className="text-on-surface-variant font-medium font-plus-jakarta-sans text-sm tracking-wide uppercase hover:text-primary transition-colors duration-300"
            href="#"
          >
            Our Story
          </a>
          <a
            className="text-on-surface-variant font-medium font-plus-jakarta-sans text-sm tracking-wide uppercase hover:text-primary transition-colors duration-300"
            href="#"
          >
            Impact
          </a>
          <a
            className="text-on-surface-variant font-medium font-plus-jakarta-sans text-sm tracking-wide uppercase hover:text-primary transition-colors duration-300"
            href="#programs"
          >
            Programs
          </a>
          <a
            className="text-on-surface-variant font-medium font-plus-jakarta-sans text-sm tracking-wide uppercase hover:text-primary transition-colors duration-300"
            href="#"
          >
            Community
          </a>
        </div>
        <div className="flex items-center gap-4">
          <button className="bg-secondary text-white px-6 py-2.5 rounded-full font-bold text-sm scale-95 active:scale-100 transition-transform">
            Donate
          </button>
          <button 
            className="md:hidden text-primary"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <span className="material-symbols-outlined">{isMenuOpen ? "close" : "menu"}</span>
          </button>
        </div>
      </div>
      
      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-surface-container-low px-8 py-6 flex flex-col gap-6 editorial-shadow border-t border-outline-variant/20">
          <a
            className="text-on-surface font-bold font-plus-jakarta-sans text-lg tracking-wide uppercase hover:text-primary transition-colors"
            href="#"
            onClick={() => setIsMenuOpen(false)}
          >
            Our Story
          </a>
          <a
            className="text-on-surface font-bold font-plus-jakarta-sans text-lg tracking-wide uppercase hover:text-primary transition-colors"
            href="#"
            onClick={() => setIsMenuOpen(false)}
          >
            Impact
          </a>
          <a
            className="text-on-surface font-bold font-plus-jakarta-sans text-lg tracking-wide uppercase hover:text-primary transition-colors"
            href="#programs"
            onClick={() => setIsMenuOpen(false)}
          >
            Programs
          </a>
          <a
            className="text-on-surface font-bold font-plus-jakarta-sans text-lg tracking-wide uppercase hover:text-primary transition-colors"
            href="#"
            onClick={() => setIsMenuOpen(false)}
          >
            Community
          </a>
        </div>
      )}
    </nav>
  );
}
