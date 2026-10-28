"use client";

import React from "react";
import { PackageIcon, UsersIcon, LeafIcon, ArrowRightIcon, CheckCircleIcon } from "./Icons";

interface HowItWorksProps {
  onOpenDonateModal: () => void;
}

export function HowItWorks({ onOpenDonateModal }: HowItWorksProps) {
  const steps = [
    {
      step: "01",
      title: "Donate surplus food",
      tagline: "Quick 2-minute listing",
      description:
        "Food businesses, restaurants, caterers, or households list excess untouched food. Enter details such as meal type, estimated quantity, preparation time, and convenient pickup window.",
      icon: <PackageIcon className="w-7 h-7 text-[#059669] group-hover:text-white transition-colors" />,
      highlights: [
        "Prepared meals or raw produce",
        "Dietary & allergen labeling",
        "Set custom pickup time slots",
      ],
      badgeBg: "bg-[#ECFDF5]",
      badgeColor: "text-[#065F46]",
    },
    {
      step: "02",
      title: "Connect with NGOs or recipients",
      tagline: "Intelligent geo-matching",
      description:
        "Our system automatically identifies verified NGOs, local community pantries, and shelters located closest to the donation site, dispatching instant notifications to coordinate pickup.",
      icon: <UsersIcon className="w-7 h-7 text-[#059669] group-hover:text-white transition-colors" />,
      highlights: [
        "Verified charitable partners",
        "Real-time status notifications",
        "Direct contact & route coordination",
      ],
      badgeBg: "bg-[#ECFDF5]",
      badgeColor: "text-[#065F46]",
    },
    {
      step: "03",
      title: "Redistribute food and reduce waste",
      tagline: "Dignified, safe delivery",
      description:
        "Volunteers or NGO coordinators retrieve the securely packaged meals, conduct a swift freshness check, and distribute them to individuals and families awaiting a warm, nourishing meal.",
      icon: <LeafIcon className="w-7 h-7 text-[#059669] group-hover:text-white transition-colors" />,
      highlights: [
        "Strict food hygiene verification",
        "Zero landfill destination",
        "Transparent pickup confirmation",
      ],
      badgeBg: "bg-[#ECFDF5]",
      badgeColor: "text-[#065F46]",
    },
  ];

  return (
    <section id="how-it-works" className="py-20 md:py-28 bg-[#FAFCFA] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#ECFDF5] border border-[#A7F3D0] text-xs font-bold text-[#065F46] uppercase tracking-wider mb-3 shadow-sm">
            Simple 3-Step Process
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-zinc-950 tracking-tight">
            How It Works
          </h2>
          <p className="mt-4 text-base sm:text-lg text-zinc-600 leading-relaxed">
            Our platform simplifies food donation into a seamless, rapid flow — eliminating friction 
            so safe surplus food moves swiftly to those who need it most.
          </p>
        </div>

        {/* 3 Step Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          
          {steps.map((item, idx) => (
            <div
              key={idx}
              className="relative rounded-3xl bg-white border border-zinc-200/90 p-8 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between group"
            >
              {/* Top Accent Gradient Border */}
              <div className="absolute top-0 left-8 right-8 h-1 bg-gradient-to-r from-transparent via-[#10B981] to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

              <div>
                {/* Step badge and icon */}
                <div className="flex items-center justify-between mb-6">
                  <div className="w-14 h-14 rounded-2xl bg-[#ECFDF5] border border-[#A7F3D0]/60 group-hover:bg-[#059669] flex items-center justify-center transition-colors shadow-inner">
                    {item.icon}
                  </div>
                  <span className="text-3xl font-black text-zinc-200 group-hover:text-[#10B981]/50 transition-colors">
                    {item.step}
                  </span>
                </div>

                {/* Subtag */}
                <span className={`inline-block px-3 py-1 rounded-full text-xs font-bold mb-3 border border-[#A7F3D0]/80 ${item.badgeBg} ${item.badgeColor}`}>
                  {item.tagline}
                </span>

                {/* Title */}
                <h3 className="text-xl font-bold text-zinc-900 group-hover:text-[#059669] transition-colors">
                  {item.title}
                </h3>

                {/* Description */}
                <p className="mt-3 text-sm text-zinc-600 leading-relaxed">
                  {item.description}
                </p>

                {/* Key Checklist bullets */}
                <ul className="mt-6 space-y-2.5 border-t border-zinc-100 pt-5">
                  {item.highlights.map((bullet, bIdx) => (
                    <li key={bIdx} className="flex items-center gap-2.5 text-xs text-zinc-700 font-medium">
                      <CheckCircleIcon className="w-4 h-4 text-[#10B981] shrink-0" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Bottom step progress indicator */}
              <div className="mt-8 pt-4 border-t border-zinc-100 flex items-center justify-between text-xs font-semibold text-zinc-500">
                <span>Phase {item.step} of 03</span>
                <span className="text-[#059669] group-hover:translate-x-1 transition-transform inline-flex items-center gap-1 font-bold">
                  Learn more <ArrowRightIcon className="w-3.5 h-3.5" />
                </span>
              </div>
            </div>
          ))}

        </div>

        {/* Action Prompt */}
        <div className="mt-14 text-center">
          <button
            onClick={onOpenDonateModal}
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-[#059669] text-white font-bold text-sm shadow-md shadow-[#059669]/25 hover:bg-[#047857] hover:shadow-lg transition-all"
          >
            <span>Have surplus food right now? Start Step 1</span>
            <ArrowRightIcon className="w-4 h-4" />
          </button>
        </div>

      </div>
    </section>
  );
}
