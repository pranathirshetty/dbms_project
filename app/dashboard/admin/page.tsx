"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { useDatabase } from "@/context/DatabaseContext";
import { NGOProfile } from "@/types/db";
import {
  Database,
  Terminal,
  ShieldCheck,
  Activity,
  Layers,
  Play,
  RotateCcw,
  Copy,
  Check,
  Filter,
  Table,
  Clock,
  Sparkles,
  Truck,
  Building2,
  UserCheck,
  CheckCircle2,
  X,
  Star,
  MapPin,
  Phone,
  Mail,
  ShieldAlert,
  PlusCircle,
} from "lucide-react";

export default function AdminDashboardPage() {
  const router = useRouter();
  const {
    currentUser,
    shelters,
    drivers,
    reviews,
    categories,
    userAccounts,
    auditLogs,
    metrics,
    createUserAccount,
    deleteUserAccount,
    executeSql,
    resetDatabase,
    updateNgoVerification,
    refreshData,
  } = useDatabase();

  // New Shelter Application State
  const [isNewShelterModalOpen, setIsNewShelterModalOpen] = useState(false);
  const [newShelterName, setNewShelterName] = useState("");
  const [newShelterReg, setNewShelterReg] = useState("");
  const [newShelterType, setNewShelterType] = useState("Community Kitchen");
  const [newShelterCapacity, setNewShelterCapacity] = useState("150");
  const [newShelterDemand, setNewShelterDemand] = useState("120");
  const [newShelterContact, setNewShelterContact] = useState("");
  const [newShelterPhone, setNewShelterPhone] = useState("");
  const [newShelterAddress, setNewShelterAddress] = useState("");
  const [isSubmittingShelter, setIsSubmittingShelter] = useState(false);

  // Strict route protection: Admin page ONLY accessible to Admin role
  useEffect(() => {
    if (currentUser && currentUser.role !== "admin") {
      router.push(currentUser.role === "ngo" ? "/dashboard/ngo" : "/");
    }
  }, [currentUser, router]);

  const [activeTab, setActiveTab] = useState<
    "verifications" | "users" | "drivers" | "reviews" | "sql_logs" | "sql_console" | "schema"
  >("verifications");

  // New User Form State
  const [newUsername, setNewUsername] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [newUserRole, setNewUserRole] = useState("ngo");
  const [newUserEmail, setNewUserEmail] = useState("");
  const [userActionMsg, setUserActionMsg] = useState<string | null>(null);
  const [copiedLogId, setCopiedLogId] = useState<string | null>(null);
  const [actionFilter, setActionFilter] = useState<string>("ALL");
  const [adminToast, setAdminToast] = useState<string | null>(null);

  // SQL Console state
  const [sqlInput, setSqlInput] = useState("SELECT * FROM food_listings WHERE status = 'available';");
  const [queryResult, setQueryResult] = useState<{
    success: boolean;
    columns: string[];
    rows: any[];
    executionTimeMs: number;
    rowsAffected: number;
    message?: string;
  } | null>(null);

  const pendingShelters = shelters.filter(
    (s) => s.verificationStatus === "pending" || (!s.verified && s.verificationStatus !== "rejected")
  );

  const verifiedShelters = shelters.filter(
    (s) => s.verificationStatus === "verified" || (s.verified && s.verificationStatus !== "rejected")
  );

  const handleApprove = (shelter: NGOProfile) => {
    updateNgoVerification(shelter.id, "verified");
    setAdminToast(`Approved NGO shelter "${shelter.name}" (${shelter.id})! SQL UPDATE recorded.`);
    setTimeout(() => setAdminToast(null), 5000);
  };

  const handleReject = (shelter: NGOProfile) => {
    updateNgoVerification(shelter.id, "rejected");
    setAdminToast(`Application for "${shelter.name}" (${shelter.id}) was rejected. SQL UPDATE recorded.`);
    setTimeout(() => setAdminToast(null), 5000);
  };

  const handleCreateShelter = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newShelterName.trim() || !newShelterReg.trim() || !newShelterContact.trim() || !newShelterPhone.trim()) {
      alert("Please fill in Organization Name, Registration Number, Contact Person, and Phone.");
      return;
    }
    setIsSubmittingShelter(true);
    try {
      const res = await fetch("/api/shelters", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: newShelterName.trim(),
          registrationNumber: newShelterReg.trim(),
          shelterType: newShelterType,
          capacity: Number(newShelterCapacity) || 100,
          dailyDemandMeals: Number(newShelterDemand) || 80,
          contactPerson: newShelterContact.trim(),
          phone: newShelterPhone.trim(),
          address: newShelterAddress.trim() || "Bengaluru Area",
          city: "Bengaluru",
        }),
      });
      const data = await res.json();
      if (data.success) {
        setAdminToast(`New shelter application "${newShelterName}" registered! SQL INSERT recorded in ngo_shelters & audit_logs.`);
        setTimeout(() => setAdminToast(null), 6000);
        setIsNewShelterModalOpen(false);
        setNewShelterName("");
        setNewShelterReg("");
        setNewShelterContact("");
        setNewShelterPhone("");
        setNewShelterAddress("");
        await refreshData();
      } else {
        alert(data.error || "Failed to register shelter");
      }
    } catch (err: any) {
      console.error("Shelter registration error:", err);
      alert(err.message || "Failed to register shelter");
    } finally {
      setIsSubmittingShelter(false);
    }
  };

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedLogId(id);
    setTimeout(() => setCopiedLogId(null), 2000);
  };

  const handleRunSql = async (e?: React.FormEvent) => {
    e?.preventDefault();
    const res = await executeSql(sqlInput);
    setQueryResult(res);
  };

  const filteredAuditLogs = auditLogs.filter((log) => {
    if (actionFilter === "ALL") return true;
    return log.action === actionFilter;
  });

  return (
    <div className="min-h-screen bg-[#FAFCFA] flex flex-col font-sans">
      <Navbar />

      {/* Floating Notification Toast */}
      {adminToast && (
        <div className="fixed top-24 right-6 z-50 bg-slate-900 text-white px-5 py-3.5 rounded-2xl shadow-2xl border border-slate-700 flex items-center gap-3 animate-fade-in text-xs">
          <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
          <span className="font-medium">{adminToast}</span>
          <button onClick={() => setAdminToast(null)} className="text-slate-400 hover:text-white ml-2">
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-10">
        {/* Top Hero Section matching rest of the website */}
        <div className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200/80 shadow-xs mb-8 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />
          <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="flex items-start gap-4 sm:gap-5">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-emerald-600 to-teal-700 flex items-center justify-center text-white shrink-0 shadow-md shadow-emerald-600/20">
                <Database className="w-7 h-7 text-emerald-100" />
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-2">
                  <span className="text-[11px] font-extrabold uppercase tracking-wider text-emerald-800 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200/80">
                    DBMS Oversight & Administration
                  </span>
                  <span className="text-xs font-semibold text-slate-500 bg-slate-100 px-2.5 py-0.5 rounded-full">
                    MySQL 8.0 Live
                  </span>
                </div>
                <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                  System Administration Console
                </h1>
                <p className="text-xs sm:text-sm text-slate-600 mt-1 max-w-2xl leading-relaxed">
                  Manage NGO verifications, track volunteer fleets, monitor SQL transaction audit trails, and execute direct DBMS queries.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 self-start lg:self-center">
              <button
                onClick={() => {
                  if (confirm("Reset DBMS tables and partner records to initial seed dataset?")) {
                    resetDatabase();
                  }
                }}
                className="px-4 py-2.5 rounded-xl bg-white hover:bg-slate-50 text-slate-700 text-xs font-bold transition-all flex items-center gap-2 border border-slate-200 shadow-xs hover:border-slate-300"
              >
                <RotateCcw className="w-3.5 h-3.5 text-slate-500" />
                <span>Reset Database</span>
              </button>
            </div>
          </div>

          {/* Quick Metrics Cards */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-8 pt-8 border-t border-slate-100">
            <div className="bg-slate-50/80 rounded-2xl p-4 border border-slate-100">
              <div className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">Pending Shelters</div>
              <div className="text-2xl font-black text-amber-600 mt-1">{pendingShelters.length}</div>
              <div className="text-[11px] text-slate-400 mt-0.5">Awaiting verification</div>
            </div>
            <div className="bg-slate-50/80 rounded-2xl p-4 border border-slate-100">
              <div className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">Active Partners</div>
              <div className="text-2xl font-black text-emerald-700 mt-1">{verifiedShelters.length}</div>
              <div className="text-[11px] text-slate-400 mt-0.5">Verified shelters & NGOs</div>
            </div>
            <div className="bg-slate-50/80 rounded-2xl p-4 border border-slate-100">
              <div className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">Volunteer Drivers</div>
              <div className="text-2xl font-black text-slate-900 mt-1">{drivers.length}</div>
              <div className="text-[11px] text-slate-400 mt-0.5">Active delivery fleet</div>
            </div>
            <div className="bg-slate-50/80 rounded-2xl p-4 border border-slate-100">
              <div className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">Audit Logs</div>
              <div className="text-2xl font-black text-slate-900 mt-1">{auditLogs.length}</div>
              <div className="text-[11px] text-slate-400 mt-0.5">Recorded SQL actions</div>
            </div>
          </div>
        </div>

        {/* Tab Switcher Styled to match Donor / Shelter Portals */}
        <div className="flex items-center gap-1.5 p-1.5 bg-slate-200/60 rounded-2xl border border-slate-200 mb-8 overflow-x-auto text-xs font-bold scrollbar-none">
          <button
            onClick={() => setActiveTab("verifications")}
            className={`px-4 py-2.5 rounded-xl transition-all flex items-center gap-2 shrink-0 ${
              activeTab === "verifications"
                ? "bg-white text-emerald-800 shadow-xs border border-emerald-200/80"
                : "text-slate-600 hover:text-slate-900 hover:bg-white/60"
            }`}
          >
            <UserCheck className="w-4 h-4 text-emerald-600" />
            <span>Shelter Verifications ({pendingShelters.length})</span>
          </button>

          <button
            onClick={() => setActiveTab("users")}
            className={`px-4 py-2.5 rounded-xl transition-all flex items-center gap-2 shrink-0 ${
              activeTab === "users"
                ? "bg-white text-emerald-800 shadow-xs border border-emerald-200/80"
                : "text-slate-600 hover:text-slate-900 hover:bg-white/60"
            }`}
          >
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <span>User Accounts & Roles ({userAccounts.length})</span>
          </button>

          <button
            onClick={() => setActiveTab("drivers")}
            className={`px-4 py-2.5 rounded-xl transition-all flex items-center gap-2 shrink-0 ${
              activeTab === "drivers"
                ? "bg-white text-emerald-800 shadow-xs border border-emerald-200/80"
                : "text-slate-600 hover:text-slate-900 hover:bg-white/60"
            }`}
          >
            <Truck className="w-4 h-4 text-indigo-600" />
            <span>Fleet Logistics ({drivers.length})</span>
          </button>

          <button
            onClick={() => setActiveTab("reviews")}
            className={`px-4 py-2.5 rounded-xl transition-all flex items-center gap-2 shrink-0 ${
              activeTab === "reviews"
                ? "bg-white text-emerald-800 shadow-xs border border-emerald-200/80"
                : "text-slate-600 hover:text-slate-900 hover:bg-white/60"
            }`}
          >
            <Star className="w-4 h-4 text-amber-500" />
            <span>Quality Reviews ({reviews.length})</span>
          </button>

          <button
            onClick={() => setActiveTab("sql_logs")}
            className={`px-4 py-2.5 rounded-xl transition-all flex items-center gap-2 shrink-0 ${
              activeTab === "sql_logs"
                ? "bg-white text-emerald-800 shadow-xs border border-emerald-200/80"
                : "text-slate-600 hover:text-slate-900 hover:bg-white/60"
            }`}
          >
            <Clock className="w-4 h-4 text-purple-600" />
            <span>SQL Audit Logs ({auditLogs.length})</span>
          </button>

          <button
            onClick={() => setActiveTab("sql_console")}
            className={`px-4 py-2.5 rounded-xl transition-all flex items-center gap-2 shrink-0 ${
              activeTab === "sql_console"
                ? "bg-white text-emerald-800 shadow-xs border border-emerald-200/80"
                : "text-slate-600 hover:text-slate-900 hover:bg-white/60"
            }`}
          >
            <Terminal className="w-4 h-4 text-emerald-600" />
            <span>SQL Query Runner</span>
          </button>

          <button
            onClick={() => setActiveTab("schema")}
            className={`px-4 py-2.5 rounded-xl transition-all flex items-center gap-2 shrink-0 ${
              activeTab === "schema"
                ? "bg-white text-emerald-800 shadow-xs border border-emerald-200/80"
                : "text-slate-600 hover:text-slate-900 hover:bg-white/60"
            }`}
          >
            <Layers className="w-4 h-4 text-blue-600" />
            <span>Schema Reference</span>
          </button>
        </div>

        {/* TAB 1: PARTNER VERIFICATIONS */}
        {activeTab === "verifications" && (
          <div className="space-y-6">
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-xs">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                <div>
                  <h3 className="font-extrabold text-slate-900 text-lg flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-500 animate-pulse" />
                    Pending Partner Shelter Applications ({pendingShelters.length})
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Review and verify NGO legal credentials before authorizing surplus food reservations.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setIsNewShelterModalOpen(true)}
                  className="inline-flex items-center gap-2 px-4 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-xl transition shadow-xs self-start sm:self-center"
                >
                  <PlusCircle className="w-4 h-4" />
                  <span>Register New Shelter Application</span>
                </button>
              </div>

              {pendingShelters.length === 0 ? (
                <div className="text-center py-12 bg-slate-50 rounded-2xl border border-dashed border-slate-200">
                  <CheckCircle2 className="w-10 h-10 text-emerald-500 mx-auto mb-2" />
                  <p className="text-xs font-bold text-slate-700">No pending verification requests</p>
                  <p className="text-[11px] text-slate-400 mt-0.5">All registered NGO shelters have been reviewed and approved.</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {pendingShelters.map((shelter) => (
                    <div
                      key={shelter.id}
                      className="p-5 rounded-2xl border border-amber-200 bg-amber-50/40 hover:bg-amber-50/80 transition-all flex flex-col justify-between"
                    >
                      <div>
                        <div className="flex items-start justify-between gap-3 mb-3">
                          <div>
                            <span className="text-[10px] font-mono font-bold text-amber-800 bg-amber-100 px-2 py-0.5 rounded-md">
                              {shelter.id}
                            </span>
                            <h4 className="font-bold text-slate-900 text-sm mt-1">{shelter.name}</h4>
                          </div>
                          <span className="text-[11px] font-bold text-amber-700 bg-amber-100 px-2.5 py-0.5 rounded-full border border-amber-200">
                            Pending Review
                          </span>
                        </div>

                        <div className="space-y-1.5 text-xs text-slate-600 mb-4 bg-white/80 p-3 rounded-xl border border-amber-100">
                          <p><strong className="text-slate-800">Reg #:</strong> {shelter.registrationNumber}</p>
                          <p><strong className="text-slate-800">Type:</strong> {shelter.shelterType} • <strong className="text-slate-800">Capacity:</strong> {shelter.capacity} people</p>
                          <p><strong className="text-slate-800">Demand:</strong> {shelter.dailyDemandMeals} meals/day</p>
                          <p><strong className="text-slate-800">Contact:</strong> {shelter.contactPerson} ({shelter.phone})</p>
                          <p><strong className="text-slate-800">Address:</strong> {shelter.address}, {shelter.city}</p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 pt-3 border-t border-amber-200/60">
                        <button
                          onClick={() => handleApprove(shelter)}
                          className="flex-1 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs transition-colors flex items-center justify-center gap-1.5 shadow-xs"
                        >
                          <Check className="w-3.5 h-3.5" />
                          <span>Approve & Verify</span>
                        </button>
                        <button
                          onClick={() => handleReject(shelter)}
                          className="px-4 py-2.5 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 font-bold text-xs transition-colors flex items-center justify-center gap-1 border border-rose-200"
                        >
                          <X className="w-3.5 h-3.5" />
                          <span>Reject</span>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Verified Shelters Table */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-xs">
              <h3 className="font-extrabold text-slate-900 text-base mb-4 flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-emerald-600" />
                Active Verified Partners ({verifiedShelters.length})
              </h3>
              <div className="overflow-x-auto border border-slate-100 rounded-2xl">
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-50 text-slate-500 font-bold uppercase tracking-wider text-[10px]">
                    <tr className="border-b border-slate-200">
                      <th className="py-3 px-4">Shelter ID</th>
                      <th className="py-3 px-4">Organization Name</th>
                      <th className="py-3 px-4">Type</th>
                      <th className="py-3 px-4">Capacity</th>
                      <th className="py-3 px-4">Daily Meals</th>
                      <th className="py-3 px-4">Total Received</th>
                      <th className="py-3 px-4">Contact</th>
                      <th className="py-3 px-4">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {verifiedShelters.map((s) => (
                      <tr key={s.id} className="hover:bg-slate-50/70 transition-colors">
                        <td className="py-3 px-4 font-mono font-bold text-emerald-800">{s.id}</td>
                        <td className="py-3 px-4 font-bold text-slate-800">{s.name}</td>
                        <td className="py-3 px-4 text-slate-600">{s.shelterType}</td>
                        <td className="py-3 px-4 text-slate-600">{s.capacity}</td>
                        <td className="py-3 px-4 text-slate-600">{s.dailyDemandMeals}</td>
                        <td className="py-3 px-4 font-bold text-emerald-700">{s.totalMealsReceived}</td>
                        <td className="py-3 px-4 text-slate-600">{s.contactPerson} ({s.phone})</td>
                        <td className="py-3 px-4">
                          <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 font-bold text-[10px]">
                            VERIFIED
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* TAB: USER ACCOUNTS & ROLES (Admin Management) */}
        {activeTab === "users" && (
          <div className="space-y-6">
            {/* Create New User Card */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-xs">
              <h3 className="font-extrabold text-slate-900 text-lg mb-1 flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-emerald-600" />
                Create New Role-Based Account
              </h3>
              <p className="text-xs text-slate-500 mb-6">
                Directly provisions credentials in MySQL table <code className="font-mono text-emerald-700">user_accounts</code>.
              </p>

              {userActionMsg && (
                <div className="p-3 mb-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold">
                  {userActionMsg}
                </div>
              )}

              <form
                onSubmit={async (e) => {
                  e.preventDefault();
                  if (!newUsername || !newPassword) return;
                  const res = await createUserAccount({
                    username: newUsername,
                    password: newPassword,
                    role: newUserRole,
                    email: newUserEmail || `${newUsername}@nourishbridge.org`,
                  });
                  if (res.success) {
                    setUserActionMsg(`User "${newUsername}" created with role "${newUserRole}"!`);
                    setNewUsername("");
                    setNewPassword("");
                    setNewUserEmail("");
                    setTimeout(() => setUserActionMsg(null), 4000);
                  } else {
                    setUserActionMsg(`Error: ${res.error}`);
                  }
                }}
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 items-end"
              >
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Username</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. shelter_lead"
                    value={newUsername}
                    onChange={(e) => setNewUsername(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-medium focus:ring-2 focus:ring-emerald-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Password</label>
                  <input
                    type="password"
                    required
                    placeholder="••••••••"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-medium focus:ring-2 focus:ring-emerald-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Role</label>
                  <select
                    value={newUserRole}
                    onChange={(e) => setNewUserRole(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-bold focus:ring-2 focus:ring-emerald-500 bg-white"
                  >
                    <option value="ngo">Shelter / NGO (Claims Food)</option>
                    <option value="donor">Food Donor (Lists Food)</option>
                    <option value="admin">DBMS Administrator</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Email (Optional)</label>
                  <input
                    type="email"
                    placeholder="contact@shelter.org"
                    value={newUserEmail}
                    onChange={(e) => setNewUserEmail(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-medium focus:ring-2 focus:ring-emerald-500"
                  />
                </div>

                <div>
                  <button
                    type="submit"
                    className="w-full py-2.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-xs transition-colors flex items-center justify-center gap-1.5"
                  >
                    <span>+ Add User</span>
                  </button>
                </div>
              </form>
            </div>

            {/* Existing Users Table */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-xs">
              <h3 className="font-extrabold text-slate-900 text-base mb-4 flex items-center justify-between">
                <span>Active Credentials & User Accounts ({userAccounts.length})</span>
                <span className="text-xs font-mono font-normal text-slate-500">Table: user_accounts</span>
              </h3>

              <div className="overflow-x-auto border border-slate-100 rounded-2xl">
                <table className="w-full text-left text-xs font-sans">
                  <thead className="bg-slate-50 text-slate-500 font-bold uppercase tracking-wider text-[10px]">
                    <tr className="border-b border-slate-200">
                      <th className="py-3 px-4">User ID</th>
                      <th className="py-3 px-4">Username</th>
                      <th className="py-3 px-4">Assigned Role</th>
                      <th className="py-3 px-4">Email</th>
                      <th className="py-3 px-4">Status</th>
                      <th className="py-3 px-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {userAccounts.map((u) => (
                      <tr key={u.id} className="hover:bg-slate-50/70 transition-colors">
                        <td className="py-3 px-4 font-mono font-bold text-slate-700">{u.id}</td>
                        <td className="py-3 px-4 font-bold text-slate-900">{u.username}</td>
                        <td className="py-3 px-4">
                          <span
                            className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold border ${
                              u.role === "admin"
                                ? "bg-purple-50 text-purple-700 border-purple-200"
                                : u.role === "ngo"
                                ? "bg-blue-50 text-blue-700 border-blue-200"
                                : "bg-emerald-50 text-emerald-700 border-emerald-200"
                            }`}
                          >
                            {u.role.toUpperCase()}
                          </span>
                        </td>
                        <td className="py-3 px-4 text-slate-600 font-mono text-[11px]">{u.email}</td>
                        <td className="py-3 px-4">
                          <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-bold">
                            {u.status || "active"}
                          </span>
                        </td>
                        <td className="py-3 px-4 text-right">
                          {u.username === "admin" || u.id === "USR-DEMO-ADMIN" ? (
                            <span className="text-[10px] text-slate-400 italic">Protected</span>
                          ) : (
                            <button
                              onClick={async () => {
                                if (confirm(`Are you sure you want to delete user "${u.username}" (${u.id}) from MySQL?`)) {
                                  const res = await deleteUserAccount(u.id);
                                  if (res.success) {
                                    setUserActionMsg(`User "${u.username}" deleted successfully.`);
                                    setTimeout(() => setUserActionMsg(null), 3000);
                                  } else {
                                    alert(res.error || "Failed to delete user");
                                  }
                                }
                              }}
                              className="px-3 py-1 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-700 font-bold text-xs transition-colors border border-rose-200"
                            >
                              Delete
                            </button>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: VOLUNTEERS & LOGISTICS */}
        {activeTab === "drivers" && (
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-xs space-y-6">
            <div>
              <h3 className="font-extrabold text-slate-900 text-lg flex items-center gap-2">
                <Truck className="w-5 h-5 text-emerald-600" />
                Volunteers & Fleet Logistics ({drivers.length} Drivers)
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Couriers and vehicle logistics tracked under MySQL table <code className="font-mono text-emerald-700">volunteers_drivers</code>.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {drivers.map((driver) => (
                <div
                  key={driver.id}
                  className="p-5 rounded-2xl border border-slate-200 bg-slate-50/50 hover:bg-slate-50 transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-[11px] font-mono font-bold text-emerald-800 bg-emerald-50 px-2.5 py-0.5 rounded-md border border-emerald-200">
                        {driver.id}
                      </span>
                      <span
                        className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full ${
                          driver.availabilityStatus === "available"
                            ? "bg-emerald-100 text-emerald-800"
                            : driver.availabilityStatus === "on_delivery"
                            ? "bg-amber-100 text-amber-800"
                            : "bg-slate-200 text-slate-700"
                        }`}
                      >
                        {driver.availabilityStatus.replace("_", " ").toUpperCase()}
                      </span>
                    </div>

                    <h4 className="font-bold text-slate-900 text-sm mb-1">{driver.name}</h4>
                    <p className="text-xs text-slate-500 mb-3 flex items-center gap-1.5">
                      <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                      <span className="font-bold text-slate-800">{driver.rating} rating</span>
                      <span>•</span>
                      <span>{driver.totalDeliveriesCompleted} deliveries</span>
                    </p>

                    <div className="space-y-1.5 text-xs text-slate-600 bg-white p-3 rounded-xl border border-slate-200/70">
                      <p className="flex items-center gap-2">
                        <Truck className="w-3.5 h-3.5 text-slate-400" />
                        <span><strong>Vehicle:</strong> {driver.vehicleType}</span>
                      </p>
                      <p className="flex items-center gap-2 font-mono text-[11px]">
                        <span className="text-slate-400">Plate:</span>
                        <strong className="text-slate-800">{driver.vehicleNumber}</strong>
                      </p>
                      <p className="flex items-center gap-2">
                        <Phone className="w-3.5 h-3.5 text-slate-400" />
                        <span>{driver.phone}</span>
                      </p>
                      <p className="flex items-center gap-2">
                        <Mail className="w-3.5 h-3.5 text-slate-400" />
                        <span>{driver.email}</span>
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 3: QUALITY REVIEWS */}
        {activeTab === "reviews" && (
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-xs space-y-6">
            <div>
              <h3 className="font-extrabold text-slate-900 text-lg flex items-center gap-2">
                <Star className="w-5 h-5 text-amber-500 fill-amber-500" />
                Post-Delivery Quality & Hygiene Reviews ({reviews.length})
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Food safety ratings recorded in table <code className="font-mono text-amber-700">feedback_reviews</code>.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {reviews.map((rev) => (
                <div
                  key={rev.id}
                  className="p-5 rounded-2xl border border-slate-200 bg-slate-50/50 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-[10px] font-mono font-bold text-slate-600 bg-slate-200 px-2 py-0.5 rounded">
                        {rev.id} (Claim: {rev.claimId})
                      </span>
                      <span className="text-[11px] text-slate-400 font-mono">{rev.createdAt}</span>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 my-3">
                      <div className="flex items-center gap-1 bg-amber-50 px-2.5 py-1 rounded-lg border border-amber-200 text-xs font-bold text-amber-800">
                        <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
                        <span>Quality: {rev.foodQualityRating}/5</span>
                      </div>
                      <div className="text-xs text-slate-600 bg-white px-2.5 py-1 rounded-lg border border-slate-200">
                        Packaging: {rev.packagingRating}/5
                      </div>
                      <div className="text-xs text-slate-600 bg-white px-2.5 py-1 rounded-lg border border-slate-200">
                        Hygiene: {rev.hygieneRating}/5
                      </div>
                    </div>

                    <p className="text-xs text-slate-700 italic bg-white p-3 rounded-xl border border-slate-200/80 mb-2">
                      &quot;{rev.reviewComments}&quot;
                    </p>
                  </div>

                  <div className="text-[11px] text-emerald-700 font-bold flex items-center gap-1.5 pt-2">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Certified Safe for Human Consumption</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 4: SQL AUDIT LOGS */}
        {activeTab === "sql_logs" && (
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-xs space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h3 className="font-extrabold text-slate-900 text-lg flex items-center gap-2">
                  <Clock className="w-5 h-5 text-purple-600" />
                  Live DBMS Audit Logs ({auditLogs.length} Records)
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Transaction logs from MySQL table <code className="font-mono text-purple-700">audit_logs</code>.
                </p>
              </div>

              {/* Action Filter */}
              <div className="flex flex-wrap items-center gap-1.5 text-xs">
                <Filter className="w-3.5 h-3.5 text-slate-400" />
                {["ALL", "INSERT", "CLAIM", "UPDATE", "DELIVERY_CONFIRM"].map((act) => (
                  <button
                    key={act}
                    onClick={() => setActionFilter(act)}
                    className={`px-3 py-1 rounded-lg font-bold transition-colors ${
                      actionFilter === act
                        ? "bg-slate-900 text-white"
                        : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                    }`}
                  >
                    {act}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-3">
              {filteredAuditLogs.map((log) => (
                <div
                  key={log.id}
                  className="p-4 rounded-2xl border border-slate-200 bg-slate-50/60 hover:bg-slate-50 transition-all font-mono text-xs"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-slate-800">{log.id}</span>
                      <span className="text-slate-400">•</span>
                      <span className="text-slate-500">{log.timestamp}</span>
                      <span className="text-slate-400">•</span>
                      <span className="text-slate-700 font-sans font-bold">{log.actor}</span>
                    </div>
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                        log.action === "INSERT"
                          ? "bg-emerald-100 text-emerald-800"
                          : log.action === "CLAIM"
                          ? "bg-amber-100 text-amber-800"
                          : log.action === "DELIVERY_CONFIRM"
                          ? "bg-blue-100 text-blue-800"
                          : "bg-purple-100 text-purple-800"
                      }`}
                    >
                      {log.action} &rarr; {log.tableName}
                    </span>
                  </div>

                  <p className="font-sans text-xs text-slate-700 mb-2">{log.details}</p>

                  <div className="bg-slate-900 rounded-xl p-3 text-emerald-400 text-[11px] flex items-center justify-between">
                    <pre className="overflow-x-auto whitespace-pre-wrap">{log.sqlStatement}</pre>
                    <button
                      onClick={() => copyToClipboard(log.sqlStatement, log.id)}
                      className="text-slate-400 hover:text-white p-1 rounded-lg shrink-0 ml-2"
                      title="Copy SQL"
                    >
                      {copiedLogId === log.id ? (
                        <Check className="w-3.5 h-3.5 text-emerald-400" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" />
                      )}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 5: INTERACTIVE SQL TERMINAL */}
        {activeTab === "sql_console" && (
          <div className="space-y-6">
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-xs">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
                <div className="flex items-center gap-2">
                  <Terminal className="w-5 h-5 text-emerald-600" />
                  <h3 className="font-extrabold text-slate-900 text-base">Interactive MySQL SQL Console</h3>
                </div>
                <div className="text-[11px] text-emerald-700 font-mono bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
                  Database: nourishbridge_db (Live MySQL 8.0)
                </div>
              </div>

              {/* Sample Queries Bar */}
              <div className="flex flex-wrap items-center gap-1.5 mb-4">
                <span className="text-xs font-bold text-slate-500 mr-1">Quick Queries:</span>
                {[
                  { title: "Available Food", sql: "SELECT * FROM food_listings WHERE status = 'available';" },
                  { title: "Claims & OTPs", sql: "SELECT * FROM claims;" },
                  { title: "Volunteers & Drivers", sql: "SELECT * FROM volunteers_drivers;" },
                  { title: "Quality Reviews", sql: "SELECT * FROM feedback_reviews;" },
                  { title: "Food Categories", sql: "SELECT * FROM food_categories;" },
                  { title: "User Accounts", sql: "SELECT id, username, email, role, status FROM user_accounts;" },
                  { title: "Active Driver Deliveries View", sql: "SELECT * FROM vw_driver_deliveries;" },
                  { title: "Donors & Meals Served", sql: "SELECT organization, total_donations_count, total_meals_served FROM donors;" },
                ].map((item, idx) => (
                  <button
                    key={idx}
                    onClick={async () => {
                      setSqlInput(item.sql);
                      const res = await executeSql(item.sql);
                      setQueryResult(res);
                    }}
                    className="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 border border-slate-200 text-xs font-medium text-slate-700 transition-colors"
                  >
                    {item.title}
                  </button>
                ))}
              </div>

              {/* SQL Input Form */}
              <form onSubmit={handleRunSql}>
                <div className="relative mb-3">
                  <textarea
                    rows={4}
                    value={sqlInput}
                    onChange={(e) => setSqlInput(e.target.value)}
                    className="w-full bg-slate-900 text-emerald-300 font-mono text-xs p-4 rounded-2xl border border-slate-800 focus:outline-hidden focus:ring-2 focus:ring-emerald-500 shadow-inner"
                    placeholder="Enter SQL statement (e.g., SELECT * FROM food_listings;)..."
                  />
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <span className="text-xs text-slate-500">
                    Runs live on MySQL: SELECT, INSERT, UPDATE, DELETE, and JOIN statements supported.
                  </span>
                  <button
                    type="submit"
                    className="px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs transition-all flex items-center justify-center gap-2 shadow-md shadow-emerald-600/20 active:scale-95"
                  >
                    <Play className="w-3.5 h-3.5 fill-current" />
                    <span>Execute Query</span>
                  </button>
                </div>
              </form>
            </div>

            {/* Query Results Table */}
            {queryResult && (
              <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-xs">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <Table className="w-4 h-4 text-emerald-600" />
                    <h4 className="font-bold text-slate-900 text-sm">Query Results</h4>
                  </div>
                  <div className="text-xs text-slate-500 font-mono flex items-center gap-2">
                    <span>{queryResult.executionTimeMs} ms</span>
                    <span>•</span>
                    <span>{queryResult.rowsAffected} row(s) returned</span>
                  </div>
                </div>

                {queryResult.message && (
                  <div
                    className={`p-3 rounded-xl text-xs font-mono mb-4 ${
                      queryResult.success
                        ? "bg-emerald-50 text-emerald-800 border border-emerald-200"
                        : "bg-red-50 text-red-800 border border-red-200"
                    }`}
                  >
                    {queryResult.message}
                  </div>
                )}

                {queryResult.rows && queryResult.rows.length > 0 && (
                  <div className="overflow-x-auto border border-slate-200 rounded-2xl">
                    <table className="w-full text-left text-xs font-mono">
                      <thead className="bg-slate-50 text-slate-600">
                        <tr>
                          {queryResult.columns.map((col) => (
                            <th key={col} className="px-4 py-3 border-b border-slate-200 font-bold">
                              {col}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {queryResult.rows.map((row, i) => (
                          <tr key={i} className="hover:bg-slate-50/70">
                            {queryResult.columns.map((col) => (
                              <td key={col} className="px-4 py-2.5 text-slate-800">
                                {String(row[col] ?? "NULL")}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {/* TAB 6: RELATIONAL SCHEMA */}
        {activeTab === "schema" && (
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-xs space-y-6">
            <div>
              <h3 className="text-lg font-extrabold text-slate-900 mb-1">
                Normalized Relational Database Schema (3NF)
              </h3>
              <p className="text-xs text-slate-500">
                8 Relational Tables designed for optimal data integrity, foreign key constraints, and zero redundancy.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="rounded-2xl border border-slate-200 p-4 bg-slate-50/50">
                <span className="font-mono font-bold text-xs text-emerald-800 block mb-2">1. DONORS</span>
                <ul className="text-xs font-mono space-y-1 text-slate-600">
                  <li><strong className="text-slate-900">id</strong> [PK]</li>
                  <li><strong className="text-slate-900">name</strong> VARCHAR</li>
                  <li><strong className="text-slate-900">organization</strong> VARCHAR</li>
                  <li><strong className="text-slate-900">email</strong> UNIQUE</li>
                  <li><strong className="text-slate-900">total_donations</strong> INT</li>
                </ul>
              </div>

              <div className="rounded-2xl border border-slate-200 p-4 bg-slate-50/50">
                <span className="font-mono font-bold text-xs text-blue-800 block mb-2">2. NGO_SHELTERS</span>
                <ul className="text-xs font-mono space-y-1 text-slate-600">
                  <li><strong className="text-slate-900">id</strong> [PK]</li>
                  <li><strong className="text-slate-900">name</strong> VARCHAR</li>
                  <li><strong className="text-slate-900">reg_number</strong> UNIQUE</li>
                  <li><strong className="text-slate-900">capacity</strong> INT</li>
                  <li><strong className="text-slate-900">verification_status</strong></li>
                </ul>
              </div>

              <div className="rounded-2xl border border-slate-200 p-4 bg-slate-50/50">
                <span className="font-mono font-bold text-xs text-indigo-800 block mb-2">3. VOLUNTEERS_DRIVERS</span>
                <ul className="text-xs font-mono space-y-1 text-slate-600">
                  <li><strong className="text-slate-900">id</strong> [PK]</li>
                  <li><strong className="text-slate-900">name</strong> VARCHAR</li>
                  <li><strong className="text-slate-900">vehicle_type</strong> ENUM</li>
                  <li><strong className="text-slate-900">vehicle_number</strong> UNIQUE</li>
                  <li><strong className="text-slate-900">status</strong> ENUM</li>
                </ul>
              </div>

              <div className="rounded-2xl border border-slate-200 p-4 bg-slate-50/50">
                <span className="font-mono font-bold text-xs text-amber-800 block mb-2">4. FOOD_CATEGORIES</span>
                <ul className="text-xs font-mono space-y-1 text-slate-600">
                  <li><strong className="text-slate-900">id</strong> [PK]</li>
                  <li><strong className="text-slate-900">category_name</strong> UNIQUE</li>
                  <li><strong className="text-slate-900">required_temp</strong> VARCHAR</li>
                  <li><strong className="text-slate-900">max_safe_hours</strong> INT</li>
                </ul>
              </div>

              <div className="rounded-2xl border border-slate-200 p-4 bg-slate-50/50">
                <span className="font-mono font-bold text-xs text-emerald-800 block mb-2">5. FOOD_LISTINGS</span>
                <ul className="text-xs font-mono space-y-1 text-slate-600">
                  <li><strong className="text-slate-900">id</strong> [PK]</li>
                  <li><strong className="text-slate-900">donor_id</strong> [FK &rarr; donors]</li>
                  <li><strong className="text-slate-900">category_id</strong> [FK &rarr; categories]</li>
                  <li><strong className="text-slate-900">title</strong> VARCHAR</li>
                  <li><strong className="text-slate-900">servings</strong> INT</li>
                  <li><strong className="text-slate-900">status</strong> ENUM</li>
                </ul>
              </div>

              <div className="rounded-2xl border border-slate-200 p-4 bg-slate-50/50">
                <span className="font-mono font-bold text-xs text-purple-800 block mb-2">6. CLAIMS</span>
                <ul className="text-xs font-mono space-y-1 text-slate-600">
                  <li><strong className="text-slate-900">id</strong> [PK]</li>
                  <li><strong className="text-slate-900">listing_id</strong> [FK &rarr; listings]</li>
                  <li><strong className="text-slate-900">ngo_id</strong> [FK &rarr; shelters]</li>
                  <li><strong className="text-slate-900">driver_id</strong> [FK &rarr; drivers]</li>
                  <li><strong className="text-slate-900">verification_code</strong></li>
                </ul>
              </div>

              <div className="rounded-2xl border border-slate-200 p-4 bg-slate-50/50">
                <span className="font-mono font-bold text-xs text-amber-800 block mb-2">7. FEEDBACK_REVIEWS</span>
                <ul className="text-xs font-mono space-y-1 text-slate-600">
                  <li><strong className="text-slate-900">id</strong> [PK]</li>
                  <li><strong className="text-slate-900">claim_id</strong> [FK &rarr; claims]</li>
                  <li><strong className="text-slate-900">donor_id</strong> [FK &rarr; donors]</li>
                  <li><strong className="text-slate-900">ngo_id</strong> [FK &rarr; shelters]</li>
                  <li><strong className="text-slate-900">quality_rating</strong> (1-5)</li>
                </ul>
              </div>

              <div className="rounded-2xl border border-slate-200 p-4 bg-slate-50/50">
                <span className="font-mono font-bold text-xs text-slate-800 block mb-2">8. USER_ACCOUNTS</span>
                <ul className="text-xs font-mono space-y-1 text-slate-600">
                  <li><strong className="text-slate-900">id</strong> [PK]</li>
                  <li><strong className="text-slate-900">username</strong> UNIQUE</li>
                  <li><strong className="text-slate-900">email</strong> UNIQUE</li>
                  <li><strong className="text-slate-900">role</strong> ENUM</li>
                  <li><strong className="text-slate-900">status</strong> ENUM</li>
                </ul>
              </div>

              <div className="rounded-2xl border border-slate-200 p-4 bg-slate-50/50">
                <span className="font-mono font-bold text-xs text-rose-800 block mb-2">9. AUDIT_LOGS</span>
                <ul className="text-xs font-mono space-y-1 text-slate-600">
                  <li><strong className="text-slate-900">id</strong> [PK]</li>
                  <li><strong className="text-slate-900">timestamp</strong> TIMESTAMP</li>
                  <li><strong className="text-slate-900">actor</strong> VARCHAR</li>
                  <li><strong className="text-slate-900">action</strong> ENUM</li>
                  <li><strong className="text-slate-900">table_name</strong> VARCHAR</li>
                  <li><strong className="text-slate-900">record_id</strong> VARCHAR</li>
                  <li><strong className="text-slate-900">sql_statement</strong> TEXT</li>
                </ul>
              </div>
            </div>
          </div>
        )}

        {/* Modal: Register New Partner Shelter Application */}
        {isNewShelterModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
            <div className="bg-white rounded-3xl max-w-xl w-full p-6 sm:p-8 shadow-2xl border border-slate-200 relative animate-fade-in max-h-[90vh] overflow-y-auto">
              <button
                type="button"
                onClick={() => setIsNewShelterModalOpen(false)}
                className="absolute top-5 right-5 text-slate-400 hover:text-slate-600 p-1 rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 rounded-xl bg-emerald-100 flex items-center justify-center text-emerald-700">
                  <Building2 className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-extrabold text-slate-900 text-lg">Register New Partner Shelter</h3>
                  <p className="text-xs text-slate-500">
                    Submit a new shelter application. Saves into MySQL <code className="font-mono text-emerald-700">ngo_shelters</code> as Pending.
                  </p>
                </div>
              </div>

              <form onSubmit={handleCreateShelter} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Shelter / NGO Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Sneha Orphanage & Children's Home"
                    value={newShelterName}
                    onChange={(e) => setNewShelterName(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs text-slate-800 placeholder-slate-400 focus:outline-hidden focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Registration Number *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. NGO-BLR-2025-0045"
                      value={newShelterReg}
                      onChange={(e) => setNewShelterReg(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs text-slate-800 placeholder-slate-400 focus:outline-hidden focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 font-mono"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Shelter Type
                    </label>
                    <select
                      value={newShelterType}
                      onChange={(e) => setNewShelterType(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs text-slate-800 focus:outline-hidden focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 bg-white"
                    >
                      <option value="Community Kitchen">Community Kitchen</option>
                      <option value="Orphanage">Orphanage</option>
                      <option value="Homeless Shelter">Homeless Shelter</option>
                      <option value="Elderly Care Home">Elderly Care Home</option>
                      <option value="Youth Shelter">Youth Shelter</option>
                      <option value="Women's Shelter">Women's Shelter</option>
                      <option value="Day Center">Day Center</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Resident Capacity (People)
                    </label>
                    <input
                      type="number"
                      min="10"
                      value={newShelterCapacity}
                      onChange={(e) => setNewShelterCapacity(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs text-slate-800 focus:outline-hidden focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Daily Meal Demand (Meals/day)
                    </label>
                    <input
                      type="number"
                      min="10"
                      value={newShelterDemand}
                      onChange={(e) => setNewShelterDemand(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs text-slate-800 focus:outline-hidden focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Contact Person *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Sister Philomena / Ramesh"
                      value={newShelterContact}
                      onChange={(e) => setNewShelterContact(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs text-slate-800 placeholder-slate-400 focus:outline-hidden focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="+91 98765 43210"
                      value={newShelterPhone}
                      onChange={(e) => setNewShelterPhone(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs text-slate-800 placeholder-slate-400 focus:outline-hidden focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Street Address & Location
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. #42 8th Main, Indiranagar, Bengaluru"
                    value={newShelterAddress}
                    onChange={(e) => setNewShelterAddress(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs text-slate-800 placeholder-slate-400 focus:outline-hidden focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
                  />
                </div>

                <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={() => setIsNewShelterModalOpen(false)}
                    className="px-4 py-2.5 rounded-xl text-slate-600 hover:bg-slate-100 font-bold text-xs transition"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={isSubmittingShelter}
                    className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs transition shadow-xs flex items-center gap-2 disabled:opacity-50"
                  >
                    {isSubmittingShelter ? "Submitting..." : "Submit Shelter Application"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
