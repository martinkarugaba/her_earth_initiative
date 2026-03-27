import Image from "next/image";
import Link from "next/link";

export function RcContactHub() {
  return (
    <section className="bg-bpf-surface-container-low py-24 px-8 md:px-20 rounded-64">
      <div className="max-w-screen-2xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 space-y-8">
            <div>
              <span className="tracking-widest text-bpf-secondary font-bold uppercase mb-4 block text-xs">Our Location</span>
              <h2 className="text-5xl md:text-6xl font-extrabold text-bpf-primary tracking-tight leading-tight">
                Fort Portal <br />
                Headquarters
              </h2>
              <p className="text-bpf-on-surface-variant text-xl leading-relaxed mt-6">
                Based in the heart of Western Uganda, our hub leads climate restoration efforts across the Rwenzori region.
              </p>
            </div>
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-bpf-primary-container flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-bpf-on-primary-container">location_on</span>
                </div>
                <div>
                  <h4 className="font-bold text-bpf-primary text-lg">Visit Us</h4>
                  <p className="text-bpf-on-surface-variant">
                    Gweri, Kadaali
                    <br />
                    Fort Portal Tourism City, Uganda
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-bpf-primary-container flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-bpf-on-primary-container">call</span>
                </div>
                <div>
                  <h4 className="font-bold text-bpf-primary text-lg">Direct Line</h4>
                  <p className="text-bpf-on-surface-variant">0781117129 / 0781114091</p>
                  <p className="text-bpf-on-surface-variant text-sm mt-1 opacity-70">Mon-Fri, 8am - 5pm EAT</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-bpf-primary-container flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-bpf-on-primary-container">mail</span>
                </div>
                <div>
                  <h4 className="font-bold text-bpf-primary text-lg">Email</h4>
                  <p className="text-bpf-on-surface-variant">blessedpillarsfoundation@gmail.com</p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="relative h-150 w-full rounded-t-500 arched-mask overflow-hidden shadow-2xl border-12 border-white/50">
              <Image
                src="/images/woman-watering-onions.jpg"
                alt="BPF Headquarters Location activity"
                fill
                className="w-full h-full object-cover"
                sizes="(max-width: 1024px) 100vw, 60vw"
              />
              <div className="absolute inset-0 bg-bpf-primary/10 pointer-events-none" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
