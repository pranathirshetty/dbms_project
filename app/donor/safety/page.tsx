"use client";

import React from "react";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import {
  ShieldCheck,
  Thermometer,
  Clock,
  Package,
  AlertTriangle,
  CheckCircle2,
  XCircle,
  FileText,
  UtensilsCrossed,
  Sparkles,
  ArrowRight,
} from "lucide-react";

export default function DonorFoodSafetyPage() {
  const guidelines = [
    {
      title: "Cooked & Warm Meals",
      temp: "> 60°C (140°F)",
      maxHours: "4 Hours",
      status: "Strict",
      color: "amber",
      rules: [
        "Store in food-grade thermal insulated containers.",
        "Must be listed within 2 hours of preparation.",
        "Ensure airtight sealing before courier handover.",
      ],
      prohibited: ["Food left at room temperature for > 2 hours", "Partially eaten or unsealed trays"],
    },
    {
      title: "Chilled & Dairy Items",
      temp: "< 4°C (39°F)",
      maxHours: "24 Hours",
      status: "Refrigerated",
      color: "blue",
      rules: [
        "Continuous cold chain storage until courier arrives.",
        "Check manufacturer use-by dates on dairy and milk products.",
        "Clearly indicate vegetarian vs non-vegetarian ingredients.",
      ],
      prohibited: ["Expired milk or curd products", "Items with broken tamper-evident seals"],
    },
    {
      title: "Bakery & Dry Pastries",
      temp: "Ambient / Room Temp",
      maxHours: "12 Hours",
      status: "Dry Storage",
      color: "emerald",
      rules: [
        "Pack in clean cardboard pastry boxes or paper wraps.",
        "Ensure dry storage away from direct sunlight and moisture.",
        "Label items containing nuts, gluten, or eggs.",
      ],
      prohibited: ["Pastries with spoiled custard or cream fillings", "Stale or damp goods"],
    },
    {
      title: "Fresh Produce & Raw Vegetables",
      temp: "Ambient / Cool",
      maxHours: "48 Hours",
      status: "Inspection Needed",
      color: "emerald",
      rules: [
        "Inspect for surface mold, bruising, or pest damage.",
        "Crate vegetables with ventilation holes.",
        "Separate leafy greens from high-ethylene fruits (bananas/apples).",
      ],
      prohibited: ["Rotten or heavily bruised fruits", "Produce past safe edible condition"],
    },
  ];

  return (
    <div className="min-h-screen bg-[#FAFCFA] flex flex-col font-sans">
      <Navbar />

      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-10 space-y-10">
        {/* Header Hero */}
        <div className="bg-white rounded-3xl p-8 sm:p-12 border border-slate-200/80 shadow-xs relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none -z-10" />
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-xs font-bold text-emerald-800 uppercase tracking-wider mb-4">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              <span>Food Safety & Hygiene Protocol (FSSAI Standards)</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight leading-tight">
              Food Quality & Safe Handover Guidelines
            </h1>
            <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed font-normal">
              Every meal donated on NourishBridge is served to children, families, and residents in community shelters. 
              Review these storage and packaging standards to guarantee every delivery is safe and nourishing.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Link
                href="/dashboard/donor"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-emerald-600 text-white font-bold text-xs shadow-md shadow-emerald-600/20 hover:bg-emerald-700 transition-all"
              >
                <UtensilsCrossed className="w-4 h-4" />
                <span>Ready to Donate Surplus Food</span>
              </Link>
              <Link
                href="/donor/impact"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs transition-all border border-slate-200"
              >
                <span>View Donor Impact Certificate</span>
                <ArrowRight className="w-3.5 h-3.5 text-slate-400" />
              </Link>
            </div>
          </div>
        </div>

        {/* 4 Standard Food Category Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {guidelines.map((g, idx) => (
            <div
              key={idx}
              className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-xs flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-black text-slate-900">{g.title}</h3>
                  <span className="px-3 py-1 rounded-full bg-slate-100 text-slate-700 font-bold text-xs">
                    {g.status}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-3 p-3 rounded-2xl bg-slate-50 border border-slate-100 mb-5">
                  <div>
                    <span className="text-[10px] uppercase font-bold text-slate-400 block">Required Temp</span>
                    <span className="text-sm font-black text-slate-800 flex items-center gap-1 mt-0.5">
                      <Thermometer className="w-3.5 h-3.5 text-emerald-600" />
                      {g.temp}
                    </span>
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-bold text-slate-400 block">Max Safe Window</span>
                    <span className="text-sm font-black text-slate-800 flex items-center gap-1 mt-0.5">
                      <Clock className="w-3.5 h-3.5 text-blue-600" />
                      {g.maxHours}
                    </span>
                  </div>
                </div>

                <div className="space-y-4 text-xs">
                  <div>
                    <h4 className="font-bold text-emerald-800 uppercase tracking-wider text-[11px] mb-2 flex items-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                      Required Practices
                    </h4>
                    <ul className="space-y-1.5 text-slate-600 pl-5 list-disc">
                      {g.rules.map((r, i) => (
                        <li key={i}>{r}</li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="font-bold text-rose-800 uppercase tracking-wider text-[11px] mb-2 flex items-center gap-1.5">
                      <XCircle className="w-3.5 h-3.5 text-rose-600" />
                      Strictly Prohibited
                    </h4>
                    <ul className="space-y-1.5 text-slate-600 pl-5 list-disc">
                      {g.prohibited.map((p, i) => (
                        <li key={i}>{p}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Good Samaritan Food Protection Act Banner */}
        <div className="bg-emerald-50 rounded-3xl p-6 sm:p-8 border border-emerald-200 text-emerald-950 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="space-y-1 max-w-2xl">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-emerald-600" />
              <h3 className="font-extrabold text-base text-emerald-900">
                Legal Protection for Food Donors
              </h3>
            </div>
            <p className="text-xs text-emerald-800 leading-relaxed">
              Under Good Samaritan Food Donation regulations, food businesses and caterers who donate wholesome surplus 
              food in good faith following basic safety guidelines are protected from liability.
            </p>
          </div>
          <Link
            href="/dashboard/donor"
            className="px-6 py-3 rounded-xl bg-emerald-600 text-white font-bold text-xs hover:bg-emerald-700 transition-colors shrink-0 shadow-xs"
          >
            Post Surplus Listing Now
          </Link>
        </div>
      </main>

      <Footer />
    </div>
  );
}
