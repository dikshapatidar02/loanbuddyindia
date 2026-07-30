"use client";

import React, { useState } from "react";
import { GitCompare, ArrowLeftRight, Check, ArrowRight, ShieldAlert, Award } from "lucide-react";
import { LOAN_PRODUCTS } from "@/lib/loanData";
import { LoanTypeKey } from "@/types";

interface CompareLoansProps {
  onOpenApplyModal: (title?: string) => void;
}

export default function CompareLoans({ onOpenApplyModal }: CompareLoansProps) {
  const [productAKey, setProductAKey] = useState<LoanTypeKey>("personal");
  const [productBKey, setProductBKey] = useState<LoanTypeKey>("home");

  const prodA = LOAN_PRODUCTS[productAKey] || LOAN_PRODUCTS.personal;
  const prodB = LOAN_PRODUCTS[productBKey] || LOAN_PRODUCTS.home;

  const setPreset = (a: LoanTypeKey, b: LoanTypeKey) => {
    setProductAKey(a);
    setProductBKey(b);
  };

  const handleSwap = () => {
    const temp = productAKey;
    setProductAKey(productBKey);
    setProductBKey(temp);
  };

  return (
    <section className="compare-section section-padding" id="compare">
      <div className="container">
        <div className="section-title">
          <span className="sub-title">
            <GitCompare className="w-4 h-4 inline mr-1" /> Smart Decision Matrix
          </span>
          <h2>Side-by-Side Loan Product Comparison</h2>
          <p>
            Select any two loan types to compare interest rates, max loan limits, tenure, collateral needs, and key features.
          </p>

          {/* Quick Preset Buttons */}
          <div className="compare-presets">
            <span className="preset-label">Popular Comparisons:</span>
            <button
              type="button"
              className={`preset-btn ${productAKey === "personal" && productBKey === "home" ? "active" : ""}`}
              onClick={() => setPreset("personal", "home")}
            >
              Personal vs Home Loan
            </button>
            <button
              type="button"
              className={`preset-btn ${productAKey === "personal" && productBKey === "business" ? "active" : ""}`}
              onClick={() => setPreset("personal", "business")}
            >
              Personal vs Business Loan
            </button>
            <button
              type="button"
              className={`preset-btn ${productAKey === "home" && productBKey === "lap" ? "active" : ""}`}
              onClick={() => setPreset("home", "lap")}
            >
              Home Loan vs LAP
            </button>
            <button
              type="button"
              className={`preset-btn ${productAKey === "business" && productBKey === "working_capital" ? "active" : ""}`}
              onClick={() => setPreset("business", "working_capital")}
            >
              Business vs Working Capital
            </button>
          </div>
        </div>

        {/* Selectors Box */}
        <div className="compare-selectors-card">
          <div className="compare-select-group">
            <label htmlFor="compareSelect1">
              <span className="w-5 h-5 rounded-full bg-amber-500 text-white flex items-center justify-center text-xs">1</span> First Loan Product
            </label>
            <select
              id="compareSelect1"
              className="form-control compare-select"
              value={productAKey}
              onChange={(e) => setProductAKey(e.target.value as LoanTypeKey)}
            >
              <option value="personal">Personal Loan (10.25% - 15.5%)</option>
              <option value="business">Business Loan (12.5% - 18.0%)</option>
              <option value="home">Home Loan (8.35% - 9.50%)</option>
              <option value="lap">Loan Against Property (9.25% - 11.5%)</option>
              <option value="balance_transfer">Balance Transfer (Save up to 2.5%)</option>
              <option value="working_capital">Working Capital & CC/OD (8.75% - 12.0%)</option>
              <option value="used_car">Used Car Loan (11.0% - 14.5%)</option>
            </select>
          </div>

          <div className="compare-swap-wrapper">
            <button type="button" className="btn-swap" onClick={handleSwap} title="Swap Loan Products">
              <ArrowLeftRight className="w-5 h-5" />
            </button>
          </div>

          <div className="compare-select-group">
            <label htmlFor="compareSelect2">
              <span className="w-5 h-5 rounded-full bg-slate-800 text-white flex items-center justify-center text-xs">2</span> Second Loan Product
            </label>
            <select
              id="compareSelect2"
              className="form-control compare-select"
              value={productBKey}
              onChange={(e) => setProductBKey(e.target.value as LoanTypeKey)}
            >
              <option value="personal">Personal Loan (10.25% - 15.5%)</option>
              <option value="business">Business Loan (12.5% - 18.0%)</option>
              <option value="home">Home Loan (8.35% - 9.50%)</option>
              <option value="lap">Loan Against Property (9.25% - 11.5%)</option>
              <option value="balance_transfer">Balance Transfer (Save up to 2.5%)</option>
              <option value="working_capital">Working Capital & CC/OD (8.75% - 12.0%)</option>
              <option value="used_car">Used Car Loan (11.0% - 14.5%)</option>
            </select>
          </div>
        </div>

        {/* Comparison Table Container */}
        <div className="compare-table-wrapper" id="compareTableWrapper">
          <table className="compare-table">
            <thead>
              <tr>
                <th className="feature-col">Feature / Metric</th>
                <th className="product-col product-a-header">
                  <div className="comp-card-head prod-a">
                    <h3>{prodA.name}</h3>
                    <span className="comp-rate text-amber-600">{prodA.badgeTag}</span>
                  </div>
                </th>
                <th className="product-col product-b-header">
                  <div className="comp-card-head prod-b">
                    <h3>{prodB.name}</h3>
                    <span className="comp-rate text-blue-900">{prodB.badgeTag}</span>
                  </div>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="feature-label">Interest Rate (% p.a.)</td>
                <td>
                  <span className="prod-val highlight-a">{prodA.interestRate}</span>
                </td>
                <td>
                  <span className="prod-val highlight-b">{prodB.interestRate}</span>
                </td>
              </tr>
              <tr>
                <td className="feature-label">Max Loan Amount</td>
                <td className="prod-val font-semibold">{prodA.maxAmount}</td>
                <td className="prod-val font-semibold">{prodB.maxAmount}</td>
              </tr>
              <tr>
                <td className="feature-label">Maximum Tenure</td>
                <td className="prod-val">{prodA.maxTenure}</td>
                <td className="prod-val">{prodB.maxTenure}</td>
              </tr>
              <tr>
                <td className="feature-label">Collateral Requirement</td>
                <td className="prod-val font-medium">{prodA.collateral}</td>
                <td className="prod-val font-medium">{prodB.collateral}</td>
              </tr>
              <tr>
                <td className="feature-label">Processing Time</td>
                <td className="prod-val">{prodA.processingTime}</td>
                <td className="prod-val">{prodB.processingTime}</td>
              </tr>
              <tr>
                <td className="feature-label">Best For / Suitable Purpose</td>
                <td className="prod-val text-xs text-slate-600">{prodA.bestFor}</td>
                <td className="prod-val text-xs text-slate-600">{prodB.bestFor}</td>
              </tr>
              <tr>
                <td className="feature-label">Key Highlights</td>
                <td>
                  <ul className="comp-feature-list">
                    {prodA.features.map((feat, idx) => (
                      <li key={idx}>
                        <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </td>
                <td>
                  <ul className="comp-feature-list">
                    {prodB.features.map((feat, idx) => (
                      <li key={idx}>
                        <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </td>
              </tr>
              <tr className="comp-cta-row">
                <td className="feature-label">Action</td>
                <td>
                  <button className="btn btn-gold btn-sm" onClick={() => onOpenApplyModal(prodA.name)}>
                    Apply for {prodA.name} <ArrowRight className="w-3.5 h-3.5 ml-1" />
                  </button>
                </td>
                <td>
                  <button className="btn btn-primary btn-sm" onClick={() => onOpenApplyModal(prodB.name)}>
                    Apply for {prodB.name} <ArrowRight className="w-3.5 h-3.5 ml-1" />
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
