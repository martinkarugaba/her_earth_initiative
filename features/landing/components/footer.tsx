import Link from 'next/link';

export function Footer() {
  return (
    <footer className="bg-bpf-surface-container-low w-full rounded-t-[3rem] mt-16">
      <div className="max-w-7xl mx-auto px-12 py-16 grid grid-cols-1 md:grid-cols-3 gap-12 text-sm leading-relaxed">
        {/* Brand Column */}
        <div className="flex flex-col gap-6">
          <div className="flex items-center gap-2 text-xl font-bold text-bpf-primary font-headline">
            <img src="/logo/logo1.png" alt="Blessed Pillars Foundation Logo" className="h-8 md:h-10 w-8 md:w-10 object-cover rounded-full overflow-hidden shrink-0 bg-white" />
            Blessed Pillars Foundation
          </div>
          <p className="text-bpf-on-surface-variant max-w-xs">
            Cultivating sustainable futures through community-led innovation and
            empathetic support.
          </p>
          <div className="flex gap-4">
            <Link
              className="w-10 h-10 rounded-full bg-bpf-surface-container-high flex items-center justify-center text-bpf-primary hover:scale-110 transition-transform"
              href="#"
              aria-label="Website"
            >
              <span className="material-symbols-outlined">public</span>
            </Link>
            <Link
              className="w-10 h-10 rounded-full bg-bpf-surface-container-high flex items-center justify-center text-bpf-primary hover:scale-110 transition-transform"
              href="#"
              aria-label="Community"
            >
              <span className="material-symbols-outlined">groups</span>
            </Link>
          </div>
        </div>

        {/* Links Columns */}
        <div className="grid grid-cols-2 gap-8">
          <div>
            <h4 className="font-bold text-bpf-primary mb-6 uppercase tracking-widest text-[10px]">
              Foundation
            </h4>
            <ul className="space-y-4">
              <li>
                <Link
                  className="text-bpf-on-surface-variant hover:text-bpf-primary transition-all"
                  href="#"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  className="text-bpf-on-surface-variant hover:text-bpf-primary transition-all"
                  href="#programs"
                >
                  Programs
                </Link>
              </li>
              <li>
                <Link
                  className="text-bpf-on-surface-variant hover:text-bpf-primary transition-all"
                  href="#"
                >
                  Annual Report
                </Link>
              </li>
              <li>
                <Link
                  className="text-bpf-on-surface-variant hover:text-bpf-primary transition-all"
                  href="#"
                >
                  Careers
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-bpf-primary mb-6 uppercase tracking-widest text-[10px]">
              Connect
            </h4>
            <ul className="space-y-4">
              <li>
                <Link
                  className="text-bpf-on-surface-variant hover:text-bpf-primary transition-all"
                  href="#"
                >
                  Contact Us
                </Link>
              </li>
              <li>
                <Link
                  className="text-bpf-on-surface-variant hover:text-bpf-primary transition-all"
                  href="#"
                >
                  Partnerships
                </Link>
              </li>
              <li>
                <Link
                  className="text-bpf-on-surface-variant hover:text-bpf-primary transition-all"
                  href="#"
                >
                  Impact News
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Newsletter Column */}
        <div className="flex flex-col gap-6">
          <h4 className="font-bold text-bpf-primary uppercase tracking-widest text-[10px]">
            Our Newsletter
          </h4>
          <div className="relative">
            <input
              className="w-full bg-bpf-surface-container-lowest rounded-[1.5rem] px-6 py-4 text-sm focus:ring-2 focus:ring-bpf-primary outline-hidden"
              placeholder="Email Address"
              type="email"
            />
            <button
              className="absolute right-2 top-1.5 bg-bpf-primary text-white p-2 rounded-full hover:bg-bpf-primary-container transition-colors"
              aria-label="Subscribe"
            >
              <span className="material-symbols-outlined">arrow_forward</span>
            </button>
          </div>
          <p className="text-[11px] text-bpf-on-surface-variant">
            © 2024 Blessed Pillars Foundation. Cultivating sustainable futures.
          </p>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="max-w-7xl mx-auto px-12 py-8 bg-bpf-surface-container rounded-b-[3rem] flex flex-wrap gap-8 justify-between text-[11px] text-bpf-on-surface-variant uppercase tracking-widest font-bold">
        <div className="flex gap-8">
          <Link className="hover:text-bpf-secondary" href="#">
            Privacy Policy
          </Link>
          <Link className="hover:text-bpf-secondary" href="#">
            Terms of Service
          </Link>
        </div>
        <div>Built with Empathy</div>
      </div>
    </footer>
  );
}
