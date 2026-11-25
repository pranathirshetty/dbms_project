"use client";

import React from "react";
import Link from "next/link";
import {
  Building2,
  Utensils,
  Truck,
  CheckCircle2,
  Clock,
  MapPin,
  KeyRound,
  ShieldCheck,
  Search,
  ArrowRight,
  HeartHandshake,
  Sparkles,
  Layers,
} from "lucide-react";
import { useDatabase } from "@/context/DatabaseContext";

export function NgoLandingView() {
  const { listings, claims, shelters, currentUser } = useDatabase();

  const availableCount = listings.filter((l) => l.status === "available").length;
  const activePickupsCount = claims.filter((c) => c.status === "claimed" || c.status === "in_transit").length;

  return (
    <div className="space-y-16 py-8">
      {/* NGO Hero Section */}
      <section className="relative overflow-hidden bg-white rounded-3xl p-8 sm:p-14 border border-blue-100 shadow-sm">
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200 text-xs font-bold text-blue-800 uppercase tracking-wider mb-6">
            <span className="w-2 h-2 rounded-full bg-blue-600 animate-pulse" />
            <span>Community Relief Partner Workspace • {currentUser?.username}</span>
          </div>

          <h1 className="text-4xl sm:text-5xl font-black text-slate-900 tracking-tight leading-tight">
            Surplus Food Feeds For <br />
            <span className="text-blue-600">Shelters & Hungry Communities.</span>
          </h1>

          <p className="mt-5 text-base sm:text-lg text-slate-600 leading-relaxed font-normal">
            Welcome to your dedicated relief hub. Browse available food batches from verified restaurants, hotels, 
            and banquets across the city. Claim food, assign volunteer couriers, and verify delivery handovers securely.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
            <Link
              href="/dashboard/ngo"
              className="inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-2xl bg-blue-600 text-white font-bold text-base shadow-lg shadow-blue-600/25 hover:bg-blue-700 hover:shadow-xl active:scale-[0.98] transition-all"
            >
              <Utensils className="w-5 h-5" />
              <span>Open Relief Dispatch Hub</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <div className="flex items-center gap-3 px-4 py-3 rounded-2xl bg-slate-50 border border-slate-200/80">
              <span className="w-3 h-3 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-xs font-bold text-slate-700">
                <strong>{availableCount}</strong> food donations ready for pickup now
              </span>
            </div>
          </div>
        </div>

        {/* Quick Highlights Grid */}
        <div className="mt-12 pt-8 border-t border-slate-100 grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100">
            <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Available Batches</div>
            <div className="text-2xl font-black text-blue-700 mt-1">{availableCount}</div>
            <div className="text-[11px] text-slate-500 mt-0.5">Live excess food items</div>
          </div>
          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100">
            <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">In-Transit Pickups</div>
            <div className="text-2xl font-black text-amber-700 mt-1">{activePickupsCount}</div>
            <div className="text-[11px] text-slate-500 mt-0.5">Drivers en route</div>
          </div>
          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100">
            <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Accredited Shelters</div>
            <div className="text-2xl font-black text-slate-800 mt-1">{shelters.length}</div>
            <div className="text-[11px] text-slate-500 mt-0.5">Serving our city</div>
          </div>
          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100">
            <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Security Protection</div>
            <div className="text-2xl font-black text-emerald-700 mt-1">OTP Verified</div>
            <div className="text-[11px] text-slate-500 mt-0.5">Safe handover protocol</div>
          </div>
        </div>
      </section>

      {/* 3-Step Relief Flow */}
      <section className="bg-white rounded-3xl p-8 sm:p-12 border border-slate-200/80 shadow-xs">
        <div className="max-w-2xl mx-auto text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-blue-800 text-xs font-bold uppercase tracking-wider mb-2">
            Relief Operations
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            How Community Relief Works
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-2">
            A secure 3-step distribution process guaranteeing wholesome food reaches your community safely.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-3">
            <div className="w-12 h-12 rounded-xl bg-blue-600 text-white flex items-center justify-center font-black text-lg">
              01
            </div>
            <h3 className="text-base font-bold text-slate-900">Locate & Reserve Food</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Scan city-wide listings by distance, temperature category, and servings needed for your shelter. Click &quot;Claim Batch&quot; to reserve.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-3">
            <div className="w-12 h-12 rounded-xl bg-blue-600 text-white flex items-center justify-center font-black text-lg">
              02
            </div>
            <h3 className="text-base font-bold text-slate-900">Dispatch Transport</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Assign a registered volunteer courier or your own logistics van. Status updates automatically to In-Transit with live donor contact.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-3">
            <div className="w-12 h-12 rounded-xl bg-blue-600 text-white flex items-center justify-center font-black text-lg">
              03
            </div>
            <h3 className="text-base font-bold text-slate-900">Verify OTP & Distribute</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Check food temperature, verify the secret pickup code (e.g. NB-4821), mark completed in MySQL, and serve warm meals with dignity.
            </p>
          </div>
        </div>

        <div className="mt-8 text-center">
          <Link
            href="/dashboard/ngo"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-blue-600 text-white text-xs font-bold hover:bg-blue-700 transition-colors shadow-xs"
          >
            <span>Proceed to Community Food Relief Dashboard</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
