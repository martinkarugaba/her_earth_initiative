import {
  IconSchool,
  IconStethoscope,
  IconUsersGroup,
  IconTrendingUp,
  IconHeartHandshake,
  IconLeaf,
} from "@tabler/icons-react";

const pillars = [
  {
    icon: IconSchool,
    iconBg: "bg-[#95d4b2]",
    iconColor: "text-[#003925]",
    rotate: "rotate-3",
    title: "Youth Empowerment",
    description:
      "Vocational training and mentorship programs designed to unlock the creative and economic potential of Uganda's youth.",
    cardBg: "bg-white",
  },
  {
    icon: IconStethoscope,
    iconBg: "bg-[#ffdcc3]",
    iconColor: "text-[#904d00]",
    rotate: "-rotate-3",
    title: "Health",
    description:
      "Providing essential healthcare access and wellness education to underserved rural communities.",
    cardBg: "bg-[#f4f4f0]",
  },
  {
    icon: IconUsersGroup,
    iconBg: "bg-[#b0f1cd]",
    iconColor: "text-[#003925]",
    rotate: "rotate-6",
    title: "Community Development",
    description:
      "Building infrastructure and social networks that foster collective growth and neighborhood resilience.",
    cardBg: "bg-white",
  },
  {
    icon: IconTrendingUp,
    iconBg: "bg-[#ffdad8]",
    iconColor: "text-[#552021]",
    rotate: "-rotate-6",
    title: "Capacity Building",
    description:
      "Strengthening local leadership and organizational skills to ensure community-led sustainability.",
    cardBg: "bg-[#f4f4f0]",
  },
  {
    icon: IconHeartHandshake,
    iconBg: "bg-[#e3e2df]",
    iconColor: "text-[#003925]",
    rotate: "rotate-2",
    title: "Emergency Relief",
    description:
      "Rapid response mechanisms to support families facing sudden crises or natural disasters.",
    cardBg: "bg-white",
  },
  {
    icon: IconLeaf,
    iconBg: "bg-[#95d4b2]",
    iconColor: "text-[#003925]",
    rotate: "-rotate-2",
    title: "Climate Action",
    description:
      "Promoting sustainable farming and environmental conservation to protect the pearl of Africa.",
    cardBg: "bg-[#f4f4f0]",
  },
];

export function PillarsSection() {
  return (
    <section className="py-24 px-6 max-w-7xl mx-auto">
      {/* Heading */}
      <div className="text-center mb-20">
        <h2 className="text-4xl md:text-5xl font-headline font-bold text-[#003925] mb-4">
          Our Foundational Pillars
        </h2>
        <div className="h-1 w-24 bg-[#904d00] mx-auto rounded-full" />
      </div>

      {/* 6-pillar grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {pillars.map((pillar) => {
          const Icon = pillar.icon;
          return (
            <div
              key={pillar.title}
              className={`group ${pillar.cardBg} p-10 rounded-2xl transition-all hover:-translate-y-2 shadow-sm`}
            >
              <div
                className={`w-16 h-16 ${pillar.iconBg} rounded-2xl flex items-center justify-center mb-8 ${pillar.rotate} group-hover:rotate-0 transition-transform`}
              >
                <Icon size={30} className={pillar.iconColor} />
              </div>
              <h3 className="text-2xl font-headline font-bold text-[#003925] mb-4">
                {pillar.title}
              </h3>
              <p className="text-[#404943] leading-relaxed">
                {pillar.description}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
