import Image from "next/image";
import Link from "next/link";

export function RcContactHub() {
  return (
    <section className="bg-bpf-surface-container-low py-24 px-8 md:px-20 rounded-64">
      <div className="max-w-screen-2xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 space-y-8">
            <div>
              <span className="tracking-widest text-bpf-secondary font-bold uppercase mb-4 block text-xs">Strategic Base</span>
              <h2 className="text-5xl md:text-6xl font-extrabold text-bpf-primary tracking-tight leading-tight">
                Kabarole <br />
                Central Hub
              </h2>
              <p className="text-bpf-on-surface-variant text-xl leading-relaxed mt-6">
                Our primary operational pillar in the Western Corridor. This hub serves as the heart of our women-led climate restoration efforts and community outreach.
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
                    Plot 42, Fort Portal Town
                    <br />
                    Kabarole District, Uganda
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-bpf-primary-container flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-bpf-on-primary-container">call</span>
                </div>
                <div>
                  <h4 className="font-bold text-bpf-primary text-lg">Direct Line</h4>
                  <p className="text-bpf-on-surface-variant">+256 772 123 456</p>
                  <p className="text-bpf-on-surface-variant text-sm mt-1 opacity-70">Available Mon-Fri, 8am - 5pm EAT</p>
                </div>
              </div>
            </div>
            <div className="pt-4">
              <Link href="/impact" className="bg-bpf-secondary text-bpf-on-secondary px-10 py-4 rounded-full font-bold hover:bg-bpf-on-secondary-container transition-all inline-flex items-center gap-2">
                Get Directions
                <span className="material-symbols-outlined">near_me</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="relative h-150 w-full rounded-t-500 arched-mask overflow-hidden shadow-2xl border-12 border-white/50">
              <Image
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCe6ZKZd7E8tBfBiEGpBnb2q5kDjt1eGGl2adG3WywFwn2i5cmfAG8NVnTwwexiK39XcWfJCjJy2si1o-kaHjqDV0OZnA4l7TQda4gfaP1tGhzIR6e7X5nyMZGDvDto3VhEknG9KHrMekChRJqnVp3HprVRtG5UgK7A7pFFky5KZzqJtMWpZ-tZSU6KVItquZmY7JJDkyqrclV1uE6dp4tk2fq_ka-RVHf3R3SUdMHNUZkw0miOMi59k0vm3qrsQeNasAdqUAlN2RS8"
                alt="Hub Location Map"
                fill
                className="w-full h-full object-cover"
                sizes="(max-width: 1024px) 100vw, 60vw"
              />
              <div className="absolute inset-0 bg-bpf-primary/10 pointer-events-none" />
              <div className="absolute bottom-8 left-8 right-8 p-6 bg-white/40 backdrop-blur-xl rounded-2xl border border-white/30">
                <div className="flex justify-between items-center">
                  <div>
                    <h5 className="font-bold text-bpf-primary">Kabarole Field Intelligence</h5>
                    <p className="text-sm text-bpf-on-surface-variant">Real-time nursery & soil health data active</p>
                  </div>
                  <div className="flex -space-x-3">
                    <div className="w-10 h-10 rounded-full border-2 border-white bg-bpf-secondary flex items-center justify-center text-white text-xs font-bold">RC</div>
                    <div className="w-10 h-10 rounded-full border-2 border-white bg-bpf-primary flex items-center justify-center text-white text-xs font-bold">KH</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
