"use client";

import React from "react";
import { PARTNER_BANKS } from "@/lib/loanData";

export default function PartnerBanks() {
  return (
    <section className="banks-section section-padding" id="banks">
      <div className="container">
        <div className="section-title">
          <span className="sub-title">Authorized Partners</span>
          <h2>Our Partner Banks & NBFCs</h2>
          <p>We facilitate loans across India's most trusted financial institutions.</p>
        </div>

        <div className="banks-flex">
          {PARTNER_BANKS.map((bank, index) => (
            <div className="bank-pill" key={index}>
              {bank}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
