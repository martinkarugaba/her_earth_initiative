import Link from "next/link";
import { IconWorld, IconShare, IconArrowRight } from "@tabler/icons-react";

const foundationLinks = [
  "Transparency",
  "Privacy Policy",
  "Annual Reports",
  "Partner With Us",
];

export function SiteFooter() {
  return (
    <footer className="bg-emerald-950 rounded-t-[3rem] mt-20">
      {/* Main grid */}
      <div className="w-full px-8 py-16 md:px-20 grid grid-cols-1 md:grid-cols-3 gap-12 max-w-7xl mx-auto">
        {/* Brand */}
        <div>
          <span className="text-2xl font-headline font-black text-white mb-4 block">
            Blessed Pillars
          </span>
          <p className="text-stone-300 leading-relaxed mb-8">
            Uplifting communities across Uganda through women-led empowerment
            and sustainable development initiatives.
          </p>
          <div className="flex gap-4">
            {[
              { icon: IconWorld, label: "Website" },
              { icon: IconShare, label: "Share" },
            ].map(({ icon: Icon, label }) => (
              <Link
                key={label}
                href="#"
                aria-label={label}
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-[#904d00] transition-colors"
              >
                <Icon size={18} />
              </Link>
            ))}
          </div>
        </div>

        {/* Foundation links */}
        <div className="grid grid-cols-1 gap-4">
          <h4 className="text-orange-500 font-headline font-bold uppercase tracking-widest text-sm mb-2">
            Foundation
          </h4>
          {foundationLinks.map((label) => (
            <Link
              key={label}
              href="#"
              className="text-stone-400 hover:text-white transition-all hover:translate-x-1 inline-block"
            >
              {label}
            </Link>
          ))}
        </div>

        {/* Our Home */}
        <div>
          <h4 className="text-orange-500 font-headline font-bold uppercase tracking-widest text-sm mb-4">
            Our Home
          </h4>
          <p className="text-stone-400 mb-2">Fort Portal, Uganda</p>
          <p className="text-stone-400 mb-6">Kabarole District</p>
          <Link
            href="#"
            className="inline-flex items-center gap-2 text-white font-headline font-semibold group"
          >
            Contact Us
            <IconArrowRight
              size={18}
              className="transition-transform group-hover:translate-x-1"
            />
          </Link>
        </div>
      </div>

      {/* Copyright bar */}
      <div className="max-w-7xl mx-auto px-8 pb-12 border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-stone-500 text-sm">
          © 2024 Blessed Pillars Foundation. Uplifting communities across Uganda.
        </p>
        <div className="flex gap-6 text-sm">
          {["Facebook", "Instagram", "Twitter"].map((platform) => (
            <Link
              key={platform}
              href="#"
              className="text-stone-500 hover:text-stone-300 transition-colors"
            >
              {platform}
            </Link>
          ))}
        </div>
      </div>
    </footer>
  );
}
