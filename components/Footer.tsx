import React from "react";
import Link from "next/link";
import {
  Sprout,
  Mail,
  Phone,
  MapPin,
  ExternalLink,
  Database,
  UtensilsCrossed,
  Building2,
  ShoppingBag,
  ShieldCheck,
  Award,
} from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-400 text-sm border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand Info (2 cols) */}
          <div className="lg:col-span-2 space-y-4">
            <Link href="/" className="flex items-center gap-3 group">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-600 to-teal-700 flex items-center justify-center text-white shadow-md shadow-emerald-900/30 group-hover:scale-105 transition-transform">
                <Sprout className="w-5 h-5 text-emerald-100" />
              </div>
              <div className="flex flex-col">
                <span className="font-extrabold text-xl tracking-tight text-white group-hover:text-emerald-400 transition-colors">
                  Nourish<span className="text-emerald-400">Bridge</span>
                </span>
                <span className="text-[10px] uppercase tracking-wider text-emerald-400/80 font-bold">
                  Food Donation & Redistribution DBMS
                </span>
              </div>
            </Link>

            <p className="text-xs text-slate-400 leading-relaxed max-w-sm pt-2">
              A community-driven redistribution network bridging surplus food from businesses, caterers, 
              and households with local shelters and families in need. Zero hunger, zero waste.
            </p>

            <div className="pt-2 text-xs text-slate-500">
              <p className="font-bold text-slate-300">Database Management Systems (DBMS) Mini-Project</p>
              <p>Relational normalization, live ACID transaction logging, and role-based dispatch.</p>
            </div>
          </div>

          {/* Platform Links */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">Platform Links</h4>
            <ul className="space-y-2 text-xs">
              <li>
                <Link href="/" className="hover:text-emerald-400 transition-colors">Home</Link>
              </li>
              <li>
                <Link href="/dashboard/donor" className="hover:text-emerald-400 transition-colors">Donate Food</Link>
              </li>
              <li>
                <Link href="/dashboard/ngo" className="hover:text-emerald-400 transition-colors">Community Food Relief</Link>
              </li>
              <li>
                <Link href="/#about" className="hover:text-emerald-400 transition-colors">About Us</Link>
              </li>
              <li>
                <Link href="/#how-it-works" className="hover:text-emerald-400 transition-colors">How It Works</Link>
              </li>
              <li>
                <Link href="/#impact" className="hover:text-emerald-400 transition-colors">Impact & Mission</Link>
              </li>
              <li>
                <Link href="/privacy" className="hover:text-emerald-400 transition-colors">Privacy Policy</Link>
              </li>
            </ul>
          </div>

          {/* Donor Services & Compliance */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">Donor Services</h4>
            <ul className="space-y-2 text-xs">
              <li>
                <Link href="/dashboard/donor" className="hover:text-emerald-400 transition-colors flex items-center gap-1.5">
                  <UtensilsCrossed className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Post Surplus Food</span>
                </Link>
              </li>
              <li>
                <Link href="/donor/partners" className="hover:text-emerald-400 transition-colors flex items-center gap-1.5">
                  <Building2 className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Verified Relief Centers</span>
                </Link>
              </li>
              <li>
                <Link href="/donor/safety" className="hover:text-emerald-400 transition-colors flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                  <span>FSSAI Safety Protocol</span>
                </Link>
              </li>
              <li>
                <Link href="/donor/impact" className="hover:text-emerald-400 transition-colors flex items-center gap-1.5">
                  <Award className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Impact & Certificate</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* DBMS Portals */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">System Portals</h4>
            <ul className="space-y-2 text-xs">
              <li>
                <Link href="/dashboard/donor" className="hover:text-emerald-400 transition-colors flex items-center gap-1.5">
                  <UtensilsCrossed className="w-3.5 h-3.5 text-emerald-500" />
                  <span>Donate Food</span>
                </Link>
              </li>
              <li>
                <Link href="/dashboard/ngo" className="hover:text-emerald-400 transition-colors flex items-center gap-1.5">
                  <Building2 className="w-3.5 h-3.5 text-blue-500" />
                  <span>Community Food Relief</span>
                </Link>
              </li>
              <li>
                <Link href="/dashboard/admin" className="hover:text-emerald-400 transition-colors flex items-center gap-1.5">
                  <Database className="w-3.5 h-3.5 text-purple-400" />
                  <span>DBMS Admin & SQL Console</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">Contact & Desk</h4>
            <ul className="space-y-2.5 text-xs text-slate-400">
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>support@nourishbridge.org</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>+91 (080) 4123-9000</span>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>Koramangala, Bengaluru, Karnataka</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>© 2026 NourishBridge Redistribution Network. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="/dashboard/admin" className="hover:text-emerald-400 transition-colors flex items-center gap-1">
              <Database className="w-3.5 h-3.5" />
              <span>SQL Audit Console</span>
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
