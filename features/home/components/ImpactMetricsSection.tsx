import {
  IconUsers,
  IconDroplet,
  IconSparkles,
  IconMapPin,
} from "@tabler/icons-react";

export function ImpactMetricsSection() {
  return (
    <section className="bg-[#f4f4f0] py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {/* Large accountability tile */}
          <div className="md:col-span-2 bg-[#003925] text-white p-12 rounded-2xl flex flex-col justify-between">
            <h3 className="text-4xl font-headline font-bold">
              Rooted in Accountability
            </h3>
            <div className="mt-12">
              <span className="text-7xl font-black text-[#95d4b2]">92%</span>
              <p className="text-[#b0f1cd] text-xl mt-2">
                Operational efficiency in every shilling donated.
              </p>
            </div>
          </div>

          {/* Lives Touched */}
          <div className="bg-white p-8 rounded-2xl flex flex-col items-center justify-center text-center shadow-sm">
            <IconUsers size={48} className="text-[#904d00] mb-4" />
            <span className="text-4xl font-headline font-bold text-[#1b1c1a]">
              15k+
            </span>
            <p className="text-[#404943] font-medium">Lives Touched</p>
          </div>

          {/* Active Projects */}
          <div className="bg-[#904d00] text-white p-8 rounded-2xl flex flex-col items-center justify-center text-center">
            <IconDroplet size={48} className="text-white mb-4" />
            <span className="text-4xl font-headline font-bold">24</span>
            <p className="opacity-90 font-medium">Active Projects</p>
          </div>

          {/* Sustainable Change */}
          <div className="md:col-span-2 bg-white p-10 rounded-2xl shadow-sm">
            <div className="flex items-start gap-6">
              <div className="bg-[#ffdcc3] p-4 rounded-full shrink-0">
                <IconSparkles size={36} className="text-[#904d00]" />
              </div>
              <div>
                <h4 className="text-2xl font-headline font-bold mb-2">
                  Sustainable Change
                </h4>
                <p className="text-[#404943] leading-relaxed">
                  Our approach focuses on long-term independence rather than
                  temporary aid, ensuring communities thrive for generations.
                </p>
              </div>
            </div>
          </div>

          {/* Location */}
          <div className="md:col-span-2 bg-[#0f5238] text-white p-10 rounded-2xl">
            <h4 className="text-2xl font-headline font-bold mb-4">
              Location Focus: Uganda
            </h4>
            <div className="flex items-center gap-4">
              <IconMapPin size={24} />
              <span className="text-lg">
                Kabarole District &amp; Fort Portal Tourism City
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
