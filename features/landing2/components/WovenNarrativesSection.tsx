import Image from "next/image";
import {
  IconUsersGroup,
  IconShieldHeart,
  IconBulb,
  IconFirstAidKit,
  IconHomeHeart,
  IconArrowRight,
} from "@tabler/icons-react";

export function WovenNarrativesSection() {
  return (
    <section className="max-w-7xl mx-auto px-8 py-32 relative" id="programs">
      <div className="mb-24 text-center lg:text-left">
        <span className="label-md text-[#974726] font-bold tracking-widest uppercase text-xs">
          OUR INITIATIVES
        </span>
        <h2 className="text-5xl md:text-7xl font-extrabold font-headline mt-4 text-[#1b1c19]">
          Woven Narratives
        </h2>
      </div>

      <div className="relative min-h-[1400px] md:min-h-[1000px] lg:min-h-[900px]">
        {/* Program 1: Empowerment (Prominent Featured Card) */}
        <div className="relative lg:absolute lg:top-0 lg:left-0 lg:w-3/5 z-20">
          <div className="group relative overflow-hidden rounded-[4rem] editorial-shadow bg-[#5d7f13] text-white p-12 lg:p-16 flex flex-col md:flex-row gap-12 items-center">
            <div className="md:w-1/2">
              <div className="w-20 h-20 bg-white/20 backdrop-blur-md rounded-3xl flex items-center justify-center mb-8">
                <IconUsersGroup size={40} className="text-white" />
              </div>
              <h3 className="text-4xl font-black font-headline mb-6 leading-tight">
                Empowerment of youth, women, and girls
              </h3>
              <p className="text-lg opacity-90 leading-relaxed mb-8">
                Providing scholarships, educational materials, and mentorship to ensure long-term independence and leadership within their communities.
              </p>
              <button className="bg-white text-[#5d7f13] px-8 py-3 rounded-full font-bold hover:bg-white/90 transition-colors flex items-center gap-2">
                Join the Circle
                <IconArrowRight size={16} />
              </button>
            </div>
            <div className="md:w-1/2 relative h-80 w-full">
              <div
                className="absolute inset-0 overflow-hidden editorial-shadow group-hover:rotate-0 transition-transform duration-700"
                style={{
                  borderTopRightRadius: "6rem",
                  borderBottomLeftRadius: "6rem",
                  transform: "rotate(3deg)",
                }}
              >
                <Image
                  alt="Empowerment visual"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCBNgjdoOBkCurUrEu8BZZF9sF6_9yteNFvDmnx15tXOBbmoDMv9IPLkzr8UXH7S2N1mmoHERkd85-S9xkMMMX0ZRU2GiKlZrAsxXUyh7jy2uQPtUO9R2VmCXqeBxP-qfk33jW5-8KXtxgJltnoP6xegaFxT2yc6j4hOOcbud74tPS2hUMWjcG0PstvaSLCko_yhv_UvjjL4iBrYFS5OBdx9hZtLJ4O3WdGU6OtrfdOJujCNAkglcvJSR_0iyPt1i2Jw4uJZ1c0UScF"
                  width={400}
                  height={320}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-[#ffdbce] rounded-full opacity-50 blur-2xl"></div>
            </div>
          </div>
        </div>

        {/* Program 2: Health (Arched Card) */}
        <div className="relative lg:absolute lg:top-12 lg:right-0 lg:w-1/3 mt-12 lg:mt-0 z-10">
          <div
            className="text-white p-10 pt-20 editorial-shadow hover:-translate-y-4 transition-transform duration-500 text-center bg-[#8b5e3c]"
            style={{
              borderRadius: "12rem 12rem 2rem 2rem",
            }}
          >
            <div className="w-24 h-24 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-10 border border-white/20">
              <IconShieldHeart size={40} className="text-white" />
            </div>
            <h3 className="text-3xl font-extrabold font-headline mb-6">Health and Wellness</h3>
            <p className="text-white/80 leading-relaxed text-sm lg:text-base">
              Healthcare services, wellness programs, and health change agents driving community wellbeing at every stage of life.
            </p>
          </div>
        </div>

        {/* Program 3: Community Development (Horizontal Card with Texture) */}
        <div className="relative lg:absolute lg:bottom-0 lg:left-0 lg:w-3/4 mt-12 lg:mt-0 z-30">
          <div className="bg-white border-4 border-[#add461]/30 rounded-[3rem] p-10 md:p-12 editorial-shadow flex flex-col md:flex-row items-center gap-12 overflow-hidden relative">
            <div
              className="absolute top-0 right-0 w-64 h-full pointer-events-none opacity-10"
              style={{
                backgroundImage: "radial-gradient(currentColor 1px, transparent 1px)",
                backgroundSize: "20px 20px",
                color: "#5d7f13",
              }}
            ></div>
            <div className="w-24 h-24 bg-[#add461] rounded-full flex items-center justify-center flex-shrink-0 relative z-10">
              <IconHomeHeart size={40} className="text-[#131f00]" />
            </div>
            <div className="relative z-10">
              <h3 className="text-3xl font-extrabold font-headline mb-4 text-[#1b1c19]">
                Community Development Projects
              </h3>
              <p className="text-[#444939] leading-relaxed text-lg max-w-2xl">
                Infrastructure, clean water, and livelihood programs designed to enhance living standards and resilience across rural and urban landscapes.
              </p>
            </div>
            <div className="absolute bottom-0 left-0 w-full h-2 bg-gradient-to-r from-[#476500] via-[#974726] to-[#655b44]"></div>
          </div>
        </div>

        {/* Program 4: Capacity Building (Organic Blob/Growth) */}
        <div className="relative lg:absolute lg:top-[45%] lg:right-1/4 lg:w-1/4 mt-12 lg:mt-0 z-40">
          <div
            className="bg-[#f5f4ef] p-12 text-center editorial-shadow border-2 border-[#476500]/10 hover:scale-105 transition-transform duration-500 cursor-default"
            style={{
              borderRadius: "63% 37% 54% 46% / 55% 48% 52% 45%",
            }}
          >
            <span className="text-[#476500] font-bold text-xs uppercase tracking-widest block mb-4">
              Growth Focus
            </span>
            <h3 className="text-2xl font-black font-headline mb-4 text-[#1b1c19]">
              Capacity Building
            </h3>
            <p className="text-sm text-[#444939] leading-relaxed">
              Workshops for self-organization, mobilization, and essential life skills.
            </p>
            <div className="mt-6 flex justify-center text-[#476500]">
              <IconBulb size={32} className="animate-bounce" />
            </div>
          </div>
        </div>

        {/* Program 5: Emergency Relief (High-Impact Card) */}
        <div className="relative lg:absolute lg:bottom-0 lg:right-0 lg:w-1/4 mt-12 lg:mt-0 z-20">
          <div className="bg-stone-900 text-white rounded-[3rem] p-10 h-full flex flex-col justify-between editorial-shadow relative overflow-hidden border-b-8 border-[#ba1a1a]">
            <div className="absolute -top-4 -right-4 w-24 h-24 bg-[#ba1a1a]/20 rounded-full blur-xl"></div>
            <div>
              <div className="w-12 h-12 bg-[#ba1a1a] rounded-xl flex items-center justify-center mb-8">
                <IconFirstAidKit size={24} className="text-white" />
              </div>
              <h3 className="text-2xl font-bold font-headline mb-4 leading-tight">
                Emergency Relief &amp; Rehabilitation
              </h3>
            </div>
            <p className="text-sm text-stone-400 leading-relaxed mt-4">
              Immediate relief aid and long-term recovery during environmental or social crises.
            </p>
          </div>
        </div>

        {/* Decorative Thread */}
        <svg
          className="absolute top-1/2 left-0 w-full h-full pointer-events-none opacity-10 hidden lg:block"
          fill="none"
          viewBox="0 0 1000 500"
        >
          <path
            className="text-[#476500]"
            d="M0,250 C150,100 350,400 500,250 C650,100 850,400 1000,250"
            stroke="currentColor"
            strokeDasharray="10 10"
            strokeWidth="2"
          ></path>
        </svg>
      </div>
    </section>
  );
}
