import Image from "next/image";

export function ProgramCbm() {
  return (
    <section className="py-32 px-5 sm:px-8 lg:px-24 bg-bpf-surface-container-low overflow-hidden relative">
      <div className="max-w-screen-2xl mx-auto flex flex-col lg:flex-row-reverse items-center gap-16">
        <div className="w-full lg:w-1/2 relative">
          <div className="w-full aspect-[4/5] rounded-full overflow-hidden border-[12px] md:border-[16px] border-bpf-surface shadow-2xl">
            <img
              className="w-full h-full object-cover"
              alt="Local community members sitting in a circle under a large tree for a participatory planning meeting"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuANWsJlKlkdKKWv4xjeDxE1N45gX7qA1CXuhTiGMxrEa6UKKgWnix2GS_Bn0yNV-rCCuV91U1B9wO2Tgw9cV5wc8jfs3KyNhdSrfyrt9O_SRgeaO3T3Qfud8tTaTPEbNpkb1mPB03SmKSZu22U2_BHt6Afnu5hcMSwfxz5YWZRY5qdMkTlBiPK_DlrDlk_eTdVmD2Lf2QbgmtKxL33Pj89LPkqgqAqklZ-Fa80jtF5R_2B-FKh4WoSdgraAuI297jvnm2BBRz9kIr6O"
            />
          </div>
        </div>
        <div className="w-full lg:w-1/2">
          <span className="text-bpf-secondary font-black text-6xl opacity-10 block mb-4 italic">
            02
          </span>
          <h2 className="text-5xl lg:text-6xl font-extrabold text-bpf-primary-container mb-8 leading-tight tracking-tight">
            Community Based <br />
            Management (CBM)
          </h2>
          <p className="text-lg text-bpf-on-surface-variant leading-relaxed mb-8">
            The true stewards of the land are the people who live on it. Our CBM pillars
            establish local councils that own the success of conservation efforts, ensuring
            transparency and long-term viability without external dependency.
          </p>
          <div className="grid grid-cols-2 gap-4 md:gap-8 mb-8">
            <div className="bg-bpf-surface p-6 rounded-2xl">
              <div className="text-bpf-primary font-bold text-3xl mb-1 mt-1">450+</div>
              <div className="text-bpf-on-surface-variant text-[10px] sm:text-xs font-bold uppercase tracking-widest">
                Village Councils
              </div>
            </div>
            <div className="bg-bpf-surface p-6 rounded-2xl">
              <div className="text-bpf-primary font-bold text-3xl mb-1 mt-1">89%</div>
              <div className="text-bpf-on-surface-variant text-[10px] sm:text-xs font-bold uppercase tracking-widest">
                Local Ownership
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}