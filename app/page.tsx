"use client";

import React, { useState } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import InstantEnquiry from "@/components/InstantEnquiry";
import LoanCategories from "@/components/LoanCategories";
import CompareLoans from "@/components/CompareLoans";
import EmiCalculator from "@/components/EmiCalculator";
import Eligibility from "@/components/Eligibility";
import Partner from "@/components/Partner";
import Careers from "@/components/Careers";
import Testimonials from "@/components/Testimonials";
import WhyChooseUs from "@/components/WhyChooseUs";
import PartnerBanks from "@/components/PartnerBanks";
import FAQ from "@/components/FAQ";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import FloatingActions from "@/components/FloatingActions";
import ApplyModal from "@/components/ApplyModal";
import LegalModal from "@/components/LegalModal";

export default function Home() {
  const [applyModalOpen, setApplyModalOpen] = useState(false);
  const [applyModalTitle, setApplyModalTitle] = useState("Apply For Quick Loan");

  const [legalModalOpen, setLegalModalOpen] = useState(false);
  const [legalModalType, setLegalModalType] = useState<"privacy" | "terms" | "disclaimer" | null>(null);

  const handleOpenApplyModal = (title?: string) => {
    setApplyModalTitle(title || "Apply For Quick Loan");
    setApplyModalOpen(true);
  };

  const handleCloseApplyModal = () => {
    setApplyModalOpen(false);
  };

  const handleOpenLegalModal = (type: "privacy" | "terms" | "disclaimer") => {
    setLegalModalType(type);
    setLegalModalOpen(true);
  };

  const handleCloseLegalModal = () => {
    setLegalModalOpen(false);
    setLegalModalType(null);
  };

  return (
    <main className="min-h-screen">
      {/* 1. Navigation */}
      <Navbar onOpenApplyModal={handleOpenApplyModal} />

      {/* 2. Hero Section */}
      <Hero onOpenApplyModal={handleOpenApplyModal} />

      {/* 3. Instant Loan Enquiry */}
      <InstantEnquiry />

      {/* 4. Core Loan Services */}
      <LoanCategories onOpenApplyModal={handleOpenApplyModal} />

      {/* 5. Side-by-Side Loan Comparison Matrix */}
      <CompareLoans onOpenApplyModal={handleOpenApplyModal} />

      {/* 6. Working EMI Calculator */}
      <EmiCalculator onOpenApplyModal={handleOpenApplyModal} />

      {/* 7. Loan Eligibility Checker */}
      <Eligibility onOpenApplyModal={handleOpenApplyModal} />

      {/* 8. Become a Partner */}
      <Partner />

      {/* 9. Careers */}
      <Careers />

      {/* 10. Testimonials */}
      <Testimonials />

      {/* 11. Why Choose Us */}
      <WhyChooseUs />

      {/* 12. Partner Banks */}
      <PartnerBanks />

      {/* 13. FAQ */}
      <FAQ />

      {/* 14. Contact Section & Map */}
      <Contact />

      {/* 15. Footer */}
      <Footer onOpenLegalModal={handleOpenLegalModal} />

      {/* 16. Floating Buttons & Mobile Sticky Bar */}
      <FloatingActions />

      {/* 17. Quick Apply Modal */}
      <ApplyModal
        isOpen={applyModalOpen}
        title={applyModalTitle}
        onClose={handleCloseApplyModal}
      />

      {/* 18. Legal Modal */}
      <LegalModal
        isOpen={legalModalOpen}
        type={legalModalType}
        onClose={handleCloseLegalModal}
      />
    </main>
  );
}
