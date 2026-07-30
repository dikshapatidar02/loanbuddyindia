"use client";

import React from "react";
import { Phone, Mail } from "lucide-react";

interface FooterProps {
  onOpenLegalModal: (type: "privacy" | "terms" | "disclaimer") => void;
}

export default function Footer({ onOpenLegalModal }: FooterProps) {
  return (
    <footer className="footer">
      <div className="container footer-content">
        <div className="footer-brand">
          <h3>
            Loan Buddy <span className="text-gold">India</span>
          </h3>
          <p>
            Premier financial advisory & loan consultancy in Indore, MP. Serving All India with 100% free loan processing.
          </p>
          <div className="footer-contacts">
            <p>
              <Phone className="w-3.5 h-3.5 inline mr-1" /> Call:{" "}
              <a href="tel:+919907704049">+91 9907704049</a> |{" "}
              <a href="tel:+919111112914">+91 9111112914</a>
            </p>
            <p>
              <Mail className="w-3.5 h-3.5 inline mr-1" /> Email:{" "}
              <a href="mailto:loanbuddy.indore@gmail.com">loanbuddy.indore@gmail.com</a>
            </p>
          </div>
        </div>

        <div className="footer-links">
          <h4>Quick Links</h4>
          <a href="#hero">Home</a>
          <a href="#instant-enquiry">Instant Enquiry</a>
          <a href="#services">Services</a>
          <a href="#calculator">EMI Calculator</a>
          <a href="#eligibility">Eligibility Checker</a>
          <a href="#partner">Become a Partner</a>
          <a href="#careers">Careers</a>
          <a href="#contact">Contact Us</a>
        </div>

        <div className="footer-links">
          <h4>Legal & Policies</h4>
          <button type="button" onClick={() => onOpenLegalModal("privacy")}>
            Privacy Policy
          </button>
          <button type="button" onClick={() => onOpenLegalModal("terms")}>
            Terms & Conditions
          </button>
          <button type="button" onClick={() => onOpenLegalModal("disclaimer")}>
            Disclaimer
          </button>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container">
          <p>© 2026 Loan Buddy India. All Rights Reserved. Indore 452001.</p>
        </div>
      </div>
    </footer>
  );
}
