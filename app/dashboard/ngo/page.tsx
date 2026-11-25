"use client";

import React, { useState, useMemo, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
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
  Star,
} from "lucide-react";

export default function NgoDashboardPage() {
  const router = useRouter();
  const { currentUser, listings, claims, shelters, drivers, reviews, claimListing, updateClaimStatus, addReview } = useDatabase();

  // If someone visits /dashboard/ngo without being logged in or as admin, show access warning or redirect
  useEffect(() => {
    if (currentUser && currentUser.role === "admin") {
      router.push("/dashboard/admin");
    }
  }, [currentUser, router]);

  // Default to "ALL" so every claimed batch appears directly without switching shelters
  const [activeShelterId, setActiveShelterId] = useState<string>("ALL");
  const [locationSearch, setLocationSearch] = useState("");
  const [foodTypeFilter, setFoodTypeFilter] = useState("All");
  const [actionToast, setActionToast] = useState<string | null>(null);

  // Claim batch modal state (Allows user to select who is claiming)
  const [batchToClaim, setBatchToClaim] = useState<FoodListing | null>(null);
  const [claimingShelterId, setClaimingShelterId] = useState<string>(shelters[0]?.id || "NGO-001");
  const [claimingOfficerName, setClaimingOfficerName] = useState<string>("");
  const [claimingPhone, setClaimingPhone] = useState<string>("");
  const [claimingEta, setClaimingEta] = useState<string>("Pickup in ~45 mins");
  const [isClaimingLoading, setIsClaimingLoading] = useState(false);

  // Dispatch & OTP modal state
  const [selectedClaimForUpdate, setSelectedClaimForUpdate] = useState<ClaimRecord | null>(null);
  const [selectedDriverId, setSelectedDriverId] = useState<string>("");
  const [customDriverName, setCustomDriverName] = useState("");
  const [customDriverPhone, setCustomDriverPhone] = useState("");
  const [enteredOtp, setEnteredOtp] = useState("");
  const [otpError, setOtpError] = useState(false);

  // Post-delivery Quality & Safety Review state
  const [reviewingClaim, setReviewingClaim] = useState<ClaimRecord | null>(null);
  const [foodQualityRating, setFoodQualityRating] = useState(5);
  const [packagingRating, setPackagingRating] = useState(5);
  const [hygieneRating, setHygieneRating] = useState(5);
  const [reviewComments, setReviewComments] = useState("Food was fresh, warm, and served safely to residents.");
  const [isSafeForConsumption, setIsSafeForConsumption] = useState(true);
  const [isSubmittingReview, setIsSubmittingReview] = useState(false);

  // Check URL query param for shelterId on mount
  useEffect(() => {
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      const sid = params.get("shelterId");
      if (sid && (sid === "ALL" || shelters.some((s) => s.id === sid))) {
        setActiveShelterId(sid);
      }
    }
  }, [shelters]);

  const isAllView = activeShelterId === "ALL";
  const currentShelter = isAllView
    ? {
        id: "ALL",
        name: "All Verified Shelters & Community Hubs",
        registrationNumber: "CENTRAL-DISPATCH-HUB",
        shelterType: "Unified Logistics Network",
        address: "Bengaluru Metropolitan Service Area",
        city: "Bengaluru",
        contactPerson: "Central Logistics Fleet",
        phone: "+91 99001 00000",
        capacity: shelters.reduce((sum, s) => sum + (s.capacity || 0), 0),
        dailyDemandMeals: shelters.reduce((sum, s) => sum + (s.dailyDemandMeals || 0), 0),
        totalMealsReceived: shelters.reduce((sum, s) => sum + (s.totalMealsReceived || 0), 0),
      }
    : shelters.find((s) => s.id === activeShelterId) || shelters[0];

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

  // ALL active dispatches across shelters shown directly (or filtered if a specific shelter is selected)
  const activeClaims = useMemo(() => {
    return claims.filter((c) => {
      const isActive = c.status === "claimed" || c.status === "in_transit";
      if (!isActive) return false;
      if (activeShelterId === "ALL") return true;
      return c.ngoId === activeShelterId;
    });
  }, [claims, activeShelterId]);

  const completedClaims = useMemo(() => {
    return claims.filter((c) => {
      const isCompleted = c.status === "completed";
      if (!isCompleted) return false;
      if (activeShelterId === "ALL") return true;
      return c.ngoId === activeShelterId;
    });
  }, [claims, activeShelterId]);

  // Open Claim Modal where user can choose shelter, officer name, phone, ETA
  const handleOpenClaimModal = (batch: FoodListing) => {
    setBatchToClaim(batch);
    const targetSid = activeShelterId === "ALL" ? shelters[0]?.id || "NGO-001" : activeShelterId;
    setClaimingShelterId(targetSid);
    const chosen = shelters.find((s) => s.id === targetSid) || shelters[0];
    setClaimingOfficerName(chosen?.contactPerson || "Sister Philomena");
    setClaimingPhone(chosen?.phone || "+91 91234 56789");
    setClaimingEta("Pickup in ~45 mins");
  };

  const handleConfirmClaim = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!batchToClaim) return;

    const chosenShelter = shelters.find((s) => s.id === claimingShelterId) || currentShelter;
    setIsClaimingLoading(true);

    const contactStr = claimingOfficerName.trim()
      ? `${claimingOfficerName.trim()} (${claimingPhone.trim() || chosenShelter.phone})`
      : chosenShelter.phone;

    const res = await claimListing(
      batchToClaim.id,
      chosenShelter.id,
      chosenShelter.name,
      contactStr,
      claimingEta
    );

    setIsClaimingLoading(false);

    if (res.success) {
      setActionToast(
        `Batch ${batchToClaim.id} ("${batchToClaim.title}") successfully claimed by ${claimingOfficerName || chosenShelter.name}! Verification OTP: ${res.verificationCode || ""}`
      );
      setBatchToClaim(null);
      setTimeout(() => setActionToast(null), 5000);
    } else {
      setActionToast(`Claim error: ${res.error || "Could not claim batch"}`);
      setTimeout(() => setActionToast(null), 5000);
    }
  };

  // Open Dispatch Modal
  const handleOpenDispatchModal = (claim: ClaimRecord) => {
    setSelectedClaimForUpdate(claim);
    const availableDriver = drivers.find((d) => d.availabilityStatus === "available") || drivers[0];
    if (availableDriver) {
      setSelectedDriverId(availableDriver.id);
    } else {
      setSelectedDriverId("custom");
    }
    setCustomDriverName("");
    setCustomDriverPhone("");
  };

  const handleDispatchDriver = (claim: ClaimRecord) => {
    let assignedName = "";
    let assignedPhone = "";
    let assignedId: string | undefined = undefined;

    if (selectedDriverId === "custom") {
      assignedName = customDriverName.trim() || "Logistics Van #KA-05-9922";
      assignedPhone = customDriverPhone.trim() || "+91 99001 55432";
    } else {
      const drv = drivers.find((d) => d.id === selectedDriverId);
      if (drv) {
        assignedId = drv.id;
        assignedName = `${drv.name} (${drv.vehicleType} - ${drv.vehicleNumber})`;
        assignedPhone = drv.phone;
      } else {
        assignedName = "Logistics Van #KA-05-9922";
        assignedPhone = "+91 99001 55432";
      }
    }

    updateClaimStatus(claim.id, "in_transit", {
      driverId: assignedId,
      name: assignedName,
      phone: assignedPhone,
    });
    setActionToast(`Vehicle dispatched with driver ${assignedName} for ${claim.foodTitle}. Status updated to In-Transit.`);
    setSelectedClaimForUpdate(null);
    setTimeout(() => setActionToast(null), 5000);
  };

  const handleVerifyOtpAndComplete = (claim: ClaimRecord) => {
    if (enteredOtp.trim().toUpperCase() !== claim.verificationCode.toUpperCase()) {
      setOtpError(true);
      return;
    }
    setOtpError(false);
    updateClaimStatus(claim.id, "completed");
    setSelectedClaimForUpdate(null);
    setEnteredOtp("");

    setActionToast(
      `Delivery verified! ${claim.servings} meals added to ${currentShelter.name} distribution records.`
    );
    setTimeout(() => setActionToast(null), 5000);

    // Open post-delivery quality inspection review
    setReviewingClaim(claim);
    setFoodQualityRating(5);
    setPackagingRating(5);
    setHygieneRating(5);
    setReviewComments("Food was fresh, warm, and served safely to shelter residents.");
    setIsSafeForConsumption(true);
  };

  const handleSubmitReview = async () => {
    if (!reviewingClaim) return;
    setIsSubmittingReview(true);
    const res = await addReview({
      claimId: reviewingClaim.id,
      ngoId: reviewingClaim.ngoId,
      foodQualityRating,
      packagingRating,
      hygieneRating,
      reviewComments,
      isSafeForConsumption,
    });
    setIsSubmittingReview(false);
    if (res.success) {
      setActionToast(
        `Quality review for ${reviewingClaim.foodTitle} committed to MySQL table feedback_reviews!`
      );
      setReviewingClaim(null);
    } else {
      setActionToast(`Review error: ${res.error || "Could not save review"}`);
    }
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
                    Community Food Relief & Distribution Hub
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
                  <span>Coordinator: {currentShelter.contactPerson} ({currentShelter.phone})</span>
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div className="text-xs font-medium text-slate-500 flex items-center gap-1.5 bg-slate-50 p-2 rounded-xl border border-slate-200">
                <span>Relief Center:</span>
                <select
                  value={activeShelterId}
                  onChange={(e) => setActiveShelterId(e.target.value)}
                  className="bg-transparent font-bold text-slate-800 focus:outline-hidden cursor-pointer"
                >
                  <option value="ALL">🌐 All Relief Centers (City-Wide Feed)</option>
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

        {/* SECTION 1: Real-time Available Surplus Food with Claim Modal & Location Search */}
        <div className="bg-white rounded-3xl border border-slate-200/80 shadow-xs overflow-hidden mb-10">
          <div className="p-6 border-b border-slate-100 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[10px] font-bold uppercase tracking-wider mb-1 border border-emerald-200">
                <Sparkles className="w-3 h-3" /> Real-Time Surplus Feed
              </div>
              <h2 className="text-lg font-bold text-slate-900">Available Surplus Food Batches</h2>
              <p className="text-xs text-slate-500">
                Click &quot;Claim Batch&quot; to choose your claiming organization, coordinator name, and reserve in MySQL
              </p>
            </div>

            {/* Search Filters: Location & Food Type */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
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

                  <button
                    onClick={() => handleOpenClaimModal(batch)}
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
        <div className="bg-white rounded-3xl border border-slate-200/80 shadow-xs overflow-hidden mb-10">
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
                      <p className="text-xs text-blue-900 font-bold bg-blue-50/80 px-2.5 py-1 rounded-lg border border-blue-100 inline-block">
                        🏢 Claimed for Shelter: {claim.ngoName} {claim.ngoContact ? `• Officer: ${claim.ngoContact}` : ""}
                      </p>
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
                          onClick={() => handleOpenDispatchModal(claim)}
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

        {/* SECTION 3: Completed Pickups & Quality Reviews */}
        {completedClaims.length > 0 && (
          <div className="bg-white rounded-3xl border border-slate-200/80 shadow-xs overflow-hidden mb-10">
            <div className="p-6 border-b border-slate-100 flex items-center justify-between">
              <div>
                <h2 className="text-lg font-bold text-slate-900">Completed Deliveries & Food Safety Reviews</h2>
                <p className="text-xs text-slate-500">
                  Inspect completed batches and submit quality audits to MySQL table <code className="font-mono text-emerald-700 font-bold">feedback_reviews</code>
                </p>
              </div>
              <span className="text-xs font-bold bg-emerald-50 text-emerald-800 px-3 py-1 rounded-full border border-emerald-200">
                {completedClaims.length} Completed
              </span>
            </div>

            <div className="divide-y divide-slate-100">
              {completedClaims.map((claim) => {
                const claimReview = reviews.find((r) => r.claimId === claim.id);
                return (
                  <div key={claim.id} className="p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:bg-slate-50/50">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-xs font-bold text-slate-500 bg-slate-100 px-2 py-0.5 rounded">
                          {claim.id}
                        </span>
                        <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-200">
                          COMPLETED
                        </span>
                        {claimReview && (
                          <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-amber-50 text-amber-800 border border-amber-200 flex items-center gap-1">
                            <Star className="w-3 h-3 fill-amber-500 text-amber-500" />
                            {claimReview.foodQualityRating}/5 Quality
                          </span>
                        )}
                      </div>
                      <h4 className="text-sm font-bold text-slate-900">{claim.foodTitle}</h4>
                      <p className="text-xs text-slate-600">
                        From: <strong>{claim.donorName}</strong> • Delivered: <strong>{claim.servings} meals</strong> • To: <strong>{claim.ngoName}</strong>
                      </p>
                      {claimReview && (
                        <p className="text-xs text-slate-600 italic bg-slate-50 p-2 rounded-lg border border-slate-200 mt-1">
                          &quot;{claimReview.reviewComments}&quot;
                        </p>
                      )}
                    </div>

                    <div className="shrink-0">
                      {claimReview ? (
                        <div className="text-[11px] font-bold text-emerald-700 flex items-center gap-1.5 bg-emerald-50 px-3 py-1.5 rounded-xl border border-emerald-200">
                          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                          <span>Audit Recorded in MySQL</span>
                        </div>
                      ) : (
                        <button
                          onClick={() => {
                            setReviewingClaim(claim);
                            setFoodQualityRating(5);
                            setPackagingRating(5);
                            setHygieneRating(5);
                            setReviewComments("Food was fresh, warm, and served safely to shelter residents.");
                            setIsSafeForConsumption(true);
                          }}
                          className="px-4 py-2 rounded-xl bg-amber-600 text-white font-bold text-xs hover:bg-amber-700 flex items-center gap-1.5 shadow-xs"
                        >
                          <Star className="w-3.5 h-3.5" />
                          <span>Leave Quality Review</span>
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Modal 1: Claim Food Batch Modal (Who is claiming) */}
        {batchToClaim && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm animate-in fade-in duration-150">
            <div className="relative w-full max-w-lg bg-white rounded-3xl shadow-2xl border border-slate-100 overflow-hidden">
              <div className="px-6 py-4 bg-emerald-800 text-white flex items-center justify-between">
                <div>
                  <h3 className="font-bold text-sm">Confirm Batch Claim & Reservation</h3>
                  <p className="text-xs text-emerald-200">Committed to MySQL relational ledger</p>
                </div>
                <button
                  onClick={() => setBatchToClaim(null)}
                  className="p-1 rounded-full text-emerald-200 hover:text-white"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleConfirmClaim} className="p-6 space-y-4 text-xs">
                <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 space-y-1">
                  <p className="font-bold text-slate-900 text-sm">{batchToClaim.title}</p>
                  <p className="text-slate-600">Donor: <strong>{batchToClaim.donorName}</strong> ({batchToClaim.donorType})</p>
                  <p className="text-slate-600">Portions: <strong>{batchToClaim.servings} servings</strong> ({batchToClaim.quantityWeight})</p>
                  <p className="text-slate-600">Location: {batchToClaim.pickupAddress}, {batchToClaim.city}</p>
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">
                    Select Claiming NGO Shelter / Beneficiary Organization: *
                  </label>
                  <select
                    value={claimingShelterId}
                    onChange={(e) => {
                      const sid = e.target.value;
                      setClaimingShelterId(sid);
                      const chosen = shelters.find((s) => s.id === sid);
                      if (chosen) {
                        setClaimingOfficerName(chosen.contactPerson || "");
                        setClaimingPhone(chosen.phone || "");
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
                      value={claimingOfficerName}
                      onChange={(e) => setClaimingOfficerName(e.target.value)}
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
                      value={claimingPhone}
                      onChange={(e) => setClaimingPhone(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-medium"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">
                    Estimated Pickup Time / ETA *
                  </label>
                  <select
                    value={claimingEta}
                    onChange={(e) => setClaimingEta(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-semibold text-slate-800 bg-white"
                  >
                    <option value="Pickup in ~30 mins (Urgent)">Pickup in ~30 mins (Urgent)</option>
                    <option value="Pickup in ~45 mins (Standard)">Pickup in ~45 mins (Standard)</option>
                    <option value="Pickup in 1-2 hours">Pickup in 1-2 hours</option>
                    <option value="Pickup in 3 hours">Pickup in 3 hours</option>
                  </select>
                </div>

                <div className="pt-2 flex items-center justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setBatchToClaim(null)}
                    className="px-4 py-2 rounded-xl bg-slate-100 text-slate-600 font-bold hover:bg-slate-200"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={isClaimingLoading}
                    className="px-5 py-2 rounded-xl bg-emerald-600 text-white font-bold hover:bg-emerald-700 shadow-md flex items-center gap-2"
                  >
                    {isClaimingLoading ? (
                      <span>Locking in MySQL...</span>
                    ) : (
                      <>
                        <HeartHandshake className="w-4 h-4" />
                        <span>Confirm Claim in MySQL</span>
                      </>
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Modal 2: Dispatch Driver / Verify Delivery Modal */}
        {selectedClaimForUpdate && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm animate-in fade-in duration-150">
            <div className="relative w-full max-w-md bg-white rounded-3xl shadow-2xl border border-slate-100 overflow-hidden">
              <div className="px-6 py-4 bg-slate-900 text-white flex items-center justify-between">
                <div>
                  <h3 className="font-bold text-sm">
                    {selectedClaimForUpdate.status === "claimed" ? "Dispatch Logistics Vehicle" : "Verify Pickup Security OTP"}
                  </h3>
                  <p className="text-xs text-slate-400">Claim: {selectedClaimForUpdate.id} • {selectedClaimForUpdate.foodTitle}</p>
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
                  <div className="space-y-3.5">
                    <div>
                      <label className="block font-bold text-slate-700 mb-1">
                        Select Volunteer Courier / Delivery Driver:
                      </label>
                      <select
                        value={selectedDriverId}
                        onChange={(e) => setSelectedDriverId(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-semibold text-slate-800 bg-white"
                      >
                        {drivers.map((d) => (
                          <option key={d.id} value={d.id}>
                            {d.name} — {d.vehicleType} ({d.vehicleNumber}) [{d.availabilityStatus === "available" ? "🟢 Available" : "🟡 " + d.availabilityStatus}]
                          </option>
                        ))}
                        <option value="custom">➕ Assign Custom Logistics / Van Driver</option>
                      </select>
                    </div>

                    {selectedDriverId === "custom" ? (
                      <div className="p-3 bg-slate-50 rounded-xl space-y-2 border border-slate-200">
                        <div>
                          <label className="block font-bold text-slate-600 text-[11px] mb-1">Driver Name / Vehicle No</label>
                          <input
                            type="text"
                            placeholder="e.g. Anand Kumar (Van #KA-05-9922)"
                            value={customDriverName}
                            onChange={(e) => setCustomDriverName(e.target.value)}
                            className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs bg-white font-medium"
                          />
                        </div>
                        <div>
                          <label className="block font-bold text-slate-600 text-[11px] mb-1">Contact Phone</label>
                          <input
                            type="text"
                            placeholder="+91 99001 55432"
                            value={customDriverPhone}
                            onChange={(e) => setCustomDriverPhone(e.target.value)}
                            className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs bg-white font-medium"
                          />
                        </div>
                      </div>
                    ) : (
                      (() => {
                        const drv = drivers.find((d) => d.id === selectedDriverId);
                        if (!drv) return null;
                        return (
                          <div className="p-3.5 bg-blue-50/70 rounded-2xl border border-blue-200/80 space-y-1.5">
                            <div className="flex items-center justify-between">
                              <span className="font-bold text-slate-900 text-xs">{drv.name}</span>
                              <span className="text-[10px] font-bold text-blue-700 bg-blue-100 px-2 py-0.5 rounded-full">
                                {drv.availabilityStatus}
                              </span>
                            </div>
                            <p className="text-slate-600 text-[11px] flex items-center gap-1">
                              <Truck className="w-3.5 h-3.5 text-blue-600" />
                              <span>{drv.vehicleType} • Plate: <strong>{drv.vehicleNumber}</strong></span>
                            </p>
                            <p className="text-slate-600 text-[11px] flex items-center gap-1">
                              <Phone className="w-3.5 h-3.5 text-slate-400" />
                              <span>Phone: {drv.phone}</span>
                              <span className="text-slate-300">•</span>
                              <span>Completed: <strong>{drv.totalDeliveriesCompleted} pickups</strong></span>
                            </p>
                          </div>
                        );
                      })()
                    )}

                    <div className="p-2.5 bg-amber-50 rounded-xl border border-amber-200 text-[11px] text-amber-800">
                      <strong>DBMS Workflow:</strong> Confirming dispatch changes claim status to <code className="font-mono font-bold">in_transit</code> and fires driver assignment triggers.
                    </div>

                    <div className="pt-2 flex justify-end gap-2">
                      <button
                        onClick={() => setSelectedClaimForUpdate(null)}
                        className="px-4 py-2 rounded-xl bg-slate-100 font-bold text-slate-600 hover:bg-slate-200"
                      >
                        Cancel
                      </button>
                      <button
                        onClick={() => handleDispatchDriver(selectedClaimForUpdate)}
                        className="px-5 py-2 rounded-xl bg-blue-600 text-white font-bold hover:bg-blue-700 shadow-sm"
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
                    <div className="p-3 bg-slate-50 rounded-xl text-center space-y-2">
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
                      <div className="text-[11px] text-slate-500">
                        Demo PIN: <button
                          type="button"
                          onClick={() => {
                            setEnteredOtp(selectedClaimForUpdate.verificationCode);
                            setOtpError(false);
                          }}
                          className="font-mono font-bold text-emerald-700 hover:underline"
                        >
                          {selectedClaimForUpdate.verificationCode} (Click to fill)
                        </button>
                      </div>
                      {otpError && (
                        <p className="text-red-600 text-[11px] font-bold mt-1">
                          Incorrect PIN! Check with donor or refer to {selectedClaimForUpdate.verificationCode}.
                        </p>
                      )}
                    </div>
                    <div className="pt-2 flex justify-end gap-2">
                      <button
                        onClick={() => setSelectedClaimForUpdate(null)}
                        className="px-4 py-2 rounded-xl bg-slate-100 font-bold text-slate-600 hover:bg-slate-200"
                      >
                        Cancel
                      </button>
                      <button
                        onClick={() => handleVerifyOtpAndComplete(selectedClaimForUpdate)}
                        className="px-5 py-2 rounded-xl bg-emerald-600 text-white font-bold hover:bg-emerald-700 shadow-sm"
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

        {/* Modal 3: Post-Delivery Quality & Food Safety Inspection Modal */}
        {reviewingClaim && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/65 backdrop-blur-sm animate-in fade-in duration-150">
            <div className="relative w-full max-w-lg bg-white rounded-3xl shadow-2xl border border-slate-100 overflow-hidden">
              <div className="px-6 py-4 bg-emerald-800 text-white flex items-center justify-between">
                <div>
                  <div className="flex items-center gap-1.5 text-xs text-emerald-200 font-bold uppercase tracking-wider mb-0.5">
                    <ShieldCheck className="w-4 h-4" /> Food Safety Quality Audit
                  </div>
                  <h3 className="font-bold text-base">Inspect Food & Leave Review</h3>
                  <p className="text-xs text-emerald-100/80">Batch: {reviewingClaim.foodTitle} ({reviewingClaim.id})</p>
                </div>
                <button
                  onClick={() => setReviewingClaim(null)}
                  className="p-1 rounded-full text-emerald-200 hover:text-white"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-6 space-y-4 text-xs">
                <div className="p-3 bg-emerald-50 rounded-2xl border border-emerald-200/80 flex items-start gap-2.5">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold text-slate-900 text-xs">Delivery Handover Completed</p>
                    <p className="text-[11px] text-slate-600 mt-0.5">
                      {reviewingClaim.servings} meals added to {currentShelter.name}. Now evaluate food quality and packaging standards to record in MySQL table <code className="font-mono text-emerald-800 font-bold">feedback_reviews</code>.
                    </p>
                  </div>
                </div>

                {/* Rating 1: Food Quality */}
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label className="font-bold text-slate-700">Food Freshness & Taste Quality</label>
                    <span className="font-bold text-amber-600">{foodQualityRating} / 5 Stars</span>
                  </div>
                  <div className="flex items-center gap-2">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setFoodQualityRating(star)}
                        className={`p-2 rounded-xl border transition-all ${
                          star <= foodQualityRating
                            ? "bg-amber-50 border-amber-300 text-amber-500 shadow-xs"
                            : "bg-slate-50 border-slate-200 text-slate-300"
                        }`}
                      >
                        <Star className="w-5 h-5 fill-current" />
                      </button>
                    ))}
                  </div>
                </div>

                {/* Rating 2: Packaging Standards */}
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label className="font-bold text-slate-700">Packaging & Storage Condition</label>
                    <span className="font-bold text-amber-600">{packagingRating} / 5 Stars</span>
                  </div>
                  <div className="flex items-center gap-2">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setPackagingRating(star)}
                        className={`p-2 rounded-xl border transition-all ${
                          star <= packagingRating
                            ? "bg-amber-50 border-amber-300 text-amber-500 shadow-xs"
                            : "bg-slate-50 border-slate-200 text-slate-300"
                        }`}
                      >
                        <Star className="w-5 h-5 fill-current" />
                      </button>
                    ))}
                  </div>
                </div>

                {/* Rating 3: Hygiene Standards */}
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label className="font-bold text-slate-700">Courier Hygiene & Handover Standards</label>
                    <span className="font-bold text-amber-600">{hygieneRating} / 5 Stars</span>
                  </div>
                  <div className="flex items-center gap-2">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setHygieneRating(star)}
                        className={`p-2 rounded-xl border transition-all ${
                          star <= hygieneRating
                            ? "bg-amber-50 border-amber-300 text-amber-500 shadow-xs"
                            : "bg-slate-50 border-slate-200 text-slate-300"
                        }`}
                      >
                        <Star className="w-5 h-5 fill-current" />
                      </button>
                    ))}
                  </div>
                </div>

                {/* Comments */}
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Audit Comments / Remarks</label>
                  <textarea
                    rows={2}
                    value={reviewComments}
                    onChange={(e) => setReviewComments(e.target.value)}
                    placeholder="Describe temperature, freshness, hygiene upon handover..."
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs text-slate-800 bg-white"
                  />
                </div>

                {/* Safe for Consumption Checkbox */}
                <label className="flex items-center gap-2 cursor-pointer p-2 rounded-xl bg-slate-50 border border-slate-200">
                  <input
                    type="checkbox"
                    checked={isSafeForConsumption}
                    onChange={(e) => setIsSafeForConsumption(e.target.checked)}
                    className="w-4 h-4 text-emerald-600 rounded"
                  />
                  <span className="font-bold text-slate-700 text-xs">
                    Certified Safe for Human Consumption (FSSAI/NGO Guidelines)
                  </span>
                </label>

                {/* Actions */}
                <div className="pt-2 flex items-center justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setReviewingClaim(null)}
                    className="px-4 py-2 rounded-xl bg-slate-100 text-slate-600 font-bold hover:bg-slate-200"
                  >
                    Skip Review
                  </button>
                  <button
                    type="button"
                    disabled={isSubmittingReview}
                    onClick={handleSubmitReview}
                    className="px-5 py-2 rounded-xl bg-emerald-600 text-white font-bold hover:bg-emerald-700 shadow-md flex items-center gap-1.5 disabled:opacity-60"
                  >
                    {isSubmittingReview ? (
                      <span>Saving to MySQL...</span>
                    ) : (
                      <>
                        <Check className="w-4 h-4" />
                        <span>Submit Quality Review to MySQL</span>
                      </>
                    )}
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
