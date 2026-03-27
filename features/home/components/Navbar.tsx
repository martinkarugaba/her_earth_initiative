"use client";

import Link from "next/link";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { IconMenu2, IconX } from "@tabler/icons-react";

const navLinks = [
  { label: "Home", href: "#" },
  { label: "Our Work", href: "#work" },
  { label: "Impact", href: "#impact" },
  { label: "Stories", href: "#stories" },
  { label: "About", href: "#about" },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav className="bg-stone-50/80 backdrop-blur-md sticky top-0 z-50">
      <div className="flex justify-between items-center w-full px-6 py-4 max-w-7xl mx-auto">
        {/* Logo */}
        <div className="text-xl font-bold tracking-tighter text-emerald-900 font-headline">
          Blessed Pillars
        </div>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-8 font-headline font-medium text-sm tracking-tight">
          {navLinks.map((link, i) => (
            <Link
              key={link.label}
              href={link.href}
              className={
                i === 0
                  ? "text-emerald-900 font-bold border-b-2 border-orange-600 pb-1"
                  : "text-stone-600 hover:text-emerald-800 transition-colors"
              }
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* CTA + mobile toggle */}
        <div className="flex items-center gap-3">
          <Button className="bg-[#003925] text-white hover:bg-[#0f5238] px-6 py-2 h-auto rounded-full font-headline font-bold transition-all scale-95 active:opacity-80">
            Donate
          </Button>
          <button
            className="md:hidden p-2 text-emerald-900"
            onClick={() => setMobileOpen((o) => !o)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <IconX size={24} /> : <IconMenu2 size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="md:hidden bg-stone-50/95 backdrop-blur-xl px-6 pb-6 space-y-4 font-headline font-medium">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="block py-2 text-stone-600 hover:text-emerald-800 transition-colors"
              onClick={() => setMobileOpen(false)}
            >
              {link.label}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
}
