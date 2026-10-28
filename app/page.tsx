"use client";

import React, { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { HowItWorks } from "@/components/HowItWorks";
import { Impact } from "@/components/Impact";
import { CallToAction } from "@/components/CallToAction";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { DonateModal, FindFoodModal, LoginModal } from "@/components/Modals";

export default function Home() {
  const [isDonateModalOpen, setIsDonateModalOpen] = useState(false);
  const [isFindFoodModalOpen, setIsFindFoodModalOpen] = useState(false);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-[#FAFCFA]">
      {/* Navigation Header */}
      <Navbar
        onOpenDonateModal={() => setIsDonateModalOpen(true)}
        onOpenLoginModal={() => setIsLoginModalOpen(true)}
      />

      {/* Main Content Area */}
      <main className="flex-1">
        {/* Hero Section */}
        <Hero
          onOpenDonateModal={() => setIsDonateModalOpen(true)}
          onOpenFindFoodModal={() => setIsFindFoodModalOpen(true)}
        />

        {/* About Section */}
        <About />

        {/* How It Works Section (3 steps) */}
        <HowItWorks
          onOpenDonateModal={() => setIsDonateModalOpen(true)}
        />

        {/* Impact Section (No fake counters/data, strictly mission-driven) */}
        <Impact />

        {/* Call to Action Section */}
        <CallToAction
          onOpenDonateModal={() => setIsDonateModalOpen(true)}
          onOpenFindFoodModal={() => setIsFindFoodModalOpen(true)}
        />

        {/* Contact Section */}
        <Contact />
      </main>

      {/* Footer */}
      <Footer />

      {/* Interactive Dialogs */}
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
