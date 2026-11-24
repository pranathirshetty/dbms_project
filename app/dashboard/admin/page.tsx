"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { useDatabase } from "@/context/DatabaseContext";
import { NGOProfile } from "@/types/db";
import {
  Database,
  Terminal,
  ShieldCheck,
  Activity,
  Server,
  Layers,
  Play,
  RotateCcw,
  Copy,
  Check,
  Filter,
  FileCode,
  Table,
  Cpu,
  Clock,
  Sparkles,
  Users,
  UtensilsCrossed,
  Truck,
  Building2,
  AlertTriangle,
  ChevronRight,
  UserCheck,
  UserX,
  CheckCircle2,
  XCircle,
  HelpCircle,
  X,
  Star,
  MapPin,
  Phone,
  Mail,
} from "lucide-react";

export default function AdminDashboardPage() {
  const {
    shelters,
    drivers,
    reviews,
    categories,
    auditLogs,
    metrics,
    executeSql,
    resetDatabase,
    updateNgoVerification,
  } = useDatabase();

  const [activeTab, setActiveTab] = useState<
    "verifications" | "drivers" | "reviews" | "sql_logs" | "sql_console" | "schema"
  >("verifications");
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

  const rejectedShelters = shelters.filter((s) => s.verificationStatus === "rejected");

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
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
      <Navbar />

      {/* Floating Notification Toast */}
      {adminToast && (
        <div className="fixed top-20 right-6 z-50 bg-slate-900 text-white px-5 py-3 rounded-2xl shadow-2xl border border-slate-700 flex items-center gap-3 animate-fade-in text-xs">
          <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{adminToast}</span>
          <button onClick={() => setAdminToast(null)} className="text-slate-400 hover:text-white ml-2">
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8">
        {/* Top Header Card */}
        <div className="bg-slate-900 rounded-3xl p-6 sm:p-8 text-white shadow-xl border border-slate-800 mb-8 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
          <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-emerald-600/20 border border-emerald-500/30 flex items-center justify-center text-emerald-400 shrink-0 shadow-inner">
                <Database className="w-7 h-7" />
              </div>
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xs font-bold text-emerald-400 bg-emerald-950 px-2.5 py-0.5 rounded-full border border-emerald-800">
                    DBMS Oversight Console
                  </span>
                  <span className="text-xs font-mono text-slate-400">MySQL Relational 3NF (8 Tables)</span>
                </div>
                <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
                  System Administration & SQL Audit Engine
                </h1>
                <p className="text-xs text-slate-400 flex items-center gap-2 mt-0.5">
                  <Activity className="w-3.5 h-3.5 text-emerald-400" />
                  <span>DBMS Engine: MySQL 8.0 (Live)</span>
                  <span className="text-slate-600">•</span>
                  <span>{pendingShelters.length} Pending Partner Verification(s)</span>
                  <span className="text-slate-600">•</span>
                  <span>{drivers.length} Delivery Couriers</span>
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={() => {
                  if (confirm("Reset DBMS tables and partner records to initial seed dataset?")) {
                    resetDatabase();
                  }
                }}
                className="px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-300 text-xs font-bold transition-colors flex items-center gap-1.5 border border-slate-700"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset Database</span>
              </button>
            </div>
          </div>
        </div>

        {/* Primary Tab Switcher */}
        <div className="flex items-center gap-2 border-b border-slate-200 mb-6 pb-1 text-xs font-bold overflow-x-auto">
          {/* TAB 1: Partner Verifications */}
          <button
            onClick={() => setActiveTab("verifications")}
            className={`px-4 py-2.5 rounded-xl transition-all flex items-center gap-2 shrink-0 ${
              activeTab === "verifications"
                ? "bg-emerald-700 text-white shadow-xs"
                : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"
            }`}
          >
            <UserCheck className="w-4 h-4" />
            <span>Partner Verifications ({pendingShelters.length})</span>
          </button>

          {/* TAB 2: Volunteers & Fleet */}
          <button
            onClick={() => setActiveTab("drivers")}
            className={`px-4 py-2.5 rounded-xl transition-all flex items-center gap-2 shrink-0 ${
              activeTab === "drivers"
                ? "bg-indigo-700 text-white shadow-xs"
                : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"
            }`}
          >
            <Truck className="w-4 h-4" />
            <span>Volunteers & Fleet ({drivers.length})</span>
          </button>

          {/* TAB 3: Quality Reviews */}
          <button
            onClick={() => setActiveTab("reviews")}
            className={`px-4 py-2.5 rounded-xl transition-all flex items-center gap-2 shrink-0 ${
              activeTab === "reviews"
                ? "bg-amber-600 text-white shadow-xs"
                : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"
            }`}
          >
            <Star className="w-4 h-4" />
            <span>Quality Reviews ({reviews.length})</span>
          </button>

          {/* TAB 4: SQL Execution Logs */}
          <button
            onClick={() => setActiveTab("sql_logs")}
            className={`px-4 py-2.5 rounded-xl transition-all flex items-center gap-2 shrink-0 ${
              activeTab === "sql_logs"
                ? "bg-purple-700 text-white shadow-xs"
                : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"
            }`}
          >
            <Clock className="w-4 h-4" />
            <span>SQL Audit Logs ({auditLogs.length})</span>
          </button>

          {/* TAB 5: Interactive SQL Terminal */}
          <button
            onClick={() => setActiveTab("sql_console")}
            className={`px-4 py-2.5 rounded-xl transition-all flex items-center gap-2 shrink-0 ${
              activeTab === "sql_console"
                ? "bg-slate-900 text-white shadow-xs"
                : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"
            }`}
          >
            <Terminal className="w-4 h-4" />
            <span>SQL Query Runner</span>
          </button>

          {/* TAB 6: Relational Schema & ER */}
          <button
            onClick={() => setActiveTab("schema")}
            className={`px-4 py-2.5 rounded-xl transition-all flex items-center gap-2 shrink-0 ${
              activeTab === "schema"
                ? "bg-blue-700 text-white shadow-xs"
                : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"
            }`}
          >
            <Layers className="w-4 h-4" />
            <span>Relational Schema (8 Tables)</span>
          </button>
        </div>

        {/* ============================================================== */}
        {/* TAB 1: PARTNER VERIFICATIONS                                   */}
        {/* ============================================================== */}
        {activeTab === "verifications" && (
          <div className="space-y-6">
            {/* Pending Applicants */}
            <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-xs">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="font-bold text-slate-900 text-base flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-500 animate-pulse" />
                    Pending Partner Shelter Applications ({pendingShelters.length})
                  </h3>
                  <p className="text-xs text-slate-500">
                    Review and verify NGO legal credentials before authorizing surplus food reservations.
                  </p>
                </div>
              </div>

              {pendingShelters.length === 0 ? (
                <div className="text-center py-10 bg-slate-50 rounded-2xl border border-dashed border-slate-200">
                  <CheckCircle2 className="w-8 h-8 text-emerald-500 mx-auto mb-2" />
                  <p className="text-xs font-bold text-slate-700">No pending verification requests</p>
                  <p className="text-[11px] text-slate-400">All registered NGO shelters have been reviewed.</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {pendingShelters.map((shelter) => (
                    <div
                      key={shelter.id}
                      className="p-5 rounded-2xl border border-amber-200 bg-amber-50/40 hover:bg-amber-50/80 transition-all flex flex-col justify-between"
                    >
                      <div>
                        <div className="flex items-start justify-between gap-3 mb-2">
                          <div>
                            <span className="text-[10px] font-mono font-bold text-amber-800 bg-amber-100 px-2 py-0.5 rounded-md">
                              {shelter.id}
                            </span>
                            <h4 className="font-bold text-slate-900 text-sm mt-1">{shelter.name}</h4>
                          </div>
                          <span className="text-[11px] font-bold text-amber-700 bg-amber-100/80 px-2.5 py-0.5 rounded-full">
                            Pending Review
                          </span>
                        </div>

                        <div className="space-y-1 text-xs text-slate-600 mb-4">
                          <p>
                            <strong className="text-slate-800">Reg #:</strong> {shelter.registrationNumber}
                          </p>
                          <p>
                            <strong className="text-slate-800">Type:</strong> {shelter.shelterType} •{" "}
                            <strong className="text-slate-800">Capacity:</strong> {shelter.capacity} inmates
                          </p>
                          <p>
                            <strong className="text-slate-800">Demand:</strong> {shelter.dailyDemandMeals} meals/day
                          </p>
                          <p>
                            <strong className="text-slate-800">Contact:</strong> {shelter.contactPerson} ({shelter.phone})
                          </p>
                          <p>
                            <strong className="text-slate-800">Address:</strong> {shelter.address}, {shelter.city}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 pt-3 border-t border-amber-200/60">
                        <button
                          onClick={() => handleApprove(shelter)}
                          className="flex-1 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs transition-colors flex items-center justify-center gap-1.5"
                        >
                          <Check className="w-3.5 h-3.5" />
                          <span>Approve & Verify</span>
                        </button>
                        <button
                          onClick={() => handleReject(shelter)}
                          className="px-4 py-2 rounded-xl bg-red-100 hover:bg-red-200 text-red-700 font-bold text-xs transition-colors flex items-center justify-center gap-1"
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
            <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-xs">
              <h3 className="font-bold text-slate-900 text-base mb-3 flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                Active Verified Partners ({verifiedShelters.length})
              </h3>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="border-b border-slate-200 text-slate-500 font-mono">
                      <th className="py-2.5 px-3">Shelter ID</th>
                      <th className="py-2.5 px-3">Organization Name</th>
                      <th className="py-2.5 px-3">Type</th>
                      <th className="py-2.5 px-3">Capacity</th>
                      <th className="py-2.5 px-3">Daily Meals</th>
                      <th className="py-2.5 px-3">Total Received</th>
                      <th className="py-2.5 px-3">Contact Person</th>
                      <th className="py-2.5 px-3">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {verifiedShelters.map((s) => (
                      <tr key={s.id} className="hover:bg-slate-50">
                        <td className="py-2.5 px-3 font-mono font-bold text-emerald-800">{s.id}</td>
                        <td className="py-2.5 px-3 font-bold text-slate-800">{s.name}</td>
                        <td className="py-2.5 px-3 text-slate-600">{s.shelterType}</td>
                        <td className="py-2.5 px-3 text-slate-600">{s.capacity}</td>
                        <td className="py-2.5 px-3 text-slate-600">{s.dailyDemandMeals}</td>
                        <td className="py-2.5 px-3 font-bold text-emerald-700">{s.totalMealsReceived}</td>
                        <td className="py-2.5 px-3 text-slate-600">
                          {s.contactPerson} ({s.phone})
                        </td>
                        <td className="py-2.5 px-3">
                          <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-bold text-[10px]">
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

        {/* ============================================================== */}
        {/* TAB 2: VOLUNTEERS & LOGISTICS                                  */}
        {/* ============================================================== */}
        {activeTab === "drivers" && (
          <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-xs space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h3 className="font-bold text-slate-900 text-base flex items-center gap-2">
                  <Truck className="w-5 h-5 text-indigo-600" />
                  Volunteers & Fleet Logistics ({drivers.length} Drivers)
                </h3>
                <p className="text-xs text-slate-500">
                  Normalized 3NF table (<code className="font-mono text-indigo-600">volunteers_drivers</code>) managing couriers and vehicle assignments.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {drivers.map((driver) => (
                <div
                  key={driver.id}
                  className="p-5 rounded-2xl border border-slate-200 bg-slate-50/50 hover:bg-slate-50 transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-[11px] font-mono font-bold text-indigo-700 bg-indigo-50 px-2.5 py-0.5 rounded-md border border-indigo-200">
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
                      <span>{driver.totalDeliveriesCompleted} deliveries completed</span>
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

        {/* ============================================================== */}
        {/* TAB 3: QUALITY REVIEWS                                         */}
        {/* ============================================================== */}
        {activeTab === "reviews" && (
          <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-xs space-y-6">
            <div>
              <h3 className="font-bold text-slate-900 text-base flex items-center gap-2">
                <Star className="w-5 h-5 text-amber-500 fill-amber-500" />
                Post-Delivery Quality & Hygiene Reviews ({reviews.length})
              </h3>
              <p className="text-xs text-slate-500">
                Data from table <code className="font-mono text-amber-600">feedback_reviews</code> evaluating food safety and packaging standards.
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

                    <div className="flex items-center gap-3 my-3">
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

        {/* ============================================================== */}
        {/* TAB 4: SQL EXECUTION AUDIT LOGS                                */}
        {/* ============================================================== */}
        {activeTab === "sql_logs" && (
          <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-xs space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h3 className="font-bold text-slate-900 text-base flex items-center gap-2">
                  <Clock className="w-4 h-4 text-purple-600" />
                  Live DBMS Audit Logs ({auditLogs.length} Records)
                </h3>
                <p className="text-xs text-slate-500">
                  Transaction logs from MySQL table <code className="font-mono text-purple-600">audit_logs</code>.
                </p>
              </div>

              {/* Action Filter */}
              <div className="flex items-center gap-1.5 text-xs">
                <Filter className="w-3.5 h-3.5 text-slate-400" />
                {["ALL", "INSERT", "CLAIM", "UPDATE", "DELIVERY_CONFIRM"].map((act) => (
                  <button
                    key={act}
                    onClick={() => setActionFilter(act)}
                    className={`px-2.5 py-1 rounded-lg font-bold transition-colors ${
                      actionFilter === act
                        ? "bg-purple-700 text-white"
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
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-slate-800">{log.id}</span>
                      <span className="text-slate-400">•</span>
                      <span className="text-slate-500">{log.timestamp}</span>
                      <span className="text-slate-400">•</span>
                      <span className="text-slate-700 font-sans font-bold">{log.actor}</span>
                    </div>
                    <span
                      className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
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

        {/* ============================================================== */}
        {/* TAB 5: INTERACTIVE SQL TERMINAL                                */}
        {/* ============================================================== */}
        {activeTab === "sql_console" && (
          <div className="space-y-6">
            <div className="bg-slate-950 rounded-3xl p-6 border border-slate-800 shadow-2xl text-white">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <Terminal className="w-5 h-5 text-emerald-400" />
                  <h3 className="font-bold text-sm">Interactive MySQL Terminal</h3>
                </div>
                <div className="text-[11px] text-emerald-400 font-mono bg-emerald-950/60 px-3 py-1 rounded-full border border-emerald-800/60">
                  Engine: MySQL 8.0 Server (nourishbridge_db - Live)
                </div>
              </div>

              {/* Sample Queries Bar */}
              <div className="flex flex-wrap items-center gap-2 mb-4">
                <span className="text-xs font-bold text-slate-400">Quick SQL Queries:</span>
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
                    className="px-2.5 py-1 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-xs text-slate-300 transition-colors"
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
                    className="w-full bg-slate-900 text-emerald-300 font-mono text-xs p-4 rounded-2xl border border-slate-800 focus:outline-hidden focus:ring-2 focus:ring-emerald-500"
                    placeholder="Enter SQL statement (e.g., SELECT * FROM food_listings;)..."
                  />
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-xs text-slate-400">
                    Runs live on MySQL: SELECT, INSERT, UPDATE, DELETE, and JOIN statements supported.
                  </span>
                  <button
                    type="submit"
                    className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs transition-all flex items-center gap-2 shadow-md shadow-emerald-900/50"
                  >
                    <Play className="w-3.5 h-3.5 fill-current" />
                    <span>Execute Query</span>
                  </button>
                </div>
              </form>
            </div>

            {/* Query Results Table */}
            {queryResult && (
              <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-xs">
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
                            <th key={col} className="px-4 py-3 border-b border-slate-200">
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

        {/* ============================================================== */}
        {/* TAB 6: RELATIONAL SCHEMA                                       */}
        {/* ============================================================== */}
        {activeTab === "schema" && (
          <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-xs space-y-6">
            <div>
              <h3 className="text-base font-bold text-slate-900 mb-1">
                Normalized Relational Database Schema (3NF)
              </h3>
              <p className="text-xs text-slate-500">
                8 Relational Tables designed for optimal data integrity, foreign key constraints, and 0 redundancy.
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
            </div>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
