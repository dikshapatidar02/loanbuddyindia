"use client";

import React from "react";
import { Quote, Star, UserCheck, Stethoscope, User } from "lucide-react";
import { TESTIMONIALS } from "@/lib/loanData";

export default function Testimonials() {
  return (
    <section className="testimonials-section section-padding" id="testimonials">
      <div className="container">
        <div className="section-title">
          <span className="sub-title">
            <Quote className="w-4 h-4 inline mr-1" /> Client Success Stories
          </span>
          <h2>What Our Borrowers Say</h2>
          <p>Real feedback from business owners, home buyers, and professionals across Indore & MP.</p>
        </div>

        <div className="testimonials-grid">
          {TESTIMONIALS.map((t) => (
            <div className="testimonial-card" key={t.id}>
              <div>
                <div className="t-stars">
                  {[...Array(t.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400 inline" />
                  ))}
                </div>
                <p className="t-quote">{t.quote}</p>
              </div>

              <div className="t-author">
                <div className="t-avatar">
                  {t.id === 1 ? (
                    <User className="w-6 h-6 text-amber-400" />
                  ) : t.id === 2 ? (
                    <Stethoscope className="w-6 h-6 text-amber-400" />
                  ) : (
                    <UserCheck className="w-6 h-6 text-amber-400" />
                  )}
                </div>
                <div>
                  <h4>{t.name}</h4>
                  <span>{t.role}</span>
                  <small className="text-gold">{t.loanTypeTag}</small>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
