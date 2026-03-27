"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const navLinks = [
  { href: "/", label: "Home", matchPaths: ["/"] },
  { href: "/about", label: "About", matchPaths: ["/about", "/our-story"] },
  { href: "/programs", label: "Programs", matchPaths: ["/programs"] },
  { href: "/get-involved", label: "Get Involved", matchPaths: ["/get-involved"] },
  { href: "/contact", label: "Contact", matchPaths: ["/contact"] },
];

export function Navbar() {
  const pathname = usePathname();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const isActiveRoute = (paths: string[]) => {
    return paths.some(
      (path) =>
        path === "/"
          ? pathname === "/"
          : pathname === path || pathname.startsWith(`${path}/`),
    );
  };

  return (
    <header className="fixed top-0 w-full z-100 bg-bpf-surface/80 backdrop-blur-xl">
      <nav className="flex justify-between items-center px-6 md:px-12 py-6 max-w-screen-2xl mx-auto">
        <Link 
          href="/" 
          className="flex items-center gap-3 text-xl md:text-2xl font-extrabold tracking-tighter text-bpf-primary-container z-10"
        >
          <div className="relative w-10 h-10 md:w-12 md:h-12 flex-shrink-0 rounded-full overflow-hidden">
            <Image 
              src="/logo/logo1.png" 
              alt="Blessed Pillars Foundation Logo" 
              fill 
              className="object-contain"
              priority
            />
          </div>
          <span className="hidden sm:inline">Blessed Pillars Foundation</span>
          <span className="sm:hidden">BPF</span>
        </Link>
        
        <div className="hidden md:flex items-center gap-x-10">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className={`font-body transition-colors ${
                isActiveRoute(link.matchPaths)
                  ? "text-bpf-primary font-bold"
                  : "text-bpf-on-surface-variant hover:text-bpf-primary"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </div>
        
        <div className="hidden md:block">
          <Link
            href="/donate"
            className="bg-bpf-primary text-bpf-on-primary px-8 py-3 rounded-full font-bold tracking-tight hover:opacity-80 transition-all duration-300 scale-95 hover:scale-100 active:scale-95 inline-block"
          >
            Donate
          </Link>
        </div>

        {/* Mobile menu toggle */}
        <button
          type="button"
          className="md:hidden z-10 w-10 h-10 rounded-full bg-bpf-surface-container-high text-bpf-primary flex items-center justify-center"
          aria-expanded={isMobileMenuOpen}
          onClick={() => setIsMobileMenuOpen((prev) => !prev)}
        >
          <span className="material-symbols-outlined text-[20px]">
            {isMobileMenuOpen ? "close" : "menu"}
          </span>
        </button>

        {/* Mobile menu */}
        <div
          className={`absolute top-full left-0 w-full bg-bpf-surface md:hidden transition-all duration-300 overflow-hidden shadow-xl ${
            isMobileMenuOpen ? "max-h-100 border-b border-bpf-surface-variant/50" : "max-h-0"
          }`}
        >
          <div className="flex flex-col px-6 py-6 gap-6">
            {navLinks.map((link) => (
              <Link
                key={`mobile-${link.label}`}
                href={link.href}
                className={`font-body text-lg transition-colors ${
                  isActiveRoute(link.matchPaths)
                    ? "text-bpf-primary font-bold"
                    : "text-bpf-on-surface-variant"
                }`}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/donate"
              className="bg-bpf-primary text-bpf-on-primary px-8 py-4 rounded-full font-bold tracking-tight text-center mt-2"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Donate
            </Link>
          </div>
        </div>
      </nav>
    </header>
  );
}
