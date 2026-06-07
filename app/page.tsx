"use client";

import { useRef } from "react";
import { Navbar } from "@/components/navbar";
import { HeroSection } from "@/components/hero-section";
import { FeaturesSection } from "@/components/features-section";
import { EligibilityForm } from "@/components/forms/eligibility-form";
import { Footer } from "@/components/footer";
import { MadhubaniBackground } from "@/components/madhubani-background";

export default function HomePage() {
  const formRef = useRef<HTMLDivElement>(null);

  const scrollToForm = () => {
    formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="min-h-screen bg-background relative">
      <div className="relative z-10">
        <Navbar onGetStarted={scrollToForm} />
        <main>
          <HeroSection onCheckEligibility={scrollToForm} />
          <FeaturesSection />
          <EligibilityForm ref={formRef} />
        </main>
        <Footer />
      </div>
    </div>
  );
}
