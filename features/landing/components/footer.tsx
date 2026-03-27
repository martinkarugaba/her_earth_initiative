"use client";

import Image from "next/image";
import Link from "next/link";

export function Footer() {
  return (
    <footer className="bg-emerald-950 rounded-t-[4rem] mt-20 text-emerald-50">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-12 px-5 sm:px-8 lg:px-12 py-16 md:py-20 max-w-7xl mx-auto leading-relaxed">
        <div className="md:col-span-1">
          <Link href="/" className="flex items-center gap-3 mb-6 group">
            <div className="relative w-12 h-12 flex-shrink-0 rounded-full overflow-hidden">
              <Image 
                src="/logo/logo1.png" 
                alt="BPF Logo" 
                fill 
                className="object-contain brightness-110"
              />
            </div>
            <span className="text-3xl font-black text-emerald-50 tracking-tight group-hover:text-emerald-200 transition-colors">
              Blessed Pillars Foundation
            </span>
          </Link>
          <p className="text-emerald-100/60 text-sm">
            Cultivating resilience and ecological restoration through community-led climate
            action in the Pearl of Africa.
          </p>
        </div>

        <div>
          <h4 className="font-bold mb-6 text-emerald-200">Programs</h4>
          <ul className="space-y-4 text-emerald-100/60">
            <li>
              <Link href="/programs/climate" className="hover:text-emerald-50 transition-colors">
                Climate Action
              </Link>
            </li>
            <li>
              <Link href="/programs/relief" className="hover:text-emerald-50 transition-colors">
                Reforestation
              </Link>
            </li>
            <li>
              <Link href="/programs" className="hover:text-emerald-50 transition-colors">
                Community Pillars
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold mb-6 text-emerald-200">Insights</h4>
          <ul className="space-y-4 text-emerald-100/60">
            <li>
              <Link href="/impact" className="hover:text-emerald-50 transition-colors">
                Impact Reports
              </Link>
            </li>
            <li>
              <Link href="#" className="hover:text-emerald-50 transition-colors">
                Newsroom
              </Link>
            </li>
            <li>
              <Link href="#" className="hover:text-emerald-50 transition-colors">
                Case Studies
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold mb-6 text-emerald-200">Contact</h4>
          <ul className="space-y-4 text-emerald-100/60">
            <li>Fort Portal, Uganda</li>
            <li>
              <Link href="mailto:blessedpillarsfoundation@gmail.com" className="hover:text-emerald-50 transition-colors">
                blessedpillarsfoundation@gmail.com
              </Link>
            </li>
            <li>
              <Link href="#" className="hover:text-emerald-50 transition-colors">
                Privacy Policy
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="px-5 sm:px-8 lg:px-12 py-8 border-t border-emerald-900/50 max-w-7xl mx-auto text-center md:text-left">
        <p className="text-emerald-100/40 text-xs">
          © 2024 Blessed Pillars Foundation. Cultivating Resilience in Western Uganda.
        </p>
      </div>
    </footer>
  );
}
