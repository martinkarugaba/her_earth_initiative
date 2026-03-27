import Image from "next/image";

export function DonateRegionalMap() {
  return (
    <section className="px-5 sm:px-8 lg:px-12 py-24 md:py-32 bg-bpf-primary-container text-bpf-on-primary">
      <div className="max-w-[1536px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-20 items-center">
        <div>
          <h2 className="text-[clamp(2.25rem,6vw,4rem)] font-black tracking-tight mb-8 leading-[1.03]">
            Deployed in the
            <br />
            Heart of the West
          </h2>

          <div className="space-y-8">
            <div className="flex gap-5 items-start">
              <span className="w-6 h-6 sm:w-8 sm:h-8 rounded-full bg-bpf-secondary flex-shrink-0 mt-1" />
              <div>
                <h4 className="text-xl font-bold mb-2">Kabarole District</h4>
                <p className="text-bpf-on-primary-container leading-relaxed">
                  Active restoration of the Mpanga River banks through female farmer
                  cooperatives.
                </p>
              </div>
            </div>

            <div className="flex gap-5 items-start">
              <span className="w-6 h-6 sm:w-8 sm:h-8 rounded-full bg-bpf-tertiary-container flex-shrink-0 mt-1" />
              <div>
                <h4 className="text-xl font-bold mb-2">Ntoroko Hub</h4>
                <p className="text-bpf-on-primary-container leading-relaxed">
                  Establishment of semi-arid buffer zones to combat encroaching drought
                  patterns.
                </p>
              </div>
            </div>

            <div className="flex gap-5 items-start">
              <span className="w-6 h-6 sm:w-8 sm:h-8 rounded-full bg-white/20 flex-shrink-0 mt-1" />
              <div>
                <h4 className="text-xl font-bold mb-2">Kyenjojo Fields</h4>
                <p className="text-bpf-on-primary-container leading-relaxed">
                  Integrative tea-plantation forestry programs focused on biodiversity
                  corridors.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="relative h-[420px] sm:h-[520px] lg:h-[600px] rounded-2xl overflow-hidden bg-bpf-surface/10 border border-white/10">
          <img
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBu1QUwAAdDHfaQB1MM0gYPAv_iYEPCW_6-v5uSmNvCEf_m7Sbx_XZOMUhItaSfjEo07mPMCTd9_WaHSDYrRF2b05WAQ-J9vqC7Rw6q7ibXjf71MnPOAMTExKdAc1wH-dptxpY-W1lODLf21CzOdBi8QFe6lok15OVuC-xMSh5dH8NTwV1Ibl9gToTg7cniLl0NIhdyx_XqABWkOoFxXDl4m3Esk447qEa-EY7lHR87zicPXEwYeiCt-1QJ8o3nhzBih6Iv5ZBXQtpj"
            alt="Stylized satellite view of mountainous western Uganda highlighting regional restoration zones"
            className="w-full h-full object-cover opacity-60"
          />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-4 h-4 bg-bpf-secondary rounded-full animate-ping" />
          </div>
        </div>
      </div>
    </section>
  );
}
