"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { useDatabase } from "@/context/DatabaseContext";
import {
  Building2,
  MapPin,
  Phone,
  Mail,
  ShieldCheck,
  Search,
  Filter,
  Users,
  UtensilsCrossed,
  Clock,
  Heart,
  ArrowRight,
  ExternalLink,
  CheckCircle2,
  Calendar,
} from "lucide-react";

export default function DonorPartnersPage() {
  const { shelters } = useDatabase();
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedType, setSelectedType] = useState<string>("all");
  const [contactModalPartner, setContactModalPartner] = useState<any | null>(null);

  // Filter shelters based on search and type
  const filteredShelters = shelters.filter((shelter) => {
    const matchesSearch =
      shelter.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      shelter.address.toLowerCase().includes(searchTerm.toLowerCase()) ||
      shelter.contactPerson.toLowerCase().includes(searchTerm.toLowerCase()) ||
      shelter.registrationNumber.toLowerCase().includes(searchTerm.toLowerCase());

    if (!matchesSearch) return false;
    if (selectedType === "all") return true;
    return shelter.shelterType === selectedType;
  });

  // Calculate high-level relief network metrics
  const totalCapacity = shelters.reduce((acc, s) => acc + (s.capacity || 0), 0);
  const totalDailyDemand = shelters.reduce((acc, s) => acc + (s.dailyDemandMeals || 0), 0);
  const totalMealsDelivered = shelters.reduce((acc, s) => acc + (s.totalMealsReceived || 0), 0);

  const shelterTypes = [
    { label: "All Centers", value: "all" },
    { label: "Homeless Shelter", value: "Homeless Shelter" },
    { label: "Community Kitchen", value: "Community Kitchen" },
    { label: "Orphanage", value: "Orphanage" },
    { label: "Elderly Care", value: "Elderly Care" },
    { label: "Food Bank", value: "Food Bank" },
  ];

  return (
    <div className="min-h-screen bg-[#FAFCFA] flex flex-col font-sans">
      <Navbar />

      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-10 space-y-10">
        {/* Hero Banner */}
        <div className="bg-white rounded-3xl p-8 sm:p-12 border border-slate-200/80 shadow-xs relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none -z-10" />
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-xs font-bold text-emerald-800 uppercase tracking-wider mb-4">
              <Building2 className="w-4 h-4 text-emerald-600" />
              <span>Transparent Relief Network • Bengaluru Region</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight leading-tight">
              Verified Community Relief Partners
            </h1>
            <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed font-normal">
              Wondering where your surplus food goes? Every relief organization on NourishBridge undergoes strict on-site
              hygiene verification, government NGO Darpan / 80G registration audit, and cold storage inspection.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Link
                href="/dashboard/donor"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 text-white text-xs font-bold shadow-md shadow-emerald-600/20 hover:bg-emerald-700 transition-all"
              >
                <UtensilsCrossed className="w-4 h-4" />
                <span>Post Food for These Centers</span>
              </Link>
              <Link
                href="/donor/safety"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition-all"
              >
                <ShieldCheck className="w-4 h-4 text-slate-500" />
                <span>Food Safety Checklist</span>
              </Link>
            </div>
          </div>

          {/* Network KPIs */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-8 pt-8 border-t border-slate-100">
            <div className="bg-slate-50 rounded-2xl p-4 border border-slate-100">
              <span className="text-[10px] uppercase font-bold text-slate-400 block">Verified Centers</span>
              <p className="text-2xl sm:text-3xl font-black text-emerald-700 mt-1">{shelters.length}</p>
              <p className="text-[11px] text-slate-500 mt-0.5">Active relief kitchens</p>
            </div>
            <div className="bg-slate-50 rounded-2xl p-4 border border-slate-100">
              <span className="text-[10px] uppercase font-bold text-slate-400 block">Daily Demand</span>
              <p className="text-2xl sm:text-3xl font-black text-slate-900 mt-1">{totalDailyDemand.toLocaleString()} meals</p>
              <p className="text-[11px] text-slate-500 mt-0.5">Required across centers</p>
            </div>
            <div className="bg-slate-50 rounded-2xl p-4 border border-slate-100">
              <span className="text-[10px] uppercase font-bold text-slate-400 block">Resident Capacity</span>
              <p className="text-2xl sm:text-3xl font-black text-blue-700 mt-1">{totalCapacity.toLocaleString()} people</p>
              <p className="text-[11px] text-slate-500 mt-0.5">Sheltered daily</p>
            </div>
            <div className="bg-slate-50 rounded-2xl p-4 border border-slate-100">
              <span className="text-[10px] uppercase font-bold text-slate-400 block">Meals Redistributed</span>
              <p className="text-2xl sm:text-3xl font-black text-amber-600 mt-1">{totalMealsDelivered.toLocaleString()}</p>
              <p className="text-[11px] text-slate-500 mt-0.5">Verified food servings</p>
            </div>
          </div>
        </div>

        {/* Filter & Search Bar */}
        <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-xs flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Search Box */}
          <div className="relative w-full md:w-96">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              placeholder="Search by center name, area, or coordinator..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 text-xs font-medium text-slate-800 placeholder-slate-400 focus:outline-hidden focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all"
            />
          </div>

          {/* Shelter Type Pills */}
          <div className="flex items-center gap-1.5 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 scrollbar-none">
            {shelterTypes.map((type) => (
              <button
                key={type.value}
                onClick={() => setSelectedType(type.value)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
                  selectedType === type.value
                    ? "bg-emerald-600 text-white shadow-xs"
                    : "bg-slate-50 text-slate-600 hover:bg-slate-100 border border-slate-200/60"
                }`}
              >
                {type.label}
              </button>
            ))}
          </div>
        </div>

        {/* Centers Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredShelters.map((shelter) => (
            <div
              key={shelter.id}
              className="bg-white rounded-3xl border border-slate-200/80 shadow-xs p-6 flex flex-col justify-between hover:shadow-md hover:border-emerald-200 transition-all group"
            >
              <div>
                {/* Header Badge */}
                <div className="flex items-start justify-between gap-3 mb-3">
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-slate-100 text-slate-600 font-bold">
                    {shelter.id}
                  </span>
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[11px] font-bold border border-emerald-200">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Verified FSSAI Partner</span>
                  </span>
                </div>

                {/* Title */}
                <h3 className="text-lg font-black text-slate-900 group-hover:text-emerald-700 transition-colors">
                  {shelter.name}
                </h3>
                <span className="inline-block mt-1 text-xs font-semibold text-emerald-600 bg-emerald-50/70 px-2.5 py-0.5 rounded-lg border border-emerald-100">
                  {shelter.shelterType}
                </span>

                {/* Address & Contact Details */}
                <div className="mt-4 space-y-2 text-xs text-slate-600">
                  <p className="flex items-start gap-2">
                    <MapPin className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                    <span>{shelter.address}, {shelter.city}</span>
                  </p>
                  <p className="flex items-center gap-2">
                    <Users className="w-4 h-4 text-slate-400 shrink-0" />
                    <span>Coordinator: <strong className="text-slate-800">{shelter.contactPerson}</strong></span>
                  </p>
                  <p className="flex items-center gap-2">
                    <Phone className="w-4 h-4 text-slate-400 shrink-0" />
                    <span className="font-mono text-slate-700">{shelter.phone}</span>
                  </p>
                  <p className="flex items-center gap-2">
                    <Mail className="w-4 h-4 text-slate-400 shrink-0" />
                    <span className="text-slate-500">{shelter.email}</span>
                  </p>
                </div>

                {/* Capacity & Demand Stats */}
                <div className="mt-5 pt-4 border-t border-slate-100 grid grid-cols-2 gap-3 bg-slate-50/60 p-3 rounded-2xl">
                  <div>
                    <span className="text-[10px] uppercase font-bold text-slate-400 block">Resident Capacity</span>
                    <span className="text-sm font-extrabold text-slate-900">{shelter.capacity} people</span>
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-bold text-slate-400 block">Daily Food Need</span>
                    <span className="text-sm font-extrabold text-emerald-700">{shelter.dailyDemandMeals} meals/day</span>
                  </div>
                </div>

                {/* Total Received Track Record */}
                <div className="mt-3 flex items-center justify-between text-xs text-slate-500 px-1">
                  <span>Cumulative Meals Received:</span>
                  <span className="font-bold text-slate-800">{shelter.totalMealsReceived.toLocaleString()} meals</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="mt-6 pt-4 border-t border-slate-100 flex items-center gap-2">
                <a
                  href={`tel:${shelter.phone}`}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition-all"
                >
                  <Phone className="w-3.5 h-3.5 text-slate-500" />
                  <span>Call Kitchen</span>
                </a>
                <button
                  onClick={() => setContactModalPartner(shelter)}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-xs transition-all cursor-pointer"
                >
                  <Heart className="w-3.5 h-3.5" />
                  <span>Partner Info</span>
                </button>
              </div>
            </div>
          ))}
        </div>

        {filteredShelters.length === 0 && (
          <div className="bg-white rounded-3xl p-12 text-center border border-slate-200 text-slate-500">
            <Building2 className="w-12 h-12 text-slate-300 mx-auto mb-3" />
            <h3 className="text-base font-bold text-slate-700">No relief centers match your search</h3>
            <p className="text-xs text-slate-400 mt-1">Try clearing filters or search by a different area name.</p>
            <button
              onClick={() => {
                setSearchTerm("");
                setSelectedType("all");
              }}
              className="mt-4 px-4 py-2 rounded-xl bg-slate-100 text-xs font-bold text-slate-700 hover:bg-slate-200"
            >
              Reset Filters
            </button>
          </div>
        )}

        {/* Regular Surplus Collection CTA */}
        <div className="bg-gradient-to-r from-emerald-800 to-teal-900 rounded-3xl p-8 sm:p-10 text-white shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <h3 className="text-2xl font-black tracking-tight">Run a Hotel, Wedding Hall, or Corporate Kitchen?</h3>
            <p className="text-xs sm:text-sm text-emerald-100 leading-relaxed">
              Set up scheduled daily or weekly surplus pickups. Our logistics network coordinates electric vans and thermal
              insulated transport so your leftovers are collected within 45 minutes of kitchen closing.
            </p>
          </div>
          <Link
            href="/dashboard/donor"
            className="px-6 py-3 rounded-2xl bg-white text-emerald-800 font-extrabold text-xs hover:bg-emerald-50 shadow-lg active:scale-95 transition-all shrink-0 flex items-center gap-2"
          >
            <span>Create Food Listing Now</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </main>

      {/* Partner Details Modal */}
      {contactModalPartner && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs animate-in fade-in duration-150">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 border border-slate-200 shadow-2xl relative space-y-5">
            <div className="flex items-start justify-between">
              <div>
                <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200 uppercase">
                  Verified Relief Center
                </span>
                <h3 className="text-xl font-black text-slate-900 mt-1">{contactModalPartner.name}</h3>
                <p className="text-xs text-slate-500 mt-0.5">Reg ID: {contactModalPartner.registrationNumber}</p>
              </div>
              <button
                onClick={() => setContactModalPartner(null)}
                className="p-1.5 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100"
              >
                ✕
              </button>
            </div>

            <div className="space-y-3 text-xs text-slate-700 bg-slate-50 p-4 rounded-2xl border border-slate-100">
              <p><strong>Shelter Classification:</strong> {contactModalPartner.shelterType}</p>
              <p><strong>Primary Address:</strong> {contactModalPartner.address}, {contactModalPartner.city}</p>
              <p><strong>Key Contact Person:</strong> {contactModalPartner.contactPerson}</p>
              <p><strong>Emergency Phone:</strong> {contactModalPartner.phone}</p>
              <p><strong>Direct Email:</strong> {contactModalPartner.email}</p>
              <p><strong>Resident Population:</strong> {contactModalPartner.capacity} residents</p>
              <p><strong>Daily Meal Deficit:</strong> {contactModalPartner.dailyDemandMeals} warm portions</p>
            </div>

            <div className="p-3.5 rounded-2xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-800 leading-relaxed flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <span>
                This partner has signed the FSSAI Safe Food Handover protocol and maintains food-grade thermal containers for immediate hot meals.
              </span>
            </div>

            <div className="flex items-center gap-3 pt-2">
              <a
                href={`tel:${contactModalPartner.phone}`}
                className="flex-1 py-3 rounded-xl bg-emerald-600 text-white font-bold text-xs text-center hover:bg-emerald-700 shadow-sm transition-all"
              >
                Call Coordinator Directly
              </a>
              <button
                onClick={() => setContactModalPartner(null)}
                className="px-5 py-3 rounded-xl bg-slate-100 text-slate-700 font-bold text-xs hover:bg-slate-200 transition-all"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}
