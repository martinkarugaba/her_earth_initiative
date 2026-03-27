import Image from "next/image";

export function RcInvolvedVolunteer() {
  return (
    <section className="py-32 px-8 md:px-16 bg-bpf-surface overflow-hidden" id="volunteer">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-20 items-center">
        <div className="order-2 md:order-1 relative">
          <div className="rounded-t-500 arched-mask w-full aspect-square bg-bpf-surface-container-low overflow-hidden relative">
            <Image
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCsnUC6pS0I23KG1Bx77CWvPV_D_1CZvEyk5jR4-OzfWX-fgX8lqdj68xT2VWo8EzCdF79jl0PEExBHVb_LN1M441eFifPaT8TjtND02677Lev_rtsnIO8PiwV8tQtBKgW9qHxIuB05oNRuhMq6_a_qzMUvcgnVXszq-0Q4G-nSokNy9L_YwN47My2p1WcyYnRvgXq9MqN7DT6HxfNzolLWHtanHasMqoLkeFK9X8nTG6efQ86ss16mTPL0MPJPMhOjllaGi2KcimiV"
              alt="Community members sharing indigenous knowledge"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
        </div>
        <div className="order-1 md:order-2">
          <h2 className="text-4xl md:text-5xl font-headline font-bold text-bpf-primary mb-8 leading-tight">
            Volunteer: Community-Based Monitoring
          </h2>
          <p className="text-lg text-bpf-on-surface-variant mb-8 leading-relaxed">
            Become a guardian of the canopy. Our volunteers focus on Community-Based Monitoring (CBM), blending indigenous wisdom with modern data to track forest health and adaptation.
          </p>
          <ul className="space-y-4 mb-10">
            <li className="flex items-center gap-4">
              <span className="material-symbols-outlined text-bpf-secondary" style={{ fontVariationSettings: "'FILL' 1" }}>
                check_circle
              </span>
              <span className="font-medium">Traditional Knowledge Documentation</span>
            </li>
            <li className="flex items-center gap-4">
              <span className="material-symbols-outlined text-bpf-secondary" style={{ fontVariationSettings: "'FILL' 1" }}>
                check_circle
              </span>
              <span className="font-medium">Biodiversity Data Collection</span>
            </li>
            <li className="flex items-center gap-4">
              <span className="material-symbols-outlined text-bpf-secondary" style={{ fontVariationSettings: "'FILL' 1" }}>
                check_circle
              </span>
              <span className="font-medium">Nursery Management & Seedling Care</span>
            </li>
          </ul>
          <button type="button" className="bg-bpf-primary text-bpf-on-primary px-8 py-3 rounded-full font-bold hover:scale-95 transition-transform">
            Register as Volunteer
          </button>
        </div>
      </div>
    </section>
  );
}
