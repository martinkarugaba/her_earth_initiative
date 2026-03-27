import Image from "next/image";
import { Button } from "@/components/ui/button";

export function HeroSection() {
  return (
    <section className="relative px-6 pt-12 pb-24 md:pt-20 md:pb-32 max-w-7xl mx-auto overflow-hidden">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
        {/* Copy */}
        <div className="md:col-span-6 z-10">
          <span className="inline-block text-[#904d00] font-headline font-bold tracking-widest text-xs uppercase mb-4">
            Women-Led. Community-Driven.
          </span>
          <h1 className="text-[#003925] font-headline font-extrabold text-5xl md:text-7xl leading-[1.1] tracking-tight mb-8">
            Empowering Communities, Sustaining Hope.
          </h1>
          <p className="text-[#404943] text-lg md:text-xl leading-relaxed mb-10 max-w-lg">
            We are a grassroots movement dedicated to uplifting the lives of
            women and youth in Uganda through sustainable, community-first
            solutions.
          </p>
          <div className="flex flex-wrap gap-4">
            <Button className="bg-[#904d00] text-white px-8 py-4 h-auto rounded-full font-headline font-bold shadow-lg hover:-translate-y-0.5 transition-transform">
              Join our journey
            </Button>
            <Button
              variant="secondary"
              className="bg-[#f4f4f0] text-[#003925] hover:bg-[#e9e8e4] px-8 py-4 h-auto rounded-full font-headline font-bold transition-colors"
            >
              Our Impact
            </Button>
          </div>
        </div>

        {/* Portrait image with organic mask */}
        <div className="md:col-span-6 relative">
          <div className="relative z-10 organic-mask-1 overflow-hidden shadow-2xl">
            <Image
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBLnmWd91QRh6GZoZtQW39O-ogEuzXSDDJcYMZgpfnW_UaSEun9VsCJzRSk150voDTh-PaFEE7HanBIbIj9_L8XIi1iBulTKIIWBQvAFltd-ySiOV9XFbCFTHiR0KQh3s-Xk-L1b_-6kxefQCYNGG-GeurfEHBK_5ZkZgEQchGdLxQaPba0bUeDrkhnoyeSb1EeJvFuc-M4MaPwNPBq3moyObCLd6LbrDRXqX6fpLGLPIEm2MnQdwelax6H9FRLUBKjmZWyg28jYuPu"
              alt="Portrait of an empowered woman leader in Fort Portal"
              width={700}
              height={600}
              className="w-full h-[600px] object-cover"
              priority
            />
          </div>
          {/* Decorative blobs */}
          <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-[#fe932c] rounded-full opacity-20 -z-10" />
          <div className="absolute -top-10 -right-10 w-64 h-64 bg-[#0f5238] rounded-full opacity-10 -z-10" />
        </div>
      </div>
    </section>
  );
}
