"use client";

import React, { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useDatabase } from "@/context/DatabaseContext";
import { FoodCategory } from "@/types/db";
import {
  X,
  HeartHandshake,
  CheckCircle2,
  Search,
  ShieldCheck,
  Package,
  Building2,
  ArrowRight,
  Sparkles,
  ExternalLink,
} from "lucide-react";

interface DonateModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function DonateModal({ isOpen, onClose }: DonateModalProps) {
  const router = useRouter();
  const { addListing, donors } = useDatabase();
  const [submittedId, setSubmittedId] = useState<string | null>(null);
  const [selectedDonorId, setSelectedDonorId] = useState<string>(donors[0]?.id || "DONOR-001");

  const emptyFormData = {
    title: "",
    category: "" as unknown as FoodCategory,
    servings: "",
    quantity: "",
    cookedTime: "",
    expiryWindow: "",
    pickupAddress: "",
    contactNumber: "",
    notes: "",
  };

  const [formData, setFormData] = useState(emptyFormData);

  // Auto-fill donor address and phone on initial load or donor change
  React.useEffect(() => {
    const current = donors.find((d) => d.id === selectedDonorId) || donors[0];
    if (current && !formData.pickupAddress) {
      setFormData((prev) => ({
        ...prev,
        pickupAddress: current.address,
        contactNumber: current.phone,
      }));
    }
  }, [donors, selectedDonorId]);

  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
  }, []);

  if (!isOpen || !mounted) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const donor = donors.find((d) => d.id === selectedDonorId) || donors[0] || {
      id: "DONOR-001",
      organization: "Community Food Donor",
      type: "Restaurant",
      city: "Bengaluru",
      address: "Main Street, Bengaluru",
      phone: "+91 98765 43210",
    };

    const created = addListing({
      donorId: donor.id,
      donorName: donor.organization,
      donorType: donor.type,
      title: formData.title.trim() || "Fresh Surplus Food Batch",
      category: formData.category,
      servings: Number(formData.servings) || 10,
      quantityWeight: formData.quantity.trim() || `${formData.servings} portions`,
      cookedTime: formData.cookedTime.trim() || "Prepared today",
      expiryWindow: formData.expiryWindow.trim(),
      dietary: ["Vegetarian"],
      temperature: formData.category === "Bakery & Pastries" ? "Ambient / Room Temp" : "Hot (>60°C)",
      pickupAddress: formData.pickupAddress.trim() || donor.address,
      city: donor.city,
      contactPhone: formData.contactNumber.trim() || donor.phone,
      specialInstructions: formData.notes.trim() || "Clean and packed for immediate redistribution.",
    });

    setSubmittedId(created.id);
  };

  const resetAndClose = () => {
    setSubmittedId(null);
    setFormData(emptyFormData);
    onClose();
  };

  return createPortal(
    <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm animate-in fade-in duration-200 overflow-y-auto">
      <div className="relative w-full max-w-lg bg-white rounded-3xl shadow-2xl border border-slate-100 overflow-hidden my-auto max-h-[92vh] flex flex-col">
        {/* Modal Header */}
        <div className="px-6 py-5 bg-[#FAFCFA] border-b border-slate-200/80 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-emerald-600 text-white flex items-center justify-center shadow-xs">
              <HeartHandshake className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-slate-900">Donate Surplus Food</h3>
              <p className="text-xs text-slate-500">Committed directly into DBMS Relational Catalog</p>
            </div>
          </div>
          <button
            onClick={resetAndClose}
            className="p-1.5 rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-200/60 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto">
          {submittedId ? (
            <div className="py-8 text-center space-y-4">
              <div className="w-16 h-16 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-600 flex items-center justify-center mx-auto shadow-inner">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <h4 className="text-2xl font-bold text-slate-900">Donation Listed Successfully!</h4>
              <p className="text-xs text-slate-600 max-w-sm mx-auto leading-relaxed">
                Your donation ticket <span className="font-mono font-bold text-emerald-600">#{submittedId}</span> has been written to the database. Nearest verified NGO shelters have been alerted.
              </p>

              <div className="p-4 rounded-2xl bg-emerald-50/70 border border-emerald-200 text-left text-xs space-y-1.5 max-w-xs mx-auto">
                <p><span className="font-bold text-slate-700">Food Item:</span> {formData.title || "Freshly Cooked Meals"}</p>
                <p><span className="font-bold text-slate-700">Category:</span> {formData.category}</p>
                <p><span className="font-bold text-slate-700">Servings:</span> {formData.servings} people</p>
                <p><span className="font-bold text-slate-700">Status:</span> <span className="text-emerald-700 font-bold">Available in Live Catalog</span></p>
              </div>

              <div className="pt-4 flex items-center justify-center gap-3">
                <button
                  onClick={resetAndClose}
                  className="px-5 py-2.5 rounded-xl border border-slate-200 text-slate-700 font-bold text-xs hover:bg-slate-50"
                >
                  Close & Done
                </button>
                <button
                  onClick={() => {
                    resetAndClose();
                    router.push("/dashboard/donor");
                  }}
                  className="px-5 py-2.5 rounded-xl bg-emerald-600 text-white font-bold text-xs shadow-md hover:bg-emerald-700 flex items-center gap-1.5"
                >
                  <span>Go to Donor Dashboard</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  Donating As (Restaurant / Hotel / Donor Profile) *
                </label>
                <select
                  value={selectedDonorId}
                  onChange={(e) => {
                    const chosenId = e.target.value;
                    setSelectedDonorId(chosenId);
                    const chosen = donors.find((d) => d.id === chosenId);
                    if (chosen) {
                      setFormData((prev) => ({
                        ...prev,
                        pickupAddress: chosen.address,
                        contactNumber: chosen.phone,
                      }));
                    }
                  }}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-semibold text-slate-800 bg-white focus:ring-2 focus:ring-emerald-500"
                >
                  {donors.map((d) => (
                    <option key={d.id} value={d.id}>
                      {d.organization} ({d.type} — {d.address}, {d.city})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  Food Item / Description *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g., 4 Trays Fresh Vegetable Biryani, Steamed Rice & Dal"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-emerald-500 font-medium"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Category *</label>
                  <select
                    required
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value as FoodCategory })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-medium focus:ring-2 focus:ring-emerald-500 bg-white"
                  >
                    <option value="" disabled>-- Select a food category --</option>
                    <option value="Cooked Meals">Cooked Meals (Buffet / Catered)</option>
                    <option value="Fresh Produce">Fresh Produce (Vegetables / Fruits)</option>
                    <option value="Bakery & Pastries">Bakery & Breads</option>
                    <option value="Packaged Groceries">Packaged / Dry Groceries</option>
                    <option value="Dairy & Eggs">Dairy & Eggs</option>
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">Estimated Portions / Servings *</label>
                  <input
                    type="number"
                    required
                    min={1}
                    placeholder="e.g. 50"
                    value={formData.servings}
                    onChange={(e) => setFormData({ ...formData, servings: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-medium focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Safe Expiry Window *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Safe till 9:00 PM (Within 4 hours)"
                    value={formData.expiryWindow}
                    onChange={(e) => setFormData({ ...formData, expiryWindow: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-medium focus:ring-2 focus:ring-emerald-500"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">Contact Phone *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. +91 98765 43210"
                    value={formData.contactNumber}
                    onChange={(e) => setFormData({ ...formData, contactNumber: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-medium focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Pickup Address *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. 15th Main, Jayanagar 4th Block, Bengaluru"
                  value={formData.pickupAddress}
                  onChange={(e) => setFormData({ ...formData, pickupAddress: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-medium focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full py-3 px-6 rounded-xl bg-emerald-600 text-white font-bold text-xs shadow-md hover:bg-emerald-700 transition-all cursor-pointer"
                >
                  Register Donation in DBMS
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>,
    document.body
  );
}

interface FindFoodModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function FindFoodModal({ isOpen, onClose }: FindFoodModalProps) {
  const router = useRouter();
  const { listings } = useDatabase();
  const [search, setSearch] = useState("");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!isOpen || !mounted) return null;

  const availableBatches = listings.filter(
    (l) =>
      l.status === "available" &&
      (l.title.toLowerCase().includes(search.toLowerCase()) ||
        l.donorName.toLowerCase().includes(search.toLowerCase()))
  );

  return createPortal(
    <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm animate-in fade-in duration-200 overflow-y-auto">
      <div className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl border border-slate-100 overflow-hidden my-auto max-h-[92vh] flex flex-col">
        {/* Modal Header */}
        <div className="px-6 py-5 bg-[#FAFCFA] border-b border-slate-200/80 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-emerald-600 text-white flex items-center justify-center shadow-xs">
              <Search className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-slate-900">Find Surplus Food Batches</h3>
              <p className="text-xs text-slate-500">Live feeds available for accredited community shelters</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-200/60 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto space-y-4">
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Search by food item or donor name..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-emerald-500 font-medium"
            />
          </div>

          <div className="space-y-3">
            {availableBatches.length === 0 ? (
              <p className="text-xs text-slate-500 text-center py-6">No matching available batches found.</p>
            ) : (
              availableBatches.slice(0, 3).map((batch) => (
                <div
                  key={batch.id}
                  className="p-4 rounded-2xl bg-[#FAFCFA] border border-slate-200 hover:border-emerald-300 transition-all flex items-center justify-between gap-4"
                >
                  <div>
                    <span className="font-mono text-[10px] text-slate-400 font-bold bg-slate-100 px-2 py-0.5 rounded">
                      {batch.id}
                    </span>
                    <h5 className="font-bold text-slate-900 text-xs mt-1">{batch.title}</h5>
                    <p className="text-[11px] text-slate-500">{batch.donorName} • {batch.servings} Servings</p>
                  </div>
                  <button
                    onClick={() => {
                      onClose();
                      router.push("/dashboard/ngo");
                    }}
                    className="px-3.5 py-1.5 rounded-xl bg-emerald-600 text-white font-bold text-xs hover:bg-emerald-700 shrink-0"
                  >
                    Claim as NGO
                  </button>
                </div>
              ))
            )}
          </div>

          <div className="pt-2 flex justify-center">
            <button
              onClick={() => {
                onClose();
                router.push("/dashboard/ngo");
              }}
              className="px-5 py-2.5 rounded-xl bg-slate-900 text-white text-xs font-bold hover:bg-slate-800 flex items-center gap-2"
            >
              <span>Explore All in Community Food Relief</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}

interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function LoginModal({ isOpen, onClose }: LoginModalProps) {
  const router = useRouter();
  const { login } = useDatabase();
  const [role, setRole] = useState<"ngo" | "admin">("ngo");
  const [username, setUsername] = useState("ngo");
  const [password, setPassword] = useState("ngo");
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!isOpen || !mounted) return null;

  const handleRoleSelect = (selectedRole: "ngo" | "admin") => {
    setRole(selectedRole);
    if (selectedRole === "ngo") {
      setUsername("ngo");
      setPassword("ngo");
    } else {
      setUsername("admin");
      setPassword("admin");
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsLoading(true);

    const res = await login(username, password);
    setIsLoading(false);
    if (res.success && res.user) {
      setSuccessMsg(`Authenticated as ${res.user.role === "admin" ? "ADMIN" : "RELIEF PARTNER"}!`);
      setTimeout(() => {
        setSuccessMsg(null);
        onClose();
        if (res.user?.role === "admin") router.push("/dashboard/admin");
        else router.push("/dashboard/ngo");
      }, 700);
    } else {
      setError(res.error || "Invalid credentials. Only verified NGOs and Admins can sign in.");
    }
  };

  return createPortal(
    <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm animate-in fade-in duration-200 overflow-y-auto">
      <div className="relative w-full max-w-md bg-white rounded-3xl shadow-2xl border border-slate-100 overflow-hidden my-auto max-h-[92vh] flex flex-col">
        {/* Modal Header */}
        <div className="px-6 py-5 bg-[#FAFCFA] border-b border-slate-200/80 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-emerald-600 text-white flex items-center justify-center">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-900">Partner & Relief Login</h3>
              <p className="text-[11px] text-slate-500">Authorized Shelters, NGOs & Admins only</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-200/60 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto">
          {successMsg ? (
            <div className="py-6 text-center space-y-3">
              <div className="w-12 h-12 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-600 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h4 className="text-lg font-bold text-slate-900">Verified</h4>
              <p className="text-xs text-slate-500">{successMsg}</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {error && (
                <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs font-semibold">
                  {error}
                </div>
              )}

              {/* Role Selection Tabs */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-2">Login As</label>
                <div className="grid grid-cols-2 gap-2 p-1 rounded-xl bg-slate-100 text-xs font-semibold">
                  <button
                    type="button"
                    onClick={() => handleRoleSelect("ngo")}
                    className={`py-2 rounded-lg transition-all ${
                      role === "ngo"
                        ? "bg-white text-blue-800 shadow-xs font-bold"
                        : "text-slate-500 hover:text-slate-800"
                    }`}
                  >
                    Community Relief / NGO
                  </button>
                  <button
                    type="button"
                    onClick={() => handleRoleSelect("admin")}
                    className={`py-2 rounded-lg transition-all ${
                      role === "admin"
                        ? "bg-white text-purple-800 shadow-xs font-bold"
                        : "text-slate-500 hover:text-slate-800"
                    }`}
                  >
                    DBMS Admin
                  </button>
                </div>
              </div>

              <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200 text-[11px] text-slate-600 flex items-center justify-between">
                <span>
                  Demo Credentials: <strong className="text-slate-800">{role}</strong> / <strong className="text-slate-800">{role}</strong>
                </span>
                <span className="text-[10px] bg-emerald-100 text-emerald-800 font-bold px-2 py-0.5 rounded-full">
                  Auto-filled
                </span>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Username</label>
                <input
                  type="text"
                  required
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="e.g. ngo or admin"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-medium focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Password</label>
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-medium focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full py-3 px-6 rounded-xl bg-emerald-600 text-white font-bold text-xs shadow-md hover:bg-emerald-700 transition-all cursor-pointer disabled:opacity-50"
                >
                  {isLoading ? "Verifying..." : "Access Portal"}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>,
    document.body
  );
}
