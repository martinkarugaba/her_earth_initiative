import Image from "next/image";

export function ProgramMitigation() {
  return (
    <section className="py-32 px-8 lg:px-24 grid lg:grid-cols-12 gap-16 items-center">
      <div className="lg:col-span-7">
        <div className="relative group">
          <div className="w-full h-150 rounded-t-9999 overflow-hidden">
            <img
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              alt="Lush green forested mountain range in Western Uganda with early morning mist clinging to the canopy"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAFLbvVXrOzFWrEiVTnb5La-X8uEHSjsarsxq0ce4Mo-XSEKMcwbKRO-VWodtvoEZ1gcJjFhFpcD39Z66xR9zqII7LL9_VfhafYjrYt6TxLR37Vaugc5Y7i4q65lWT1c4e4153ME-4UyXr0Oc1fzroo1hTzbnG8aVIQiWqzSB7pMzc9L1rcXw5kP0cnGiouGGHm8fLc94tnKnPKOfR-GdQdBQnDvnFE4qDFHnfOzCSLGNM21x4kH9jE39Ex6JXeWEvwZNuzIUtU4gun"
            />
          </div>
          {/* Data Floating Card */}
          <div className="absolute -bottom-10 -right-4 md:-right-10 bg-bpf-tertiary-container p-10 rounded-full text-white shadow-xl w-48 h-48 md:w-60 md:h-60 flex flex-col justify-center items-center text-center">
            <span className="text-4xl md:text-5xl font-black">+12k</span>
            <span className="text-[10px] md:text-xs font-bold uppercase tracking-widest opacity-80 mt-2">
              Hectares Protected
            </span>
          </div>
        </div>
      </div>
      <div className="lg:col-span-5 pt-12 lg:pt-0">
        <span className="text-bpf-secondary font-black text-6xl opacity-10 block mb-4 italic">
          01
        </span>
        <h2 className="text-5xl lg:text-6xl font-extrabold text-bpf-primary-container mb-8 leading-tight tracking-tight">
          Climate <br />
          Mitigation
        </h2>
        <p className="text-lg text-bpf-on-surface-variant leading-relaxed mb-8">
          We aren't just planting trees; we are architecting ecosystems. Our mitigation strategy focuses on carbon sequestration through indigenous reforestation and soil enrichment protocols that withstand the changing weather patterns of the Albertine Rift.
        </p>
        <div className="flex flex-wrap gap-4">
          <button className="bg-bpf-primary-container text-bpf-on-primary px-8 py-4 rounded-full font-bold hover:scale-105 transition-transform">
            The Strategy
          </button>
          <button className="bg-bpf-surface-container-high text-bpf-primary-container px-8 py-4 rounded-full font-bold hover:bg-bpf-surface-container-highest transition-colors">
            Watch Video
          </button>
        </div>
      </div>
    </section>
  );
}