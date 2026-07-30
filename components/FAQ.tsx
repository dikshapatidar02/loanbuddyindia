"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import { FAQS } from "@/lib/loanData";

export default function FAQ() {
  const [activeIndex, setActiveIndex] = useState<number | null>(0);

  const toggleFaq = (index: number) => {
    setActiveIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section className="faqs-section section-padding" id="faqs">
      <div className="container max-w-800">
        <div className="section-title">
          <span className="sub-title">Got Questions?</span>
          <h2>Frequently Asked Questions</h2>
        </div>

        <div className="accordion">
          {FAQS.map((faq, index) => {
            const isOpen = activeIndex === index;
            return (
              <div className={`accordion-item ${isOpen ? "active" : ""}`} key={index}>
                <div
                  className="accordion-header"
                  onClick={() => toggleFaq(index)}
                  role="button"
                  tabIndex={0}
                >
                  <span>{faq.question}</span>
                  <ChevronDown
                    className={`w-5 h-5 transition-transform duration-200 ${
                      isOpen ? "rotate-180 text-amber-500" : "text-slate-400"
                    }`}
                  />
                </div>
                {isOpen && <div className="accordion-body">{faq.answer}</div>}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
