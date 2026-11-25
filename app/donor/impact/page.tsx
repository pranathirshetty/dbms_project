"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { useDatabase } from "@/context/DatabaseContext";
import {
  Award,
  Leaf,
  Users,
  UtensilsCrossed,
  Download,
  Share2,
  Calendar,
  CheckCircle2,
  Building2,
  Sparkles,
  ArrowRight,
  ShieldCheck,
} from "lucide-react";

export default function DonorImpactPage() {
  const { donors, listings } = useDatabase();
  const [selectedDonorId, setSelectedDonorId] = useState(donors[0]?.id || "DONOR-001");

  const currentDonor = donors.find((d) => d.id === selectedDonorId) || donors[0];
  const donorListings = listings.filter((l) => l.donorId === selectedDonorId);
  const totalMeals = currentDonor?.totalMealsServed || 1200;
  const co2SavedKg = Math.round(totalMeals * 1.85); // 1.85 kg CO2e saved per meal diverted from landfill

  const handlePrintCertificate = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-[#FAFCFA] flex flex-col font-sans">
      <Navbar />

      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-10 space-y-10">
        {/* Header Hero */}
        <div className="bg-white rounded-3xl p-8 sm:p-12 border border-slate-200/80 shadow-xs relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none -z-10" />
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-xs font-bold text-emerald-800 uppercase tracking-wider mb-4">
                <Award className="w-4 h-4 text-emerald-600" />
                <span>Zero-Waste Sustainability & Social Impact</span>
              </div>
              <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight leading-tight">
                Donor Impact & Green Certification
              </h1>
              <p className="mt-3 text-sm text-slate-600 leading-relaxed font-normal">
                Track how many meals your kitchen has diverted from landfills into local shelters, quantify greenhouse gas emissions prevented, 
                and generate your official Food Rescue Impact Certificate.
              </p>
            </div>

            {/* Select Donor Kitchen */}
            <div className="flex flex-col gap-2 p-4 rounded-2xl bg-slate-50 border border-slate-200 shrink-0">
              <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                Select Donor Kitchen:
              </span>
              <select
                value={selectedDonorId}
                onChange={(e) => setSelectedDonorId(e.target.value)}
                className="bg-white border border-slate-200 p-2.5 rounded-xl text-xs font-bold text-slate-800 focus:outline-hidden cursor-pointer"
              >
                {donors.map((d) => (
                  <option key={d.id} value={d.id}>
                    {d.organization} ({d.name})
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Quick Metrics Cards */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-8 pt-8 border-t border-slate-100">
            <div className="bg-slate-50 rounded-2xl p-4 border border-slate-100">
              <span className="text-[10px] uppercase font-bold text-slate-400 block">Total Meals Served</span>
              <p className="text-2xl sm:text-3xl font-black text-emerald-700 mt-1">{totalMeals.toLocaleString()}</p>
              <p className="text-[11px] text-slate-500 mt-0.5">Warm portions delivered</p>
            </div>
            <div className="bg-slate-50 rounded-2xl p-4 border border-slate-100">
              <span className="text-[10px] uppercase font-bold text-slate-400 block">Carbon Diverted</span>
              <p className="text-2xl sm:text-3xl font-black text-slate-900 mt-1">{co2SavedKg.toLocaleString()} kg</p>
              <p className="text-[11px] text-slate-500 mt-0.5">CO2e emissions prevented</p>
            </div>
            <div className="bg-slate-50 rounded-2xl p-4 border border-slate-100">
              <span className="text-[10px] uppercase font-bold text-slate-400 block">Donations Logged</span>
              <p className="text-2xl sm:text-3xl font-black text-blue-700 mt-1">{currentDonor?.totalDonationsCount || donorListings.length}</p>
              <p className="text-[11px] text-slate-500 mt-0.5">Completed rescue batches</p>
            </div>
            <div className="bg-slate-50 rounded-2xl p-4 border border-slate-100">
              <span className="text-[10px] uppercase font-bold text-slate-400 block">Donor Tier</span>
              <p className="text-2xl sm:text-3xl font-black text-amber-600 mt-1">Gold Hero</p>
              <p className="text-[11px] text-slate-500 mt-0.5">Verified food sponsor</p>
            </div>
          </div>
        </div>

        {/* Official Printable Certificate Card */}
        <div className="bg-white rounded-3xl p-8 sm:p-14 border-2 border-emerald-200 shadow-md relative overflow-hidden text-center space-y-6">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-emerald-100 text-emerald-700 border-2 border-emerald-300 mx-auto shadow-inner">
            <Award className="w-8 h-8" />
          </div>

          <div className="max-w-xl mx-auto space-y-2">
            <span className="text-xs uppercase font-extrabold tracking-widest text-emerald-700">
              Official Certificate of Appreciation
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
              Food Rescue & Zero-Waste Champion
            </h2>
            <p className="text-xs text-slate-500">
              This certificate is proudly awarded to recognized food sponsors for outstanding commitment to eradicating hunger.
            </p>
          </div>

          <div className="p-6 bg-slate-50/80 rounded-2xl border border-slate-200 max-w-lg mx-auto space-y-2">
            <span className="text-xs text-slate-500 block uppercase font-bold tracking-wider">Presented to</span>
            <p className="text-2xl font-black text-emerald-800">{currentDonor?.organization}</p>
            <p className="text-xs text-slate-600">
              Representative: <strong>{currentDonor?.name}</strong> • Location: <strong>{currentDonor?.city}</strong>
            </p>
            <p className="text-xs text-slate-500 pt-2 border-t border-slate-200">
              For rescuing and safely donating over <strong>{totalMeals.toLocaleString()} wholesome meals</strong>, 
              preventing <strong>{co2SavedKg.toLocaleString()} kg of greenhouse gases</strong> from landfill decomposition.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <button
              onClick={handlePrintCertificate}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-emerald-600 text-white font-bold text-xs shadow-md shadow-emerald-600/20 hover:bg-emerald-700 transition-all cursor-pointer"
            >
              <Download className="w-4 h-4" />
              <span>Download & Print Certificate</span>
            </button>
            <Link
              href="/donor/safety"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs transition-colors border border-slate-200"
            >
              <span>View Safety Standards</span>
              <ArrowRight className="w-3.5 h-3.5 text-slate-400" />
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
