import React from "react";
import Link from "next/link";
import { SproutIcon, MailIcon, PhoneIcon, MapPinIcon } from "./Icons";

export function Footer() {
  return (
    <footer className="bg-[#022c22] text-zinc-400 text-sm border-t border-[#064e3b]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          
          {/* Brand Info (2 cols) */}
          <div className="lg:col-span-2 space-y-4">
            <Link href="/#hero" className="flex items-center gap-3 group">
              <div className="w-10 h-10 rounded-xl bg-[#059669] flex items-center justify-center text-white shadow-md shadow-[#059669]/25 group-hover:scale-105 transition-transform">
                <SproutIcon className="w-5 h-5" />
              </div>
              <div className="flex flex-col">
                <span className="font-extrabold text-xl tracking-tight text-white group-hover:text-[#10B981] transition-colors">
                  Nourish<span className="text-[#10B981]">Bridge</span>
                </span>
                <span className="text-[10px] uppercase tracking-wider text-emerald-400/80 font-semibold">
                  Food Donation & Redistribution System
                </span>
              </div>
            </Link>

            <p className="text-xs text-zinc-400 leading-relaxed max-w-sm pt-2">
              A community-driven redistribution network bridging surplus food from businesses, caterers, 
              and households with local shelters and families in need. Zero hunger, zero waste.
            </p>

            <div className="pt-2 text-xs text-zinc-500">
              <p className="font-semibold text-zinc-400">Database Management Systems (DBMS) Capstone</p>
              <p>Designed with relational modeling, role-based distribution, and live parcel tracking.</p>
            </div>
          </div>

          {/* Quick Navigation Links */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">Platform Links</h4>
            <ul className="space-y-2 text-xs">
              <li>
                <Link href="/#hero" className="hover:text-[#10B981] transition-colors">Home</Link>
              </li>
              <li>
                <Link href="/#about" className="hover:text-[#10B981] transition-colors">About Us</Link>
              </li>
              <li>
                <Link href="/#how-it-works" className="hover:text-[#10B981] transition-colors">How It Works</Link>
              </li>
              <li>
                <Link href="/#impact" className="hover:text-[#10B981] transition-colors">Impact & Mission</Link>
              </li>
              <li>
                <Link href="/#action" className="hover:text-[#10B981] transition-colors">Get Involved</Link>
              </li>
              <li>
                <Link href="/#contact" className="hover:text-[#10B981] transition-colors">Contact Support</Link>
              </li>
              <li>
                <Link href="/privacy" className="text-[#10B981] font-medium hover:underline flex items-center gap-1.5">
                  <span>Privacy Policy</span>
                  <span className="text-[10px] bg-emerald-500/20 text-emerald-300 px-1.5 py-0.5 rounded">Updated</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Donors & Community */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">Community Roles</h4>
            <ul className="space-y-2 text-xs">
              <li>
                <span className="text-zinc-300">Restaurant Donors</span>
              </li>
              <li>
                <span className="text-zinc-300">Event & Wedding Caterers</span>
              </li>
              <li>
                <span className="text-zinc-300">Registered NGOs & Shelters</span>
              </li>
              <li>
                <span className="text-zinc-300">Community Kitchens</span>
              </li>
              <li>
                <span className="text-zinc-300">Volunteer Couriers</span>
              </li>
              <li>
                <span className="text-zinc-300">Food Safety Guidelines</span>
              </li>
            </ul>
          </div>

          {/* Contact Placeholders */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">Contact & Desk</h4>
            <ul className="space-y-2.5 text-xs text-zinc-400">
              <li className="flex items-center gap-2">
                <MailIcon className="w-4 h-4 text-[#10B981] shrink-0" />
                <span>support@nourishbridge.org</span>
              </li>
              <li className="flex items-center gap-2">
                <PhoneIcon className="w-4 h-4 text-[#10B981] shrink-0" />
                <span>+1 (800) 555-NOURISH</span>
              </li>
              <li className="flex items-center gap-2">
                <MapPinIcon className="w-4 h-4 text-[#10B981] shrink-0" />
                <span>DBMS Project Hub, Campus Center</span>
              </li>
            </ul>

            <div className="pt-3">
              <a
                href="#hero"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-[11px] font-semibold text-zinc-300 border border-white/10 transition-colors"
              >
                ↑ Back to top
              </a>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-[#064e3b] flex flex-col sm:flex-row items-center justify-between text-xs text-zinc-500 gap-4">
          <p>© 2026 NourishBridge — Food Donation and Redistribution System. All rights reserved.</p>
          <div className="flex items-center gap-4 text-xs">
            <Link href="/privacy" className="text-zinc-400 hover:text-[#10B981] transition-colors underline-offset-4 hover:underline">
              Privacy Policy
            </Link>
            <span>•</span>
            <Link href="/#about" className="text-zinc-400 hover:text-[#10B981] transition-colors">
              DBMS Architecture
            </Link>
            <span>•</span>
            <span className="text-[#10B981] font-medium">Emerald & Mint Eco Theme</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
