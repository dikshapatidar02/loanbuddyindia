"use client";

import React, { useState } from "react";
import { Sparkles, CheckCircle2, ArrowRight, Calculator, Handshake, Lock } from "lucide-react";
import { formatINR } from "@/lib/calculator";

interface HeroProps {
  onOpenApplyModal: (title?: string) => void;
}

export default function Hero({ onOpenApplyModal }: HeroProps) {
  const [loanType, setLoanType] = useState("Personal Loan");
  const [amount, setAmount] = useState(500000);
  const [phone, setPhone] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleHeroSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      alert(`Quote Request Received for ${formatINR(amount)} (${loanType})!\nMobile: ${phone}`);
      setSubmitted(false);
      setPhone("");
    }, 300);
  };

  return (
    <section className="hero" id="hero">
      <div className="container hero-grid">
        <div className="hero-content">
          <div className="hero-badge">
            <Sparkles className="w-4 h-4" /> Trusted Loan Marketplace
          </div>
          <h1>
            Instant Loans with <span className="text-gold">Lowest Rates</span> & Zero Hassle
          </h1>
          <p>
            Compare and secure loans from 35+ top Banks & NBFCs like SBI, HDFC, ICICI, Axis, and Bajaj Finserv. Enjoy 100% free doorstep service with express 24-48 hour disbursal.
          </p>

          <div className="hero-features">
            <div>
              <CheckCircle2 className="w-4 h-4 text-gold-accent" /> Lowest Rates
            </div>
            <div>
              <CheckCircle2 className="w-4 h-4 text-gold-accent" /> Collateral-Free Loans
            </div>
            <div>
              <CheckCircle2 className="w-4 h-4 text-gold-accent" /> 100% Paperless Processing
            </div>
            <div>
              <CheckCircle2 className="w-4 h-4 text-gold-accent" /> Zero Upfront Client Fees
            </div>
          </div>

          <div className="hero-buttons">
            <button className="btn btn-gold" onClick={() => onOpenApplyModal("Eligibility Check")}>
              Check Eligibility <ArrowRight className="w-4 h-4 ml-1" />
            </button>
            <a href="#calculator" className="btn btn-secondary">
              <Calculator className="w-4 h-4" /> Calculate EMI
            </a>
            <a href="#partner" className="btn btn-outline-white">
              <Handshake className="w-4 h-4" /> Become a Partner
            </a>
          </div>
        </div>

        {/* Hero Quick Quote / Instant Enquiry Form */}
        <div className="hero-card">
          <div className="card-header">
            <h3>Get Instant Bank Offers</h3>
            <p>Compare top 35+ lenders in 2 minutes</p>
          </div>
          <form id="heroQuoteForm" onSubmit={handleHeroSubmit}>
            <div className="form-group">
              <label>Select Loan Type</label>
              <select
                id="heroLoanType"
                className="form-control"
                value={loanType}
                onChange={(e) => setLoanType(e.target.value)}
                required
              >
                <option value="Personal Loan">Personal Loan</option>
                <option value="Business Loan">Business Loan</option>
                <option value="Home Loan">Home Loan</option>
                <option value="Loan Against Property">Loan Against Property</option>
                <option value="Balance Transfer">Balance Transfer / Top-Up</option>
                <option value="Working Capital">Working Capital / CC-OD</option>
                <option value="Vehicle Loan">Used Car / Vehicle Loan</option>
              </select>
            </div>

            <div className="form-group">
              <div className="slider-label">
                <span>Loan Amount Required</span>
                <span className="slider-value" id="heroAmountValue">
                  {formatINR(amount)}
                </span>
              </div>
              <input
                type="range"
                id="heroAmountRange"
                min="50000"
                max="10000000"
                step="50000"
                value={amount}
                onChange={(e) => setAmount(Number(e.target.value))}
              />
            </div>

            <div className="form-group">
              <label>Mobile Number</label>
              <input
                type="tel"
                id="heroPhone"
                className="form-control"
                placeholder="Enter 10 digit number"
                required
                maxLength={10}
                value={phone}
                onChange={(e) => setPhone(e.target.value.replace(/\D/g, ""))}
              />
            </div>

            <button type="submit" className="btn btn-gold btn-block" disabled={submitted}>
              Get Free Quotes <ArrowRight className="w-4 h-4 ml-1" />
            </button>
            <div className="secure-note">
              <Lock className="w-3.5 h-3.5 inline mr-1" /> 100% Confidential • No CIBIL Impact
            </div>
          </form>
        </div>
      </div>

      {/* Counter Statistics */}
      <div className="container stats-bar">
        <div className="stat-box">
          <h2 className="counter">₹500+ Cr</h2>
          <p>Loans Disbursed</p>
        </div>
        <div className="stat-box">
          <h2 className="counter">15,000+</h2>
          <p>Happy Borrowers</p>
        </div>
        <div className="stat-box">
          <h2 className="counter">35+</h2>
          <p>Partner Banks</p>
        </div>
        <div className="stat-box">
          <h2 className="counter">98.8%</h2>
          <p>Approval Rate</p>
        </div>
      </div>
    </section>
  );
}
