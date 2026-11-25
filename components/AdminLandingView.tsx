"use client";

import React from "react";
import Link from "next/link";
import {
  Database,
  Terminal,
  ShieldCheck,
  Activity,
  Layers,
  RotateCcw,
  UserCheck,
  CheckCircle2,
  Users,
  Truck,
  ArrowRight,
  Sparkles,
  Table,
  Clock,
} from "lucide-react";
import { useDatabase } from "@/context/DatabaseContext";

export function AdminLandingView() {
  const { shelters, drivers, userAccounts, auditLogs, listings, claims, resetDatabase } = useDatabase();

  const pendingShelters = shelters.filter(
    (s) => s.verificationStatus === "pending" || (!s.verified && s.verificationStatus !== "rejected")
  );

  return (
    <div className="space-y-12 py-8">
      {/* Admin Hero Section matching emerald/sage website theme */}
      <section className="relative overflow-hidden bg-white rounded-3xl p-8 sm:p-14 border border-slate-200/80 shadow-xs">
        <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none -z-10" />
        <div className="relative z-10 max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-xs font-bold text-emerald-800 uppercase tracking-wider mb-6">
            <span className="w-2 h-2 rounded-full bg-emerald-600 animate-pulse" />
            <span>DBMS Administrator Control Center • MySQL 8.0 Live</span>
          </div>

          <h1 className="text-4xl sm:text-5xl font-black text-slate-900 tracking-tight leading-tight">
            Database Operations & <br />
            <span className="text-emerald-600">Platform Supervision.</span>
          </h1>

          <p className="mt-5 text-base sm:text-lg text-slate-600 leading-relaxed font-normal">
            Welcome to the centralized system administration desk. Manage partner credentials, authorize NGO legal 
            certifications, monitor ACID transactional audit trails, and execute direct SQL statements across the relational database.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
            <Link
              href="/dashboard/admin"
              className="inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-2xl bg-emerald-600 text-white font-bold text-base shadow-lg shadow-emerald-600/25 hover:bg-emerald-700 hover:shadow-xl active:scale-[0.98] transition-all"
            >
              <Database className="w-5 h-5 text-emerald-100" />
              <span>Open DBMS Admin Console</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <button
              onClick={() => {
                if (confirm("Reset DBMS tables and partner records to initial seed dataset?")) {
                  resetDatabase();
                }
              }}
              className="inline-flex items-center justify-center gap-2 px-5 py-4 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-sm transition-all border border-slate-200"
            >
              <RotateCcw className="w-4 h-4 text-slate-500" />
              <span>Reseed Database</span>
            </button>
          </div>
        </div>

        {/* Database Quick Counters */}
        <div className="mt-12 pt-8 border-t border-slate-100 grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div className="p-4 rounded-2xl bg-slate-50/80 border border-slate-100">
            <div className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">Registered Accounts</div>
            <div className="text-2xl font-black text-slate-900 mt-1">{userAccounts.length}</div>
            <div className="text-[11px] text-slate-500 mt-0.5">Active users & roles</div>
          </div>
          <div className="p-4 rounded-2xl bg-slate-50/80 border border-slate-100">
            <div className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">Pending Shelters</div>
            <div className="text-2xl font-black text-amber-600 mt-1">{pendingShelters.length}</div>
            <div className="text-[11px] text-slate-500 mt-0.5">Awaiting verification</div>
          </div>
          <div className="p-4 rounded-2xl bg-slate-50/80 border border-slate-100">
            <div className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">Total Listings</div>
            <div className="text-2xl font-black text-emerald-700 mt-1">{listings.length}</div>
            <div className="text-[11px] text-slate-500 mt-0.5">Food batches recorded</div>
          </div>
          <div className="p-4 rounded-2xl bg-slate-50/80 border border-slate-100">
            <div className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">Audit Log Trail</div>
            <div className="text-2xl font-black text-slate-900 mt-1">{auditLogs.length}</div>
            <div className="text-[11px] text-slate-500 mt-0.5">Recorded SQL actions</div>
          </div>
        </div>
      </section>

      {/* 4 Admin Quick-Action Modules */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
        <Link
          href="/dashboard/admin"
          className="p-6 rounded-3xl bg-white border border-slate-200/80 hover:border-emerald-300 hover:shadow-md transition-all flex flex-col justify-between group"
        >
          <div>
            <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-700 flex items-center justify-center mb-4 group-hover:scale-105 transition-transform">
              <UserCheck className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-slate-900 text-base mb-1">Partner Verifications</h3>
            <p className="text-xs text-slate-500 leading-relaxed">
              Review legal NGO registration certificates and approve or reject shelter credentials.
            </p>
          </div>
          <div className="mt-5 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-emerald-700">
            <span>{pendingShelters.length} Pending Review</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
          </div>
        </Link>

        <Link
          href="/dashboard/admin"
          className="p-6 rounded-3xl bg-white border border-slate-200/80 hover:border-emerald-300 hover:shadow-md transition-all flex flex-col justify-between group"
        >
          <div>
            <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-700 flex items-center justify-center mb-4 group-hover:scale-105 transition-transform">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-slate-900 text-base mb-1">User Account Management</h3>
            <p className="text-xs text-slate-500 leading-relaxed">
              Provision new NGO and Admin credentials directly in the MySQL user_accounts table.
            </p>
          </div>
          <div className="mt-5 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-blue-700">
            <span>{userAccounts.length} Active Accounts</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
          </div>
        </Link>

        <Link
          href="/dashboard/admin"
          className="p-6 rounded-3xl bg-white border border-slate-200/80 hover:border-emerald-300 hover:shadow-md transition-all flex flex-col justify-between group"
        >
          <div>
            <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-700 flex items-center justify-center mb-4 group-hover:scale-105 transition-transform">
              <Terminal className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-slate-900 text-base mb-1">Interactive SQL Console</h3>
            <p className="text-xs text-slate-500 leading-relaxed">
              Execute live SELECT, JOIN, and aggregate SQL queries on MySQL with millisecond execution metrics.
            </p>
          </div>
          <div className="mt-5 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-emerald-700">
            <span>Query Runner Ready</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
          </div>
        </Link>

        <Link
          href="/dashboard/admin"
          className="p-6 rounded-3xl bg-white border border-slate-200/80 hover:border-emerald-300 hover:shadow-md transition-all flex flex-col justify-between group"
        >
          <div>
            <div className="w-12 h-12 rounded-2xl bg-purple-50 text-purple-700 flex items-center justify-center mb-4 group-hover:scale-105 transition-transform">
              <Clock className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-slate-900 text-base mb-1">ACID Transaction Logs</h3>
            <p className="text-xs text-slate-500 leading-relaxed">
              Inspect immutable audit records with exact timestamps and raw SQL statement logs.
            </p>
          </div>
          <div className="mt-5 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-purple-700">
            <span>{auditLogs.length} Logged Transactions</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
          </div>
        </Link>
      </section>
    </div>
  );
}
