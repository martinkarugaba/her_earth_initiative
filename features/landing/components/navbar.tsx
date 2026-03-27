export function Navbar() {
  return (
    <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-8 py-4 flex justify-between items-center">
        {/* Logo */}
        <div className="text-2xl font-bold tracking-tighter text-bpf-primary font-headline">
          Blessed Pillars
        </div>

        {/* Desktop Nav Links */}
        <div className="hidden md:flex gap-8 items-center">
          <a
            className="text-bpf-on-surface-variant font-medium text-sm tracking-wide uppercase hover:text-bpf-primary transition-colors duration-300"
            href="#"
          >
            Our Story
          </a>
          <a
            className="text-bpf-on-surface-variant font-medium text-sm tracking-wide uppercase hover:text-bpf-primary transition-colors duration-300"
            href="/impact"
          >
            Impact
          </a>
          <a
            className="text-bpf-on-surface-variant font-medium text-sm tracking-wide uppercase hover:text-bpf-primary transition-colors duration-300"
            href="/programs"
          >
            Programs
          </a>
          <a
            className="text-bpf-on-surface-variant font-medium text-sm tracking-wide uppercase hover:text-bpf-primary transition-colors duration-300"
            href="#"
          >
            Community
          </a>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-4">
          <a href="/donate" className="bg-bpf-primary text-bpf-on-primary px-6 py-2.5 rounded-full font-bold text-sm signature-gradient active:scale-95 transition-transform">
            Donate
          </a>
          <button className="md:hidden text-bpf-primary" aria-label="Open menu">
            <span className="material-symbols-outlined">menu</span>
          </button>
        </div>
      </div>
    </nav>
  );
}
