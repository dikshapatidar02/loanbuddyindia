"use client";

import React, { useState } from "react";
import { Calculator, IndianRupee, Percent, CalendarDays, Send } from "lucide-react";
import { calculateEMI, formatINR } from "@/lib/calculator";

interface EmiCalculatorProps {
  onOpenApplyModal: (title?: string) => void;
}

export default function EmiCalculator({ onOpenApplyModal }: EmiCalculatorProps) {
  const [amount, setAmount] = useState(1000000);
  const [rate, setRate] = useState(8.5);
  const [tenure, setTenure] = useState(15);

  const { monthlyEmi, totalInterest, totalPayable, principalPercent, interestPercent } = calculateEMI(
    amount,
    rate,
    tenure
  );

  return (
    <section className="calculator-section section-padding" id="calculator">
      <div className="container">
        <div className="section-title">
          <span className="sub-title">
            <Calculator className="w-4 h-4 inline mr-1" /> Smart Financial Tool
          </span>
          <h2>Professional Loan EMI Calculator</h2>
          <p>
            Adjust the sliders or type values directly to calculate Monthly EMI, Total Interest, and Total Payment instantly.
          </p>
        </div>

        <div className="calculator-wrapper">
          {/* Controls Column */}
          <div className="calc-controls">
            {/* Loan Amount */}
            <div className="calc-group">
              <div className="calc-header">
                <label>
                  <IndianRupee className="w-4 h-4 text-blue-600" /> Loan Amount (₹)
                </label>
                <input
                  type="number"
                  id="calcAmountInput"
                  value={amount}
                  min={10000}
                  max={50000000}
                  step={10000}
                  onChange={(e) => setAmount(Number(e.target.value))}
                />
              </div>
              <input
                type="range"
                id="calcAmountSlider"
                min={50000}
                max={50000000}
                step={50000}
                value={amount}
                onChange={(e) => setAmount(Number(e.target.value))}
              />
              <div className="slider-range">
                <span>₹50,000</span>
                <span>₹50 Lakhs</span>
                <span>₹5 Crores</span>
              </div>
            </div>

            {/* Interest Rate */}
            <div className="calc-group">
              <div className="calc-header">
                <label>
                  <Percent className="w-4 h-4 text-amber-500" /> Interest Rate (% p.a.)
                </label>
                <input
                  type="number"
                  id="calcRateInput"
                  step={0.1}
                  min={5}
                  max={25}
                  value={rate}
                  onChange={(e) => setRate(Number(e.target.value))}
                />
              </div>
              <input
                type="range"
                id="calcRateSlider"
                min={5}
                max={25}
                step={0.1}
                value={rate}
                onChange={(e) => setRate(Number(e.target.value))}
              />
              <div className="slider-range">
                <span>5.0% (Home Loan)</span>
                <span>12.5% (Business)</span>
                <span>25.0%</span>
              </div>
            </div>

            {/* Loan Tenure */}
            <div className="calc-group">
              <div className="calc-header">
                <label>
                  <CalendarDays className="w-4 h-4 text-emerald-600" /> Loan Tenure (Years)
                </label>
                <input
                  type="number"
                  id="calcTenureInput"
                  min={1}
                  max={30}
                  value={tenure}
                  onChange={(e) => setTenure(Number(e.target.value))}
                />
              </div>
              <input
                type="range"
                id="calcTenureSlider"
                min={1}
                max={30}
                step={1}
                value={tenure}
                onChange={(e) => setTenure(Number(e.target.value))}
              />
              <div className="slider-range">
                <span>1 Year</span>
                <span>15 Years</span>
                <span>30 Years</span>
              </div>
            </div>
          </div>

          {/* Display Output Box */}
          <div className="calc-results">
            <h3>Calculation Summary</h3>

            <div className="emi-highlight">
              <span>Monthly Payable EMI</span>
              <h2 id="emiDisplay">{formatINR(monthlyEmi)}</h2>
              <small>per month</small>
            </div>

            <div className="breakdown-list">
              <div className="breakdown-item">
                <span>
                  <span className="inline-block w-2.5 h-2.5 rounded-full bg-sky-400 mr-2"></span>
                  Principal Amount:
                </span>
                <strong id="principalDisplay">{formatINR(amount)}</strong>
              </div>
              <div className="breakdown-item">
                <span>
                  <span className="inline-block w-2.5 h-2.5 rounded-full bg-amber-400 mr-2"></span>
                  Total Interest Payable:
                </span>
                <strong id="interestDisplay" className="text-gold">
                  {formatINR(totalInterest)}
                </strong>
              </div>
              <div className="breakdown-item total">
                <span>Total Payment (Principal + Interest):</span>
                <strong id="totalPayableDisplay">{formatINR(totalPayable)}</strong>
              </div>
            </div>

            {/* Visual Breakdown Progress Bar */}
            <div className="calc-progress-wrapper">
              <div className="progress-labels">
                <span id="principalRatioLabel">Principal: {principalPercent}%</span>
                <span id="interestRatioLabel">Interest: {interestPercent}%</span>
              </div>
              <div className="calc-progress-bar">
                <div
                  className="progress-principal"
                  id="progressPrincipalBar"
                  style={{ width: `${principalPercent}%` }}
                ></div>
                <div
                  className="progress-interest"
                  id="progressInterestBar"
                  style={{ width: `${interestPercent}%` }}
                ></div>
              </div>
            </div>

            <button
              className="btn btn-gold btn-block"
              onClick={() => onOpenApplyModal(`Calculated Loan (${formatINR(monthlyEmi)}/mo)`)}
            >
              <Send className="w-4 h-4 ml-1" /> Apply With This Quote
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
