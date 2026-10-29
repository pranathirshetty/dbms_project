import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "NourishBridge | Food Donation & Community Redistribution Platform",
  description:
    "A modern Food Donation and Redistribution System connecting restaurants, households, and grocery donors with local shelters, NGOs, and food banks. Share Food. Spread Hope.",
  keywords: [
    "food donation",
    "food redistribution",
    "zero hunger",
    "sustainability",
    "reduce food waste",
    "community pantry",
    "DBMS project",
  ],
};

import { DatabaseProvider } from "@/context/DatabaseContext";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${jakarta.variable} scroll-smooth antialiased`}>
      <body className="min-h-screen flex flex-col font-sans bg-[#FAFCFA] text-slate-900 selection:bg-[#10B981]/30 selection:text-[#064E3B]">
        <DatabaseProvider>
          {children}
        </DatabaseProvider>
      </body>
    </html>
  );
}

