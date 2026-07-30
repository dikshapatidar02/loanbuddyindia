"use client";

import React, { useState } from "react";
import { Phone, MessageCircle, Mail, MapPin, ShieldCheck, Handshake, Menu, X, Send } from "lucide-react";

interface NavbarProps {
  onOpenApplyModal: (title?: string) => void;
}

export default function Navbar({ onOpenApplyModal }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const toggleMobileMenu = () => {
    setMobileOpen((prev) => !prev);
  };

  const closeMobileMenu = () => {
    setMobileOpen(false);
  };

  return (
    <>
      {/* ==================== TOP ANNOUNCEMENT BAR ==================== */}
      <div className="top-bar" id="topBar">
        <div className="container top-bar-content">
          <div className="top-info">
            <a href="tel:+919907704049">
              <Phone className="w-3.5 h-3.5 inline" /> +91 9907704049
            </a>
            <a
              href="https://wa.me/919111112914?text=Hi%20Loan%20Buddy%20India,%20I%20want%20to%20enquire%20about%20a%20loan."
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle className="w-3.5 h-3.5 inline" /> +91 9111112914
            </a>
            <a href="mailto:loanbuddy.indore@gmail.com" className="hide-mobile-email">
              <Mail className="w-3.5 h-3.5 inline" /> loanbuddy.indore@gmail.com
            </a>
          </div>
          <div className="top-right">
            <span>
              <MapPin className="w-3.5 h-3.5 inline" /> Indore (Serving All India)
            </span>
            <span className="badge-free">
              <ShieldCheck className="w-3.5 h-3.5 inline" /> 100% Free Service
            </span>
          </div>
        </div>
      </div>

      {/* ==================== NAVIGATION BAR ==================== */}
      <header className="navbar" id="navbar">
        <div className="container navbar-container relative">
          <a href="#hero" className="logo" onClick={closeMobileMenu}>
            <div className="logo-icon">
              <Handshake className="w-6 h-6" />
            </div>
            <div className="logo-text">
              <span className="brand-name">
                Loan Buddy <span className="gold-text">India</span>
              </span>
              <span className="tagline">Financial Advisory • Indore</span>
            </div>
          </a>

          <nav className={`nav-links ${mobileOpen ? "mobile-open" : ""}`} id="navLinks">
            <a href="#hero" className="active" onClick={closeMobileMenu}>
              Home
            </a>
            <a href="#instant-enquiry" onClick={closeMobileMenu}>
              Instant Enquiry
            </a>
            <a href="#services" onClick={closeMobileMenu}>
              Services
            </a>
            <a href="#compare" onClick={closeMobileMenu}>
              Compare Loans
            </a>
            <a href="#calculator" onClick={closeMobileMenu}>
              EMI Calculator
            </a>
            <a href="#eligibility" onClick={closeMobileMenu}>
              Eligibility Checker
            </a>
            <a href="#partner" onClick={closeMobileMenu}>
              Become a Partner
            </a>
            <a href="#careers" onClick={closeMobileMenu}>
              Careers
            </a>
            <a href="#testimonials" onClick={closeMobileMenu}>
              Testimonials
            </a>
            <a href="#contact" onClick={closeMobileMenu}>
              Contact
            </a>
          </nav>

          <div className="header-actions">
            <a href="tel:+919907704049" className="btn btn-outline sticky-call-header">
              <Phone className="w-4 h-4" /> Call Now
            </a>
            <button className="btn btn-gold" onClick={() => onOpenApplyModal("Quick Loan")}>
              <Send className="w-4 h-4" /> Apply Now
            </button>
            <button
              className="mobile-toggle"
              id="mobileToggle"
              aria-label="Toggle Navigation"
              onClick={toggleMobileMenu}
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>
    </>
  );
}
