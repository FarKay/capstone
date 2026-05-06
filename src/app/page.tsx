"use client";

import HeroSection from "@/components/hero/HeroSection";
import Divider from "@/components/layout/Divider";
import Footer from "@/components/layout/Footer";
import Navbar from "@/components/layout/Navbar";
import CriterionSection from "@/components/sections/CriterionSection";
import FAQSection from "@/components/sections/FAQSection";
import IntroSection from "@/components/sections/IntroSection";
import PrivacySection from "@/components/sections/PrivacySection";
import RewardsSection from "@/components/sections/RewardsSection";
import RulesSection from "@/components/sections/RulesSection";
import SponsorsSection from "@/components/sections/SponsorsSection";
import TimelineSection from "@/components/sections/TimelineSection";
import { useState } from "react";

export default function Home() {
  return (
    <main className="relative h-full flex flex-col bg-[#150E28] text-white">
      <Navbar />
      <Divider />
      <HeroSection />
      <Divider />
      <IntroSection />
      <Divider />
      <RulesSection />
      <Divider />
      <CriterionSection />
      <Divider />
      <FAQSection />
      <Divider />
      <TimelineSection />
      <RewardsSection />
      <SponsorsSection />
      <Divider />
      <PrivacySection />
      <Footer />
    </main>
  );
}
