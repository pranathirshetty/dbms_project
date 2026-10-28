"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { DonateModal, FindFoodModal, LoginModal } from "@/components/Modals";
import {
  SproutIcon,
  ShieldCheckIcon,
  LockIcon,
  DatabaseIcon,
  FileTextIcon,
  EyeIcon,
  PrinterIcon,
  ArrowLeftIcon,
  CheckCircleIcon,
  SearchIcon,
  MailIcon,
  MapPinIcon,
  ArrowRightIcon,
  UsersIcon,
  PackageIcon,
  ClockIcon,
} from "@/components/Icons";

interface PolicySection {
  id: string;
  category: "overview" | "collection" | "security" | "rights" | "safety";
  number: string;
  title: string;
  summary: string;
  content: React.ReactNode;
}

export default function PrivacyPolicyPage() {
  const [isDonateModalOpen, setIsDonateModalOpen] = useState(false);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [isFindFoodModalOpen, setIsFindFoodModalOpen] = useState(false);

  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [copiedLink, setCopiedLink] = useState<string | null>(null);

  const handlePrint = () => {
    if (typeof window !== "undefined") {
      window.print();
    }
  };

  const copySectionLink = (id: string) => {
    if (typeof window !== "undefined") {
      const url = `${window.location.origin}/privacy#${id}`;
      navigator.clipboard.writeText(url);
      setCopiedLink(id);
      setTimeout(() => setCopiedLink(null), 2500);
    }
  };

  const sections: PolicySection[] = [
    {
      id: "overview",
      category: "overview",
      number: "01",
      title: "Platform Overview & Scope",
      summary:
        "Introduction to NourishBridge, our academic DBMS foundation, and our fundamental commitment to ethical surplus food distribution.",
      content: (
        <div className="space-y-4 text-sm text-zinc-700 leading-relaxed">
          <p>
            Welcome to <strong className="text-zinc-900 font-semibold">NourishBridge</strong>, a comprehensive 
            Food Donation and Community Redistribution System developed as a Database Management Systems (DBMS) 
            capstone initiative. Our platform connects food donors (restaurants, wedding caterers, grocery chains, 
            and individuals) with authorized recipients (charity kitchens, homeless shelters, community pantries, and NGOs).
          </p>
          <p>
            This Privacy Policy governs the collection, storage, processing, and safeguarding of personal, organizational, 
            and transactional information handled across the NourishBridge application suite. We are committed to transparency, 
            data minimization, and adherence to modern privacy frameworks including the General Data Protection Regulation (GDPR) 
            and the California Consumer Privacy Act (CCPA) principles.
          </p>
          <div className="p-4 rounded-xl bg-emerald-50/80 border border-emerald-200/60 text-emerald-900 flex items-start gap-3">
            <ShieldCheckIcon className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
            <div className="text-xs leading-relaxed">
              <span className="font-semibold block text-emerald-950 mb-1">Our Core Commitment:</span>
              NourishBridge operates purely for community welfare and academic research. We will never sell, lease, 
              or monetize your personal or organizational data to data brokers, ad networks, or commercial third parties.
            </div>
          </div>
        </div>
      ),
    },
    {
      id: "information-we-collect",
      category: "collection",
      number: "02",
      title: "Information We Collect",
      summary:
        "Details on the specific data points collected for donors, recipient shelters, volunteers, and system telemetry.",
      content: (
        <div className="space-y-6 text-sm text-zinc-700 leading-relaxed">
          <p>
            To facilitate timely surplus food redistribution while ensuring public health and logistics efficiency, 
            NourishBridge collects only the minimum necessary data points:
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 rounded-xl border border-zinc-200 bg-white shadow-xs">
              <div className="flex items-center gap-2 mb-2 text-[#059669] font-bold text-xs uppercase tracking-wide">
                <PackageIcon className="w-4 h-4" />
                <span>Donor Information</span>
              </div>
              <ul className="text-xs text-zinc-600 space-y-1.5 list-disc list-inside">
                <li>Individual or Business name & contact phone number</li>
                <li>Pickup address, landmark, and operating hours</li>
                <li>Food parcel details: quantity, category, perishability, cooking timestamp</li>
                <li>Special handling, dietary allergen notices, and storage instructions</li>
              </ul>
            </div>

            <div className="p-4 rounded-xl border border-zinc-200 bg-white shadow-xs">
              <div className="flex items-center gap-2 mb-2 text-[#059669] font-bold text-xs uppercase tracking-wide">
                <UsersIcon className="w-4 h-4" />
                <span>Recipient NGOs & Shelters</span>
              </div>
              <ul className="text-xs text-zinc-600 space-y-1.5 list-disc list-inside">
                <li>Non-profit registration credentials & tax exemption status</li>
                <li>Representative contact information & facility address</li>
                <li>Daily intake capacity, refrigeration capabilities, and operating radius</li>
                <li>Delivery confirmation receipts and beneficiary feedback logs</li>
              </ul>
            </div>

            <div className="p-4 rounded-xl border border-zinc-200 bg-white shadow-xs">
              <div className="flex items-center gap-2 mb-2 text-[#059669] font-bold text-xs uppercase tracking-wide">
                <ClockIcon className="w-4 h-4" />
                <span>Volunteer Couriers</span>
              </div>
              <ul className="text-xs text-zinc-600 space-y-1.5 list-disc list-inside">
                <li>Courier name, identity verification, and contact number</li>
                <li>Transit mode (bicycle, car, van with insulated storage)</li>
                <li>Pickup and handover status timestamps & transit verification OTPs</li>
              </ul>
            </div>

            <div className="p-4 rounded-xl border border-zinc-200 bg-white shadow-xs">
              <div className="flex items-center gap-2 mb-2 text-[#059669] font-bold text-xs uppercase tracking-wide">
                <DatabaseIcon className="w-4 h-4" />
                <span>Automated System Telemetry</span>
              </div>
              <ul className="text-xs text-zinc-600 space-y-1.5 list-disc list-inside">
                <li>Approximate IP geolocation for nearby shelter matching</li>
                <li>Browser user-agent, operating system, and performance latency</li>
                <li>DBMS query execution timestamps for system performance auditing</li>
              </ul>
            </div>
          </div>
        </div>
      ),
    },
    {
      id: "how-we-use-data",
      category: "collection",
      number: "03",
      title: "How We Process & Utilize Data",
      summary:
        "The algorithmic matching, routing optimization, and audit mechanisms powered by our relational database.",
      content: (
        <div className="space-y-4 text-sm text-zinc-700 leading-relaxed">
          <p>
            Every piece of data captured in NourishBridge serves a functional purpose directly tied to eliminating 
            food waste and mitigating food insecurity:
          </p>

          <div className="space-y-3">
            <div className="flex items-start gap-3 p-3.5 rounded-xl bg-zinc-50 border border-zinc-200/70">
              <div className="w-7 h-7 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0 font-bold text-xs">
                1
              </div>
              <div>
                <h4 className="font-semibold text-zinc-900 text-xs mb-0.5">Surplus Allocation Algorithm</h4>
                <p className="text-xs text-zinc-600">
                  Matches expiring food supplies with the nearest shelter exhibiting capacity and appropriate cold-storage 
                  facilities, reducing transport transit windows to under 45 minutes.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-3.5 rounded-xl bg-zinc-50 border border-zinc-200/70">
              <div className="w-7 h-7 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0 font-bold text-xs">
                2
              </div>
              <div>
                <h4 className="font-semibold text-zinc-900 text-xs mb-0.5">Two-Way Handover Verification</h4>
                <p className="text-xs text-zinc-600">
                  Uses cryptographically generated One-Time Passcodes (OTPs) exchanged between donor, courier, 
                  and shelter intake personnel to verify parcel integrity and prevent fraudulent redirection.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-3.5 rounded-xl bg-zinc-50 border border-zinc-200/70">
              <div className="w-7 h-7 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0 font-bold text-xs">
                3
              </div>
              <div>
                <h4 className="font-semibold text-zinc-900 text-xs mb-0.5">Food Safety Audit Ledger</h4>
                <p className="text-xs text-zinc-600">
                  Maintains an immutable chain-of-custody log recording batch temperatures, transit times, and recipient 
                  acknowledgments in compliance with public food health guidelines.
                </p>
              </div>
            </div>
          </div>
        </div>
      ),
    },
    {
      id: "database-security",
      category: "security",
      number: "04",
      title: "Relational DBMS Architecture & Security",
      summary:
        "Technical safeguards, Role-Based Access Control (RBAC), encryption standards, and referential integrity protections.",
      content: (
        <div className="space-y-4 text-sm text-zinc-700 leading-relaxed">
          <p>
            As a DBMS capstone initiative, data modeling and storage security are architected with enterprise-grade 
            standards:
          </p>

          <div className="p-4 rounded-xl bg-zinc-900 text-zinc-300 font-mono text-xs space-y-2 border border-zinc-800">
            <div className="flex items-center justify-between text-zinc-400 pb-2 border-b border-zinc-800">
              <span className="flex items-center gap-2 text-emerald-400 font-sans font-semibold">
                <DatabaseIcon className="w-4 h-4" /> Relational Architecture Security Schema
              </span>
              <span className="text-[10px] bg-emerald-950 text-emerald-400 px-2 py-0.5 rounded border border-emerald-800/50">
                PostgreSQL / MySQL Strict Mode
              </span>
            </div>
            <p className="text-zinc-400">// Security enforcement layers:</p>
            <p>1. Auth Passwords: Salted bcrypt (work factor 12) + Argon2id</p>
            <p>2. Transport Layer: TLS 1.3 / Strict HTTPS with HSTS enabled</p>
            <p>3. Field Masking: Courier sees donor phone only during active dispatch window</p>
            <p>4. Data at Rest: AES-256 encrypted block storage volumes</p>
          </div>

          <div className="space-y-2 text-xs text-zinc-600">
            <h4 className="font-bold text-zinc-900 text-sm">Role-Based Access Control (RBAC) Matrix</h4>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse border border-zinc-200 rounded-lg">
                <thead className="bg-zinc-100 text-zinc-800 font-semibold text-[11px]">
                  <tr>
                    <th className="p-2 border border-zinc-200">Role</th>
                    <th className="p-2 border border-zinc-200">View Scope</th>
                    <th className="p-2 border border-zinc-200">Edit Permissions</th>
                    <th className="p-2 border border-zinc-200">PII Restrictions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-200 text-[11px]">
                  <tr>
                    <td className="p-2 font-semibold text-zinc-900">Food Donor</td>
                    <td className="p-2">Own active donations, matched shelter name</td>
                    <td className="p-2">Donation creation, cancellation prior to dispatch</td>
                    <td className="p-2">Cannot view other donor listings</td>
                  </tr>
                  <tr>
                    <td className="p-2 font-semibold text-zinc-900">Volunteer Courier</td>
                    <td className="p-2">Assigned pickup and dropoff coords only</td>
                    <td className="p-2">Status updates (Picked up / Delivered)</td>
                    <td className="p-2">Contact details masked post-delivery</td>
                  </tr>
                  <tr>
                    <td className="p-2 font-semibold text-zinc-900">Shelter / NGO</td>
                    <td className="p-2">Inbound food descriptions, ETA, courier name</td>
                    <td className="p-2">Intake verification, allergen sign-off</td>
                    <td className="p-2">No access to donor internal financial data</td>
                  </tr>
                  <tr>
                    <td className="p-2 font-semibold text-zinc-900">System Admin</td>
                    <td className="p-2">Aggregated health telemetry & dispatch logs</td>
                    <td className="p-2">Account verification & compliance audits</td>
                    <td className="p-2">All administrative actions recorded in audit trail</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      ),
    },
    {
      id: "third-parties",
      category: "security",
      number: "05",
      title: "Third-Party Disclosures & Integrations",
      summary:
        "Clear boundaries regarding API integrations, map routing services, and our strict zero-monetization policy.",
      content: (
        <div className="space-y-4 text-sm text-zinc-700 leading-relaxed">
          <p>
            NourishBridge does not sell, trade, rent, or monetize your information. We only share data with 
            strictly vetted service providers necessary for infrastructure and logistics execution:
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 text-xs">
            <div className="p-3.5 rounded-xl border border-zinc-200 bg-white">
              <span className="font-semibold text-zinc-900 block mb-1">Mapping & Geocoding APIs</span>
              <p className="text-zinc-600">
                Address strings and GPS coordinates are processed by OpenStreetMap / Mapbox to calculate travel times 
                and courier route optimization. Coordinates are never sold or retained for behavioral profiling.
              </p>
            </div>
            <div className="p-3.5 rounded-xl border border-zinc-200 bg-white">
              <span className="font-semibold text-zinc-900 block mb-1">SMS & Notification Gateways</span>
              <p className="text-zinc-600">
                Emergency food alerts, dispatch notifications, and pickup OTPs are transmitted via encrypted SMS gateways 
                strictly for live transactional messaging.
              </p>
            </div>
            <div className="p-3.5 rounded-xl border border-zinc-200 bg-white">
              <span className="font-semibold text-zinc-900 block mb-1">Academic Cloud Infrastructure</span>
              <p className="text-zinc-600">
                Database containers and backend microservices are hosted on SOC2-certified cloud infrastructure with 
                automated daily off-site encrypted backups.
              </p>
            </div>
            <div className="p-3.5 rounded-xl border border-zinc-200 bg-white">
              <span className="font-semibold text-zinc-900 block mb-1">No Ad Networks / Tracking Pixels</span>
              <p className="text-zinc-600">
                NourishBridge does not load Facebook Pixel, Google AdSense, affiliate tracking scripts, or any 
                cross-site advertising tracking cookies.
              </p>
            </div>
          </div>
        </div>
      ),
    },
    {
      id: "user-rights",
      category: "rights",
      number: "06",
      title: "Your Rights & Data Autonomy",
      summary:
        "Full control over your data: export in open formats, correction, right to be forgotten, and donor anonymity mode.",
      content: (
        <div className="space-y-4 text-sm text-zinc-700 leading-relaxed">
          <p>
            Regardless of your geographic jurisdiction, NourishBridge extends full data subject rights to all participants:
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <div className="p-3 rounded-xl bg-zinc-50 border border-zinc-200">
              <strong className="text-zinc-900 block font-semibold mb-0.5">1. Right to Access & Export</strong>
              <p className="text-zinc-600">
                Download a complete digital archive of your donation ledger, shelter receipts, and volunteer records 
                in JSON or CSV format at any time.
              </p>
            </div>
            <div className="p-3 rounded-xl bg-zinc-50 border border-zinc-200">
              <strong className="text-zinc-900 block font-semibold mb-0.5">2. Right to Rectification</strong>
              <p className="text-zinc-600">
                Easily amend inaccurate or outdated business licenses, facility addresses, phone numbers, or intake hours 
                directly from your profile dashboard.
              </p>
            </div>
            <div className="p-3 rounded-xl bg-zinc-50 border border-zinc-200">
              <strong className="text-zinc-900 block font-semibold mb-0.5">3. Right to Erasure / Anonymization</strong>
              <p className="text-zinc-600">
                Request account deletion. In accordance with database referential integrity and food safety laws, 
                personal PII is purged and past transactions are pseudonymized into immutable statistical metrics.
              </p>
            </div>
            <div className="p-3 rounded-xl bg-zinc-50 border border-zinc-200">
              <strong className="text-zinc-900 block font-semibold mb-0.5">4. Anonymous Donor Mode</strong>
              <p className="text-zinc-600">
                Corporate or individual donors can opt for community-facing anonymity. Only the verifying logistics coordinator 
                will hold the physical pickup manifest.
              </p>
            </div>
          </div>

          <div className="pt-2">
            <p className="text-xs text-zinc-500">
              To exercise any of these rights, email our team at{" "}
              <a href="mailto:privacy@nourishbridge.org" className="text-[#059669] font-medium hover:underline">
                privacy@nourishbridge.org
              </a>{" "}
              or submit a request via our support desk. Requests are resolved within 5 business days without fees.
            </p>
          </div>
        </div>
      ),
    },
    {
      id: "food-safety-retention",
      category: "safety",
      number: "07",
      title: "Food Safety Traceability & Data Retention",
      summary:
        "Balancing user privacy with statutory food donation safe harbor laws and public health traceability mandates.",
      content: (
        <div className="space-y-4 text-sm text-zinc-700 leading-relaxed">
          <p>
            Under the Bill Emerson Good Samaritan Food Donation Act and related regional public health statutes, 
            food redistribution systems must maintain safety traceability in the unlikely event of an adulteration 
            or batch recall investigation:
          </p>

          <div className="space-y-3">
            <div className="p-3.5 rounded-xl bg-amber-50/60 border border-amber-200/60 text-xs text-amber-900">
              <strong className="font-semibold block text-amber-950 mb-1">Perishable Parcel Audit Window (180 Days)</strong>
              Food classification, preparation timestamp, donor facility identifier, and delivery confirmation records 
              are retained for exactly 180 days to fulfill public health audit obligations. After 180 days, records are 
              automatically archived into non-identifiable statistical aggregates.
            </div>

            <div className="p-3.5 rounded-xl bg-zinc-50 border border-zinc-200 text-xs text-zinc-600">
              <strong className="font-semibold block text-zinc-900 mb-1">Temporary Session & Geolocation Purge (24 Hours)</strong>
              Real-time courier GPS breadcrumbs and active dispatch coordinates are expunged from the live DBMS memory cache 
              within 24 hours of successful delivery confirmation.
            </div>
          </div>
        </div>
      ),
    },
    {
      id: "cookies-storage",
      category: "security",
      number: "08",
      title: "Cookies & Local Storage Practices",
      summary:
        "Transparent breakdown of strictly essential authentication tokens and client-side preference storage.",
      content: (
        <div className="space-y-4 text-sm text-zinc-700 leading-relaxed">
          <p>
            NourishBridge uses minimal cookies and web storage primitives solely to maintain secure session state and 
            user interface accessibility:
          </p>

          <div className="overflow-x-auto text-xs">
            <table className="w-full text-left border border-zinc-200 rounded-lg">
              <thead className="bg-zinc-100 text-zinc-800 font-semibold">
                <tr>
                  <th className="p-2 border border-zinc-200">Cookie / Token</th>
                  <th className="p-2 border border-zinc-200">Category</th>
                  <th className="p-2 border border-zinc-200">Purpose</th>
                  <th className="p-2 border border-zinc-200">Duration</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-200">
                <tr>
                  <td className="p-2 font-mono font-semibold text-zinc-800">nb_session_token</td>
                  <td className="p-2 text-emerald-700 font-semibold">Strictly Essential</td>
                  <td className="p-2">Encrypted JWT maintaining authenticated state</td>
                  <td className="p-2">Session / 7 Days</td>
                </tr>
                <tr>
                  <td className="p-2 font-mono font-semibold text-zinc-800">nb_csrf_guard</td>
                  <td className="p-2 text-emerald-700 font-semibold">Security</td>
                  <td className="p-2">Mitigates Cross-Site Request Forgery on donation forms</td>
                  <td className="p-2">Session</td>
                </tr>
                <tr>
                  <td className="p-2 font-mono font-semibold text-zinc-800">nb_ui_prefs</td>
                  <td className="p-2 text-blue-700 font-semibold">Functional</td>
                  <td className="p-2">Stores localized UI preferences (font scaling, filters)</td>
                  <td className="p-2">30 Days</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-zinc-500">
            You can clear or block cookies at any time via your browser settings. However, disabling essential session tokens 
            will require re-authentication for donor or shelter dashboard functions.
          </p>
        </div>
      ),
    },
    {
      id: "childrens-privacy",
      category: "rights",
      number: "09",
      title: "Protection of Minors",
      summary:
        "Explicit restrictions on data collection for minors under 16 without authorized parental or school supervision.",
      content: (
        <div className="space-y-4 text-sm text-zinc-700 leading-relaxed">
          <p>
            NourishBridge does not knowingly collect, solicit, or retain personal data from children under the age of 16. 
            All volunteer couriers and organization representatives must be at least 18 years of age or participating under 
            the certified supervision of an accredited school, university, or registered non-profit organization.
          </p>
          <p className="text-xs text-zinc-600">
            If we discover that a user under 16 has submitted personal information without verified guardian consent, 
            we will promptly purge the data from our relational tables.
          </p>
        </div>
      ),
    },
    {
      id: "contact-dpo",
      category: "overview",
      number: "10",
      title: "Data Protection Officer & DBMS Team Contact",
      summary:
        "Direct contact channels for our project coordinators, database administrators, and privacy stewards.",
      content: (
        <div className="space-y-4 text-sm text-zinc-700 leading-relaxed">
          <p>
            If you have questions, regulatory inquiries, or feedback regarding our privacy practices or relational database 
            data modeling, please reach out to our team:
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
            <div className="p-4 rounded-xl bg-emerald-50/60 border border-emerald-200/80">
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-900 block mb-2">
                Data Protection Officer (DPO)
              </span>
              <div className="space-y-2 text-xs text-zinc-700">
                <div className="flex items-center gap-2">
                  <MailIcon className="w-4 h-4 text-emerald-600 shrink-0" />
                  <a href="mailto:privacy@nourishbridge.org" className="text-emerald-800 font-semibold hover:underline">
                    privacy@nourishbridge.org
                  </a>
                </div>
                <div className="flex items-center gap-2">
                  <MapPinIcon className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>NourishBridge Core Lab, DBMS Project Center</span>
                </div>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-zinc-50 border border-zinc-200">
              <span className="text-xs font-bold uppercase tracking-wider text-zinc-800 block mb-2">
                Capstone Faculty & Engineering Desk
              </span>
              <p className="text-xs text-zinc-600 mb-2">
                Inquiries regarding SQL queries, schema normalization, and role security can be directed to the academic supervisor.
              </p>
              <Link
                href="/#contact"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#059669] hover:underline"
              >
                <span>Visit Contact Support Form</span>
                <ArrowRightIcon className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      ),
    },
  ];

  // Filter sections by search and category
  const filteredSections = useMemo(() => {
    return sections.filter((sec) => {
      const matchesCategory = activeCategory === "all" || sec.category === activeCategory;
      const q = searchQuery.toLowerCase().trim();
      const matchesSearch =
        !q ||
        sec.title.toLowerCase().includes(q) ||
        sec.summary.toLowerCase().includes(q) ||
        sec.number.includes(q);
      return matchesCategory && matchesSearch;
    });
  }, [searchQuery, activeCategory, sections]);

  return (
    <div className="min-h-screen flex flex-col bg-[#FAFCFA]">
      {/* Navigation */}
      <Navbar
        onOpenDonateModal={() => setIsDonateModalOpen(true)}
        onOpenLoginModal={() => setIsLoginModalOpen(true)}
      />

      <main className="flex-1">
        {/* Hero Banner with organic mesh pattern */}
        <div className="relative border-b border-emerald-100 bg-linear-to-b from-emerald-50/70 via-white to-[#FAFCFA] py-14 sm:py-20 overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            {/* Breadcrumb */}
            <nav className="flex items-center gap-2 text-xs text-zinc-500 mb-6" aria-label="Breadcrumb">
              <Link href="/" className="hover:text-[#059669] transition-colors flex items-center gap-1">
                <span>Home</span>
              </Link>
              <span className="text-zinc-400">/</span>
              <span className="text-zinc-400">Legal & Governance</span>
              <span className="text-zinc-400">/</span>
              <span className="text-emerald-700 font-semibold">Privacy Policy</span>
            </nav>

            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <div className="max-w-3xl space-y-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100/80 border border-emerald-300 text-[#065F46] text-xs font-semibold tracking-wide">
                  <ShieldCheckIcon className="w-4 h-4 text-[#059669]" />
                  <span>DBMS Relational Security & Privacy Standard</span>
                </div>

                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-zinc-900 tracking-tight">
                  Privacy & Data Governance Policy
                </h1>

                <p className="text-base sm:text-lg text-zinc-600 leading-relaxed max-w-2xl">
                  How NourishBridge safeguards food donors, shelters, and volunteer couriers through 
                  strict relational database integrity, zero data monetization, and food safety traceability.
                </p>

                {/* Metadata badges */}
                <div className="flex flex-wrap items-center gap-3 pt-2 text-xs text-zinc-500">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-white border border-zinc-200 font-medium text-zinc-700 shadow-2xs">
                    <ClockIcon className="w-3.5 h-3.5 text-emerald-600" />
                    Last Updated: October 2026
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-white border border-zinc-200 font-medium text-zinc-700 shadow-2xs">
                    <FileTextIcon className="w-3.5 h-3.5 text-emerald-600" />
                    Version 2.4 (Production Standard)
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-white border border-zinc-200 font-medium text-zinc-700 shadow-2xs">
                    <LockIcon className="w-3.5 h-3.5 text-emerald-600" />
                    GDPR & CCPA Aligned
                  </span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <button
                  onClick={handlePrint}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white border border-zinc-300 hover:border-zinc-400 text-zinc-800 text-xs font-semibold shadow-2xs hover:bg-zinc-50 transition-all cursor-pointer"
                  title="Print or Save this document as a PDF"
                >
                  <PrinterIcon className="w-4 h-4 text-zinc-600" />
                  <span>Print / Save PDF</span>
                </button>
                <Link
                  href="/"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#059669] hover:bg-[#047857] text-white text-xs font-semibold shadow-md shadow-[#059669]/25 transition-all"
                >
                  <ArrowLeftIcon className="w-4 h-4" />
                  <span>Back to Home</span>
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Trust Highlights Banner (4 pillars) */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-6 relative z-20">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="p-4 rounded-2xl bg-white border border-emerald-100 shadow-sm hover:shadow-md transition-shadow">
              <div className="w-8 h-8 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center mb-3">
                <CheckCircleIcon className="w-5 h-5" />
              </div>
              <h3 className="text-sm font-bold text-zinc-900 mb-1">Data Minimization</h3>
              <p className="text-xs text-zinc-600 leading-relaxed">
                We only collect information directly vital for safe pickup, transport, and shelter allocation.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-white border border-emerald-100 shadow-sm hover:shadow-md transition-shadow">
              <div className="w-8 h-8 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center mb-3">
                <EyeIcon className="w-5 h-5" />
              </div>
              <h3 className="text-sm font-bold text-zinc-900 mb-1">Zero Commercial Sale</h3>
              <p className="text-xs text-zinc-600 leading-relaxed">
                Your records will never be rented, sold, or shared with commercial marketers or advertising brokers.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-white border border-emerald-100 shadow-sm hover:shadow-md transition-shadow">
              <div className="w-8 h-8 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center mb-3">
                <LockIcon className="w-5 h-5" />
              </div>
              <h3 className="text-sm font-bold text-zinc-900 mb-1">Relational DBMS Security</h3>
              <p className="text-xs text-zinc-600 leading-relaxed">
                Strict foreign keys, role-based access control (RBAC), and TLS 1.3 transit encryption.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-white border border-emerald-100 shadow-sm hover:shadow-md transition-shadow">
              <div className="w-8 h-8 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center mb-3">
                <SproutIcon className="w-5 h-5" />
              </div>
              <h3 className="text-sm font-bold text-zinc-900 mb-1">Donor Anonymity Choice</h3>
              <p className="text-xs text-zinc-600 leading-relaxed">
                Donors can elect public anonymity while retaining mandatory food safety ledger compliance.
              </p>
            </div>
          </div>
        </div>

        {/* Content Section with Sticky Sidebar */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {/* Interactive Search & Filter Controls */}
          <div className="mb-10 p-4 rounded-2xl bg-white border border-zinc-200/80 shadow-xs flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="relative w-full md:w-96">
              <SearchIcon className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search policy (e.g., 'cookies', 'anonymity', 'RBAC')..."
                className="w-full pl-10 pr-4 py-2 text-xs rounded-xl border border-zinc-200 focus:outline-none focus:ring-2 focus:ring-[#059669]/30 focus:border-[#059669] bg-zinc-50/50"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-zinc-400 hover:text-zinc-600"
                >
                  Clear
                </button>
              )}
            </div>

            {/* Category Filter Pills */}
            <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
              {[
                { id: "all", label: "All Sections" },
                { id: "overview", label: "Overview" },
                { id: "collection", label: "Data Collection" },
                { id: "security", label: "DBMS Security" },
                { id: "rights", label: "User Rights" },
                { id: "safety", label: "Food Traceability" },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveCategory(tab.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                    activeCategory === tab.id
                      ? "bg-[#059669] text-white shadow-xs"
                      : "bg-zinc-100 text-zinc-600 hover:bg-zinc-200/70"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* Desktop Left Sticky Navigation (4 cols) */}
            <aside className="hidden lg:block lg:col-span-4">
              <div className="sticky top-28 space-y-6">
                <div className="p-5 rounded-2xl bg-white border border-zinc-200 shadow-xs">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-900 mb-3 flex items-center gap-2">
                    <FileTextIcon className="w-4 h-4 text-[#059669]" />
                    <span>Table of Contents</span>
                  </h4>
                  <nav className="space-y-1 text-xs">
                    {sections.map((section) => (
                      <a
                        key={section.id}
                        href={`#${section.id}`}
                        className="group flex items-center justify-between p-2 rounded-lg text-zinc-600 hover:text-[#059669] hover:bg-emerald-50/60 transition-colors"
                      >
                        <span className="flex items-center gap-2">
                          <span className="font-mono text-[10px] text-zinc-400 group-hover:text-[#059669]">
                            {section.number}
                          </span>
                          <span className="line-clamp-1">{section.title}</span>
                        </span>
                        <span className="text-zinc-300 group-hover:text-[#059669]">→</span>
                      </a>
                    ))}
                  </nav>
                </div>

                {/* Quick Help Box */}
                <div className="p-5 rounded-2xl bg-linear-to-br from-emerald-900 to-[#022c22] text-white space-y-3 shadow-md">
                  <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center text-[#10B981]">
                    <LockIcon className="w-4 h-4" />
                  </div>
                  <h4 className="text-sm font-bold">Need Data Assistance?</h4>
                  <p className="text-xs text-zinc-300 leading-relaxed">
                    Have questions about how your donation history is stored or wish to export your organization records?
                  </p>
                  <a
                    href="mailto:privacy@nourishbridge.org"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#10B981] hover:underline"
                  >
                    <span>Contact Privacy Officer</span>
                    <span>→</span>
                  </a>
                </div>
              </div>
            </aside>

            {/* Main Policy Clauses (8 cols) */}
            <div className="lg:col-span-8 space-y-10">
              {filteredSections.length === 0 ? (
                <div className="p-12 text-center rounded-2xl bg-white border border-zinc-200 space-y-3">
                  <SearchIcon className="w-8 h-8 text-zinc-400 mx-auto" />
                  <h3 className="text-base font-bold text-zinc-900">No matching sections found</h3>
                  <p className="text-xs text-zinc-500 max-w-sm mx-auto">
                    Try adjusting your search query or reset category filter to see all sections.
                  </p>
                  <button
                    onClick={() => {
                      setSearchQuery("");
                      setActiveCategory("all");
                    }}
                    className="px-4 py-2 rounded-xl bg-emerald-50 text-[#059669] text-xs font-semibold hover:bg-emerald-100 transition-colors"
                  >
                    Reset Filters
                  </button>
                </div>
              ) : (
                filteredSections.map((section) => (
                  <section
                    key={section.id}
                    id={section.id}
                    className="scroll-mt-28 p-6 sm:p-8 rounded-2xl bg-white border border-zinc-200/80 shadow-xs hover:border-emerald-200 transition-colors space-y-4"
                  >
                    {/* Section Header */}
                    <div className="flex items-start justify-between gap-4 border-b border-zinc-100 pb-4">
                      <div>
                        <div className="flex items-center gap-2 mb-1.5">
                          <span className="font-mono text-xs font-bold text-[#059669] px-2 py-0.5 rounded bg-emerald-50 border border-emerald-200">
                            SECTION {section.number}
                          </span>
                          <span className="text-[11px] text-zinc-400 capitalize">
                            • {section.category}
                          </span>
                        </div>
                        <h2 className="text-xl sm:text-2xl font-bold text-zinc-900 tracking-tight">
                          {section.title}
                        </h2>
                      </div>

                      {/* Copy section link button */}
                      <button
                        onClick={() => copySectionLink(section.id)}
                        className="p-2 rounded-lg text-zinc-400 hover:text-zinc-600 hover:bg-zinc-100 transition-colors shrink-0 text-xs flex items-center gap-1 cursor-pointer"
                        title="Copy direct link to this section"
                      >
                        {copiedLink === section.id ? (
                          <span className="text-emerald-600 font-semibold text-[11px]">Copied!</span>
                        ) : (
                          <span className="text-[11px]">#link</span>
                        )}
                      </button>
                    </div>

                    {/* Summary box */}
                    <p className="text-xs font-medium text-emerald-950 bg-emerald-50/50 p-3 rounded-xl border border-emerald-100/60 leading-relaxed">
                      {section.summary}
                    </p>

                    {/* Detailed Content */}
                    <div className="pt-2">{section.content}</div>
                  </section>
                ))
              )}

              {/* Bottom Notice / Reassurance */}
              <div className="p-6 rounded-2xl bg-zinc-900 text-white space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0">
                    <ShieldCheckIcon className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-white">Continuous Compliance & Auditing</h3>
                    <p className="text-xs text-zinc-400">
                      Our DBMS schema definitions, queries, and security triggers are periodically audited 
                      to maintain zero unauthorized data leakage.
                    </p>
                  </div>
                </div>
                <div className="pt-2 border-t border-zinc-800 flex flex-col sm:flex-row items-center justify-between text-xs text-zinc-400 gap-3">
                  <span>Questions about our SQL design or privacy model?</span>
                  <Link
                    href="/#contact"
                    className="text-[#10B981] font-semibold hover:underline inline-flex items-center gap-1"
                  >
                    <span>Contact DBMS Team</span>
                    <span>→</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <Footer />

      {/* Dialog Modals */}
      <DonateModal
        isOpen={isDonateModalOpen}
        onClose={() => setIsDonateModalOpen(false)}
      />
      <FindFoodModal
        isOpen={isFindFoodModalOpen}
        onClose={() => setIsFindFoodModalOpen(false)}
      />
      <LoginModal
        isOpen={isLoginModalOpen}
        onClose={() => setIsLoginModalOpen(false)}
      />
    </div>
  );
}
