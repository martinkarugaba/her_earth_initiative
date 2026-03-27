"use client";

export function DonateForm() {
  return (
    <section className="bg-bpf-surface-container-low py-20 md:py-32 px-5 sm:px-8 lg:px-12">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-14 md:mb-16">
          <h2 className="text-4xl font-black text-bpf-primary tracking-tight mb-4">
            Invest in Resilience
          </h2>
          <p className="text-bpf-on-surface-variant">Choose your method of stewardship.</p>
        </div>

        <div className="bg-white rounded-[2rem] p-6 sm:p-8 md:p-12 shadow-sm">
          <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
            <div className="flex justify-center gap-3 sm:gap-4 mb-10">
              <button className="px-6 sm:px-8 py-3 rounded-full bg-bpf-primary text-bpf-on-primary font-bold transition-colors" type="button">
                One-time
              </button>
              <button
                className="px-6 sm:px-8 py-3 rounded-full bg-bpf-surface-container-high text-bpf-on-surface-variant font-bold hover:bg-bpf-secondary-container hover:text-bpf-on-secondary-container transition-colors"
                type="button"
              >
                Monthly
              </button>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 mb-10">
              <button className="p-4 rounded-full border border-bpf-outline-variant hover:border-bpf-secondary hover:bg-bpf-secondary/5 transition-colors text-lg font-bold" type="button">
                $25
              </button>
              <button className="p-4 rounded-full border border-bpf-outline-variant hover:border-bpf-secondary hover:bg-bpf-secondary/5 transition-colors text-lg font-bold" type="button">
                $50
              </button>
              <button className="p-4 rounded-full border border-bpf-secondary bg-bpf-secondary/5 text-bpf-secondary text-lg font-bold" type="button">
                $100
              </button>
              <button className="p-4 rounded-full border border-bpf-outline-variant hover:border-bpf-secondary hover:bg-bpf-secondary/5 transition-colors text-lg font-bold" type="button">
                Custom
              </button>
            </div>

            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-[0.1em] text-bpf-on-surface-variant">
                    First Name
                  </label>
                  <input
                    className="w-full bg-bpf-surface-container-low border-none rounded-md p-4 focus:ring-2 focus:ring-bpf-secondary/40"
                    placeholder="Jane"
                    type="text"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-[0.1em] text-bpf-on-surface-variant">
                    Last Name
                  </label>
                  <input
                    className="w-full bg-bpf-surface-container-low border-none rounded-md p-4 focus:ring-2 focus:ring-bpf-secondary/40"
                    placeholder="Doe"
                    type="text"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-[0.1em] text-bpf-on-surface-variant">
                  Email Address
                </label>
                <input
                  className="w-full bg-bpf-surface-container-low border-none rounded-md p-4 focus:ring-2 focus:ring-bpf-secondary/40"
                  placeholder="jane@example.com"
                  type="email"
                />
              </div>

              <div className="pt-4">
                <button className="w-full bg-bpf-tertiary-container text-bpf-tertiary-fixed py-5 rounded-full text-base sm:text-xl font-black uppercase tracking-[0.12em] hover:scale-[0.99] transition-transform" type="submit">
                  Complete Donation
                </button>
                <p className="text-center text-xs text-bpf-on-surface-variant mt-4 flex items-center justify-center gap-2">
                  <span className="material-symbols-outlined text-sm">lock</span>
                  Encrypted Secure Payment
                </p>
              </div>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
