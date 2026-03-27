export function RcContactForm() {
  return (
    <section className="py-32 px-8 md:px-20">
      <div className="max-w-screen-2xl mx-auto flex flex-col lg:flex-row gap-20">
        <div className="lg:w-1/3">
          <h2 className="text-5xl font-black text-bpf-primary tracking-tighter mb-8">
            Partner <br />
            with Us
          </h2>
          <p className="text-bpf-on-surface-variant text-lg leading-relaxed mb-12">
            We seek collaborative spirits to scale our women-led climate resilience models. Tell us about your vision for Western Uganda.
          </p>
          <div className="space-y-8">
            <div className="flex gap-4">
              <div className="w-12 h-12 rounded-full bg-bpf-secondary-container flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-bpf-on-secondary-container">volunteer_activism</span>
              </div>
              <div>
                <h4 className="font-bold text-bpf-primary">Strategic Alliances</h4>
                <p className="text-bpf-on-surface-variant text-sm">Join our network of institutional and local partners.</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="w-12 h-12 rounded-full bg-bpf-tertiary-fixed flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-bpf-on-tertiary-fixed">campaign</span>
              </div>
              <div>
                <h4 className="font-bold text-bpf-primary">Media Inquiries</h4>
                <p className="text-bpf-on-surface-variant text-sm">Access field reports and high-res impact media.</p>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:w-2/3 bg-bpf-surface-container rounded-lg p-8 md:p-16">
          <form className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-2">
                <label htmlFor="full-name" className="text-xs font-black uppercase tracking-widest text-bpf-secondary pl-2">Full Name</label>
                <input id="full-name" className="w-full bg-bpf-surface-container-low border-none rounded-md px-6 py-4 focus:ring-2 focus:ring-bpf-secondary/40 transition-all" placeholder="Sarah Nakato" type="text" />
              </div>
              <div className="space-y-2">
                <label htmlFor="email-address" className="text-xs font-black uppercase tracking-widest text-bpf-secondary pl-2">Email Address</label>
                <input id="email-address" className="w-full bg-bpf-surface-container-low border-none rounded-md px-6 py-4 focus:ring-2 focus:ring-bpf-secondary/40 transition-all" placeholder="sarah@example.com" type="email" />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-2">
                <label htmlFor="organization" className="text-xs font-black uppercase tracking-widest text-bpf-secondary pl-2">Organization</label>
                <input id="organization" className="w-full bg-bpf-surface-container-low border-none rounded-md px-6 py-4 focus:ring-2 focus:ring-bpf-secondary/40 transition-all" placeholder="Global Climate Initative" type="text" />
              </div>
              <div className="space-y-2">
                <label htmlFor="subject" className="text-xs font-black uppercase tracking-widest text-bpf-secondary pl-2">Subject</label>
                <select id="subject" className="w-full bg-bpf-surface-container-low border-none rounded-md px-6 py-4 focus:ring-2 focus:ring-bpf-secondary/40 transition-all">
                  <option>Impact Partnership</option>
                  <option>Resource Sponsorship</option>
                  <option>Field Visit Request</option>
                  <option>General Inquiry</option>
                </select>
              </div>
            </div>

            <div className="space-y-2">
              <label htmlFor="message" className="text-xs font-black uppercase tracking-widest text-bpf-secondary pl-2">Message</label>
              <textarea id="message" className="w-full bg-bpf-surface-container-low border-none rounded-md px-6 py-4 focus:ring-2 focus:ring-bpf-secondary/40 transition-all" placeholder="How can we grow together?" rows={6}></textarea>
            </div>

            <button type="submit" className="w-full md:w-auto bg-bpf-primary text-bpf-on-primary px-12 py-5 rounded-full font-bold text-lg hover:bg-bpf-primary-container transition-all scale-100 hover:scale-[1.02] active:scale-95 shadow-xl">
              Send Inquiry
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
