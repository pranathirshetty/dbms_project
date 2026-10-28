import React from "react";
import Image from "next/image";
import { LeafIcon, UsersIcon, ShieldCheckIcon } from "./Icons";

export function About() {
  const missionPoints = [
    {
      title: "Community Nourishment First",
      desc: "Good food belongs in people's bellies, not trash bins. We facilitate immediate connection with verified local shelters and community pantries to bring fresh, dignity-preserving sustenance to vulnerable neighbors.",
      icon: <UsersIcon className="w-6 h-6 text-[#059669] group-hover:text-white transition-colors" />,
    },
    {
      title: "Environmental & Landfill Prevention",
      desc: "Decomposing food in landfills releases potent methane gas and wastes the freshwater, labor, and soil nutrients used in cultivation. By redistributing surplus, we prevent unnecessary waste at the source.",
      icon: <LeafIcon className="w-6 h-6 text-[#059669] group-hover:text-white transition-colors" />,
    },
    {
      title: "Transparent & Safe Logistics",
      desc: "Our platform ensures strict safety compliance—tracking prep times, allergen declarations, and insulated transport so every distributed meal meets high hygienic and quality standards.",
      icon: <ShieldCheckIcon className="w-6 h-6 text-[#059669] group-hover:text-white transition-colors" />,
    },
  ];

  return (
    <section id="about" className="py-20 md:py-28 bg-[#F0FDF4]/60 border-y border-emerald-100/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#A7F3D0] text-xs font-bold text-[#065F46] uppercase tracking-wider mb-3 shadow-sm">
            About Our Initiative
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-zinc-950 tracking-tight">
            Bridging the Divide Between Abundance and Need
          </h2>
          <p className="mt-4 text-base sm:text-lg text-zinc-600 leading-relaxed">
            NourishBridge was founded on a simple truth: there is enough food produced to feed everyone. 
            The challenge is logistics, timing, and connection. Our platform builds an agile redistribution 
            infrastructure that turns potential waste into nourishment.
          </p>
        </div>

        {/* Dual Layout: Imagery & Mission Pillars */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Authentic Community Photography */}
          <div className="lg:col-span-6 relative">
            <div className="relative rounded-3xl overflow-hidden shadow-xl border-4 border-white bg-white">
              <Image
                src="/community-meals.jpg"
                alt="Community members sharing wholesome healthy meals together at an open outdoor table"
                width={640}
                height={480}
                className="w-full h-[420px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              
              <div className="absolute bottom-6 left-6 right-6 text-white">
                <p className="text-sm font-semibold tracking-wide uppercase text-[#6EE7B7]">Dignified Community Support</p>
                <h3 className="text-xl font-bold mt-1">Shared Meals. Stronger Neighborhoods.</h3>
                <p className="text-xs text-zinc-200 mt-1">Every redistributed meal brings warmth and comfort to someone who needs it.</p>
              </div>
            </div>
          </div>

          {/* Right Column: Key Purpose Pillars */}
          <div className="lg:col-span-6 flex flex-col space-y-6">
            {missionPoints.map((point, index) => (
              <div
                key={index}
                className="p-6 rounded-2xl bg-white border border-zinc-200/80 shadow-sm hover:shadow-md transition-shadow group"
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-[#ECFDF5] border border-[#A7F3D0]/60 group-hover:bg-[#059669] flex items-center justify-center transition-colors shrink-0">
                    {point.icon}
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-zinc-900 group-hover:text-[#059669] transition-colors">
                      {point.title}
                    </h3>
                    <p className="mt-2 text-sm text-zinc-600 leading-relaxed font-normal">
                      {point.desc}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}
