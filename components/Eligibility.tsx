"use client";

import React, { useState } from "react";
import { PieChart, CheckCircle2, Star, Calculator, Send } from "lucide-react";
import { calculateFOIRLimit, formatINR } from "@/lib/calculator";

interface EligibilityProps {
  onOpenApplyModal: (title?: string) => void;
}

export default function Eligibility({ onOpenApplyModal }: EligibilityProps) {
  const [age, setAge] = useState(30);
  const [empType, setEmpType] = useState("salaried");
  const [income, setIncome] = useState(65000);
  const [existingEmi, setExistingEmi] = useState(10000);
  const [rate, setRate] = useState(8.5);
  const [tenure, setTenure] = useState(20);

  const { maxLoanAmount, maxEmiCapacity, scoreText } = calculateFOIRLimit(
    income,
    existingEmi,
    rate,
    tenure
  );

  return (
    <section className="eligibility-section section-padding" id="eligibility">
      <div className="container">
        <div className="section-title">
          <span className="sub-title">
            <PieChart className="w-4 h-4 inline mr-1" /> Instant Assessment
          </span>
          <h2>Loan Eligibility Checker</h2>
          <p>
            Find out your maximum eligible loan sanction amount and estimated EMI based on bank FOIR guidelines.
          </p>
        </div>

        <div className="eligibility-grid">
          <div className="eligibility-card-form">
            <h3>Calculate Loan Sanction Limit</h3>
            <p className="form-subtext">Enter your financial details to evaluate your borrowing capacity</p>

            <form onSubmit={(e) => e.preventDefault()}>
              <div className="form-grid-2">
                <div className="form-group">
                  <label>Your Age (Years)</label>
                  <input
                    type="number"
                    id="elAge"
                    className="form-control"
                    value={age}
                    min={21}
                    max={65}
                    onChange={(e) => setAge(Number(e.target.value))}
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Employment Type</label>
                  <select
                    id="elEmpType"
                    className="form-control"
                    value={empType}
                    onChange={(e) => setEmpType(e.target.value)}
                  >
                    <option value="salaried">Salaried Employee</option>
                    <option value="self-employed">Self-Employed / Business Owner</option>
                    <option value="professional">Professional (Doctor/CA/Lawyer)</option>
                  </select>
                </div>
              </div>

              <div className="form-grid-2">
                <div className="form-group">
                  <label>Net Monthly Income (₹)</label>
                  <input
                    type="number"
                    id="elIncome"
                    className="form-control"
                    value={income}
                    min={10000}
                    step={5000}
                    onChange={(e) => setIncome(Number(e.target.value))}
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Current Monthly EMIs (₹)</label>
                  <input
                    type="number"
                    id="elExistingEmi"
                    className="form-control"
                    value={existingEmi}
                    min={0}
                    step={1000}
                    onChange={(e) => setExistingEmi(Number(e.target.value))}
                    required
                  />
                </div>
              </div>

              <div className="form-grid-2">
                <div className="form-group">
                  <label>Expected Interest Rate (% p.a.)</label>
                  <input
                    type="number"
                    id="elRate"
                    className="form-control"
                    value={rate}
                    step={0.1}
                    min={5}
                    max={25}
                    onChange={(e) => setRate(Number(e.target.value))}
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Desired Tenure (Years)</label>
                  <input
                    type="number"
                    id="elTenure"
                    className="form-control"
                    value={tenure}
                    min={1}
                    max={30}
                    onChange={(e) => setTenure(Number(e.target.value))}
                    required
                  />
                </div>
              </div>

              <button type="button" className="btn btn-gold btn-block">
                <Calculator className="w-4 h-4 ml-1" /> Calculated Live
              </button>
            </form>
          </div>

          <div className="eligibility-results-card">
            <div>
              <span className="badge-free">
                <CheckCircle2 className="w-3.5 h-3.5 inline mr-1" /> FOIR Bank Assessment
              </span>
              <h3>Estimated Eligibility Result</h3>

              <div className="el-result-box">
                <span>Max Eligible Loan Amount</span>
                <h2 id="elMaxLoanDisplay">{formatINR(maxLoanAmount)}</h2>
                <small>based on 55% FOIR capacity limit</small>
              </div>

              <div className="el-breakdown">
                <div className="el-row">
                  <span>Max Monthly EMI Capacity:</span>
                  <strong id="elMaxEmiDisplay">{formatINR(maxEmiCapacity)} / mo</strong>
                </div>
                <div className="el-row">
                  <span>Approval Probability Score:</span>
                  <strong id="elScoreDisplay" className="text-gold flex items-center gap-1">
                    <Star className="w-4 h-4 fill-amber-400 text-amber-400 inline" /> {scoreText}
                  </strong>
                </div>
                <div className="el-row">
                  <span>Recommended Lenders:</span>
                  <strong>SBI, HDFC, ICICI, Axis</strong>
                </div>
              </div>
            </div>

            <div className="el-cta">
              <p>Want to maximize your loan sanction? Our advisors help negotiate additional top-ups!</p>
              <button
                className="btn btn-primary btn-block"
                onClick={() => onOpenApplyModal(`Eligibility Sanction (${formatINR(maxLoanAmount)})`)}
              >
                <Send className="w-4 h-4 ml-1" /> Apply For This Limit
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
