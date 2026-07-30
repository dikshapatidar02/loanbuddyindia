"use client";

import React from "react";
import { UserCheck, Briefcase, Home, Building2, RefreshCw, TrendingUp, Check, ArrowRight } from "lucide-react";

interface LoanCategoriesProps {
  onOpenApplyModal: (title?: string) => void;
}

export default function LoanCategories({ onOpenApplyModal }: LoanCategoriesProps) {
  return (
    <section className="services section-padding" id="services">
      <div className="container">
        <div className="section-title">
          <span className="sub-title">Tailored Financial Products</span>
          <h2>Our Core Loan Services</h2>
          <p>Get fast approvals with minimal paperwork and doorstep service in Indore and pan-India.</p>
        </div>

        <div className="services-grid">
          {/* Personal Loan */}
          <div className="service-card">
            <div className="service-icon">
              <UserCheck className="w-7 h-7" />
            </div>
            <h3>Personal Loan</h3>
            <span className="rate-tag">10.25% - 15.5% p.a.</span>
            <p>Collateral-free instant cash loans up to ₹50 Lakhs for weddings, travel, medical or debt consolidation.</p>
            <ul className="service-list">
              <li>
                <Check className="w-4 h-4 text-emerald-500" /> Zero Collateral Needed
              </li>
              <li>
                <Check className="w-4 h-4 text-emerald-500" /> Up to ₹50 Lakh Sanction
              </li>
              <li>
                <Check className="w-4 h-4 text-emerald-500" /> 1 to 5 Years Tenure
              </li>
            </ul>
            <button className="btn btn-primary btn-block" onClick={() => onOpenApplyModal("Personal Loan")}>
              Apply Now <ArrowRight className="w-4 h-4 ml-1" />
            </button>
          </div>

          {/* Business Loan */}
          <div className="service-card popular">
            <div className="popular-badge">Popular</div>
            <div className="service-icon">
              <Briefcase className="w-7 h-7" />
            </div>
            <h3>Business Loan</h3>
            <span className="rate-tag">12.5% - 18.0% p.a.</span>
            <p>Unsecured business capital up to ₹1 Crore for MSMEs, retailers, traders, manufacturers, doctors & CAs.</p>
            <ul className="service-list">
              <li>
                <Check className="w-4 h-4 text-emerald-500" /> Unsecured Business Funding
              </li>
              <li>
                <Check className="w-4 h-4 text-emerald-500" /> Overdraft & Term Loan
              </li>
              <li>
                <Check className="w-4 h-4 text-emerald-500" /> Special GST Discount Rates
              </li>
            </ul>
            <button className="btn btn-gold btn-block" onClick={() => onOpenApplyModal("Business Loan")}>
              Apply Now <ArrowRight className="w-4 h-4 ml-1" />
            </button>
          </div>

          {/* Home Loan */}
          <div className="service-card">
            <div className="service-icon">
              <Home className="w-7 h-7" />
            </div>
            <h3>Home Loan</h3>
            <span className="rate-tag">8.35% - 9.50% p.a.</span>
            <p>Buy your dream home, construction plot, or flat with industry-lowest interest rates and 30-year tenure.</p>
            <ul className="service-list">
              <li>
                <Check className="w-4 h-4 text-emerald-500" /> Up to 90% Property Financing
              </li>
              <li>
                <Check className="w-4 h-4 text-emerald-500" /> Tenure up to 30 Years
              </li>
              <li>
                <Check className="w-4 h-4 text-emerald-500" /> PMAY Subsidy Support
              </li>
            </ul>
            <button className="btn btn-primary btn-block" onClick={() => onOpenApplyModal("Home Loan")}>
              Apply Now <ArrowRight className="w-4 h-4 ml-1" />
            </button>
          </div>

          {/* Loan Against Property */}
          <div className="service-card">
            <div className="service-icon">
              <Building2 className="w-7 h-7" />
            </div>
            <h3>Loan Against Property</h3>
            <span className="rate-tag">9.25% - 11.5% p.a.</span>
            <p>Unlock high funds against residential, commercial or industrial property at low interest rates.</p>
            <ul className="service-list">
              <li>
                <Check className="w-4 h-4 text-emerald-500" /> Up to 75% LTV Ratio
              </li>
              <li>
                <Check className="w-4 h-4 text-emerald-500" /> High Sanction up to ₹15 Cr
              </li>
              <li>
                <Check className="w-4 h-4 text-emerald-500" /> Flexible EMI Options
              </li>
            </ul>
            <button className="btn btn-primary btn-block" onClick={() => onOpenApplyModal("Loan Against Property")}>
              Apply Now <ArrowRight className="w-4 h-4 ml-1" />
            </button>
          </div>

          {/* Balance Transfer */}
          <div className="service-card">
            <div className="service-icon">
              <RefreshCw className="w-7 h-7" />
            </div>
            <h3>Balance Transfer</h3>
            <span className="rate-tag">Save up to 2.5% Interest</span>
            <p>Transfer existing high-interest loans to another bank for lower monthly EMIs and extra top-up loans.</p>
            <ul className="service-list">
              <li>
                <Check className="w-4 h-4 text-emerald-500" /> Slash Existing Monthly EMI
              </li>
              <li>
                <Check className="w-4 h-4 text-emerald-500" /> Instant Top-Up Cash Available
              </li>
              <li>
                <Check className="w-4 h-4 text-emerald-500" /> Zero Prepayment Penalty
              </li>
            </ul>
            <button className="btn btn-primary btn-block" onClick={() => onOpenApplyModal("Balance Transfer")}>
              Apply Now <ArrowRight className="w-4 h-4 ml-1" />
            </button>
          </div>

          {/* Working Capital */}
          <div className="service-card">
            <div className="service-icon">
              <TrendingUp className="w-7 h-7" />
            </div>
            <h3>Working Capital & CC/OD</h3>
            <span className="rate-tag">8.75% - 12.0% p.a.</span>
            <p>Cash credit (CC), Overdraft (OD) limits, Letter of Credit & Bank Guarantees for smooth business cash flow.</p>
            <ul className="service-list">
              <li>
                <Check className="w-4 h-4 text-emerald-500" /> Pay Interest Only on Utilized Amount
              </li>
              <li>
                <Check className="w-4 h-4 text-emerald-500" /> Limits up to ₹25 Crores
              </li>
              <li>
                <Check className="w-4 h-4 text-emerald-500" /> Fast Annual Renewals
              </li>
            </ul>
            <button className="btn btn-primary btn-block" onClick={() => onOpenApplyModal("Working Capital")}>
              Apply Now <ArrowRight className="w-4 h-4 ml-1" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
