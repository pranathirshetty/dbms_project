"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { useDatabase } from "@/context/DatabaseContext";
import { FoodCategory, DietaryTag, FoodListing } from "@/types/db";
import {
  UtensilsCrossed,
  PlusCircle,
  Package,
  Clock,
  MapPin,
  CheckCircle2,
  AlertCircle,
  TrendingUp,
  Leaf,
  Building2,
  Trash2,
  Eye,
  KeyRound,
  ShieldCheck,
  X,
  Search,
  Check,
  Award,
  ArrowRight,
  Sparkles,
} from "lucide-react";

export default function DonorDashboardPage() {
  const { listings, addListing, deleteListing, donors } = useDatabase();

  const [activeDonorId, setActiveDonorId] = useState(donors[0]?.id || "DONOR-001");
  const [isPostModalOpen, setIsPostModalOpen] = useState(false);
  const [selectedListingDetail, setSelectedListingDetail] = useState<FoodListing | null>(null);
  const [filterTab, setFilterTab] = useState<"all" | "available" | "claimed" | "delivered">("all");
  const [successToast, setSuccessToast] = useState<string | null>(null);
  const [searchTable, setSearchTable] = useState("");

  // Form state with validation
  const emptyDonorForm = {
    title: "",
    category: "" as unknown as FoodCategory,
    quantity: "",
    servings: "" as unknown as number,
    expiryTime: "",
    address: "",
    city: "Bengaluru",
    contactPhone: "",
    specialInstructions: "",
  };

  const [formData, setFormData] = useState(emptyDonorForm);

  const [formErrors, setFormErrors] = useState<Record<string, string>>({});

  const currentDonor = donors.find((d) => d.id === activeDonorId) || donors[0];
  const donorListings = listings.filter((l) => l.donorId === activeDonorId);

  // Filter listings by status and search
  const displayedListings = donorListings.filter((l) => {
    const matchesSearch =
      l.title.toLowerCase().includes(searchTable.toLowerCase()) ||
      l.id.toLowerCase().includes(searchTable.toLowerCase()) ||
      l.category.toLowerCase().includes(searchTable.toLowerCase());

    if (!matchesSearch) return false;

    if (filterTab === "all") return true;
    if (filterTab === "available") return l.status === "available";
    if (filterTab === "claimed") return l.status === "claimed" || l.status === "in_transit";
    if (filterTab === "delivered") return l.status === "completed";
    return true;
  }).sort((a, b) => {
    const getPriority = (status: string) => {
      if (status === "available") return 0;
      if (status === "claimed" || status === "in_transit") return 1;
      return 2;
    };
    const priorityDiff = getPriority(a.status) - getPriority(b.status);
    if (priorityDiff !== 0) return priorityDiff;
    return (b.createdAt || "").localeCompare(a.createdAt || "");
  });

  // KPI Calculations
  const totalMealsDonated =
    donorListings.reduce((sum, item) => sum + item.servings, 0) + (currentDonor?.totalMealsServed || 0);
  const availableCount = donorListings.filter((l) => l.status === "available").length;
  const claimedCount = donorListings.filter((l) => l.status === "claimed" || l.status === "in_transit").length;
  const deliveredCount = donorListings.filter((l) => l.status === "completed").length;

  const validateForm = () => {
    const errors: Record<string, string> = {};
    if (!formData.title.trim()) errors.title = "Item title is required";
    if (!formData.category) errors.category = "Category is required";
    if (!formData.quantity.trim()) errors.quantity = "Quantity / Weight is required";
    if (!formData.servings || Number(formData.servings) <= 0) errors.servings = "Servings must be at least 1";
    if (!formData.expiryTime.trim()) errors.expiryTime = "Safe expiry time is required";
    if (!formData.address.trim()) errors.address = "Handover address is required";
    return errors;
  };

  const handleCreateDonation = (e: React.FormEvent) => {
    e.preventDefault();
    const errors = validateForm();
    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }
    setFormErrors({});

    const newListing = addListing({
      donorId: currentDonor.id,
      donorName: currentDonor.organization,
      donorType: currentDonor.type,
      title: formData.title.trim(),
      category: formData.category,
      servings: Number(formData.servings),
      quantityWeight: formData.quantity.trim(),
      cookedTime: "Just now",
      expiryWindow: formData.expiryTime.trim(),
      dietary: ["Vegetarian"],
      temperature: "Hot (>60°C)",
      pickupAddress: formData.address.trim(),
      city: formData.city,
      contactPhone: formData.contactPhone,
      specialInstructions: formData.specialInstructions,
    });

    setIsPostModalOpen(false);
    setSuccessToast(`Batch ${newListing.id} successfully created! Registered with status AVAILABLE.`);
    setTimeout(() => setSuccessToast(null), 5000);

    // Reset form
    setFormData(emptyDonorForm);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAFCFA]">
      <Navbar />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Toast Alert */}
        {successToast && (
          <div className="mb-6 p-4 rounded-2xl bg-emerald-600 text-white shadow-xl flex items-center justify-between animate-in slide-in-from-top duration-200">
            <div className="flex items-center gap-2.5">
              <CheckCircle2 className="w-5 h-5 text-emerald-200" />
              <span className="text-xs font-bold">{successToast}</span>
            </div>
            <button onClick={() => setSuccessToast(null)} className="text-emerald-100 hover:text-white">
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* Header & Switcher */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-xs mb-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="flex items-start sm:items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-emerald-100 text-emerald-800 flex items-center justify-center font-bold text-xl shrink-0 shadow-inner">
                <UtensilsCrossed className="w-7 h-7" />
              </div>
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
                    Donor Console
                  </span>
                  <span className="text-xs font-mono text-slate-400">Account: {currentDonor?.id || "DONOR-001"}</span>
                </div>
                <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                  {currentDonor?.organization || "Donor Kitchen Profile"}
                </h1>
                <p className="text-xs text-slate-500 flex items-center gap-1.5 mt-0.5">
                  <MapPin className="w-3.5 h-3.5 text-slate-400" />
                  <span>{currentDonor?.address || "Bengaluru"}, {currentDonor?.city || "Bengaluru"}</span>
                  <span className="text-slate-300">•</span>
                  <span>Category: {currentDonor?.type || "Restaurant"}</span>
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div className="text-xs font-medium text-slate-500 flex items-center gap-1.5 bg-slate-50 p-2 rounded-xl border border-slate-200">
                <span>Switch Donor:</span>
                <select
                  value={activeDonorId}
                  onChange={(e) => {
                    const id = e.target.value;
                    setActiveDonorId(id);
                    const match = donors.find((d) => d.id === id);
                    if (match) {
                      setFormData((prev) => ({
                        ...prev,
                        address: match.address,
                        contactPhone: match.phone,
                      }));
                    }
                  }}
                  className="bg-transparent font-bold text-slate-800 focus:outline-hidden cursor-pointer"
                >
                  {donors.map((d) => (
                    <option key={d.id} value={d.id}>
                      {d.organization} ({d.type})
                    </option>
                  ))}
                </select>
              </div>

              <button
                onClick={() => setIsPostModalOpen(true)}
                className="px-5 py-2.5 rounded-xl bg-emerald-600 text-white text-xs font-bold hover:bg-emerald-700 shadow-md shadow-emerald-600/25 active:scale-95 transition-all flex items-center gap-2"
              >
                <PlusCircle className="w-4 h-4" />
                <span>Post Food Listing</span>
              </button>
            </div>
          </div>
        </div>

        {/* KPIs */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-xs">
            <span className="text-[10px] uppercase font-bold text-slate-400 block mb-1">Total Meals Donated</span>
            <p className="text-2xl sm:text-3xl font-black text-slate-900">{totalMealsDonated.toLocaleString()}</p>
            <p className="text-[11px] text-emerald-600 font-semibold mt-1 flex items-center gap-1">
              <TrendingUp className="w-3.5 h-3.5" /> Direct Community Relief
            </p>
          </div>

          <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-xs">
            <span className="text-[10px] uppercase font-bold text-slate-400 block mb-1">AVAILABLE Batches</span>
            <p className="text-2xl sm:text-3xl font-black text-emerald-700">{availableCount}</p>
            <p className="text-[11px] text-slate-500 mt-1">Ready for immediate pickup</p>
          </div>

          <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-xs">
            <span className="text-[10px] uppercase font-bold text-slate-400 block mb-1">CLAIMED Batches</span>
            <p className="text-2xl sm:text-3xl font-black text-amber-700">{claimedCount}</p>
            <p className="text-[11px] text-slate-500 mt-1">Couriers assigned</p>
          </div>

          <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-xs">
            <span className="text-[10px] uppercase font-bold text-slate-400 block mb-1">DELIVERED Batches</span>
            <p className="text-2xl sm:text-3xl font-black text-slate-800">{deliveredCount}</p>
            <p className="text-[11px] text-slate-500 mt-1">Completed handovers</p>
          </div>
        </div>

        {/* Donor Services & Compliance Hub */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-3 px-1">
            <h2 className="text-sm font-bold text-slate-900 uppercase tracking-wider flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-emerald-600" />
              <span>Donor Resources & Compliance Hub</span>
            </h2>
            <span className="text-xs text-slate-400 font-medium">Standards, impact tracking & certificates</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* 1. Relief Partners */}
            <Link
              href="/donor/partners"
              className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-xs hover:shadow-md hover:border-emerald-300 transition-all group flex flex-col justify-between"
            >
              <div>
                <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-700 flex items-center justify-center mb-3 group-hover:scale-105 transition-transform">
                  <Building2 className="w-5 h-5" />
                </div>
                <h3 className="text-sm font-bold text-slate-900 group-hover:text-emerald-700 transition-colors">
                  Relief Partners
                </h3>
                <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                  Explore verified shelters, community kitchens, and orphanages in Bengaluru.
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-blue-700">
                <span>View Directory</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>

            {/* 2. Safety Guidelines */}
            <Link
              href="/donor/safety"
              className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-xs hover:shadow-md hover:border-emerald-300 transition-all group flex flex-col justify-between"
            >
              <div>
                <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center mb-3 group-hover:scale-105 transition-transform">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <h3 className="text-sm font-bold text-slate-900 group-hover:text-emerald-700 transition-colors">
                  Safety Guidelines
                </h3>
                <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                  FSSAI temperature standards, packaging rules, and Good Samaritan legal protection.
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-emerald-700">
                <span>Read Protocol</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>

            {/* 3. Impact & Certificate */}
            <Link
              href="/donor/impact"
              className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-xs hover:shadow-md hover:border-emerald-300 transition-all group flex flex-col justify-between"
            >
              <div>
                <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center mb-3 group-hover:scale-105 transition-transform">
                  <Award className="w-5 h-5" />
                </div>
                <h3 className="text-sm font-bold text-slate-900 group-hover:text-emerald-700 transition-colors">
                  Impact Certificate
                </h3>
                <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                  Quantify carbon diverted and print your official Green Donor certificate.
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-amber-700">
                <span>View Certificate</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>
          </div>
        </div>

        {/* Previous Food Listings Interactive Table */}
        <div className="bg-white rounded-3xl border border-slate-200/80 shadow-xs overflow-hidden">
          <div className="p-6 border-b border-slate-100 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h2 className="text-lg font-bold text-slate-900">Food Listings History</h2>
              <p className="text-xs text-slate-500">
                Interactive table of previous postings with dynamic status tags
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <div className="relative">
                <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  placeholder="Filter listings..."
                  value={searchTable}
                  onChange={(e) => setSearchTable(e.target.value)}
                  className="pl-9 pr-3 py-1.5 rounded-xl border border-slate-200 text-xs bg-slate-50 focus:outline-hidden font-medium"
                />
              </div>

              {/* Status Filter Buttons */}
              <div className="flex items-center bg-slate-100 p-1 rounded-xl text-xs font-bold">
                <button
                  onClick={() => setFilterTab("all")}
                  className={`px-3 py-1.5 rounded-lg transition-all ${
                    filterTab === "all" ? "bg-white text-slate-900 shadow-xs" : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  All ({donorListings.length})
                </button>
                <button
                  onClick={() => setFilterTab("available")}
                  className={`px-3 py-1.5 rounded-lg transition-all ${
                    filterTab === "available" ? "bg-emerald-600 text-white shadow-xs" : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  AVAILABLE ({availableCount})
                </button>
                <button
                  onClick={() => setFilterTab("claimed")}
                  className={`px-3 py-1.5 rounded-lg transition-all ${
                    filterTab === "claimed" ? "bg-amber-600 text-white shadow-xs" : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  CLAIMED ({claimedCount})
                </button>
                <button
                  onClick={() => setFilterTab("delivered")}
                  className={`px-3 py-1.5 rounded-lg transition-all ${
                    filterTab === "delivered" ? "bg-slate-800 text-white shadow-xs" : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  DELIVERED ({deliveredCount})
                </button>
              </div>
            </div>
          </div>

          {displayedListings.length === 0 ? (
            <div className="p-12 text-center text-slate-400">
              <Package className="w-12 h-12 mx-auto mb-2 text-slate-300" />
              <p className="text-xs font-bold text-slate-700">No listings match this view</p>
              <button
                onClick={() => setIsPostModalOpen(true)}
                className="mt-3 px-4 py-2 rounded-xl bg-emerald-600 text-white text-xs font-bold hover:bg-emerald-700"
              >
                Post New Listing
              </button>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 border-b border-slate-100 text-slate-400 font-bold uppercase tracking-wider">
                  <tr>
                    <th className="px-6 py-3.5">Batch ID</th>
                    <th className="px-6 py-3.5">Item Title</th>
                    <th className="px-6 py-3.5">Category</th>
                    <th className="px-6 py-3.5">Quantity / Servings</th>
                    <th className="px-6 py-3.5">Safe Expiry</th>
                    <th className="px-6 py-3.5">Status Tag</th>
                    <th className="px-6 py-3.5">Shelter Claim Info</th>
                    <th className="px-6 py-3.5 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {displayedListings.map((listing) => {
                    const isAvailable = listing.status === "available";
                    const isClaimed = listing.status === "claimed" || listing.status === "in_transit";
                    const isDelivered = listing.status === "completed";

                    return (
                      <tr key={listing.id} className="hover:bg-slate-50/70 transition-colors">
                        <td className="px-6 py-4 font-mono font-bold text-slate-600">
                          {listing.id}
                        </td>
                        <td className="px-6 py-4">
                          <p className="font-bold text-slate-900">{listing.title}</p>
                          <p className="text-[11px] text-slate-400 flex items-center gap-1 mt-0.5">
                            <MapPin className="w-3 h-3" /> {listing.pickupAddress}
                          </p>
                        </td>
                        <td className="px-6 py-4 font-semibold text-slate-700">
                          <span className="px-2 py-0.5 bg-slate-100 rounded-md">
                            {listing.category}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <strong className="text-emerald-700 font-black">{listing.servings} Servings</strong>
                          <span className="text-slate-400 block text-[11px]">({listing.quantityWeight})</span>
                        </td>
                        <td className="px-6 py-4 text-slate-600">
                          {listing.expiryWindow}
                        </td>
                        <td className="px-6 py-4">
                          {/* Dynamic Status Tags: AVAILABLE, CLAIMED, DELIVERED */}
                          {isAvailable && (
                            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-black tracking-wider bg-emerald-50 text-emerald-800 border border-emerald-200">
                              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />
                              AVAILABLE
                            </span>
                          )}
                          {isClaimed && (
                            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-black tracking-wider bg-amber-50 text-amber-800 border border-amber-200">
                              <Clock className="w-3 h-3 text-amber-600" />
                              CLAIMED
                            </span>
                          )}
                          {isDelivered && (
                            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-black tracking-wider bg-slate-100 text-slate-800 border border-slate-300">
                              <CheckCircle2 className="w-3 h-3 text-slate-600" />
                              DELIVERED
                            </span>
                          )}
                        </td>
                        <td className="px-6 py-4">
                          {listing.claimedByNgoName ? (
                            <div>
                              <p className="font-bold text-slate-900">{listing.claimedByNgoName}</p>
                              {listing.verificationCode && (
                                <p className="font-mono text-[11px] text-emerald-700 font-bold flex items-center gap-1 mt-0.5">
                                  <KeyRound className="w-3 h-3" /> OTP: {listing.verificationCode}
                                </p>
                              )}
                            </div>
                          ) : (
                            <span className="text-slate-400 italic">None yet</span>
                          )}
                        </td>
                        <td className="px-6 py-4 text-right">
                          <div className="flex items-center justify-end gap-1.5">
                            <button
                              onClick={() => setSelectedListingDetail(listing)}
                              className="p-1.5 text-slate-400 hover:text-slate-800 rounded-lg hover:bg-slate-200/50"
                              title="View Details"
                            >
                              <Eye className="w-4 h-4" />
                            </button>
                            {isAvailable && (
                              <button
                                onClick={() => deleteListing(listing.id)}
                                className="p-1.5 text-red-400 hover:text-red-700 rounded-lg hover:bg-red-50"
                                title="Withdraw Batch"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            )}
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Post New Food Listing Modal (with Validation) */}
        {isPostModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm animate-in fade-in duration-150">
            <div className="relative w-full max-w-xl bg-white rounded-3xl shadow-2xl border border-slate-100 overflow-hidden max-h-[90vh] flex flex-col">
              <div className="px-6 py-4 bg-slate-900 text-white flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <PlusCircle className="w-5 h-5 text-emerald-400" />
                  <h3 className="font-bold text-sm">Post New Surplus Food Listing</h3>
                </div>
                <button
                  onClick={() => setIsPostModalOpen(false)}
                  className="p-1 rounded-full text-slate-400 hover:text-white"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleCreateDonation} className="p-6 overflow-y-auto space-y-4 text-xs">
                {/* Donating As Profile */}
                <div>
                  <label className="block font-bold text-slate-700 mb-1">
                    Donating As (Donor Account / Kitchen Profile) *
                  </label>
                  <select
                    value={activeDonorId}
                    onChange={(e) => {
                      const newId = e.target.value;
                      setActiveDonorId(newId);
                      const chosen = donors.find((d) => d.id === newId);
                      if (chosen) {
                        setFormData((prev) => ({
                          ...prev,
                          address: chosen.address,
                          city: chosen.city,
                          contactPhone: chosen.phone,
                        }));
                      }
                    }}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-semibold text-slate-800 bg-white"
                  >
                    {donors.map((d) => (
                      <option key={d.id} value={d.id}>
                        {d.organization} ({d.type} — {d.address}, {d.city})
                      </option>
                    ))}
                  </select>
                </div>

                {/* Item Title */}
                <div>
                  <label className="block font-bold text-slate-700 mb-1">
                    Item Title / Description *
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. 5 Trays Fresh Veg Biryani & Mixed Dal"
                    value={formData.title}
                    onChange={(e) => {
                      setFormData({ ...formData, title: e.target.value });
                      if (formErrors.title) setFormErrors({ ...formErrors, title: "" });
                    }}
                    className={`w-full px-3.5 py-2.5 rounded-xl border ${
                      formErrors.title ? "border-red-500 bg-red-50/50" : "border-slate-200"
                    } text-xs font-medium focus:ring-2 focus:ring-emerald-500`}
                  />
                  {formErrors.title && (
                    <p className="text-red-600 text-[11px] font-bold mt-1">{formErrors.title}</p>
                  )}
                </div>

                {/* Category & Quantity */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">Category *</label>
                    <select
                      value={formData.category}
                      onChange={(e) => {
                        setFormData({ ...formData, category: e.target.value as FoodCategory });
                        if (formErrors.category) setFormErrors({ ...formErrors, category: "" });
                      }}
                      className={`w-full px-3.5 py-2.5 rounded-xl border ${
                        formErrors.category ? "border-red-500 bg-red-50/50" : "border-slate-200"
                      } text-xs font-semibold bg-white`}
                    >
                      <option value="" disabled>-- Select a food category --</option>
                      <option value="Cooked Meals">Cooked Meals (Buffet / Catered)</option>
                      <option value="Bakery & Pastries">Bakery & Breads</option>
                      <option value="Fresh Produce">Produce (Fresh Fruits & Vegetables)</option>
                      <option value="Packaged Groceries">Packaged Groceries</option>
                      <option value="Dairy & Eggs">Dairy & Eggs</option>
                    </select>
                    {formErrors.category && (
                      <p className="text-red-600 text-[11px] font-bold mt-1">{formErrors.category}</p>
                    )}
                  </div>

                  <div>
                    <label className="block font-bold text-slate-700 mb-1">Quantity (Weight / Units) *</label>
                    <input
                      type="text"
                      placeholder="e.g. 15 kg or 40 packs"
                      value={formData.quantity}
                      onChange={(e) => {
                        setFormData({ ...formData, quantity: e.target.value });
                        if (formErrors.quantity) setFormErrors({ ...formErrors, quantity: "" });
                      }}
                      className={`w-full px-3.5 py-2.5 rounded-xl border ${
                        formErrors.quantity ? "border-red-500 bg-red-50/50" : "border-slate-200"
                      } text-xs font-medium focus:ring-2 focus:ring-emerald-500`}
                    />
                    {formErrors.quantity && (
                      <p className="text-red-600 text-[11px] font-bold mt-1">{formErrors.quantity}</p>
                    )}
                  </div>
                </div>

                {/* Servings & Expiry Time */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">Estimated Servings (Persons) *</label>
                    <input
                      type="number"
                      min={1}
                      placeholder="e.g. 50"
                      value={formData.servings}
                      onChange={(e) => {
                        setFormData({ ...formData, servings: Number(e.target.value) });
                        if (formErrors.servings) setFormErrors({ ...formErrors, servings: "" });
                      }}
                      className={`w-full px-3.5 py-2.5 rounded-xl border ${
                        formErrors.servings ? "border-red-500 bg-red-50/50" : "border-slate-200"
                      } text-xs font-medium focus:ring-2 focus:ring-emerald-500`}
                    />
                    {formErrors.servings && (
                      <p className="text-red-600 text-[11px] font-bold mt-1">{formErrors.servings}</p>
                    )}
                  </div>

                  <div>
                    <label className="block font-bold text-slate-700 mb-1">Expiry / Best-Before Time *</label>
                    <input
                      type="text"
                      placeholder="e.g. Today by 8:00 PM"
                      value={formData.expiryTime}
                      onChange={(e) => {
                        setFormData({ ...formData, expiryTime: e.target.value });
                        if (formErrors.expiryTime) setFormErrors({ ...formErrors, expiryTime: "" });
                      }}
                      className={`w-full px-3.5 py-2.5 rounded-xl border ${
                        formErrors.expiryTime ? "border-red-500 bg-red-50/50" : "border-slate-200"
                      } text-xs font-medium focus:ring-2 focus:ring-emerald-500`}
                    />
                    {formErrors.expiryTime && (
                      <p className="text-red-600 text-[11px] font-bold mt-1">{formErrors.expiryTime}</p>
                    )}
                  </div>
                </div>

                {/* Address */}
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Pickup Handover Address *</label>
                  <input
                    type="text"
                    placeholder="e.g. Banquet Loading Bay 2, Outer Ring Road, Bengaluru"
                    value={formData.address}
                    onChange={(e) => {
                      setFormData({ ...formData, address: e.target.value });
                      if (formErrors.address) setFormErrors({ ...formErrors, address: "" });
                    }}
                    className={`w-full px-3.5 py-2.5 rounded-xl border ${
                      formErrors.address ? "border-red-500 bg-red-50/50" : "border-slate-200"
                    } text-xs font-medium focus:ring-2 focus:ring-emerald-500`}
                  />
                  {formErrors.address && (
                    <p className="text-red-600 text-[11px] font-bold mt-1">{formErrors.address}</p>
                  )}
                </div>

                <div className="pt-2 flex justify-end gap-3 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={() => setIsPostModalOpen(false)}
                    className="px-4 py-2.5 rounded-xl border border-slate-200 font-bold text-slate-600 hover:bg-slate-50"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2.5 rounded-xl bg-emerald-600 text-white font-bold hover:bg-emerald-700 shadow-md"
                  >
                    Commit & Post Listing
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Listing Detail Modal */}
        {selectedListingDetail && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm animate-in fade-in duration-150">
            <div className="relative w-full max-w-lg bg-white rounded-3xl shadow-2xl border border-slate-100 overflow-hidden">
              <div className="px-6 py-4 bg-slate-900 text-white flex items-center justify-between">
                <div>
                  <span className="font-mono text-[10px] text-emerald-400 font-bold bg-emerald-950 px-2 py-0.5 rounded">
                    {selectedListingDetail.id}
                  </span>
                  <h3 className="font-bold text-sm mt-1">{selectedListingDetail.title}</h3>
                </div>
                <button
                  onClick={() => setSelectedListingDetail(null)}
                  className="p-1 rounded-full text-slate-400 hover:text-white"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-6 space-y-4 text-xs text-slate-700">
                <div className="grid grid-cols-2 gap-3">
                  <div className="p-3 bg-slate-50 rounded-xl">
                    <span className="text-[10px] font-bold text-slate-400 uppercase block">Portions</span>
                    <strong className="text-emerald-700 font-black text-base">{selectedListingDetail.servings} People</strong>
                    <span className="text-slate-500 block text-[11px]">{selectedListingDetail.quantityWeight}</span>
                  </div>
                  <div className="p-3 bg-slate-50 rounded-xl">
                    <span className="text-[10px] font-bold text-slate-400 uppercase block">Best Before</span>
                    <strong className="text-slate-800 font-bold block">{selectedListingDetail.expiryWindow}</strong>
                    <span className="text-slate-500 text-[11px]">Storage: {selectedListingDetail.temperature}</span>
                  </div>
                </div>

                <div className="p-3 bg-slate-50 rounded-xl">
                  <span className="text-[10px] font-bold text-slate-400 uppercase block">Handover Address</span>
                  <p className="font-semibold text-slate-800 mt-0.5">{selectedListingDetail.pickupAddress}</p>
                </div>

                {selectedListingDetail.claimedByNgoName && (
                  <div className="p-3 bg-amber-50 rounded-xl border border-amber-200">
                    <span className="text-[10px] font-bold text-amber-800 uppercase block">Claiming Shelter</span>
                    <p className="font-bold text-slate-900 mt-0.5">{selectedListingDetail.claimedByNgoName}</p>
                    {selectedListingDetail.verificationCode && (
                      <p className="font-mono text-emerald-800 font-black text-sm mt-1">
                        Pickup Verification PIN: {selectedListingDetail.verificationCode}
                      </p>
                    )}
                  </div>
                )}

                <div className="pt-2 flex justify-end">
                  <button
                    onClick={() => setSelectedListingDetail(null)}
                    className="px-4 py-2 rounded-xl bg-slate-100 font-bold text-slate-600 hover:bg-slate-200"
                  >
                    Close
                  </button>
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
