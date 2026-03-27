export function RippleStats() {
  return (
    <section className="bg-bpf-surface py-24 relative">
      <div className="max-w-7xl mx-auto px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-16 items-center text-center">
          {/* Stat 1 */}
          <div className="flex flex-col items-center">
            <div className="ripple-circle w-48 h-48 rounded-full bg-bpf-surface-container-lowest flex flex-col items-center justify-center mb-8">
              <span className="text-5xl font-extrabold text-bpf-primary font-headline">
                1,240
              </span>
              <span className="font-label text-[10px] tracking-widest text-bpf-secondary mt-1 uppercase">
                Graduates
              </span>
            </div>
            <p className="text-sm text-bpf-on-surface-variant max-w-[200px]">
              Equipped with leadership and sustainable tech skills.
            </p>
          </div>

          {/* Stat 2 (Featured) */}
          <div className="flex flex-col items-center">
            <div className="ripple-circle w-56 h-56 rounded-full bg-bpf-primary text-white flex flex-col items-center justify-center mb-8 shadow-xl">
              <span className="text-6xl font-extrabold font-headline">
                85%
              </span>
              <span className="font-label text-[10px] tracking-widest text-bpf-primary-fixed mt-1 uppercase">
                Retention Rate
              </span>
            </div>
            <p className="text-sm text-bpf-on-surface-variant max-w-[200px]">
              Participants actively leading local initiatives post-program.
            </p>
          </div>

          {/* Stat 3 */}
          <div className="flex flex-col items-center">
            <div className="ripple-circle w-48 h-48 rounded-full bg-bpf-surface-container-lowest flex flex-col items-center justify-center mb-8">
              <span className="text-5xl font-extrabold text-bpf-primary font-headline">
                4.2k
              </span>
              <span className="font-label text-[10px] tracking-widest text-bpf-secondary mt-1 uppercase">
                Households
              </span>
            </div>
            <p className="text-sm text-bpf-on-surface-variant max-w-[200px]">
              Directly impacted through community-led outreach.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
