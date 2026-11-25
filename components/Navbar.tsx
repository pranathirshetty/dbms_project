"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useDatabase } from "@/context/DatabaseContext";
import {
  Sprout,
  Menu,
  X,
  Home,
  ShoppingBag,
  UtensilsCrossed,
  Building2,
  Database,
  PlusCircle,
  Sparkles,
  User,
  LogOut,
  LogIn,
  ShieldCheck,
  Award,
  ChevronDown,
} from "lucide-react";
import { LoginModal } from "@/components/Modals";

interface NavbarProps {
  onOpenDonateModal?: () => void;
  onOpenLoginModal?: () => void;
}

export function Navbar({ onOpenDonateModal, onOpenLoginModal }: NavbarProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isInternalLoginOpen, setIsInternalLoginOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  const { currentUser, logout } = useDatabase();

  const handleOpenLogin = () => {
    if (onOpenLoginModal) {
      onOpenLoginModal();
    } else {
      setIsInternalLoginOpen(true);
    }
  };

  // Role-based navigation items
  interface NavItem {
    name: string;
    href: string;
    icon: any;
    exact?: boolean;
    badge?: string;
  }

  const getNavItems = (): NavItem[] => {
    // 1. ADMIN USER: Sees ONLY Admin console and Home
    if (currentUser?.role === "admin") {
      return [
        {
          name: "Home",
          href: "/",
          icon: Home,
          exact: true,
        },
        {
          name: "Admin Console & DBMS",
          href: "/dashboard/admin",
          icon: Database,
        },
      ];
    }

    // 2. NGO / RELIEF PARTNER USER: Sees Community Food Relief (Browse & Claim surplus)
    if (currentUser?.role === "ngo") {
      return [
        {
          name: "Home",
          href: "/",
          icon: Home,
          exact: true,
        },
        {
          name: "Community Food Relief",
          href: "/dashboard/ngo",
          icon: Building2,
        },
      ];
    }

    // 3. REGULAR / DONOR (Default visitor): Sees clean Home and Donate Food
    return [
      {
        name: "Home",
        href: "/",
        icon: Home,
        exact: true,
      },
      {
        name: "Donate Food",
        href: "/dashboard/donor",
        icon: UtensilsCrossed,
      },
    ];
  };

  const donorResourceLinks = [
    {
      name: "Relief Partners",
      desc: "Verified shelters & community kitchens",
      href: "/donor/partners",
      icon: Building2,
    },
    {
      name: "Safety Guidelines",
      desc: "FSSAI food quality & handover rules",
      href: "/donor/safety",
      icon: ShieldCheck,
    },
    {
      name: "Impact Certificate",
      desc: "Carbon saved & green donor award",
      href: "/donor/impact",
      icon: Award,
    },
  ];

  const navItems = getNavItems();

  const isLinkActive = (item: (typeof navItems)[0]) => {
    if (item.exact) {
      return pathname === item.href;
    }
    return pathname === item.href || pathname.startsWith(item.href + "/");
  };

  return (
    <>
      <header className="sticky top-0 z-50 w-full bg-white/95 backdrop-blur-md border-b border-slate-200/90 shadow-xs transition-all duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo & Brand Identity */}
          <Link href="/" className="flex items-center gap-3 group shrink-0">
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-emerald-600 to-teal-700 flex items-center justify-center text-white shadow-md shadow-emerald-600/25 group-hover:scale-105 transition-transform">
              <Sprout className="w-6 h-6 text-emerald-100" />
            </div>
            <div className="flex flex-col">
              <span className="font-extrabold text-xl tracking-tight text-slate-900 group-hover:text-emerald-600 transition-colors flex items-center gap-1">
                Nourish<span className="text-emerald-600">Bridge</span>
              </span>
              <span className="text-[10px] font-bold text-slate-500 tracking-wider uppercase">
                Food Redistribution
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1.5 xl:gap-2">
            {navItems.map((item) => {
              const active = isLinkActive(item);
              const Icon = item.icon;

              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${active
                    ? "bg-emerald-50 text-emerald-800 border border-emerald-200/80 shadow-xs"
                    : "text-slate-600 hover:text-slate-900 hover:bg-slate-100/80"
                    }`}
                >
                  <Icon
                    className={`w-4 h-4 shrink-0 ${active
                      ? "text-emerald-600"
                      : "text-slate-400 group-hover:text-slate-600"
                      }`}
                  />
                  <span>{item.name}</span>
                  {item.badge && (
                    <span className="text-[9px] uppercase font-extrabold px-1.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-300">
                      {item.badge}
                    </span>
                  )}
                </Link>
              );
            })}

            {/* Clean Dropdown for Donor Resources (Public / Donor only) */}
            {(!currentUser || currentUser.role === "donor") && (
              <div className="relative group">
                <button
                  type="button"
                  className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    pathname.startsWith("/donor/")
                      ? "bg-emerald-50 text-emerald-800 border border-emerald-200/80 shadow-xs"
                      : "text-slate-600 hover:text-slate-900 hover:bg-slate-100/80"
                  }`}
                >
                  <Sparkles className="w-4 h-4 text-emerald-600" />
                  <span>Resources</span>
                  <ChevronDown className="w-3.5 h-3.5 text-slate-400 group-hover:rotate-180 transition-transform duration-200" />
                </button>

                <div className="absolute top-full left-0 pt-2 w-64 hidden group-hover:block transition-all z-50">
                  <div className="bg-white rounded-2xl shadow-xl border border-slate-200/90 p-2 space-y-1">
                    {donorResourceLinks.map((subItem) => {
                      const SubIcon = subItem.icon;
                      const isSubActive = pathname === subItem.href;
                      return (
                        <Link
                          key={subItem.name}
                          href={subItem.href}
                          className={`flex items-start gap-2.5 p-2 rounded-xl transition-colors ${
                            isSubActive
                              ? "bg-emerald-50 text-emerald-900 font-bold"
                              : "hover:bg-slate-50 text-slate-700"
                          }`}
                        >
                          <SubIcon className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                          <div>
                            <span className="block text-xs font-bold text-slate-800">{subItem.name}</span>
                            <span className="block text-[10px] text-slate-500 font-normal">{subItem.desc}</span>
                          </div>
                        </Link>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}
          </nav>

          {/* Right Action CTA & Auth Control */}
          <div className="hidden sm:flex items-center gap-3 shrink-0">
            {/* Show "Post Surplus Food" ONLY for non-admin visitors */}
            {currentUser?.role !== "admin" && (
              onOpenDonateModal ? (
                <button
                  onClick={onOpenDonateModal}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 text-white text-xs font-bold shadow-md shadow-emerald-600/25 hover:bg-emerald-700 hover:shadow-lg active:scale-95 transition-all cursor-pointer"
                >
                  <PlusCircle className="w-4 h-4" />
                  <span>Post Surplus Food</span>
                </button>
              ) : (
                <Link
                  href="/dashboard/donor"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 text-white text-xs font-bold shadow-md shadow-emerald-600/25 hover:bg-emerald-700 hover:shadow-lg active:scale-95 transition-all"
                >
                  <PlusCircle className="w-4 h-4" />
                  <span>Post Surplus Food</span>
                </Link>
              )
            )}

            {/* Auth Indicator / NGO Access */}
            {currentUser && currentUser.role !== "donor" ? (
              <div className="flex items-center gap-2 pl-2 border-l border-slate-200">
                <span
                  className={`px-2.5 py-1 rounded-full text-[11px] font-bold border ${
                    currentUser.role === "admin"
                      ? "bg-purple-50 text-purple-700 border-purple-200"
                      : "bg-blue-50 text-blue-700 border-blue-200"
                  }`}
                >
                  {currentUser.role === "admin" ? "ADMIN" : "RELIEF PARTNER"}: {currentUser.username}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    logout();
                    router.push("/");
                  }}
                  title="Logout"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-slate-600 hover:text-red-700 hover:bg-red-50 text-xs font-bold border border-slate-200 hover:border-red-200 transition-colors cursor-pointer"
                >
                  <LogOut className="w-3.5 h-3.5 text-slate-400 group-hover:text-red-600" />
                  <span>Logout</span>
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={handleOpenLogin}
                className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition-all cursor-pointer"
              >
                <LogIn className="w-4 h-4 text-slate-500" />
                <span>NGO / Partner Login</span>
              </button>
            )}
          </div>

          {/* Mobile menu trigger */}
          <div className="flex items-center gap-2 lg:hidden">
            <Link
              href="/dashboard/donor"
              className="inline-flex items-center px-3 py-1.5 rounded-xl bg-emerald-600 text-white text-xs font-bold shadow-xs"
            >
              Post Food
            </Link>
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 rounded-xl text-slate-700 hover:text-slate-900 hover:bg-slate-100 focus:outline-hidden"
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {isMobileMenuOpen && (
        <div className="lg:hidden border-t border-slate-200/90 bg-white/98 backdrop-blur-md px-4 pt-3 pb-6 shadow-xl animate-in slide-in-from-top duration-200">
          <div className="flex flex-col space-y-1.5">
            <p className="px-3 py-1 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
              Navigation Menu
            </p>
            {navItems.map((item) => {
              const active = isLinkActive(item);
              const Icon = item.icon;

              return (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-bold transition-colors ${active
                    ? "bg-emerald-50 text-emerald-800 border border-emerald-200"
                    : "text-slate-700 hover:bg-slate-50"
                    }`}
                >
                  <div className="flex items-center gap-3">
                    <Icon
                      className={`w-5 h-5 ${active ? "text-emerald-600" : "text-slate-400"}`}
                    />
                    <span>{item.name}</span>
                  </div>
                  {item.badge && (
                    <span className="text-[10px] uppercase font-black px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
                      {item.badge}
                    </span>
                  )}
                </Link>
              );
            })}

            {/* Donor Resources on Mobile */}
            {(!currentUser || currentUser.role === "donor") && (
              <div className="pt-2 border-t border-slate-100 mt-2 space-y-1">
                <p className="px-3 py-1 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                  Donor Resources
                </p>
                {donorResourceLinks.map((subItem) => {
                  const SubIcon = subItem.icon;
                  const isSubActive = pathname === subItem.href;
                  return (
                    <Link
                      key={subItem.name}
                      href={subItem.href}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className={`flex items-center gap-3 px-3.5 py-2 rounded-xl text-xs font-bold transition-colors ${
                        isSubActive
                          ? "bg-emerald-50 text-emerald-800 border border-emerald-200"
                          : "text-slate-700 hover:bg-slate-50"
                      }`}
                    >
                      <SubIcon className={`w-4 h-4 ${isSubActive ? "text-emerald-600" : "text-slate-400"}`} />
                      <span>{subItem.name}</span>
                    </Link>
                  );
                })}
              </div>
            )}

            <div className="pt-3 border-t border-slate-100 mt-2">
              <Link
                href="/dashboard/donor"
                onClick={() => setIsMobileMenuOpen(false)}
                className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-emerald-600 text-white font-bold text-xs shadow-md"
              >
                <PlusCircle className="w-4 h-4" />
                <span>Post Surplus Food Listing</span>
              </Link>
            </div>

            {currentUser && currentUser.role !== "donor" ? (
              <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
                <span className="text-xs font-bold text-slate-800">
                  {currentUser.role === "admin" ? "ADMIN" : "RELIEF PARTNER"}: {currentUser.username}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    logout();
                    setIsMobileMenuOpen(false);
                    router.push("/");
                  }}
                  className="px-3 py-1.5 rounded-lg bg-red-50 text-red-700 border border-red-200 text-xs font-bold hover:bg-red-100 flex items-center gap-1 cursor-pointer"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span>Logout</span>
                </button>
              </div>
            ) : (
              <div className="pt-2 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    handleOpenLogin();
                  }}
                  className="w-full flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-slate-100 text-slate-700 font-bold text-xs hover:bg-slate-200 cursor-pointer"
                >
                  <LogIn className="w-4 h-4 text-slate-500" />
                  <span>NGO / Partner Login</span>
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      </header>

      {/* Self-contained Login Modal fallback when onOpenLoginModal is not supplied by parent page */}
      {!onOpenLoginModal && (
        <LoginModal
          isOpen={isInternalLoginOpen}
          onClose={() => setIsInternalLoginOpen(false)}
        />
      )}
    </>
  );
}
