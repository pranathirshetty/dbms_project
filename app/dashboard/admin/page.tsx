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
} from "lucide-react";

export default function AdminDashboardPage() {
  const {
    shelters,
    auditLogs,
    metrics,
    executeSql,
    resetDatabase,
    updateNgoVerification,
  } = useDatabase();

  // Tab switching: "Partner Verifications" vs "SQL Execution Logs" (plus SQL console)
  const [activeTab, setActiveTab] = useState<"verifications" | "sql_logs" | "sql_console" | "schema">("verifications");
  const [copiedLogId, setCopiedLogId] = useState<string | null>(null);
  const [actionFilter, setActionFilter] = useState<string>("ALL");
  const [adminToast, setAdminToast] = useState<string | null>(null);

  // SQL Console state
  const [sqlInput, setSqlInput] = useState("SELECT * FROM FOOD_LISTINGS WHERE status = 'available';");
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

  const handleRunSql = (e?: React.FormEvent) => {
    e?.preventDefault();
    const res = executeSql(sqlInput);
    setQueryResult(res);
  };

  const filteredAuditLogs = auditLogs.filter((log) => {
    if (actionFilter === "ALL") return true;
    return log.action === actionFilter;
  });

  return (
    <div className="min-h-screen flex flex-col bg-[#FAFCFA]">
      <Navbar />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Toast Alert */}
        {adminToast && (
          <div className="mb-6 p-4 rounded-2xl bg-slate-900 text-white shadow-xl flex items-center justify-between animate-in slide-in-from-top duration-200 border border-emerald-500/30">
            <div className="flex items-center gap-2.5">
              <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
              <span className="text-xs font-bold text-emerald-200">{adminToast}</span>
            </div>
            <button onClick={() => setAdminToast(null)} className="text-slate-400 hover:text-white">
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* Admin Header Banner */}
        <div className="bg-slate-950 rounded-3xl p-6 sm:p-8 text-white border border-slate-800 shadow-2xl mb-8 relative overflow-hidden">
          <div className="absolute -right-20 -top-20 w-80 h-80 rounded-full bg-emerald-500/10 blur-3xl pointer-events-none" />
          <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="flex items-start sm:items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-purple-600 to-indigo-700 text-white flex items-center justify-center font-bold text-xl shrink-0 shadow-lg">
                <Database className="w-7 h-7" />
              </div>
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xs font-bold text-emerald-400 bg-emerald-950 px-2.5 py-0.5 rounded-full border border-emerald-800">
                    DBMS Oversight Console
                  </span>
                  <span className="text-xs font-mono text-slate-400">Relational Normalization v2.4</span>
                </div>
                <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
                  System Administration & SQL Audit Engine
                </h1>
                <p className="text-xs text-slate-400 flex items-center gap-2 mt-0.5">
                  <Activity className="w-3.5 h-3.5 text-emerald-400" />
                  <span>DBMS Engine: {metrics.systemHealth}</span>
                  <span className="text-slate-600">•</span>
                  <span>{pendingShelters.length} Pending Partner Verification(s)</span>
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
            <span>Partner Verifications ({pendingShelters.length} Pending)</span>
          </button>

          {/* TAB 2: SQL Execution Logs */}
          <button
            onClick={() => setActiveTab("sql_logs")}
            className={`px-4 py-2.5 rounded-xl transition-all flex items-center gap-2 shrink-0 ${
              activeTab === "sql_logs"
                ? "bg-purple-700 text-white shadow-xs"
                : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"
            }`}
          >
            <Clock className="w-4 h-4" />
            <span>SQL Execution Logs ({auditLogs.length})</span>
          </button>

          {/* TAB 3: Interactive SQL Terminal */}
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

          {/* TAB 4: Relational Schema & ER */}
          <button
            onClick={() => setActiveTab("schema")}
            className={`px-4 py-2.5 rounded-xl transition-all flex items-center gap-2 shrink-0 ${
              activeTab === "schema"
                ? "bg-blue-700 text-white shadow-xs"
                : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"
            }`}
          >
            <Layers className="w-4 h-4" />
            <span>Relational Schema</span>
          </button>
        </div>

        {/* ============================================================== */}
        {/* TAB 1: PARTNER VERIFICATIONS                                   */}
        {/* ============================================================== */}
        {activeTab === "verifications" && (
          <div className="space-y-8">
            {/* Pending NGO Accounts */}
            <div className="bg-white rounded-3xl border border-slate-200/80 shadow-xs overflow-hidden">
              <div className="p-6 border-b border-slate-100 flex items-center justify-between">
                <div>
                  <h2 className="text-lg font-bold text-slate-900">Pending NGO Shelter Applications</h2>
                  <p className="text-xs text-slate-500">
                    Review and authorize or reject shelter accounts to grant surplus food claim privileges
                  </p>
                </div>
                <span className="text-xs font-black bg-amber-50 text-amber-800 px-3 py-1 rounded-full border border-amber-200">
                  {pendingShelters.length} Awaiting Verification
                </span>
              </div>

              {pendingShelters.length === 0 ? (
                <div className="p-10 text-center text-slate-400">
                  <CheckCircle2 className="w-12 h-12 text-emerald-500 mx-auto mb-2" />
                  <p className="text-xs font-bold text-slate-800">All partner applications have been reviewed!</p>
                  <p className="text-[11px] text-slate-400">No pending NGO accounts in queue.</p>
                </div>
              ) : (
                <div className="divide-y divide-slate-100">
                  {pendingShelters.map((shelter) => (
                    <div key={shelter.id} className="p-6 hover:bg-slate-50/60 transition-colors">
                      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                        <div className="space-y-1.5 flex-1">
                          <div className="flex items-center gap-2">
                            <span className="font-mono text-xs font-bold text-slate-600 bg-slate-100 px-2 py-0.5 rounded">
                              {shelter.id}
                            </span>
                            <span className="text-xs font-bold text-slate-500">Reg: {shelter.registrationNumber}</span>
                            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 uppercase">
                              PENDING REVIEW
                            </span>
                          </div>

                          <h3 className="text-base font-bold text-slate-900">{shelter.name}</h3>

                          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs text-slate-600 pt-1">
                            <div>
                              <span className="text-[10px] font-bold text-slate-400 uppercase block">Shelter Type</span>
                              <span className="font-semibold text-slate-800">{shelter.shelterType}</span>
                            </div>
                            <div>
                              <span className="text-[10px] font-bold text-slate-400 uppercase block">Bed Capacity</span>
                              <span className="font-semibold text-slate-800">{shelter.capacity} Residents</span>
                            </div>
                            <div>
                              <span className="text-[10px] font-bold text-slate-400 uppercase block">Daily Meal Intake</span>
                              <span className="font-semibold text-emerald-700">{shelter.dailyDemandMeals} Portions</span>
                            </div>
                            <div>
                              <span className="text-[10px] font-bold text-slate-400 uppercase block">Contact Person</span>
                              <span className="font-semibold text-slate-800">{shelter.contactPerson} ({shelter.phone})</span>
                            </div>
                          </div>

                          <p className="text-xs text-slate-500 pt-1">
                            <strong>Address:</strong> {shelter.address}, {shelter.city} • <strong>Email:</strong> {shelter.email}
                          </p>
                        </div>

                        {/* Approval / Rejection Actions */}
                        <div className="flex items-center gap-3 shrink-0">
                          <button
                            onClick={() => handleReject(shelter)}
                            className="px-4 py-2.5 rounded-xl border border-red-200 text-red-600 text-xs font-bold hover:bg-red-50 transition-colors flex items-center gap-1.5"
                          >
                            <UserX className="w-4 h-4" />
                            <span>Reject</span>
                          </button>
                          <button
                            onClick={() => handleApprove(shelter)}
                            className="px-5 py-2.5 rounded-xl bg-emerald-600 text-white text-xs font-bold hover:bg-emerald-700 transition-colors flex items-center gap-1.5 shadow-md shadow-emerald-600/20"
                          >
                            <UserCheck className="w-4 h-4" />
                            <span>Approve Partner</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Verified Partner Registry */}
            <div className="bg-white rounded-3xl border border-slate-200/80 shadow-xs overflow-hidden">
              <div className="p-6 border-b border-slate-100 flex items-center justify-between">
                <div>
                  <h2 className="text-lg font-bold text-slate-900">Accredited NGO Partner Registry</h2>
                  <p className="text-xs text-slate-500">
                    Active shelters authorized to claim surplus food batches from donor networks
                  </p>
                </div>
                <span className="text-xs font-bold bg-emerald-50 text-emerald-800 px-3 py-1 rounded-full border border-emerald-200">
                  {verifiedShelters.length} Verified Partners
                </span>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-50 border-b border-slate-100 text-slate-400 font-bold uppercase tracking-wider">
                    <tr>
                      <th className="px-6 py-3.5">ID</th>
                      <th className="px-6 py-3.5">Shelter Name</th>
                      <th className="px-6 py-3.5">Reg Number</th>
                      <th className="px-6 py-3.5">Shelter Type</th>
                      <th className="px-6 py-3.5">Capacity / Demand</th>
                      <th className="px-6 py-3.5">Contact Person</th>
                      <th className="px-6 py-3.5">Verification</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {verifiedShelters.map((s) => (
                      <tr key={s.id} className="hover:bg-slate-50/70">
                        <td className="px-6 py-4 font-mono font-bold text-slate-600">{s.id}</td>
                        <td className="px-6 py-4 font-bold text-slate-900">{s.name}</td>
                        <td className="px-6 py-4 text-slate-500 font-mono text-[11px]">{s.registrationNumber}</td>
                        <td className="px-6 py-4 font-semibold text-slate-700">{s.shelterType}</td>
                        <td className="px-6 py-4">
                          <strong className="text-slate-800">{s.capacity} beds</strong>
                          <span className="text-slate-400 block text-[11px]">({s.dailyDemandMeals} meals/day)</span>
                        </td>
                        <td className="px-6 py-4 text-slate-600">
                          {s.contactPerson} ({s.phone})
                        </td>
                        <td className="px-6 py-4">
                          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-50 text-emerald-800 border border-emerald-200">
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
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
        {/* TAB 2: SQL EXECUTION LOGS                                      */}
        {/* ============================================================== */}
        {activeTab === "sql_logs" && (
          <div className="bg-white rounded-3xl border border-slate-200/80 shadow-xs overflow-hidden">
            <div className="p-6 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="text-lg font-bold text-slate-900">SQL Transaction & Execution Logs</h2>
                <p className="text-xs text-slate-500">
                  Real-time transaction history recording INSERT, UPDATE, CLAIM, and DISPATCH operations for DBMS evaluation
                </p>
              </div>

              {/* Action Filter */}
              <div className="flex flex-wrap items-center gap-1.5 text-xs font-semibold">
                <span className="text-slate-400 text-xs mr-1">Filter Action:</span>
                {["ALL", "INSERT", "CLAIM", "UPDATE", "DISPATCH", "DELIVERY_CONFIRM"].map((act) => (
                  <button
                    key={act}
                    onClick={() => setActionFilter(act)}
                    className={`px-2.5 py-1 rounded-lg text-[11px] transition-colors ${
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

            <div className="divide-y divide-slate-100">
              {filteredAuditLogs.map((log) => {
                const isCopied = copiedLogId === log.id;
                const isInsert = log.action === "INSERT";
                const isClaim = log.action === "CLAIM";
                const isUpdate = log.action === "UPDATE";
                const isDispatch = log.action === "DISPATCH";
                const isConfirm = log.action === "DELIVERY_CONFIRM";

                return (
                  <div key={log.id} className="p-6 hover:bg-slate-50/60 transition-colors">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 mb-2">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-xs font-bold text-slate-500 bg-slate-100 px-2 py-0.5 rounded">
                          {log.id}
                        </span>
                        <span
                          className={`text-[10px] font-black px-2 py-0.5 rounded-full uppercase tracking-wider ${
                            isInsert
                              ? "bg-emerald-100 text-emerald-800"
                              : isClaim
                              ? "bg-amber-100 text-amber-800"
                              : isDispatch
                              ? "bg-blue-100 text-blue-800"
                              : isConfirm
                              ? "bg-purple-100 text-purple-800"
                              : "bg-slate-100 text-slate-800"
                          }`}
                        >
                          {log.action} &rarr; {log.tableName}
                        </span>
                        <span className="text-xs text-slate-400">{log.timestamp}</span>
                      </div>

                      <span className="text-xs text-slate-500 font-semibold">Actor: {log.actor}</span>
                    </div>

                    <p className="text-xs font-bold text-slate-800 mb-2">{log.details}</p>

                    {/* Raw SQL Query Code Block */}
                    <div className="relative rounded-2xl bg-slate-950 text-emerald-300 p-4 font-mono text-[11px] overflow-x-auto border border-slate-800 shadow-inner">
                      <button
                        onClick={() => copyToClipboard(log.sqlStatement, log.id)}
                        className="absolute right-3 top-3 p-1.5 rounded-lg text-slate-400 hover:text-white bg-slate-800 hover:bg-slate-700 transition-colors"
                        title="Copy SQL Query"
                      >
                        {isCopied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                      </button>
                      <pre className="pr-12 whitespace-pre-wrap">{log.sqlStatement}</pre>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* ============================================================== */}
        {/* TAB 3: SQL QUERY RUNNER                                        */}
        {/* ============================================================== */}
        {activeTab === "sql_console" && (
          <div className="space-y-6">
            <div className="bg-slate-950 rounded-3xl p-6 border border-slate-800 shadow-2xl text-white">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <Terminal className="w-5 h-5 text-emerald-400" />
                  <h3 className="font-bold text-sm">Interactive SQL Terminal</h3>
                </div>
                <div className="text-[11px] text-slate-400 font-mono">
                  Engine: Relational In-Memory Emulator (SQLite Compliant)
                </div>
              </div>

              {/* Sample Queries Bar */}
              <div className="flex flex-wrap items-center gap-2 mb-4">
                <span className="text-xs font-bold text-slate-400">Sample Queries:</span>
                {[
                  { title: "Available Batches", sql: "SELECT * FROM FOOD_LISTINGS WHERE status = 'available';" },
                  { title: "Claims & OTPs", sql: "SELECT * FROM CLAIMS;" },
                  { title: "Category Breakdown", sql: "SELECT category, count(*), sum(servings) FROM FOOD_LISTINGS GROUP BY category;" },
                  { title: "Verified NGOs", sql: "SELECT * FROM SHELTERS;" },
                ].map((item, idx) => (
                  <button
                    key={idx}
                    onClick={() => {
                      setSqlInput(item.sql);
                      const res = executeSql(item.sql);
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
                    placeholder="Enter SQL statement (e.g., SELECT * FROM FOOD_LISTINGS;)..."
                  />
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-xs text-slate-400">Standard SELECT, WHERE, COUNT, and GROUP BY statements supported.</span>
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

            {/* Query Result Output */}
            {queryResult && (
              <div className="bg-white rounded-3xl border border-slate-200/80 shadow-xs overflow-hidden">
                <div className="p-4 bg-slate-50 border-b border-slate-100 flex items-center justify-between text-xs">
                  <div className="flex items-center gap-3">
                    <span className="font-bold text-slate-800">Query Output:</span>
                    <span className="text-emerald-700 font-semibold">{queryResult.rowsAffected} records returned</span>
                  </div>
                  <div className="text-slate-500 font-mono">Execution Time: {queryResult.executionTimeMs} ms</div>
                </div>

                {queryResult.rows.length === 0 ? (
                  <div className="p-8 text-center text-xs text-slate-500">Query executed successfully. 0 records matched.</div>
                ) : (
                  <div className="overflow-x-auto max-h-96">
                    <table className="w-full text-left text-xs font-mono">
                      <thead className="bg-slate-100 text-slate-700 font-bold uppercase sticky top-0">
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
        {/* TAB 4: RELATIONAL SCHEMA                                       */}
        {/* ============================================================== */}
        {activeTab === "schema" && (
          <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-xs space-y-6">
            <div>
              <h3 className="text-base font-bold text-slate-900 mb-1">Normalized Relational Database Schema</h3>
              <p className="text-xs text-slate-500">
                Third Normal Form (3NF) design implemented for academic DBMS project demonstration.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              <div className="rounded-2xl border border-slate-200 p-4 bg-slate-50/50">
                <span className="font-mono font-bold text-xs text-emerald-800 block mb-2">FOOD_LISTINGS</span>
                <ul className="text-xs font-mono space-y-1 text-slate-600">
                  <li><strong className="text-slate-900">id</strong> VARCHAR(20) [PK]</li>
                  <li><strong className="text-slate-900">donor_id</strong> VARCHAR(20) [FK &rarr; DONORS.id]</li>
                  <li><strong className="text-slate-900">title</strong> VARCHAR(120) NOT NULL</li>
                  <li><strong className="text-slate-900">category</strong> ENUM(...)</li>
                  <li><strong className="text-slate-900">servings</strong> INTEGER CHECK(&gt;0)</li>
                  <li><strong className="text-slate-900">status</strong> ENUM(&#39;available&#39;,&#39;claimed&#39;,&#39;completed&#39;)</li>
                  <li><strong className="text-slate-900">verification_code</strong> VARCHAR(10)</li>
                </ul>
              </div>

              <div className="rounded-2xl border border-slate-200 p-4 bg-slate-50/50">
                <span className="font-mono font-bold text-xs text-blue-800 block mb-2">NGO_SHELTERS</span>
                <ul className="text-xs font-mono space-y-1 text-slate-600">
                  <li><strong className="text-slate-900">id</strong> VARCHAR(20) [PK]</li>
                  <li><strong className="text-slate-900">name</strong> VARCHAR(120) NOT NULL</li>
                  <li><strong className="text-slate-900">reg_number</strong> VARCHAR(40) UNIQUE</li>
                  <li><strong className="text-slate-900">capacity</strong> INTEGER NOT NULL</li>
                  <li><strong className="text-slate-900">daily_demand</strong> INTEGER NOT NULL</li>
                  <li><strong className="text-slate-900">verification_status</strong> ENUM(&#39;verified&#39;,&#39;pending&#39;,&#39;rejected&#39;)</li>
                  <li><strong className="text-slate-900">verified</strong> BOOLEAN DEFAULT FALSE</li>
                </ul>
              </div>

              <div className="rounded-2xl border border-slate-200 p-4 bg-slate-50/50">
                <span className="font-mono font-bold text-xs text-purple-800 block mb-2">CLAIMS & AUDIT_LOGS</span>
                <ul className="text-xs font-mono space-y-1 text-slate-600">
                  <li><strong className="text-slate-900">id</strong> VARCHAR(20) [PK]</li>
                  <li><strong className="text-slate-900">listing_id</strong> VARCHAR(20) [FK &rarr; LISTINGS.id]</li>
                  <li><strong className="text-slate-900">ngo_id</strong> VARCHAR(20) [FK &rarr; SHELTERS.id]</li>
                  <li><strong className="text-slate-900">action</strong> ENUM(&#39;INSERT&#39;,&#39;CLAIM&#39;,&#39;UPDATE&#39;)</li>
                  <li><strong className="text-slate-900">sql_statement</strong> TEXT NOT NULL</li>
                  <li><strong className="text-slate-900">timestamp</strong> TIMESTAMP NOT NULL</li>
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
