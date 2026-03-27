import Image from "next/image";
import Link from "next/link";

export function RcContactMap() {
  return (
    <section className="h-150 w-full relative">
      <div className="absolute inset-0 bg-bpf-surface-variant overflow-hidden">
        <div className="w-full h-full opacity-40 mix-blend-multiply grayscale relative">
          <Image
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBPDwJuv_g6Y5RIriLQYLFuA8-iF_BDBIeSNwDnP-tcm59g2QG31SVP_SGBxlMfmDeG6zNiGCj8JhV8Z9GzDydc-qm25u8mE5vk5_ck_tL3Iqjf_YadgD7wkMxMeVnUlQmYM2AFtECv-bpDScxRWWSTlCJ4pMYBXqAg0p648V9QxE6A0YI47xzP628OfbWPZ5Sr9PrQZHX3vVYIuLp4K1hQuzy18EjlFETddbYN-h4LJfEpEZx_cocusr9relsLALTWz33HRt_c9lQk"
            alt="abstract topographic map with organic contour lines"
            fill
            className="w-full h-full object-cover"
            sizes="100vw"
          />
        </div>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center p-12 backdrop-blur-xl bg-white/20 rounded-xl max-w-xl border border-white/30">
            <span className="material-symbols-outlined text-bpf-primary text-6xl mb-6">map</span>
            <h3 className="text-3xl font-black text-bpf-primary mb-4 tracking-tight">Interactive Impact Map</h3>
            <p className="text-bpf-on-surface font-medium mb-8">View real-time climate restoration metrics across our 12 primary zones in Western Uganda.</p>
            <Link href="/impact" className="bg-bpf-primary text-bpf-on-primary px-8 py-3 rounded-full font-bold shadow-lg hover:shadow-2xl transition-all inline-block">
              Explore the Terrain
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
