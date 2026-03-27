export function RcContactFAQ() {
  return (
    <section className="py-24 px-8 md:px-20 bg-bpf-primary-container text-bpf-on-primary">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <span className="tracking-widest text-bpf-secondary-container font-bold uppercase mb-4 block text-xs">Transparency & Impact</span>
          <h2 className="text-4xl md:text-5xl font-black tracking-tight">Common Questions</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div className="space-y-4">
            <div className="bg-bpf-primary/50 p-8 rounded-lg">
              <h4 className="font-bold text-xl mb-3 text-bpf-secondary-container">How are regional offices funded?</h4>
              <p className="text-bpf-on-primary-container leading-relaxed">Each field office operates as a semi-autonomous pillar, funded by a mix of international grants and local cooperative revenue from tree-nursery sales.</p>
            </div>
            <div className="bg-bpf-primary/50 p-8 rounded-lg">
              <h4 className="font-bold text-xl mb-3 text-bpf-secondary-container">Can I visit a project site?</h4>
              <p className="text-bpf-on-primary-container leading-relaxed">Yes, we encourage &quot;Witness Tours&quot; for partners. Please submit a request through the inquiry form at least 4 weeks in advance for Ntoroko or Kyenjojo sites.</p>
            </div>
          </div>
          <div className="space-y-4">
            <div className="bg-bpf-primary/50 p-8 rounded-lg">
              <h4 className="font-bold text-xl mb-3 text-bpf-secondary-container">How is regional transparency maintained?</h4>
              <p className="text-bpf-on-primary-container leading-relaxed">We utilize a blockchain-verified reporting system where local women leaders log soil health and planting metrics weekly, accessible to all primary sponsors.</p>
            </div>
            <div className="bg-bpf-primary/50 p-8 rounded-lg">
              <h4 className="font-bold text-xl mb-3 text-bpf-secondary-container">Are projects women-led at every level?</h4>
              <p className="text-bpf-on-primary-container leading-relaxed">Absolutely. From our field technicians in Kabarole to our executive board, 100% of our operations are managed by women from the respective districts.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
