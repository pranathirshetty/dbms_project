"use client";

import React, { useState } from "react";
import Link from "next/link";
import { SproutIcon, MenuIcon, CloseIcon, HeartHandIcon } from "./Icons";

interface NavbarProps {
  onOpenDonateModal?: () => void;
  onOpenLoginModal?: () => void;
}

export function Navbar({ onOpenDonateModal, onOpenLoginModal }: NavbarProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navLinks = [
    { name: "Home", href: "/#hero" },
    { name: "About Us", href: "/#about" },
    { name: "How It Works", href: "/#how-it-works" },
    { name: "Impact", href: "/#impact" },
    { name: "Contact", href: "/#contact" },
  ];

  return (
    <header className="sticky top-0 z-50 w-full glass-nav transition-all duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/#hero" className="flex items-center gap-3 group">
            <div className="w-11 h-11 rounded-2xl bg-[#059669] flex items-center justify-center text-white shadow-md shadow-[#059669]/25 group-hover:scale-105 transition-transform">
              <SproutIcon className="w-6 h-6" />
            </div>
            <div className="flex flex-col">
              <span className="font-extrabold text-xl tracking-tight text-zinc-900 group-hover:text-[#059669] transition-colors flex items-center gap-1.5">
                Nourish<span className="text-[#059669]">Bridge</span>
              </span>
              <span className="text-[11px] font-semibold text-zinc-600 tracking-wider uppercase">
                Food Redistribution Network
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-sm font-medium text-zinc-800 hover:text-[#059669] transition-colors relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-[#10B981] hover:after:w-full after:transition-all"
              >
                {link.name}
              </Link>
            ))}
          </nav>

          {/* CTA Buttons */}
          <div className="hidden sm:flex items-center gap-3">
            <button
              onClick={onOpenLoginModal}
              className="px-4 py-2 text-sm font-semibold text-zinc-800 hover:text-zinc-950 transition-colors rounded-xl hover:bg-zinc-100"
            >
              Sign In
            </button>
            <button
              onClick={onOpenDonateModal}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#059669] text-white text-sm font-semibold shadow-md shadow-[#059669]/30 hover:bg-[#047857] hover:shadow-lg hover:shadow-[#059669]/40 active:scale-95 transition-all"
            >
              <HeartHandIcon className="w-4 h-4" />
              <span>Donate Food</span>
            </button>
          </div>

          {/* Mobile menu trigger */}
          <div className="flex items-center gap-2 sm:hidden">
            <button
              onClick={onOpenDonateModal}
              className="inline-flex items-center px-3 py-1.5 rounded-full bg-[#059669] text-white text-xs font-semibold shadow-sm"
            >
              Donate
            </button>
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 rounded-xl text-zinc-600 hover:text-zinc-900 hover:bg-zinc-100 focus:outline-none"
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? <CloseIcon className="w-6 h-6" /> : <MenuIcon className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {isMobileMenuOpen && (
        <div className="md:hidden border-t border-zinc-200/80 bg-white/95 backdrop-blur-md px-4 pt-3 pb-6 shadow-xl animate-in slide-in-from-top duration-200">
          <div className="flex flex-col space-y-3">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="px-3 py-2 rounded-lg text-base font-medium text-zinc-800 hover:bg-[#ECFDF5] hover:text-[#047857] transition-colors"
              >
                {link.name}
              </Link>
            ))}
            <div className="pt-3 border-t border-zinc-100 flex flex-col gap-2.5">
              <button
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  onOpenDonateModal?.();
                }}
                className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#059669] text-white font-semibold shadow-md"
              >
                <HeartHandIcon className="w-5 h-5" />
                Donate Food Now
              </button>
              <button
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  onOpenLoginModal?.();
                }}
                className="w-full text-center px-4 py-2.5 rounded-xl border border-zinc-200 text-sm font-semibold text-zinc-800 hover:bg-zinc-50"
              >
                Sign In / Get Started
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
