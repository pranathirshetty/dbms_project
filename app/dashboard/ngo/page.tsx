"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { useDatabase } from "@/context/DatabaseContext";
import { FoodListing, ClaimRecord } from "@/types/db";
import {
  Building2,
  Users,
  Utensils,
  Truck,
  CheckCircle2,
  Clock,
  MapPin,
  KeyRound,
  ShieldCheck,
  Search,
  Filter,
  Check,
  ArrowRight,
  Phone,
  Info,
  X,
  AlertCircle,
  PackageCheck,
  ChevronRight,
  HeartHandshake,
  Sparkles,
} from "lucide-react";

export default function NgoDashboardPage() {
  const { listings, claims, shelters, claimListing, updateClaimStatus } = useDatabase();

  const [activeShelterId, setActiveShelterId] = useState(shelters[0]?.id || "NGO-001");
  const [locationSearch, setLocationSearch] = useState("");
  const [foodTypeFilter, setFoodTypeFilter] = useState("All");
  const [actionToast, setActionToast] = useState<string | null>(null);

  // Dispatch & OTP modal state
  const [selectedClaimForUpdate, setSelectedClaimForUpdate] = useState<ClaimRecord | null>(null);
  const [driverName, setDriverName] = useState("");
  const [enteredOtp, setEnteredOtp] = useState("");
  const [otpError, setOtpError] = useState(false);

  const currentShelter = shelters.find((s) => s.id === activeShelterId) || shelters[0];

  const foodTypes = ["All", "Cooked Meals", "Bakery", "Produce", "Packaged"];

  // Filter available batches by location and food type
  const availableBatches = useMemo(() => {
    return listings.filter((l) => {
      const isAvailable = l.status === "available";
      if (!isAvailable) return false;

      const matchesLocation =
        !locationSearch.trim() ||
        l.pickupAddress.toLowerCase().includes(locationSearch.toLowerCase()) ||
        l.city.toLowerCase().includes(locationSearch.toLowerCase());

      const matchesType =
        foodTypeFilter === "All"
          ? true
          : foodTypeFilter === "Cooked Meals"
          ? l.category === "Cooked Meals"
          : foodTypeFilter === "Bakery"
          ? l.category.toLowerCase().includes("bakery")
          : foodTypeFilter === "Produce"
          ? l.category.toLowerCase().includes("produce")
          : l.category.toLowerCase().includes("packaged");

      return matchesLocation && matchesType;
    });
  }, [listings, locationSearch, foodTypeFilter]);

  // Claims associated with active shelter
  const shelterClaims = claims.filter((c) => c.ngoId === activeShelterId);
  const activeClaims = shelterClaims.filter((c) => c.status === "claimed" || c.status === "in_transit");
  const completedClaims = shelterClaims.filter((c) => c.status === "completed");

  // One-Click "Claim Batch" Action: immediately updates status & locks item for claiming NGO
  const handleOneClickClaim = (batch: FoodListing) => {
    const success = claimListing(
      batch.id,
      currentShelter.id,
      currentShelter.name,
      currentShelter.phone,
      "Pickup in ~45 mins"
    );

    if (success) {
      setActionToast(
        `Batch ${batch.id} ("${batch.title}") successfully claimed and locked for ${currentShelter.name}!`
      );
      setTimeout(() => setActionToast(null), 5000);
    }
  };

  const handleDispatchDriver = (claim: ClaimRecord) => {
    updateClaimStatus(claim.id, "in_transit", {
      name: driverName || "Van Logistics #KA-05-9922",
      phone: "+91 99001 55432",
    });
    setActionToast(`Vehicle dispatched for ${claim.foodTitle}. Status updated to In-Transit.`);
    setSelectedClaimForUpdate(null);
    setDriverName("");
    setTimeout(() => setActionToast(null), 5000);
  };

  const handleVerifyOtpAndComplete = (claim: ClaimRecord) => {
    if (enteredOtp.trim().toUpperCase() !== claim.verificationCode.toUpperCase()) {
      setOtpError(true);
      return;
    }
    setOtpError(false);
    updateClaimStatus(claim.id, "completed");
    setActionToast(
      `Delivery verified! ${claim.servings} meals added to ${currentShelter.name} distribution records.`
    );
    setSelectedClaimForUpdate(null);
    setEnteredOtp("");
    setTimeout(() => setActionToast(null), 5000);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAFCFA]">
      <Navbar />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Toast Alert */}
        {actionToast && (
          <div className="mb-6 p-4 rounded-2xl bg-emerald-600 text-white shadow-xl flex items-center justify-between animate-in slide-in-from-top duration-200">
            <div className="flex items-center gap-2.5">
              <CheckCircle2 className="w-5 h-5 text-emerald-200 shrink-0" />
              <span className="text-xs font-bold">{actionToast}</span>
            </div>
            <button onClick={() => setActionToast(null)} className="text-emerald-100 hover:text-white">
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* Shelter Profile Header */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-xs mb-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="flex items-start sm:items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-blue-100 text-blue-800 flex items-center justify-center font-bold text-xl shrink-0 shadow-inner">
                <Building2 className="w-7 h-7" />
              </div>
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xs font-bold text-blue-700 bg-blue-50 px-2.5 py-0.5 rounded-full border border-blue-200">
                    Accredited Shelter Workspace
                  </span>
                  <span className="text-xs font-mono text-slate-400">Reg: {currentShelter.registrationNumber}</span>
                </div>
                <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                  {currentShelter.name}
                </h1>
                <p className="text-xs text-slate-500 flex items-center gap-1.5 mt-0.5">
                  <MapPin className="w-3.5 h-3.5 text-slate-400" />
                  <span>{currentShelter.address}, {currentShelter.city}</span>
                  <span className="text-slate-300">•</span>
                  <span>Contact: {currentShelter.contactPerson} ({currentShelter.phone})</span>
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div className="text-xs font-medium text-slate-500 flex items-center gap-1.5 bg-slate-50 p-2 rounded-xl border border-slate-200">
                <span>Active Shelter:</span>
                <select
                  value={activeShelterId}
                  onChange={(e) => setActiveShelterId(e.target.value)}
                  className="bg-transparent font-bold text-slate-800 focus:outline-hidden cursor-pointer"
                >
                  {shelters
                    .filter((s) => s.verificationStatus === "verified" || s.verified)
                    .map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.name} ({s.shelterType})
                      </option>
                    ))}
                </select>
              </div>

              <Link
                href="/donations"
                className="px-4 py-2.5 rounded-xl border border-slate-200 text-xs font-bold text-slate-700 hover:bg-slate-50 transition-colors flex items-center gap-1.5"
              >
                <span>Public Catalog</span>
                <ChevronRight className="w-4 h-4 text-slate-400" />
              </Link>
            </div>
          </div>
        </div>

        {/* Shelter Metrics */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-xs">
            <span className="text-[10px] uppercase font-bold text-slate-400 block mb-1">Shelter Capacity</span>
            <p className="text-2xl sm:text-3xl font-black text-slate-900">{currentShelter.capacity} Beds</p>
            <p className="text-[11px] text-slate-500 mt-1">Daily requirement: {currentShelter.dailyDemandMeals} meals</p>
          </div>

          <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-xs">
            <span className="text-[10px] uppercase font-bold text-slate-400 block mb-1">Active Pickups</span>
            <p className="text-2xl sm:text-3xl font-black text-amber-700">{activeClaims.length}</p>
            <p className="text-[11px] text-slate-500 mt-1">Couriers currently assigned</p>
          </div>

          <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-xs">
            <span className="text-[10px] uppercase font-bold text-slate-400 block mb-1">Total Received</span>
            <p className="text-2xl sm:text-3xl font-black text-emerald-700">
              {(currentShelter.totalMealsReceived + completedClaims.reduce((s, c) => s + c.servings, 0)).toLocaleString()}
            </p>
            <p className="text-[11px] text-slate-500 mt-1">Meals served to residents</p>
          </div>

          <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-xs">
            <span className="text-[10px] uppercase font-bold text-slate-400 block mb-1">Fulfillment Status</span>
            <p className="text-2xl sm:text-3xl font-black text-blue-700">100%</p>
            <p className="text-[11px] text-slate-500 mt-1">Direct from donor kitchens</p>
          </div>
        </div>

        {/* SECTION 1: Real-time Available Surplus Food with One-Click Claim & Location Search */}
        <div className="bg-white rounded-3xl border border-slate-200/80 shadow-xs overflow-hidden mb-10">
          <div className="p-6 border-b border-slate-100 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[10px] font-bold uppercase tracking-wider mb-1 border border-emerald-200">
                <Sparkles className="w-3 h-3" /> Real-Time Surplus Feed
              </div>
              <h2 className="text-lg font-bold text-slate-900">Available Surplus Food Batches</h2>
              <p className="text-xs text-slate-500">
                Click &quot;Claim Batch&quot; for instant atomic reservation locked to your shelter account
              </p>
            </div>

            {/* Search Filters: Location & Food Type */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              {/* Location Search Filter */}
              <div className="relative">
                <MapPin className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  placeholder="Filter by location / area..."
                  value={locationSearch}
                  onChange={(e) => setLocationSearch(e.target.value)}
                  className="pl-9 pr-3 py-2 rounded-xl border border-slate-200 text-xs bg-slate-50 focus:outline-hidden font-medium w-full sm:w-56"
                />
              </div>

              {/* Food Type Filter Tabs */}
              <div className="flex items-center bg-slate-100 p-1 rounded-xl text-xs font-bold overflow-x-auto">
                {foodTypes.map((type) => (
                  <button
                    key={type}
                    onClick={() => setFoodTypeFilter(type)}
                    className={`px-3 py-1.5 rounded-lg transition-all shrink-0 ${
                      foodTypeFilter === type
                        ? "bg-white text-slate-900 shadow-xs"
                        : "text-slate-600 hover:text-slate-900"
                    }`}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {availableBatches.length === 0 ? (
            <div className="p-12 text-center text-slate-400">
              <Utensils className="w-12 h-12 mx-auto mb-2 text-slate-300" />
              <p className="text-xs font-bold text-slate-700">No surplus batches match your location or category filter</p>
              <button
                onClick={() => {
                  setLocationSearch("");
                  setFoodTypeFilter("All");
                }}
                className="mt-3 px-4 py-2 rounded-xl bg-slate-100 text-slate-700 text-xs font-bold hover:bg-slate-200"
              >
                Reset Search Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 p-6">
              {availableBatches.map((batch) => (
                <div
                  key={batch.id}
                  className="p-5 rounded-3xl border border-slate-200/90 hover:border-emerald-300 hover:shadow-md transition-all flex flex-col justify-between space-y-4 bg-white"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[10px] font-bold text-slate-500 bg-slate-100 px-2 py-0.5 rounded">
                        {batch.id}
                      </span>
                      <span className="text-[11px] font-bold text-emerald-800 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
                        {batch.category}
                      </span>
                    </div>

                    <h4 className="font-bold text-slate-900 text-sm line-clamp-1">{batch.title}</h4>
                    <p className="text-xs text-slate-500 flex items-center gap-1">
                      <Building2 className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                      <strong className="text-slate-700">{batch.donorName}</strong>
                    </p>

                    <div className="grid grid-cols-2 gap-2 text-xs pt-1">
                      <div className="p-2 bg-slate-50 rounded-xl">
                        <span className="text-[10px] font-bold text-slate-400 uppercase block">Portions</span>
                        <strong className="text-emerald-700 font-black">{batch.servings} Servings</strong>
                        <span className="text-slate-400 text-[10px] block">({batch.quantityWeight})</span>
                      </div>
                      <div className="p-2 bg-slate-50 rounded-xl">
                        <span className="text-[10px] font-bold text-slate-400 uppercase block">Best Before</span>
                        <span className="font-semibold text-slate-800 line-clamp-1">{batch.expiryWindow}</span>
                      </div>
                    </div>

                    <p className="text-[11px] text-slate-500 flex items-start gap-1">
                      <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0 mt-0.5" />
                      <span className="line-clamp-1"><strong>Location:</strong> {batch.pickupAddress}, {batch.city}</span>
                    </p>
                  </div>

                  {/* One-Click Claim Action */}
                  <button
                    onClick={() => handleOneClickClaim(batch)}
                    className="w-full py-2.5 rounded-xl bg-emerald-600 text-white text-xs font-bold hover:bg-emerald-700 transition-colors shadow-xs hover:shadow-md flex items-center justify-center gap-2 active:scale-95"
                  >
                    <HeartHandshake className="w-4 h-4" />
                    <span>Claim Batch</span>
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* SECTION 2: Active Claims & Dispatches */}
        <div className="bg-white rounded-3xl border border-slate-200/80 shadow-xs overflow-hidden">
          <div className="p-6 border-b border-slate-100 flex items-center justify-between">
            <div>
              <h2 className="text-lg font-bold text-slate-900">Your Active Pickups & Dispatches</h2>
              <p className="text-xs text-slate-500">
                Logistics status tracking, vehicle dispatch, and OTP security verification
              </p>
            </div>
            <span className="text-xs font-bold bg-amber-50 text-amber-800 px-3 py-1 rounded-full border border-amber-200">
              {activeClaims.length} Active
            </span>
          </div>

          {activeClaims.length === 0 ? (
            <div className="p-8 text-center text-slate-400">
              <PackageCheck className="w-10 h-10 mx-auto mb-2 text-slate-300" />
              <p className="text-xs font-bold text-slate-700">No active dispatches currently pending</p>
              <p className="text-[11px] text-slate-400">Click &quot;Claim Batch&quot; above to lock a food consignment.</p>
            </div>
          ) : (
            <div className="divide-y divide-slate-100">
              {activeClaims.map((claim) => (
                <div key={claim.id} className="p-6 hover:bg-slate-50/50 transition-colors">
                  <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                    <div className="space-y-1.5 flex-1">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-xs font-bold text-slate-500 bg-slate-100 px-2 py-0.5 rounded">
                          {claim.id}
                        </span>
                        <span className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full ${
                          claim.status === "in_transit"
                            ? "bg-blue-100 text-blue-800 border border-blue-200"
                            : "bg-amber-100 text-amber-800 border border-amber-200"
                        }`}>
                          {claim.status === "in_transit" ? "IN-TRANSIT (Driver Dispatched)" : "CLAIMED (Awaiting Dispatch)"}
                        </span>
                      </div>
                      <h4 className="text-base font-bold text-slate-900">{claim.foodTitle}</h4>
                      <p className="text-xs text-slate-600">
                        <strong>Donor:</strong> {claim.donorName} ({claim.donorPhone}) • <strong>Servings:</strong> {claim.servings} people
                      </p>
                      <p className="text-xs text-slate-500 flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                        <span>{claim.pickupAddress}</span>
                      </p>
                      {claim.driverName && (
                        <p className="text-xs text-blue-700 font-semibold flex items-center gap-1 mt-1">
                          <Truck className="w-3.5 h-3.5" />
                          <span>Driver: {claim.driverName}</span>
                        </p>
                      )}
                    </div>

                    {/* PIN & Actions */}
                    <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 shrink-0">
                      <div className="p-3 bg-emerald-50 rounded-2xl border border-emerald-200 text-center">
                        <span className="text-[10px] uppercase font-bold text-emerald-800 block">Pickup Security PIN</span>
                        <span className="font-mono text-base font-extrabold text-emerald-800">{claim.verificationCode}</span>
                      </div>

                      {claim.status === "claimed" ? (
                        <button
                          onClick={() => setSelectedClaimForUpdate(claim)}
                          className="px-4 py-2.5 rounded-xl bg-blue-600 text-white text-xs font-bold hover:bg-blue-700 transition-colors flex items-center gap-1.5 shadow-xs"
                        >
                          <Truck className="w-4 h-4" />
                          <span>Dispatch Vehicle</span>
                        </button>
                      ) : (
                        <button
                          onClick={() => setSelectedClaimForUpdate(claim)}
                          className="px-4 py-2.5 rounded-xl bg-emerald-600 text-white text-xs font-bold hover:bg-emerald-700 transition-colors flex items-center gap-1.5 shadow-xs"
                        >
                          <CheckCircle2 className="w-4 h-4" />
                          <span>Verify Delivery OTP</span>
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Dispatch Driver / Verify Delivery Modal */}
        {selectedClaimForUpdate && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm animate-in fade-in duration-150">
            <div className="relative w-full max-w-md bg-white rounded-3xl shadow-2xl border border-slate-100 overflow-hidden">
              <div className="px-6 py-4 bg-slate-900 text-white flex items-center justify-between">
                <div>
                  <h3 className="font-bold text-sm">
                    {selectedClaimForUpdate.status === "claimed" ? "Dispatch Logistics Vehicle" : "Verify Pickup Security OTP"}
                  </h3>
                  <p className="text-xs text-slate-400">Claim: {selectedClaimForUpdate.id}</p>
                </div>
                <button
                  onClick={() => setSelectedClaimForUpdate(null)}
                  className="p-1 rounded-full text-slate-400 hover:text-white"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-6 space-y-4 text-xs">
                {selectedClaimForUpdate.status === "claimed" ? (
                  <div className="space-y-3">
                    <div>
                      <label className="block font-bold text-slate-700 mb-1">Assigned Driver / Logistics Van</label>
                      <input
                        type="text"
                        placeholder="e.g. Ramesh Kumar (Van #KA-05-9922)"
                        value={driverName}
                        onChange={(e) => setDriverName(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-medium"
                      />
                    </div>
                    <div className="pt-2 flex justify-end gap-2">
                      <button
                        onClick={() => setSelectedClaimForUpdate(null)}
                        className="px-4 py-2 rounded-xl bg-slate-100 font-bold text-slate-600"
                      >
                        Cancel
                      </button>
                      <button
                        onClick={() => handleDispatchDriver(selectedClaimForUpdate)}
                        className="px-5 py-2 rounded-xl bg-blue-600 text-white font-bold hover:bg-blue-700"
                      >
                        Confirm Dispatch
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-3">
                    <p className="text-slate-600">
                      Enter the 6-character OTP from donor <strong>{selectedClaimForUpdate.donorName}</strong> to finalize receipt:
                    </p>
                    <div className="p-3 bg-slate-50 rounded-xl text-center">
                      <label className="block text-[11px] font-bold text-slate-500 uppercase mb-1">
                        Pickup Security OTP
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. NB-4190"
                        value={enteredOtp}
                        onChange={(e) => {
                          setEnteredOtp(e.target.value);
                          setOtpError(false);
                        }}
                        className="w-44 mx-auto text-center font-mono font-black text-lg px-3 py-2 rounded-xl border-2 border-emerald-500 uppercase tracking-widest text-slate-900 focus:outline-hidden"
                      />
                      {otpError && (
                        <p className="text-red-600 text-[11px] font-bold mt-1">
                          Incorrect PIN! Check with donor or refer to {selectedClaimForUpdate.verificationCode}.
                        </p>
                      )}
                    </div>
                    <div className="pt-2 flex justify-end gap-2">
                      <button
                        onClick={() => setSelectedClaimForUpdate(null)}
                        className="px-4 py-2 rounded-xl bg-slate-100 font-bold text-slate-600"
                      >
                        Cancel
                      </button>
                      <button
                        onClick={() => handleVerifyOtpAndComplete(selectedClaimForUpdate)}
                        className="px-5 py-2 rounded-xl bg-emerald-600 text-white font-bold hover:bg-emerald-700"
                      >
                        Verify & Complete Delivery
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
