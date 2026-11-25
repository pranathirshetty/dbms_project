"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { useDatabase } from "@/context/DatabaseContext";
import { ShieldCheck, CheckCircle2, Building2, Database, ArrowRight } from "lucide-react";

export default function LoginPage() {
  const router = useRouter();
  const { currentUser, login } = useDatabase();
  const [role, setRole] = useState<"ngo" | "admin">("ngo");
  const [username, setUsername] = useState("ngo");
  const [password, setPassword] = useState("ngo");
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  // If already logged in, redirect to respective dashboard
  useEffect(() => {
    if (currentUser) {
      if (currentUser.role === "admin") {
        router.push("/dashboard/admin");
      } else if (currentUser.role === "ngo") {
        router.push("/dashboard/ngo");
      }
    }
  }, [currentUser, router]);

  const handleRoleSelect = (selectedRole: "ngo" | "admin") => {
    setRole(selectedRole);
    if (selectedRole === "ngo") {
      setUsername("ngo");
      setPassword("ngo");
    } else {
      setUsername("admin");
      setPassword("admin");
    }
    setError(null);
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
        if (res.user?.role === "admin") {
          router.push("/dashboard/admin");
        } else {
          router.push("/dashboard/ngo");
        }
      }, 600);
    } else {
      setError(res.error || "Invalid credentials. Please verify your username and password.");
    }
  };

  return (
    <div className="min-h-screen bg-[#FAFCFA] flex flex-col font-sans">
      <Navbar />

      <main className="flex-1 flex items-center justify-center px-4 sm:px-6 py-12">
        <div className="w-full max-w-md bg-white rounded-3xl shadow-xl border border-slate-200/90 overflow-hidden">
          {/* Header */}
          <div className="px-6 py-6 bg-gradient-to-br from-slate-50 to-emerald-50/40 border-b border-slate-100 flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-emerald-600 text-white flex items-center justify-center shadow-md shadow-emerald-600/20">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-lg font-black text-slate-900">Partner & Admin Login</h1>
              <p className="text-xs text-slate-500">Access verified shelter dispatch or DBMS console</p>
            </div>
          </div>

          {/* Body */}
          <div className="p-6 sm:p-8">
            {successMsg ? (
              <div className="py-8 text-center space-y-3">
                <div className="w-14 h-14 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-600 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h2 className="text-xl font-bold text-slate-900">Verified & Logged In</h2>
                <p className="text-xs text-slate-500">{successMsg}</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                {error && (
                  <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-semibold">
                    {error}
                  </div>
                )}

                {/* Role Switcher */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-2">Select Access Role</label>
                  <div className="grid grid-cols-2 gap-2 p-1.5 rounded-2xl bg-slate-100 text-xs font-semibold">
                    <button
                      type="button"
                      onClick={() => handleRoleSelect("ngo")}
                      className={`py-2.5 px-3 rounded-xl transition-all flex items-center justify-center gap-2 ${
                        role === "ngo"
                          ? "bg-white text-blue-900 shadow-xs font-bold"
                          : "text-slate-600 hover:text-slate-900"
                      }`}
                    >
                      <Building2 className="w-3.5 h-3.5 text-blue-600" />
                      <span>Community NGO</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleRoleSelect("admin")}
                      className={`py-2.5 px-3 rounded-xl transition-all flex items-center justify-center gap-2 ${
                        role === "admin"
                          ? "bg-white text-purple-900 shadow-xs font-bold"
                          : "text-slate-600 hover:text-slate-900"
                      }`}
                    >
                      <Database className="w-3.5 h-3.5 text-purple-600" />
                      <span>DBMS Admin</span>
                    </button>
                  </div>
                </div>

                {/* Demo Quick-Fill Pill */}
                <div className="p-3 rounded-xl bg-emerald-50/70 border border-emerald-200/80 text-[11px] text-slate-700 flex items-center justify-between">
                  <span>
                    Demo Credentials: <strong className="text-emerald-950 font-mono">{role}</strong> /{" "}
                    <strong className="text-emerald-950 font-mono">{role}</strong>
                  </span>
                  <span className="text-[10px] bg-emerald-600 text-white font-bold px-2 py-0.5 rounded-full">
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
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-medium focus:ring-2 focus:ring-emerald-500 focus:outline-hidden"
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
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-medium focus:ring-2 focus:ring-emerald-500 focus:outline-hidden"
                  />
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={isLoading}
                    className="w-full py-3 px-6 rounded-xl bg-emerald-600 text-white font-bold text-xs shadow-md shadow-emerald-600/25 hover:bg-emerald-700 hover:shadow-lg transition-all cursor-pointer disabled:opacity-50 flex items-center justify-center gap-2"
                  >
                    <span>{isLoading ? "Verifying Credentials..." : "Access Portal"}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>

                <div className="text-center pt-2">
                  <Link href="/" className="text-xs text-slate-500 hover:text-emerald-700 font-medium">
                    &larr; Return to Home
                  </Link>
                </div>
              </form>
            )}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

