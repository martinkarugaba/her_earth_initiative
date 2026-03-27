import Image from "next/image";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { IconLeaf } from "@tabler/icons-react";

export function LivingArchiveSection() {
  return (
    <section className="py-24 bg-[#fff1ed] overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="max-w-xl">
            <h2 className="text-4xl md:text-5xl font-headline font-bold text-[#0f5238]">
              Living Archive
            </h2>
            <p className="text-[#404943] mt-4 text-lg">
              A real-time chronicle of our ongoing impact and the stories of
              those we serve.
            </p>
          </div>
          <Link
            href="#"
            className="text-[#0f5238] font-headline font-bold border-b-2 border-[#0f5238] pb-1 hover:text-[#944a00] hover:border-[#944a00] transition-all whitespace-nowrap"
          >
            View All Stories
          </Link>
        </div>

        {/* Bento grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 grid-rows-auto md:grid-rows-2 gap-6 md:h-[600px]">
          {/* Large story — 2×2 */}
          <div className="md:col-span-2 md:row-span-2 relative group overflow-hidden rounded-xl">
            <Image
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCMpkHFygIe-pa_82LRyQspJjX58CDVzMjYATrP6A2Noh3sIJd1lgX4SgXBGHr2FpEwH4w2diR6Vi1Nt45fphrkYRrTOucLsWoE753DbDd_V5or76nhg56U2dYysXszOgNnhlQF80qq7TuJg2m6gRjgGD1aoaauJAPJsI4L6hR6IqacJHR8jZEAqTftpkQfmn5YCvzktIoXcoaSLKkZCBH4vasvsPkUZ2mGLVx2KgWdWEWUOOKHDpCPCCIHdGYtg1yI2msxb-q3ZRh2"
              alt="Woman farming in a vegetable garden"
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0f5238]/90 via-transparent to-transparent" />
            <div className="absolute bottom-0 left-0 p-8">
              <Badge className="bg-[#ffdbd0] text-[#944a00] hover:bg-[#ffdbd0] text-xs font-bold uppercase tracking-wider rounded-full">
                Sustainable Farming
              </Badge>
              <h3 className="text-3xl font-headline font-bold text-white mt-4 leading-tight">
                Harvesting Hope: The Cooperative Model
              </h3>
              <p className="text-white/80 mt-2 line-clamp-2">
                How 50 families tripled their income through shared irrigation
                and organic techniques.
              </p>
            </div>
          </div>

          {/* Secondary: Library */}
          <div className="md:col-span-2 relative group overflow-hidden rounded-xl min-h-[220px]">
            <Image
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuA2-C42rI6hT7VeCHxRjci-qe-tFhEecVwxUxlGADpIP0nhWYYANza1t0BaFTKRi4qNydNWyFA0_xq83o9x27IGqIYOmaxmBTISvorp6vNgSsUM02ZCst48MwWVt80HfGdxsJED55eknh7TLTsevyddS_AHc7h3c5UuqOMNYyu8DvpsgPCMxzdjmjKHc58paKhAeZpraLF7GjDRRSmzfmyinWpmQnY7LOksA_YFbADuULJEuD7VUqkQ1LEbKArWTmPc_XizhvzvRecd"
              alt="Children reading books in a bright classroom"
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#944a00]/90 via-transparent to-transparent" />
            <div className="absolute bottom-0 left-0 p-6">
              <h3 className="text-xl font-headline font-bold text-white leading-tight">
                The Library Project
              </h3>
            </div>
          </div>

          {/* Secondary: Tree planting (no image — accent tile) */}
          <div className="relative group overflow-hidden rounded-xl bg-[#0f5238] flex flex-col justify-end p-6 min-h-[220px]">
            <div className="absolute top-6 left-6 opacity-20">
              <IconLeaf size={80} className="text-white" />
            </div>
            <h3 className="text-lg font-headline font-bold text-white relative z-10">
              Tree Planting Initiative: 5,000 Saplings Strong
            </h3>
            <p className="text-[#a8e7c5] text-sm mt-2 relative z-10">
              Climate Action
            </p>
          </div>

          {/* Secondary: Leadership summit */}
          <div className="relative group overflow-hidden rounded-xl min-h-[220px]">
            <Image
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuB010_LZnlN4l5nkXqt7AsM1S4qiNwa_dSVqk4LCJtGpmwZg_iZu-b04QZ-Sed4QFMq1i2nKhqEUXxs577V5yb251TVkAVY81yqLrFcseT20gMj6FHSI8teIDDs6iFGAurfe3nUDPiPEIRrOP5Z_EhO6Z8dmkzVOh40by0ENMkztZLOGRWRKEdsRxixe4ulhj0cpSj9A_b_j4cLqD56BTMSZevMTnTfQJGzu32MqJpsMZ6gSefBzMetWenb6G9mqle3wUeCVJmeSdTG"
              alt="Community meeting with local leaders"
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#005050]/90 via-transparent to-transparent" />
            <div className="absolute bottom-0 left-0 p-6">
              <h3 className="text-xl font-headline font-bold text-white leading-tight">
                Local Leadership Summit
              </h3>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
