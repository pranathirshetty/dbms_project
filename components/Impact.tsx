import React from "react";
import { ShieldCheckIcon, LeafIcon, HeartHandIcon, UsersIcon } from "./Icons";

export function Impact() {
  const missionCommitments = [
    {
      title: "Fighting Food Waste at the Source",
      description:
        "Every year, unserved banquet trays, restaurant surplus, and unsold produce end up in municipal disposal sites. We redirect edible meals before they become waste, reducing carbon emissions and honoring the resources invested in growing food.",
      icon: <LeafIcon className="w-6 h-6 text-[#34D399]" />,
    },
    {
      title: "Upholding Community Dignity",
      description:
        "Food assistance is about compassion, respect, and nutrition. We coordinate directly with community shelters, free meal kitchens, and elderly care centers to supply healthy, balanced food that provides nourishment and restores hope.",
      icon: <HeartHandIcon className="w-6 h-6 text-[#34D399]" />,
    },
    {
      title: "Rigorous Food Safety Standards",
      description:
        "Quality is paramount. Donors follow our clear food safety checklist covering preparation timestamps, sealed temperature-controlled containers, and allergen labeling before any handover occurs.",
      icon: <ShieldCheckIcon className="w-6 h-6 text-[#34D399]" />,
    },
    {
      title: "Empowering Local Grassroots Action",
      description:
        "Instead of centralized warehousing, our DBMS routing prioritizes hyper-local delivery—matching donors with recipients within a 5-10 kilometer radius for rapid turnaround and minimal transit delays.",
      icon: <UsersIcon className="w-6 h-6 text-[#34D399]" />,
    },
  ];

  const communityVoices = [
    {
      quote:
        "As an event caterer, seeing hundreds of untouched portions discarded at the end of weddings used to break our hearts. NourishBridge created a dependable channel so our freshly prepared dishes feed local night shelters with absolute peace of mind.",
      author: "Priya & Rajesh M.",
      role: "Artisan Banquet & Event Caterers",
    },
    {
      quote:
        "Connecting directly with nearby restaurants transformed our daily community meal planning. Instead of worrying about tomorrow's supplies, we receive timely notifications of fresh, wholesome food for our shelter residents.",
      author: "David K.",
      role: "Shelter Coordinator, Hope Haven Center",
    },
    {
      quote:
        "The emphasis on food safety, clear labeling, and rapid volunteer dispatch gives us confidence. Every business with surplus should be part of this movement.",
      author: "Chef Marcus Lin",
      role: "Executive Chef, Green Garden Bistro",
    },
  ];

  return (
    <section id="impact" className="py-20 md:py-28 bg-[#042F2E] text-white relative overflow-hidden">
      {/* Subtle organic background foliage glow */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#10B981]/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-[#059669]/10 rounded-full blur-2xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#10B981]/20 border border-[#10B981]/40 text-xs font-bold text-[#6EE7B7] uppercase tracking-wider mb-3 shadow-sm">
            Our Purpose & Core Mission
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
            Rooted in Mission, Driven by Compassion
          </h2>
          <p className="mt-4 text-base sm:text-lg text-emerald-100/80 leading-relaxed font-normal">
            We measure our success not through vanity figures, but through real relationships built, 
            landfills spared from decomposition, and community members greeted with dignity and warm meals.
          </p>
        </div>

        {/* 4 Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
          {missionCommitments.map((commitment, index) => (
            <div
              key={index}
              className="p-8 rounded-3xl bg-white/[0.06] border border-white/10 hover:border-[#10B981]/60 backdrop-blur-sm transition-all duration-300 group shadow-lg"
            >
              <div className="w-12 h-12 rounded-2xl bg-[#10B981]/20 border border-[#10B981]/30 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                {commitment.icon}
              </div>
              <h3 className="text-xl font-bold text-white group-hover:text-[#34D399] transition-colors">
                {commitment.title}
              </h3>
              <p className="mt-3 text-sm text-emerald-100/75 leading-relaxed font-light">
                {commitment.description}
              </p>
            </div>
          ))}
        </div>

        {/* Community Voices / Real Perspectives */}
        <div>
          <div className="text-center mb-10">
            <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
              Voices Across the Redistribution Circle
            </h3>
            <p className="text-xs sm:text-sm text-emerald-200/60 mt-1">
              Shared experiences from our network of conscious food donors and grassroots shelter coordinators
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {communityVoices.map((voice, idx) => (
              <div
                key={idx}
                className="p-6 rounded-2xl bg-white/[0.05] border border-white/10 hover:border-[#10B981]/40 flex flex-col justify-between transition-colors"
              >
                <div className="mb-4">
                  <span className="text-3xl text-[#10B981] font-serif">“</span>
                  <p className="text-sm text-emerald-50/90 italic leading-relaxed">
                    {voice.quote}
                  </p>
                </div>
                <div className="pt-4 border-t border-white/10">
                  <p className="text-xs font-bold text-white">{voice.author}</p>
                  <p className="text-[11px] text-[#34D399] font-medium">{voice.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
