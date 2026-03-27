import Image from "next/image";
import { IconQuote, IconRosetteDiscountCheck } from "@tabler/icons-react";

export function LeadershipSection() {
  return (
    <section className="py-24 px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-16">
        {/* Organic-mask portrait */}
        <div className="w-full md:w-1/2 relative">
          <div className="organic-mask-2 overflow-hidden shadow-xl aspect-square md:aspect-auto md:h-[600px]">
            <Image
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuD5K-BwNpM5g9ssVcHV75fR45Qv6iLLx3A7iQfVka4PYRDI-lgfQRrAdcuWi4K2_BAL_xkhjGKa75YhbCm_J-gjYPQmIFli5ZEv7Pyu2jMgCIWJuU2W8fNDUI0jEB8nP4aebpZ5arMv4n_3HzMW6JUN1vcYWeJZrvR9l7e3ndAHpYfcL-thTj8qcVgsDs3OEdts_hMkwUErXQHiH8f1V_kscZX5nVdV9pM0ZYPmcJrZ7XX-Ba9t6GRZoO-tupyCT6jWtCDLYkphKSLT"
              alt="Women leaders collaborating"
              width={700}
              height={600}
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Quote card — overlaps image on md+ */}
        <div className="w-full md:w-1/2">
          <div className="bg-white p-12 md:-ml-32 relative z-20 rounded-2xl shadow-xl">
            <IconQuote
              size={56}
              className="text-[#904d00] opacity-30 mb-6"
            />
            <h2 className="text-3xl font-headline font-bold text-[#003925] mb-6 leading-tight">
              "When we lead from the heart of the community, the change we
              create isn't just impactful—it's permanent."
            </h2>
            <p className="text-[#404943] text-lg italic mb-8">
              — Maria Nantale, Community Program Lead
            </p>
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <IconRosetteDiscountCheck
                  size={22}
                  className="text-[#904d00] shrink-0"
                />
                <span className="font-headline font-bold text-[#003925]">
                  100% Women-Founded and Led
                </span>
              </div>
              <p className="text-[#404943]">
                Blessed Pillars was born from the collective vision of Ugandan
                women who saw the potential for growth in their own backyards.
                We don't just work in these communities—we are these communities.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
