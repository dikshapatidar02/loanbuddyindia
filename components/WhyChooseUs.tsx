"use client";

import React from "react";
import { Building2, Percent, Truck, ShieldCheck, Zap, Award } from "lucide-react";

export default function WhyChooseUs() {
  return (
    <section className="why-us section-padding" id="why-us">
      <div className="container">
        <div className="section-title">
          <span className="sub-title">The Loan Buddy Advantage</span>
          <h2>Why Choose Loan Buddy India?</h2>
          <p>We work tirelessly to get you the lowest rates, maximum sanction, and zero headaches.</p>
        </div>

        <div className="why-grid">
          <div className="why-box">
            <div className="why-icon">
              <Building2 className="w-6 h-6 text-amber-400" />
            </div>
            <h3>35+ Bank Partners</h3>
            <p>Compare deals from SBI, HDFC, ICICI, Axis, and top NBFCs in one place.</p>
          </div>

          <div className="why-box">
            <div className="why-icon">
              <Percent className="w-6 h-6 text-amber-400" />
            </div>
            <h3>Lowest Rate Guarantee</h3>
            <p>We leverage corporate relations to negotiate lower interest rates & fees.</p>
          </div>

          <div className="why-box">
            <div className="why-icon">
              <Truck className="w-6 h-6 text-amber-400" />
            </div>
            <h3>Doorstep Service</h3>
            <p>Free document pickup in Indore/MP and 100% digital paperless pan-India.</p>
          </div>

          <div className="why-box">
            <div className="why-icon">
              <ShieldCheck className="w-6 h-6 text-amber-400" />
            </div>
            <h3>100% Free Advisory</h3>
            <p>Zero upfront fees or hidden charges for borrowers.</p>
          </div>

          <div className="why-box">
            <div className="why-icon">
              <Zap className="w-6 h-6 text-amber-400" />
            </div>
            <h3>Express 24-48 Hr Sanction</h3>
            <p>Fast track approval process managed by dedicated loan managers.</p>
          </div>

          <div className="why-box">
            <div className="why-icon">
              <Award className="w-6 h-6 text-amber-400" />
            </div>
            <h3>Expert Guidance</h3>
            <p>Complete CIBIL guidance & document structuring support.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
