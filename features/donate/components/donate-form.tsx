"use client";

const amounts = ["$25", "$50", "$100", "Custom"];

export function DonateForm() {
  return (
    <section className="bg-bpf-surface-container-lowest p-8 md:p-12 rounded-[1.5rem] editorial-shadow relative overflow-hidden">
      {/* Decorative Leaf Shape */}
      <div className="absolute -top-12 -right-12 w-48 h-48 bg-bpf-primary/5 leaf-shape-tr-bl" />

      <h2 className="font-headline text-2xl font-bold mb-8 flex items-center gap-3">
        <span className="material-symbols-outlined text-bpf-secondary">
          volunteer_activism
        </span>
        Make a Contribution
      </h2>

      <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
        {/* Amount Selection */}
        <div>
          <label className="font-label text-xs font-bold tracking-wider text-bpf-on-surface-variant uppercase mb-4 block">
            Select Amount
          </label>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {amounts.map((amount) => (
              <button
                key={amount}
                className={`py-4 rounded-full font-bold transition-colors ${
                  amount === "$100"
                    ? "bg-bpf-primary-fixed text-bpf-on-primary-fixed"
                    : "bg-bpf-surface-container-low text-bpf-on-surface-variant hover:bg-bpf-primary-fixed"
                }`}
                type="button"
              >
                {amount}
              </button>
            ))}
          </div>
        </div>

        {/* Frequency Toggle */}
        <div className="flex items-center gap-1 p-1 bg-bpf-surface-container-low rounded-full w-fit">
          <button
            className="px-6 py-2 rounded-full bg-white text-sm font-bold editorial-shadow"
            type="button"
          >
            Monthly
          </button>
          <button
            className="px-6 py-2 rounded-full text-sm font-medium text-bpf-on-surface-variant"
            type="button"
          >
            One-time
          </button>
        </div>

        {/* Personal Details */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="font-label text-xs font-semibold text-bpf-on-surface-variant px-1">
              Full Name
            </label>
            <input
              className="w-full bg-bpf-surface-container-low rounded-[1.5rem] p-4 focus:ring-2 focus:ring-bpf-primary/20 outline-hidden text-bpf-on-surface"
              placeholder="Sarah Johnson"
              type="text"
            />
          </div>
          <div className="space-y-2">
            <label className="font-label text-xs font-semibold text-bpf-on-surface-variant px-1">
              Email Address
            </label>
            <input
              className="w-full bg-bpf-surface-container-low rounded-[1.5rem] p-4 focus:ring-2 focus:ring-bpf-primary/20 outline-hidden text-bpf-on-surface"
              placeholder="sarah@example.com"
              type="email"
            />
          </div>
        </div>

        {/* Payment Method */}
        <div className="space-y-4">
          <label className="font-label text-xs font-bold tracking-wider text-bpf-on-surface-variant uppercase block">
            Payment Details
          </label>
          <div className="bg-bpf-surface-container-low rounded-[1.5rem] p-4 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <span className="material-symbols-outlined text-bpf-on-surface-variant">
                credit_card
              </span>
              <span className="text-sm font-medium">Card ending in 4242</span>
            </div>
            <button className="text-bpf-primary text-sm font-bold" type="button">
              Edit
            </button>
          </div>
        </div>

        {/* Submit */}
        <div className="pt-4">
          <button
            className="w-full signature-gradient text-bpf-on-primary text-lg font-bold py-5 rounded-full editorial-shadow transform transition active:scale-[0.98]"
            type="submit"
          >
            Complete Donation
          </button>
          <p className="text-center text-xs text-bpf-on-surface-variant mt-6 flex items-center justify-center gap-2">
            <span className="material-symbols-outlined text-xs">lock</span>
            Secure, encrypted 256-bit contribution
          </p>
        </div>
      </form>
    </section>
  );
}
