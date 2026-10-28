"use client";

import React, { useState } from "react";
import { CloseIcon, HeartHandIcon, CheckCircleIcon, SearchIcon, ShieldCheckIcon, PackageIcon } from "./Icons";

interface DonateModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function DonateModal({ isOpen, onClose }: DonateModalProps) {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    title: "",
    category: "Cooked Meals (Buffet / Catered)",
    quantity: "",
    servings: "",
    cookedTime: "",
    pickupAddress: "",
    contactNumber: "",
    notes: "",
  });

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const resetAndClose = () => {
    setSubmitted(false);
    setFormData({
      title: "",
      category: "Cooked Meals (Buffet / Catered)",
      quantity: "",
      servings: "",
      cookedTime: "",
      pickupAddress: "",
      contactNumber: "",
      notes: "",
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-zinc-950/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-lg bg-white rounded-3xl shadow-2xl border border-zinc-100 overflow-hidden max-h-[90vh] flex flex-col">
        
        {/* Modal Header */}
        <div className="px-6 py-5 bg-[#FAFCFA] border-b border-zinc-200/80 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-[#059669] text-white flex items-center justify-center shadow-sm">
              <HeartHandIcon className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-zinc-900">Donate Surplus Food</h3>
              <p className="text-xs text-zinc-500">Every batch provides direct hunger relief</p>
            </div>
          </div>
          <button
            onClick={resetAndClose}
            className="p-1.5 rounded-full text-zinc-400 hover:text-zinc-700 hover:bg-zinc-200/60 transition-colors"
          >
            <CloseIcon className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto">
          {submitted ? (
            <div className="py-8 text-center space-y-4">
              <div className="w-16 h-16 rounded-full bg-[#ECFDF5] border border-[#A7F3D0] text-[#059669] flex items-center justify-center mx-auto shadow-inner">
                <CheckCircleIcon className="w-10 h-10" />
              </div>
              <h4 className="text-2xl font-bold text-zinc-900">Donation Listed Successfully!</h4>
              <p className="text-xs text-zinc-600 max-w-sm mx-auto leading-relaxed">
                Your donation ticket <span className="font-mono font-bold text-[#059669]">#NB-FOOD-{Math.floor(1000 + Math.random() * 9000)}</span> has been registered in the database. Nearest verified NGO shelters have been alerted for pickup.
              </p>

              <div className="p-4 rounded-2xl bg-[#F0FDF4] border border-[#A7F3D0]/60 text-left text-xs space-y-1.5 max-w-xs mx-auto">
                <p><span className="font-bold text-zinc-700">Food Item:</span> {formData.title || "Freshly Cooked Meals"}</p>
                <p><span className="font-bold text-zinc-700">Category:</span> {formData.category}</p>
                <p><span className="font-bold text-zinc-700">Servings:</span> {formData.servings || "30"} people</p>
                <p><span className="font-bold text-zinc-700">Status:</span> <span className="text-[#059669] font-semibold">Awaiting Courier Dispatch</span></p>
              </div>

              <div className="pt-4">
                <button
                  onClick={resetAndClose}
                  className="px-6 py-2.5 rounded-xl bg-[#059669] text-white font-bold text-sm shadow hover:bg-[#047857] transition-all"
                >
                  Close & Done
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-zinc-700 mb-1">
                  Food Item / Description *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g., 4 Trays Fresh Vegetable Biryani, Steamed Rice & Dal"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-zinc-200 text-sm focus:outline-none focus:border-[#059669] focus:ring-2 focus:ring-[#10B981]/25"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-zinc-700 mb-1">
                    Category *
                  </label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-zinc-200 text-sm focus:outline-none focus:border-[#059669] focus:ring-2 focus:ring-[#10B981]/25 bg-white"
                  >
                    <option value="Cooked Meals (Buffet / Catered)">Cooked Meals (Buffet / Catered)</option>
                    <option value="Raw Fresh Produce (Vegetables / Fruits)">Raw Fresh Produce</option>
                    <option value="Bakery & Bread Goods">Bakery & Breads</option>
                    <option value="Packaged / Canned Dry Goods">Packaged / Dry Groceries</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-zinc-700 mb-1">
                    Approx. Servings (People) *
                  </label>
                  <input
                    type="number"
                    required
                    min="1"
                    placeholder="e.g., 25"
                    value={formData.servings}
                    onChange={(e) => setFormData({ ...formData, servings: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-zinc-200 text-sm focus:outline-none focus:border-[#059669] focus:ring-2 focus:ring-[#10B981]/25"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-zinc-700 mb-1">
                    Preparation / Cook Time *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g., Today at 1:30 PM"
                    value={formData.cookedTime}
                    onChange={(e) => setFormData({ ...formData, cookedTime: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-zinc-200 text-sm focus:outline-none focus:border-[#059669] focus:ring-2 focus:ring-[#10B981]/25"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-zinc-700 mb-1">
                    Contact Phone *
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="e.g., +1 555-0192"
                    value={formData.contactNumber}
                    onChange={(e) => setFormData({ ...formData, contactNumber: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-zinc-200 text-sm focus:outline-none focus:border-[#059669] focus:ring-2 focus:ring-[#10B981]/25"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-zinc-700 mb-1">
                  Pickup Location & Address *
                </label>
                <input
                  type="text"
                  required
                  placeholder="Street address, kitchen gate, restaurant name..."
                  value={formData.pickupAddress}
                  onChange={(e) => setFormData({ ...formData, pickupAddress: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-zinc-200 text-sm focus:outline-none focus:border-[#059669] focus:ring-2 focus:ring-[#10B981]/25"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-zinc-700 mb-1">
                  Special Handling / Packaging Notes
                </label>
                <textarea
                  rows={2}
                  placeholder="e.g., Packed in sealed food-grade containers, vegetarian, contains nuts"
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  className="w-full px-3.5 py-2 rounded-xl border border-zinc-200 text-sm focus:outline-none focus:border-[#059669] focus:ring-2 focus:ring-[#10B981]/25"
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full py-3 px-6 rounded-xl bg-[#059669] text-white font-bold text-sm shadow-md shadow-[#059669]/25 hover:bg-[#047857] hover:shadow-lg transition-all"
                >
                  Submit Food Donation
                </button>
              </div>
            </form>
          )}
        </div>

      </div>
    </div>
  );
}

interface FindFoodModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function FindFoodModal({ isOpen, onClose }: FindFoodModalProps) {
  const [selectedCity, setSelectedCity] = useState("Downtown District");

  if (!isOpen) return null;

  const mockAvailableBatches = [
    {
      title: "Fresh Vegetarian Lunch Bowls (45 Servings)",
      donor: "Green Leaf Cafe & Deli",
      distance: "1.2 km away",
      readyTime: "Available now until 4:00 PM",
      status: "Ready for Pickup",
    },
    {
      title: "Assorted Bagels & Whole Grain Breads (30 Loaves)",
      donor: "Sunrise Artisan Bakery",
      distance: "2.4 km away",
      readyTime: "Available for evening collection",
      status: "Sealed & Inspected",
    },
    {
      title: "Steamed Basmati Rice & Lentil Curry (60 Servings)",
      donor: "Community Banquet Center",
      distance: "3.5 km away",
      readyTime: "Prepared at 1:00 PM, heated containers",
      status: "Matched to Dispatch",
    },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-zinc-950/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-xl bg-white rounded-3xl shadow-2xl border border-zinc-100 overflow-hidden max-h-[90vh] flex flex-col">
        
        {/* Modal Header */}
        <div className="px-6 py-5 bg-[#FAFCFA] border-b border-zinc-200/80 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-[#064E3B] text-white flex items-center justify-center">
              <SearchIcon className="w-5 h-5 text-[#10B981]" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-zinc-900">Find Available Surplus Food</h3>
              <p className="text-xs text-zinc-500">Live community redistribution feed</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full text-zinc-400 hover:text-zinc-700 hover:bg-zinc-200/60 transition-colors"
          >
            <CloseIcon className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto space-y-4">
          <div className="flex items-center gap-3">
            <label className="text-xs font-bold text-zinc-700 whitespace-nowrap">Filter Zone:</label>
            <select
              value={selectedCity}
              onChange={(e) => setSelectedCity(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-zinc-200 text-xs font-medium focus:outline-none focus:border-[#059669] focus:ring-2 focus:ring-[#10B981]/25 bg-white"
            >
              <option value="Downtown District">Downtown District (Within 3km)</option>
              <option value="North Campus / University Hub">North Campus / University Hub</option>
              <option value="West Suburban Metro">West Suburban Metro</option>
            </select>
          </div>

          <div className="space-y-3 pt-2">
            {mockAvailableBatches.map((batch, i) => (
              <div key={i} className="p-4 rounded-2xl bg-[#F0FDF4] border border-[#A7F3D0]/60 hover:border-[#10B981] transition-all">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h4 className="text-sm font-bold text-zinc-900">{batch.title}</h4>
                    <p className="text-xs text-zinc-600 mt-0.5">Donor: {batch.donor} • <span className="font-semibold text-[#059669]">{batch.distance}</span></p>
                    <p className="text-[11px] text-zinc-500 mt-1">{batch.readyTime}</p>
                  </div>
                  <span className="shrink-0 text-[11px] font-bold px-2 py-0.5 rounded-full bg-[#ECFDF5] border border-[#A7F3D0] text-[#065F46]">
                    {batch.status}
                  </span>
                </div>
                <div className="mt-3 pt-2 border-t border-[#A7F3D0]/40 flex items-center justify-between">
                  <span className="text-[11px] text-zinc-500">Verified by Food Safety Protocol</span>
                  <button
                    onClick={() => alert(`Request submitted for: ${batch.title}. A volunteer courier will be coordinated.`)}
                    className="px-3 py-1 rounded-lg bg-[#059669] text-white text-xs font-bold hover:bg-[#047857] transition-all"
                  >
                    Claim for Shelter
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="p-4 rounded-2xl bg-zinc-50 border border-zinc-200 text-center">
            <p className="text-xs text-zinc-600">
              Need ongoing weekly deliveries for your shelter or community pantry?
            </p>
            <a
              href="#contact"
              onClick={onClose}
              className="inline-block mt-2 text-xs font-bold text-[#059669] hover:underline"
            >
              Register your organization as an accredited recipient →
            </a>
          </div>
        </div>

      </div>
    </div>
  );
}

interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function LoginModal({ isOpen, onClose }: LoginModalProps) {
  const [role, setRole] = useState<"donor" | "ngo" | "admin">("donor");
  const [loggedIn, setLoggedIn] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoggedIn(true);
    setTimeout(() => {
      setLoggedIn(false);
      onClose();
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-zinc-950/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-md bg-white rounded-3xl shadow-2xl border border-zinc-100 overflow-hidden">
        
        {/* Modal Header */}
        <div className="px-6 py-5 bg-[#FAFCFA] border-b border-zinc-200/80 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-[#059669] text-white flex items-center justify-center">
              <ShieldCheckIcon className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-zinc-900">Sign In to NourishBridge</h3>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-full text-zinc-400 hover:text-zinc-700 hover:bg-zinc-200/60 transition-colors"
          >
            <CloseIcon className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6">
          {loggedIn ? (
            <div className="py-6 text-center space-y-3">
              <div className="w-12 h-12 rounded-full bg-[#ECFDF5] border border-[#A7F3D0] text-[#059669] flex items-center justify-center mx-auto">
                <CheckCircleIcon className="w-8 h-8" />
              </div>
              <h4 className="text-lg font-bold text-zinc-900">Authentication Verified</h4>
              <p className="text-xs text-zinc-500">Welcome back to your {role.toUpperCase()} dashboard.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Role Selection Tabs */}
              <div>
                <label className="block text-xs font-bold text-zinc-700 mb-2">Account Role</label>
                <div className="grid grid-cols-3 gap-2 p-1 rounded-xl bg-zinc-100 text-xs font-semibold">
                  <button
                    type="button"
                    onClick={() => setRole("donor")}
                    className={`py-2 rounded-lg transition-all ${
                      role === "donor"
                        ? "bg-white text-[#064E3B] shadow-sm font-bold"
                        : "text-zinc-500 hover:text-zinc-800"
                    }`}
                  >
                    Food Donor
                  </button>
                  <button
                    type="button"
                    onClick={() => setRole("ngo")}
                    className={`py-2 rounded-lg transition-all ${
                      role === "ngo"
                        ? "bg-white text-[#064E3B] shadow-sm font-bold"
                        : "text-zinc-500 hover:text-zinc-800"
                    }`}
                  >
                    NGO Shelter
                  </button>
                  <button
                    type="button"
                    onClick={() => setRole("admin")}
                    className={`py-2 rounded-lg transition-all ${
                      role === "admin"
                        ? "bg-white text-[#064E3B] shadow-sm font-bold"
                        : "text-zinc-500 hover:text-zinc-800"
                    }`}
                  >
                    Admin / Lab
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-zinc-700 mb-1">Email or Username</label>
                <input
                  type="email"
                  required
                  placeholder="name@organization.com"
                  defaultValue="donor@nourishbridge.org"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-zinc-200 text-sm focus:outline-none focus:border-[#059669] focus:ring-2 focus:ring-[#10B981]/25"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-zinc-700 mb-1">Password</label>
                <input
                  type="password"
                  required
                  defaultValue="••••••••"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-zinc-200 text-sm focus:outline-none focus:border-[#059669] focus:ring-2 focus:ring-[#10B981]/25"
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full py-3 px-6 rounded-xl bg-[#059669] text-white font-bold text-sm shadow hover:bg-[#047857] transition-all"
                >
                  Sign In
                </button>
              </div>

              <p className="text-center text-[11px] text-zinc-500">
                DBMS Project Demo Mode: Any credentials will log in to preview role views.
              </p>
            </form>
          )}
        </div>

      </div>
    </div>
  );
}
