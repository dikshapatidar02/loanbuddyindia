"use client";

import React from "react";
import { Phone, MessageCircle } from "lucide-react";

export default function FloatingActions() {
  return (
    <>
      {/* ==================== FLOATING BUTTONS ==================== */}
      <div className="floating-buttons">
        <a
          href="tel:+919907704049"
          className="float-btn float-call"
          aria-label="Call Now"
        >
          <Phone className="w-6 h-6" />
          <span className="float-tooltip">Call Now: +91 9907704049</span>
        </a>
        <a
          href="https://wa.me/919111112914?text=Hi%20Loan%20Buddy%20India,%20I%20want%20to%20enquire%20about%20a%20loan."
          target="_blank"
          rel="noopener noreferrer"
          className="float-btn float-wa"
          aria-label="WhatsApp Us"
        >
          <MessageCircle className="w-6 h-6 fill-white" />
          <span className="float-tooltip">WhatsApp: +91 9111112914</span>
        </a>
      </div>

      {/* Mobile Sticky Quick Action Bar */}
      <div className="mobile-sticky-bar">
        <a href="tel:+919907704049" className="btn-sticky-call">
          <Phone className="w-4 h-4" /> Call Now
        </a>
        <a
          href="https://wa.me/919111112914?text=Hi%20Loan%20Buddy%20India,%20I%20want%20to%20enquire%20about%20a%20loan."
          target="_blank"
          rel="noopener noreferrer"
          className="btn-sticky-wa"
        >
          <MessageCircle className="w-4 h-4 fill-white" /> WhatsApp
        </a>
      </div>
    </>
  );
}
