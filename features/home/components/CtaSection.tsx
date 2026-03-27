import { Button } from "@/components/ui/button";

export function CtaSection() {
  return (
    <section className="px-6 py-20">
      <div className="max-w-7xl mx-auto bg-[#003925] rounded-2xl p-12 md:p-24 relative overflow-hidden text-center">
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#003925] to-[#0f5238] opacity-50 pointer-events-none" />

        {/* Decorative blobs */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-[#904d00] opacity-10 rounded-full blur-3xl -mr-32 -mt-32 pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#b0f1cd] opacity-5 rounded-full blur-3xl -ml-48 -mb-48 pointer-events-none" />

        <div className="relative z-10">
          <h2 className="text-4xl md:text-6xl font-headline font-extrabold text-white mb-8 tracking-tight">
            Join our journey of{" "}
            <span className="text-[#fe932c] underline decoration-[#904d00]">
              sustainable change.
            </span>
          </h2>
          <p className="text-[#b0f1cd] text-xl mb-12 max-w-2xl mx-auto">
            Your support provides the pillars upon which thousands of women and
            children build their futures.
          </p>
          <div className="flex flex-col md:flex-row gap-6 justify-center">
            <Button className="bg-[#fe932c] text-[#003925] text-lg px-10 py-5 h-auto rounded-full font-headline font-black hover:scale-105 transition-transform">
              Donate Now
            </Button>
            <Button
              variant="ghost"
              className="border-2 border-white/30 text-white text-lg px-10 py-5 h-auto rounded-full font-headline font-bold hover:bg-white/10 transition-colors"
            >
              Learn More
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
