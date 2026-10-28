"use client";

import React from "react";
import Image from "next/image";
import { HeartHandIcon, SearchIcon, ShieldCheckIcon, TruckIcon, LeafIcon } from "./Icons";

interface HeroProps {
  onOpenDonateModal: () => void;
  onOpenFindFoodModal: () => void;
}

export function Hero({ onOpenDonateModal, onOpenFindFoodModal }: HeroProps) {
  return (
    <section id="hero" className="relative pt-6 pb-20 md:pt-12 md:pb-28 overflow-hidden bg-mesh-pattern">
      {/* Decorative ambient blurred blobs */}
      <div className="absolute top-12 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-[#10B981]/15 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute top-48 right-10 w-[300px] h-[300px] bg-[#064E3B]/8 rounded-full blur-2xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Messaging & CTAs */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            {/* Organic badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full organic-badge text-xs font-bold tracking-wide uppercase shadow-sm mb-6">
              <span className="w-2 h-2 rounded-full bg-[#10B981] animate-pulse" />
              <span>Zero Hunger • Zero Waste Movement</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-zinc-950 leading-[1.12]">
              Share Food. <br />
              <span className="text-[#059669] relative inline-block">
                Spread Hope.
                <svg
                  className="absolute -bottom-2 left-0 w-full text-[#10B981]/40"
                  viewBox="0 0 250 12"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M3 9C55 3 195 2 247 9"
                    stroke="currentColor"
                    strokeWidth="5"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </h1>

            {/* Description */}
            <p className="mt-6 text-lg sm:text-xl text-zinc-600 leading-relaxed max-w-2xl font-normal">
              Every day, wholesome meals go uneaten while neighbors in our communities face hunger. 
              Our database-driven redistribution network connects restaurants, grocers, and event hosts directly 
              with verified local shelters and community kitchens in real time.
            </p>

            {/* Action CTA Buttons */}
            <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto">
              <button
                onClick={onOpenDonateModal}
                className="inline-flex items-center justify-center gap-3 px-8 py-4 rounded-2xl bg-[#059669] text-white font-bold text-base shadow-lg shadow-[#059669]/30 hover:bg-[#047857] hover:shadow-xl hover:shadow-[#059669]/40 active:scale-[0.98] transition-all cursor-pointer group"
              >
                <HeartHandIcon className="w-5 h-5 group-hover:scale-110 transition-transform" />
                <span>Donate Food</span>
              </button>

              <button
                onClick={onOpenFindFoodModal}
                className="inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-2xl bg-white border-2 border-zinc-200 text-zinc-800 font-bold text-base shadow-sm hover:border-[#059669] hover:text-[#059669] hover:bg-[#ECFDF5] active:scale-[0.98] transition-all cursor-pointer"
              >
                <SearchIcon className="w-5 h-5 text-zinc-500" />
                <span>Find Food / Request Aid</span>
              </button>
            </div>

            {/* Trust Highlights */}
            <div className="mt-10 pt-8 border-t border-zinc-200/80 grid grid-cols-2 sm:grid-cols-3 gap-5 w-full">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-[#ECFDF5] flex items-center justify-center text-[#059669] shrink-0 border border-[#A7F3D0]/60">
                  <ShieldCheckIcon className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-zinc-900">100% Vetted NGOs</h4>
                  <p className="text-[11px] text-zinc-500">Verified shelters only</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-[#ECFDF5] flex items-center justify-center text-[#059669] shrink-0 border border-[#A7F3D0]/60">
                  <TruckIcon className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-zinc-900">Fast Local Pickup</h4>
                  <p className="text-[11px] text-zinc-500">Safe temperature transit</p>
                </div>
              </div>

              <div className="col-span-2 sm:col-span-1 flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-[#ECFDF5] flex items-center justify-center text-[#059669] shrink-0 border border-[#A7F3D0]/60">
                  <LeafIcon className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-zinc-900">Zero Landfill Goal</h4>
                  <p className="text-[11px] text-zinc-500">Sustainable ecology</p>
                </div>
              </div>
            </div>

          </div>

          {/* Right Column: Visual Showcase */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              
              {/* Main Image Card */}
              <div className="relative rounded-3xl overflow-hidden shadow-2xl shadow-emerald-950/15 border-4 border-white bg-white group">
                <Image
                  src="/hero-donation.png"
                  alt="Community volunteers distributing warm meals directly to people in need"
                  width={680}
                  height={500}
                  priority
                  className="w-full h-[400px] sm:h-[460px] object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                />
              </div>
            </div>
          </div>

        </div>

        {/* Accepted Food Categories Pill Bar */}
        <div className="mt-16 p-6 rounded-3xl bg-white border border-zinc-200/90 shadow-sm">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
            <div>
              <h3 className="text-sm font-bold uppercase tracking-wider text-[#065F46]">
                Accepted Donation Categories
              </h3>
              <p className="text-xs text-zinc-500">Every donation adheres to health, packaging, and temperature guidelines</p>
            </div>
            <span className="text-xs text-emerald-700 bg-[#ECFDF5] px-2.5 py-1 rounded-full border border-[#A7F3D0]/80 font-medium">Inspected before handover</span>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            <div className="p-3 rounded-2xl bg-[#F0FDF4] border border-[#A7F3D0]/60 flex items-center gap-3 hover:border-[#10B981] transition-colors">
              <span className="text-2xl">🍲</span>
              <div>
                <h4 className="text-xs font-bold text-zinc-800">Prepared Meals</h4>
                <p className="text-[11px] text-zinc-500">Buffets, caterers & events</p>
              </div>
            </div>

            <div className="p-3 rounded-2xl bg-[#F0FDF4] border border-[#A7F3D0]/60 flex items-center gap-3 hover:border-[#10B981] transition-colors">
              <span className="text-2xl">🥦</span>
              <div>
                <h4 className="text-xs font-bold text-zinc-800">Fresh Produce</h4>
                <p className="text-[11px] text-zinc-500">Farms & grocery surplus</p>
              </div>
            </div>

            <div className="p-3 rounded-2xl bg-[#F0FDF4] border border-[#A7F3D0]/60 flex items-center gap-3 hover:border-[#10B981] transition-colors">
              <span className="text-2xl">🥖</span>
              <div>
                <h4 className="text-xs font-bold text-zinc-800">Bakery & Breads</h4>
                <p className="text-[11px] text-zinc-500">Daily artisan bakes</p>
              </div>
            </div>

            <div className="p-3 rounded-2xl bg-[#F0FDF4] border border-[#A7F3D0]/60 flex items-center gap-3 hover:border-[#10B981] transition-colors">
              <span className="text-2xl">🥫</span>
              <div>
                <h4 className="text-xs font-bold text-zinc-800">Packaged Staples</h4>
                <p className="text-[11px] text-zinc-500">Grains, pulses & cans</p>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
