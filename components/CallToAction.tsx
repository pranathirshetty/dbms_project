"use client";

import React from "react";
import { HeartHandIcon, SearchIcon, CheckCircleIcon, ArrowRightIcon } from "./Icons";

interface CallToActionProps {
  onOpenDonateModal: () => void;
  onOpenFindFoodModal: () => void;
}

export function CallToAction({ onOpenDonateModal, onOpenFindFoodModal }: CallToActionProps) {
  return (
    <section id="action" className="py-20 md:py-28 bg-[#FAFCFA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Banner Container */}
        <div className="rounded-3xl bg-gradient-to-br from-[#10B981]/15 via-[#ECFDF5] to-[#ffffff] border-2 border-[#A7F3D0] p-8 sm:p-12 lg:p-16 shadow-xl relative overflow-hidden">
          
          {/* Subtle nature circle decoration */}
          <div className="absolute -right-20 -bottom-20 w-80 h-80 bg-[#10B981]/15 rounded-full blur-2xl pointer-events-none" />

          <div className="max-w-3xl mx-auto text-center mb-12">
            <span className="inline-block px-3.5 py-1.5 rounded-full bg-[#059669] text-white text-xs font-bold tracking-wide uppercase shadow-sm mb-4">
              Join the Circular Food Community
            </span>
            <h2 className="text-3xl sm:text-5xl font-black text-zinc-950 tracking-tight leading-tight">
              Ready to Turn Excess into Sustenance?
            </h2>
            <p className="mt-4 text-base sm:text-lg text-zinc-600">
              Whether you have unserved dishes from tonight&apos;s gathering or you run a shelter 
              seeking daily nutritious meals for local residents, our platform unites us together.
            </p>
          </div>

          {/* Dual Action Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            
            {/* Card 1: For Donors */}
            <div className="rounded-2xl bg-white p-8 border border-zinc-200/90 shadow-sm hover:border-[#10B981] hover:shadow-lg transition-all flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-2xl bg-[#ECFDF5] border border-[#A7F3D0]/60 flex items-center justify-center text-[#059669] mb-5">
                  <HeartHandIcon className="w-6 h-6" />
                </div>
                <h3 className="text-2xl font-bold text-zinc-900">For Food Donors</h3>
                <p className="mt-2 text-sm text-zinc-600 leading-relaxed">
                  Restaurants, wedding banquets, supermarkets, bakeries, and caring households. List your surplus food in minutes.
                </p>

                <ul className="mt-6 space-y-2.5">
                  <li className="flex items-center gap-2 text-xs text-zinc-700 font-medium">
                    <CheckCircleIcon className="w-4 h-4 text-[#10B981]" />
                    <span>Free pickup by verified volunteers</span>
                  </li>
                  <li className="flex items-center gap-2 text-xs text-zinc-700 font-medium">
                    <CheckCircleIcon className="w-4 h-4 text-[#10B981]" />
                    <span>Prevent organic landfill greenhouse emissions</span>
                  </li>
                  <li className="flex items-center gap-2 text-xs text-zinc-700 font-medium">
                    <CheckCircleIcon className="w-4 h-4 text-[#10B981]" />
                    <span>Receive instant digital handover confirmation</span>
                  </li>
                </ul>
              </div>

              <div className="mt-8 pt-6 border-t border-zinc-100">
                <button
                  onClick={onOpenDonateModal}
                  className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl bg-[#059669] text-white font-bold text-sm shadow-md shadow-[#059669]/30 hover:bg-[#047857] hover:shadow-lg transition-all"
                >
                  <span>Donate Food Now</span>
                  <ArrowRightIcon className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Card 2: For NGOs & Recipients */}
            <div className="rounded-2xl bg-white p-8 border border-zinc-200/90 shadow-sm hover:border-[#10B981] hover:shadow-lg transition-all flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-2xl bg-[#064E3B]/10 border border-[#064E3B]/15 flex items-center justify-center text-[#064E3B] mb-5">
                  <SearchIcon className="w-6 h-6" />
                </div>
                <h3 className="text-2xl font-bold text-zinc-900">For NGOs & Communities</h3>
                <p className="mt-2 text-sm text-zinc-600 leading-relaxed">
                  Shelters, orphanages, elder homes, and grassroots distribution centers. Connect to receive regular food supplies.
                </p>

                <ul className="mt-6 space-y-2.5">
                  <li className="flex items-center gap-2 text-xs text-zinc-700 font-medium">
                    <CheckCircleIcon className="w-4 h-4 text-[#10B981]" />
                    <span>Real-time proximity alerts for available food</span>
                  </li>
                  <li className="flex items-center gap-2 text-xs text-zinc-700 font-medium">
                    <CheckCircleIcon className="w-4 h-4 text-[#10B981]" />
                    <span>Quality, dietary, and temperature inspection logs</span>
                  </li>
                  <li className="flex items-center gap-2 text-xs text-zinc-700 font-medium">
                    <CheckCircleIcon className="w-4 h-4 text-[#10B981]" />
                    <span>No administrative fees or hidden costs</span>
                  </li>
                </ul>
              </div>

              <div className="mt-8 pt-6 border-t border-zinc-100">
                <button
                  onClick={onOpenFindFoodModal}
                  className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl bg-[#064E3B] text-white font-bold text-sm shadow-md hover:bg-[#065F46] hover:shadow-lg transition-all"
                >
                  <span>Find Food / Register as Partner</span>
                  <ArrowRightIcon className="w-4 h-4" />
                </button>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
