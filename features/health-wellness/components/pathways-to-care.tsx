export function PathwaysToCare() {
  return (
    <section className="bg-bpf-surface-container-lowest py-32 no-line-section relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-8">
        <div className="text-center max-w-2xl mx-auto mb-24">
          <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-bpf-secondary">Our Care Journey</span>
          <h2 className="text-5xl lg:text-6xl font-headline font-extrabold mt-4 text-bpf-on-surface">Pathways to <span className="italic text-bpf-primary">Care</span></h2>
          <p className="text-bpf-on-surface-variant mt-6 text-lg font-body">A woven sanctuary of support, guiding you from the first conversation to lasting wellness.</p>
        </div>
        <div className="relative">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-24 items-center">
            <div className="space-y-12 lg:space-y-24">
              <div className="bg-bpf-surface-container-low p-10 rounded-[4rem] rounded-tr-none shadow-sm hover:shadow-xl transition-all duration-500 max-w-md font-body">
                <div className="w-12 h-12 bg-bpf-primary text-white rounded-full flex items-center justify-center font-bold mb-6 font-headline">01</div>
                <h3 className="text-2xl font-headline font-extrabold mb-4 text-bpf-on-surface">Discovery</h3>
                <p className="text-bpf-on-surface-variant leading-relaxed">Our field agents identify health gaps within the community through active listening and authentic outreach.</p>
              </div>
              <div className="bg-bpf-secondary/5 p-10 rounded-[4rem] shadow-sm hover:shadow-xl transition-all duration-500 max-w-md lg:ml-auto font-body">
                <div className="w-12 h-12 bg-bpf-secondary text-white rounded-full flex items-center justify-center font-bold mb-6 font-headline">02</div>
                <h3 className="text-2xl font-headline font-extrabold mb-4 text-bpf-on-surface">Connection</h3>
                <p className="text-bpf-on-surface-variant leading-relaxed">Families are paired with a dedicated navigator who helps translate medical needs into tangible action plans.</p>
              </div>
            </div>
            <div className="space-y-12 lg:space-y-24">
              <div className="bg-bpf-primary/5 p-10 rounded-[4rem] shadow-sm hover:shadow-xl transition-all duration-500 max-w-md font-body">
                <div className="w-12 h-12 bg-bpf-primary text-white rounded-full flex items-center justify-center font-bold mb-6 font-headline">03</div>
                <h3 className="text-2xl font-headline font-extrabold mb-4 text-bpf-on-surface">Consultation</h3>
                <p className="text-bpf-on-surface-variant leading-relaxed">Direct access to our network of clinical partners for professional, dignified assessment and treatment.</p>
              </div>
              <div className="bg-bpf-surface-container-highest p-10 rounded-[4rem] rounded-bl-none shadow-sm hover:shadow-xl transition-all duration-500 max-w-md lg:ml-auto font-body">
                <div className="w-12 h-12 bg-bpf-on-surface text-white rounded-full flex items-center justify-center font-bold mb-6 font-headline">04</div>
                <h3 className="text-2xl font-headline font-extrabold mb-4 text-bpf-on-surface">Follow-up</h3>
                <p className="text-bpf-on-surface-variant leading-relaxed">Continuous care and resources are provided to ensure recovery is permanent, sustainable, and communal.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
