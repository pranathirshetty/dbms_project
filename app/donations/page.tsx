"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { useDatabase } from "@/context/DatabaseContext";
import { FoodCategory, DietaryTag, FoodListing } from "@/types/db";
import {
  Search,
  Filter,
  Clock,
  MapPin,
  Utensils,
  CheckCircle2,
  AlertCircle,
  Truck,
  Building2,
  Sparkles,
  ChevronRight,
  ShieldCheck,
  Thermometer,
  Calendar,
  Phone,
  Info,
  X,
  HeartHandshake,
  Check,
  Layers,
  ArrowRight,
} from "lucide-react";

export default function DonationsPage() {
  const { listings, claimListing, shelters } = useDatabase();

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [selectedListing, setSelectedListing] = useState<FoodListing | null>(null);
  const [isClaimModalOpen, setIsClaimModalOpen] = useState(false);
  const [selectedShelterId, setSelectedShelterId] = useState(shelters[0]?.id || "");
  const [claimingPersonName, setClaimingPersonName] = useState("");
  const [claimingContactPhone, setClaimingContactPhone] = useState("");
  const [claimEta, setClaimEta] = useState("Within 45 mins");
  const [claimSuccessMessage, setClaimSuccessMessage] = useState<string | null>(null);
  const [claimSuccessData, setClaimSuccessData] = useState<{
    listingId: string;
    foodTitle: string;
    shelterId: string;
    shelterName: string;
    verificationCode: string;
  } | null>(null);
  const [claimErrorMessage, setClaimErrorMessage] = useState<string | null>(null);
  const [isSubmittingClaim, setIsSubmittingClaim] = useState(false);

  React.useEffect(() => {
    if (!selectedShelterId && shelters.length > 0) {
      setSelectedShelterId(shelters[0].id);
    }
  }, [shelters, selectedShelterId]);

  // Exact requested categories: Cooked Meals, Bakery, Produce, Packaged
  const categoryTabs = [
    { label: "All", value: "All" },
    { label: "Cooked Meals", value: "Cooked Meals" },
    { label: "Bakery", value: "Bakery" },
    { label: "Produce", value: "Produce" },
    { label: "Packaged", value: "Packaged" },
  ];

  // Filter listings
  const filteredListings = useMemo(() => {
    return listings.filter((item) => {
      const matchesSearch =
        item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.donorName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.pickupAddress.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.city.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesCategory =
        selectedCategory === "All"
          ? true
          : selectedCategory === "Cooked Meals"
          ? item.category === "Cooked Meals"
          : selectedCategory === "Bakery"
          ? item.category.toLowerCase().includes("bakery")
          : selectedCategory === "Produce"
          ? item.category.toLowerCase().includes("produce")
          : selectedCategory === "Packaged"
          ? item.category.toLowerCase().includes("packaged")
          : true;

      const matchesStatus =
        statusFilter === "all"
          ? true
          : statusFilter === "available"
          ? item.status === "available"
          : statusFilter === "claimed"
          ? item.status === "claimed" || item.status === "in_transit"
          : item.status === "completed";

      return matchesSearch && matchesCategory && matchesStatus;
    }).sort((a, b) => {
      // Priority: available (0) -> in_transit/claimed (1) -> completed/expired (2)
      const getPriority = (status: string) => {
        if (status === "available") return 0;
        if (status === "claimed" || status === "in_transit") return 1;
        return 2;
      };

      const priorityDiff = getPriority(a.status) - getPriority(b.status);
      if (priorityDiff !== 0) return priorityDiff;

      // If same status priority, sort by newest creation date first
      return (b.createdAt || "").localeCompare(a.createdAt || "");
    });
  }, [listings, searchQuery, selectedCategory, statusFilter]);

  const handleClaim = (listing: FoodListing) => {
    setSelectedListing(listing);
    setIsClaimModalOpen(true);
    setClaimSuccessMessage(null);
    setClaimSuccessData(null);
    setClaimErrorMessage(null);
    const chosen = shelters.find((s) => s.id === selectedShelterId) || shelters[0];
    if (chosen) {
      setClaimingPersonName(chosen.contactPerson || "");
      setClaimingContactPhone(chosen.phone || "");
    }
    setClaimEta("Within 45 mins");
  };

  const confirmClaim = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedListing) return;

    const chosenShelter = shelters.find((s) => s.id === selectedShelterId) || shelters[0];
    if (!chosenShelter) {
      setClaimErrorMessage("Please select a verified shelter organization.");
      return;
    }

    setIsSubmittingClaim(true);
    setClaimErrorMessage(null);

    const contactStr = claimingPersonName.trim()
      ? `${claimingPersonName.trim()} (${claimingContactPhone.trim() || chosenShelter.phone})`
      : chosenShelter.phone;

    const res = await claimListing(
      selectedListing.id,
      chosenShelter.id,
      chosenShelter.name,
      contactStr,
      claimEta
    );

    setIsSubmittingClaim(false);

    if (res.success) {
      setClaimSuccessData({
        listingId: selectedListing.id,
        foodTitle: selectedListing.title,
        shelterId: chosenShelter.id,
        shelterName: chosenShelter.name,
        verificationCode: res.verificationCode || "Generated",
      });
      setClaimSuccessMessage(
        `Batch ${selectedListing.id} successfully claimed by ${claimingPersonName || chosenShelter.name}! Verification OTP: ${res.verificationCode || "Generated"} recorded in MySQL ledger.`
      );
    } else {
      setClaimErrorMessage(res.error || "Unable to claim this batch. Please try again.");
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAFCFA]">
      <Navbar />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        {/* Header Banner */}
        <div className="relative rounded-3xl bg-gradient-to-br from-slate-900 via-emerald-950 to-slate-900 text-white p-6 sm:p-10 shadow-2xl overflow-hidden mb-10 border border-emerald-900/40">
          <div className="absolute -right-20 -bottom-20 w-80 h-80 rounded-full bg-emerald-500/10 blur-3xl pointer-events-none" />
          <div className="relative z-10 max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-semibold uppercase tracking-wider mb-4 border border-emerald-500/30">
              <Sparkles className="w-3.5 h-3.5" />
              Public Food Directory
            </div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-white mb-3">
              Surplus Food Redistribution Catalog
            </h1>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed mb-6 max-w-2xl">
              Live database of surplus wholesome food batches available across restaurants, caterers, and grocers for verified shelter redirection.
            </p>
            <div className="flex flex-wrap items-center gap-3 text-xs font-semibold text-slate-300">
              <div className="flex items-center gap-1.5 bg-white/10 px-3 py-1.5 rounded-xl border border-white/10">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span>Real-Time Database Sync</span>
              </div>
              <div className="flex items-center gap-1.5 bg-white/10 px-3 py-1.5 rounded-xl border border-white/10">
                <Utensils className="w-3.5 h-3.5 text-emerald-400" />
                <span>{listings.filter((l) => l.status === "available").length} Batches Available Right Now</span>
              </div>
            </div>
          </div>
        </div>

        {/* Search & Category Filter Section */}
        <div className="bg-white rounded-3xl p-5 sm:p-6 shadow-xs border border-slate-200/80 mb-8 space-y-4">
          <div className="flex flex-col md:flex-row gap-3 items-stretch md:items-center justify-between">
            {/* Search Bar */}
            <div className="relative flex-1">
              <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                placeholder="Search food item, donor name, address, or location..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 text-xs sm:text-sm focus:outline-hidden focus:ring-2 focus:ring-emerald-500 text-slate-800 placeholder-slate-400 bg-slate-50/50"
              />
            </div>

            {/* Status Filter Tabs */}
            <div className="flex items-center bg-slate-100 p-1 rounded-xl text-xs font-bold shrink-0">
              <button
                onClick={() => setStatusFilter("all")}
                className={`px-3 py-1.5 rounded-lg transition-all ${
                  statusFilter === "all"
                    ? "bg-white text-slate-900 shadow-xs"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                All ({listings.length})
              </button>
              <button
                onClick={() => setStatusFilter("available")}
                className={`px-3 py-1.5 rounded-lg transition-all flex items-center gap-1 ${
                  statusFilter === "available"
                    ? "bg-emerald-600 text-white shadow-xs"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                Available ({listings.filter((l) => l.status === "available").length})
              </button>
              <button
                onClick={() => setStatusFilter("claimed")}
                className={`px-3 py-1.5 rounded-lg transition-all ${
                  statusFilter === "claimed"
                    ? "bg-amber-600 text-white shadow-xs"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                Claimed ({listings.filter((l) => l.status === "claimed" || l.status === "in_transit").length})
              </button>
              <button
                onClick={() => setStatusFilter("completed")}
                className={`px-3 py-1.5 rounded-lg transition-all ${
                  statusFilter === "completed"
                    ? "bg-slate-800 text-white shadow-xs"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                Delivered ({listings.filter((l) => l.status === "completed").length})
              </button>
            </div>
          </div>

          {/* Category Filter Tabs */}
          <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center gap-2">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider mr-1 flex items-center gap-1">
              <Filter className="w-3.5 h-3.5" /> Food Category:
            </span>
            {categoryTabs.map((cat) => {
              const isSelected = selectedCategory === cat.value;
              return (
                <button
                  key={cat.value}
                  onClick={() => setSelectedCategory(cat.value)}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
                    isSelected
                      ? "bg-emerald-600 text-white shadow-xs"
                      : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Food Directory Cards Grid */}
        {filteredListings.length === 0 ? (
          <div className="bg-white rounded-3xl p-12 text-center border border-slate-200/80 shadow-xs max-w-md mx-auto">
            <div className="w-16 h-16 rounded-2xl bg-slate-100 text-slate-400 flex items-center justify-center mx-auto mb-4">
              <Utensils className="w-8 h-8" />
            </div>
            <h3 className="text-lg font-bold text-slate-900 mb-1">No Food Batches Found</h3>
            <p className="text-xs text-slate-500 mb-6">
              Try adjusting your search criteria or switch categories to see other surplus listings.
            </p>
            <button
              onClick={() => {
                setSearchQuery("");
                setSelectedCategory("All");
                setStatusFilter("all");
              }}
              className="px-4 py-2 rounded-xl bg-emerald-600 text-white text-xs font-bold hover:bg-emerald-700 transition-colors"
            >
              Clear All Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredListings.map((item) => {
              const isAvailable = item.status === "available";
              const isClaimed = item.status === "claimed";
              const isInTransit = item.status === "in_transit";
              const isCompleted = item.status === "completed";

              return (
                <div
                  key={item.id}
                  className="bg-white rounded-3xl border border-slate-200/90 shadow-xs hover:shadow-md transition-all duration-200 flex flex-col justify-between overflow-hidden group"
                >
                  {/* Card Header */}
                  <div className="p-5 pb-4 border-b border-slate-100">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-mono text-[11px] font-bold text-slate-500 bg-slate-100 px-2 py-0.5 rounded">
                        {item.id}
                      </span>

                      {/* Availability Badge */}
                      {isAvailable && (
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-black uppercase tracking-wider bg-emerald-50 text-emerald-700 border border-emerald-200">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />
                          AVAILABLE
                        </span>
                      )}
                      {isClaimed && (
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-black uppercase tracking-wider bg-amber-50 text-amber-700 border border-amber-200">
                          <Clock className="w-3.5 h-3.5" />
                          CLAIMED
                        </span>
                      )}
                      {isInTransit && (
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-black uppercase tracking-wider bg-blue-50 text-blue-700 border border-blue-200">
                          <Truck className="w-3.5 h-3.5" />
                          IN-TRANSIT
                        </span>
                      )}
                      {isCompleted && (
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-black uppercase tracking-wider bg-slate-100 text-slate-700 border border-slate-300">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          DELIVERED
                        </span>
                      )}
                    </div>

                    {/* Food Item Name */}
                    <h3 className="text-lg font-black text-slate-900 group-hover:text-emerald-700 transition-colors line-clamp-1">
                      {item.title}
                    </h3>

                    {/* Donor Name & Type */}
                    <p className="text-xs text-slate-600 flex items-center gap-1 mt-1">
                      <Building2 className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                      <strong className="text-slate-800">{item.donorName}</strong>
                      <span className="text-slate-400 text-[11px]">({item.donorType})</span>
                    </p>
                  </div>

                  {/* Card Details: Category, Servings, Quantity, Expiry, Location */}
                  <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                    <div className="grid grid-cols-2 gap-2 text-xs">
                      {/* Estimated Servings & Quantity */}
                      <div className="p-2.5 rounded-2xl bg-slate-50 border border-slate-100">
                        <span className="text-[10px] uppercase font-bold text-slate-400 block">Est. Servings</span>
                        <span className="text-base font-black text-emerald-700">{item.servings} People</span>
                        <span className="text-[11px] text-slate-500 block">Qty: {item.quantityWeight}</span>
                      </div>

                      {/* Category & Storage Temp */}
                      <div className="p-2.5 rounded-2xl bg-slate-50 border border-slate-100">
                        <span className="text-[10px] uppercase font-bold text-slate-400 block">Category</span>
                        <span className="text-xs font-bold text-slate-800 block truncate mt-0.5">{item.category}</span>
                        <span className="text-[11px] text-slate-500 flex items-center gap-1 mt-0.5">
                          <Thermometer className="w-3 h-3 text-amber-500" />
                          {item.temperature.split(" ")[0]}
                        </span>
                      </div>
                    </div>

                    <div className="space-y-2 text-xs text-slate-600">
                      {/* Best Before Timestamp */}
                      <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4 text-emerald-600 shrink-0" />
                        <span className="truncate">
                          <strong className="text-slate-800">Best Before:</strong> {item.expiryWindow}
                        </span>
                      </div>

                      {/* Pickup Location */}
                      <div className="flex items-start gap-2">
                        <MapPin className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                        <span className="line-clamp-1">
                          <strong className="text-slate-800">Location:</strong> {item.pickupAddress}, {item.city}
                        </span>
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="pt-2 border-t border-slate-100 flex items-center gap-2">
                      <button
                        onClick={() => setSelectedListing(item)}
                        className="flex-1 py-2 rounded-xl border border-slate-200 text-xs font-bold text-slate-700 hover:bg-slate-50 transition-colors"
                      >
                        Batch Specs
                      </button>

                      {isAvailable ? (
                        <button
                          onClick={() => handleClaim(item)}
                          className="flex-1 py-2 rounded-xl bg-emerald-600 text-white text-xs font-bold hover:bg-emerald-700 transition-colors shadow-xs hover:shadow-md flex items-center justify-center gap-1.5"
                        >
                          <HeartHandshake className="w-3.5 h-3.5" />
                          Claim as NGO
                        </button>
                      ) : isClaimed ? (
                        <Link
                          href={`/dashboard/ngo${item.claimedByNgoId ? `?shelterId=${item.claimedByNgoId}` : ""}`}
                          className="flex-1 py-2 rounded-xl bg-amber-50 text-amber-800 border border-amber-300 text-xs font-bold text-center hover:bg-amber-100 flex items-center justify-center gap-1.5 transition-colors shadow-xs"
                        >
                          <Truck className="w-3.5 h-3.5 text-amber-600" />
                          <span>Dispatch Courier</span>
                        </Link>
                      ) : isInTransit ? (
                        <Link
                          href={`/dashboard/ngo${item.claimedByNgoId ? `?shelterId=${item.claimedByNgoId}` : ""}`}
                          className="flex-1 py-2 rounded-xl bg-blue-50 text-blue-800 border border-blue-300 text-xs font-bold text-center hover:bg-blue-100 flex items-center justify-center gap-1.5 transition-colors shadow-xs"
                        >
                          <Truck className="w-3.5 h-3.5 text-blue-600" />
                          <span>Track Courier</span>
                        </Link>
                      ) : (
                        <div className="flex-1 py-2 rounded-xl bg-slate-100 text-slate-400 text-xs font-bold text-center cursor-not-allowed">
                          Delivered & Verified
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Claim Modal Dialog */}
        {isClaimModalOpen && selectedListing && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm animate-in fade-in duration-150">
            <div className="relative w-full max-w-lg bg-white rounded-3xl shadow-2xl border border-slate-100 overflow-hidden">
              <div className="px-6 py-4 bg-emerald-700 text-white flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-5 h-5 text-emerald-200" />
                  <div>
                    <h3 className="font-bold text-sm">Lock Batch for Shelter</h3>
                    <p className="text-[11px] text-emerald-100">Atomic Two-Phase DBMS Commit</p>
                  </div>
                </div>
                <button
                  onClick={() => setIsClaimModalOpen(false)}
                  className="p-1 rounded-full text-emerald-200 hover:text-white"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-6">
                {claimSuccessData ? (
                  <div className="py-2 space-y-4">
                    <div className="text-center space-y-1.5">
                      <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                        <CheckCircle2 className="w-6 h-6" />
                      </div>
                      <h4 className="text-lg font-black text-slate-900">Batch Reserved in MySQL!</h4>
                      <p className="text-xs text-slate-600">
                        Locked for <strong>{claimSuccessData.shelterName}</strong>. Status changed to <strong>CLAIMED</strong>.
                      </p>
                    </div>

                    <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-center">
                      <span className="text-[10px] uppercase font-bold text-emerald-800 tracking-wider block mb-1">
                        Pickup Verification Security PIN / OTP
                      </span>
                      <span className="font-mono text-2xl font-black text-emerald-800 tracking-widest">
                        {claimSuccessData.verificationCode}
                      </span>
                      <p className="text-[11px] text-emerald-700 mt-1">
                        Recorded in MySQL ledger. Share this with your logistics driver to verify handover.
                      </p>
                    </div>

                    <div className="p-3 bg-slate-50 rounded-2xl border border-slate-200 space-y-2 text-xs">
                      <p className="font-bold text-slate-700">What to do next?</p>
                      <div className="space-y-1.5 text-slate-600 text-[11px]">
                        <div className="flex items-center gap-2">
                          <span className="w-5 h-5 rounded-full bg-blue-100 text-blue-700 font-bold flex items-center justify-center shrink-0">1</span>
                          <span>Open <strong>NGO Dashboard</strong> &rarr; Click <strong>&quot;Dispatch Vehicle&quot;</strong> to assign a courier.</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="w-5 h-5 rounded-full bg-amber-100 text-amber-700 font-bold flex items-center justify-center shrink-0">2</span>
                          <span>Food status transitions to <strong>IN-TRANSIT</strong> in MySQL.</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-700 font-bold flex items-center justify-center shrink-0">3</span>
                          <span>On delivery arrival, enter <strong>Security OTP</strong> to mark completed.</span>
                        </div>
                      </div>
                    </div>

                    <div className="pt-2 flex flex-col sm:flex-row items-center justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          setIsClaimModalOpen(false);
                          setClaimSuccessData(null);
                        }}
                        className="w-full sm:w-auto px-4 py-2.5 rounded-xl border border-slate-200 text-slate-700 font-bold hover:bg-slate-50"
                      >
                        Stay on Catalog
                      </button>
                      <Link
                        href={`/dashboard/ngo?shelterId=${claimSuccessData.shelterId}`}
                        className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-emerald-600 text-white font-bold hover:bg-emerald-700 flex items-center justify-center gap-2 shadow-md"
                      >
                        <span>Dispatch Courier in NGO Dashboard</span>
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={confirmClaim} className="space-y-4 text-xs">
                    <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 space-y-1.5">
                      <p className="font-bold text-slate-900 text-sm">{selectedListing.title}</p>
                      <p className="text-slate-600">Donor: <strong>{selectedListing.donorName}</strong></p>
                      <p className="text-slate-600">Servings: <strong>{selectedListing.servings} people</strong> ({selectedListing.quantityWeight})</p>
                      <p className="text-slate-600">Address: {selectedListing.pickupAddress}</p>
                    </div>

                    <div>
                      <label className="block font-bold text-slate-700 mb-1">
                        Select Verified NGO Shelter / Beneficiary Organization:
                      </label>
                      <select
                        value={selectedShelterId}
                        onChange={(e) => {
                          const sid = e.target.value;
                          setSelectedShelterId(sid);
                          const chosen = shelters.find((s) => s.id === sid);
                          if (chosen) {
                            setClaimingPersonName(chosen.contactPerson || "");
                            setClaimingContactPhone(chosen.phone || "");
                          }
                        }}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-semibold text-slate-800 bg-white"
                      >
                        {shelters.map((s) => (
                          <option key={s.id} value={s.id}>
                            {s.name} ({s.shelterType})
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block font-bold text-slate-700 mb-1">
                          Claiming Officer / Coordinator Name *
                        </label>
                        <input
                          type="text"
                          required
                          placeholder="e.g. Sister Philomena"
                          value={claimingPersonName}
                          onChange={(e) => setClaimingPersonName(e.target.value)}
                          className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-medium"
                        />
                      </div>
                      <div>
                        <label className="block font-bold text-slate-700 mb-1">
                          Officer Contact Phone *
                        </label>
                        <input
                          type="text"
                          required
                          placeholder="e.g. +91 91234 56789"
                          value={claimingContactPhone}
                          onChange={(e) => setClaimingContactPhone(e.target.value)}
                          className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-medium"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block font-bold text-slate-700 mb-1">
                        Estimated Pickup Window / ETA *
                      </label>
                      <select
                        value={claimEta}
                        onChange={(e) => setClaimEta(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-semibold text-slate-800 bg-white"
                      >
                        <option value="Within 30 mins (Urgent Pickup)">Within 30 mins (Urgent Pickup)</option>
                        <option value="Within 45 mins (Standard)">Within 45 mins (Standard)</option>
                        <option value="Within 1-2 hours">Within 1-2 hours</option>
                        <option value="Within 3 hours">Within 3 hours</option>
                      </select>
                    </div>

                    {claimErrorMessage && (
                      <div className="p-3 bg-red-50 border border-red-200 text-red-700 rounded-xl text-xs flex items-center gap-2">
                        <AlertCircle className="w-4 h-4 shrink-0 text-red-600" />
                        <span>{claimErrorMessage}</span>
                      </div>
                    )}

                    <div className="pt-2 flex items-center justify-end gap-3">
                      <button
                        type="button"
                        onClick={() => setIsClaimModalOpen(false)}
                        className="px-4 py-2 rounded-xl border border-slate-200 text-slate-600 font-bold hover:bg-slate-50"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        disabled={isSubmittingClaim}
                        className="px-5 py-2 rounded-xl bg-emerald-600 text-white font-bold hover:bg-emerald-700 shadow-md disabled:opacity-60 flex items-center gap-2"
                      >
                        {isSubmittingClaim ? (
                          <>
                            <span className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                            <span>Locking in MySQL...</span>
                          </>
                        ) : (
                          <span>Confirm Claim</span>
                        )}
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        )}

        {/* View Specs Modal */}
        {selectedListing && !isClaimModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm animate-in fade-in duration-150">
            <div className="relative w-full max-w-lg bg-white rounded-3xl shadow-2xl border border-slate-100 overflow-hidden">
              <div className="px-6 py-4 bg-slate-900 text-white flex items-center justify-between">
                <div>
                  <span className="font-mono text-[10px] text-emerald-400 font-bold bg-emerald-950 px-2 py-0.5 rounded">
                    {selectedListing.id}
                  </span>
                  <h3 className="font-bold text-base mt-1">{selectedListing.title}</h3>
                </div>
                <button
                  onClick={() => setSelectedListing(null)}
                  className="p-1 rounded-full text-slate-400 hover:text-white"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-6 space-y-4 text-xs text-slate-700">
                <div className="grid grid-cols-2 gap-3">
                  <div className="p-3 bg-slate-50 rounded-xl">
                    <p className="text-[10px] font-bold text-slate-400 uppercase">Donor Profile</p>
                    <p className="font-bold text-slate-900 mt-0.5">{selectedListing.donorName}</p>
                    <p className="text-slate-500">{selectedListing.donorType}</p>
                  </div>
                  <div className="p-3 bg-slate-50 rounded-xl">
                    <p className="text-[10px] font-bold text-slate-400 uppercase">Preparation & Expiry</p>
                    <p className="font-bold text-slate-900 mt-0.5">{selectedListing.cookedTime}</p>
                    <p className="text-emerald-700 font-semibold">{selectedListing.expiryWindow}</p>
                  </div>
                </div>

                <div className="p-3 bg-slate-50 rounded-xl space-y-1">
                  <p className="text-[10px] font-bold text-slate-400 uppercase">Handling & Storage Temperature</p>
                  <p className="font-medium text-slate-800">{selectedListing.specialInstructions}</p>
                  <p className="text-slate-500">Target Temp: <strong className="text-slate-700">{selectedListing.temperature}</strong></p>
                </div>

                <div className="p-3 bg-slate-50 rounded-xl space-y-1">
                  <p className="text-[10px] font-bold text-slate-400 uppercase">Pickup Location & Phone</p>
                  <p className="font-medium text-slate-800">{selectedListing.pickupAddress}, {selectedListing.city}</p>
                  <p className="text-slate-500">Phone: {selectedListing.contactPhone}</p>
                </div>

                {selectedListing.verificationCode && (
                  <div className="p-3 bg-emerald-50 rounded-xl border border-emerald-200">
                    <p className="text-[10px] font-bold text-emerald-800 uppercase">Pickup Verification Code</p>
                    <p className="font-mono text-base font-extrabold text-emerald-700">{selectedListing.verificationCode}</p>
                  </div>
                )}

                <div className="pt-2 flex flex-wrap items-center justify-end gap-2">
                  <button
                    onClick={() => setSelectedListing(null)}
                    className="px-4 py-2 rounded-xl bg-slate-100 text-slate-700 font-bold hover:bg-slate-200"
                  >
                    Close
                  </button>
                  {selectedListing.status === "available" && (
                    <button
                      onClick={() => {
                        const cur = selectedListing;
                        setSelectedListing(null);
                        handleClaim(cur);
                      }}
                      className="px-4 py-2 rounded-xl bg-emerald-600 text-white font-bold hover:bg-emerald-700 shadow-sm"
                    >
                      Proceed to Claim
                    </button>
                  )}
                  {(selectedListing.status === "claimed" || selectedListing.status === "in_transit") && (
                    <Link
                      href={`/dashboard/ngo${selectedListing.claimedByNgoId ? `?shelterId=${selectedListing.claimedByNgoId}` : ""}`}
                      className="px-4 py-2 rounded-xl bg-blue-600 text-white font-bold hover:bg-blue-700 flex items-center gap-1.5 shadow-sm"
                    >
                      <Truck className="w-4 h-4" />
                      <span>{selectedListing.status === "in_transit" ? "Track Courier in NGO Dashboard" : "Dispatch Courier in NGO Dashboard"}</span>
                    </Link>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
