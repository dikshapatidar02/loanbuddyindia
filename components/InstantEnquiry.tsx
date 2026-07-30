"use client";

import React, { useState } from "react";
import { Zap, ShieldCheck, Clock, CircleDollarSign, Send, Lock } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";

const enquirySchema = z.object({
  fullName: z.string().min(2, "Full name is required"),
  mobile: z.string().regex(/^[6-9]\d{9}$/, "Enter valid 10 digit Indian mobile number"),
  loanType: z.string().min(1, "Select loan type"),
  amount: z.coerce.number().min(10000, "Minimum amount is ₹10,000"),
  income: z.coerce.number().min(5000, "Minimum income is ₹5,000"),
  city: z.string().min(2, "City is required"),
});

type EnquiryFormData = z.infer<typeof enquirySchema>;

export default function InstantEnquiry() {
  const [submitted, setSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<EnquiryFormData>({
    resolver: zodResolver(enquirySchema),
    defaultValues: {
      fullName: "",
      mobile: "",
      loanType: "",
      amount: 500000,
      income: 45000,
      city: "Indore",
    },
  });

  const onSubmit = (data: EnquiryFormData) => {
    setSubmitted(true);
    setTimeout(() => {
      alert(`Enquiry Submitted Successfully for ${data.fullName}!\nOur Indore team will call you within 15 minutes.`);
      reset();
      setSubmitted(false);
    }, 400);
  };

  return (
    <section className="enquiry-section section-padding" id="instant-enquiry">
      <div className="container">
        <div className="enquiry-card-wrapper">
          <div className="enquiry-info-col">
            <span className="sub-title text-gold">
              <Zap className="w-4 h-4 inline mr-1" /> Fast Disbursal
            </span>
            <h2>Instant Loan Enquiry</h2>
            <p>
              Fill out the quick enquiry form below for personalized bank rates with maximum sanction amount. Our team in Indore contacts you within 15 minutes.
            </p>

            <div className="enquiry-highlights">
              <div className="highlight-item">
                <ShieldCheck className="w-6 h-6 text-gold-vibrant" />
                <div>
                  <h4>No Impact on CIBIL</h4>
                  <p>Rate checks & eligibility checks won't hurt your credit score</p>
                </div>
              </div>
              <div className="highlight-item">
                <Clock className="w-6 h-6 text-gold-vibrant" />
                <div>
                  <h4>24-48 Hours Sanction</h4>
                  <p>Fast-track documentation and direct bank disbursal</p>
                </div>
              </div>
              <div className="highlight-item">
                <CircleDollarSign className="w-6 h-6 text-gold-vibrant" />
                <div>
                  <h4>100% Free Service</h4>
                  <p>Zero processing fees or hidden charges for borrowers</p>
                </div>
              </div>
            </div>
          </div>

          <div className="enquiry-form-col">
            <form id="instantEnquiryForm" onSubmit={handleSubmit(onSubmit)}>
              <h3>Submit Loan Enquiry</h3>
              <p className="form-subtext">Instant bank eligibility check across 35+ lenders</p>

              <div className="form-grid-2">
                <div className="form-group">
                  <label>Full Name *</label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="e.g. Rahul Sharma"
                    {...register("fullName")}
                  />
                  {errors.fullName && (
                    <span className="text-red-500 text-xs mt-1 block">{errors.fullName.message}</span>
                  )}
                </div>

                <div className="form-group">
                  <label>Mobile Number *</label>
                  <input
                    type="tel"
                    className="form-control"
                    maxLength={10}
                    placeholder="10 digit mobile number"
                    {...register("mobile")}
                  />
                  {errors.mobile && (
                    <span className="text-red-500 text-xs mt-1 block">{errors.mobile.message}</span>
                  )}
                </div>
              </div>

              <div className="form-grid-2">
                <div className="form-group">
                  <label>Loan Type *</label>
                  <select className="form-control" {...register("loanType")}>
                    <option value="">Select Loan Type</option>
                    <option value="Personal Loan">Personal Loan</option>
                    <option value="Business Loan">Business Loan</option>
                    <option value="Home Loan">Home Loan</option>
                    <option value="Loan Against Property">Loan Against Property (LAP)</option>
                    <option value="Balance Transfer">Balance Transfer & Top-Up</option>
                    <option value="Working Capital">Working Capital / CC-OD</option>
                    <option value="Vehicle Loan">Used Car / Vehicle Loan</option>
                  </select>
                  {errors.loanType && (
                    <span className="text-red-500 text-xs mt-1 block">{errors.loanType.message}</span>
                  )}
                </div>

                <div className="form-group">
                  <label>Loan Amount Required (₹) *</label>
                  <input
                    type="number"
                    className="form-control"
                    placeholder="e.g. 500000"
                    {...register("amount")}
                  />
                  {errors.amount && (
                    <span className="text-red-500 text-xs mt-1 block">{errors.amount.message}</span>
                  )}
                </div>
              </div>

              <div className="form-grid-2">
                <div className="form-group">
                  <label>Monthly Net Income (₹) *</label>
                  <input
                    type="number"
                    className="form-control"
                    placeholder="e.g. 45000"
                    {...register("income")}
                  />
                  {errors.income && (
                    <span className="text-red-500 text-xs mt-1 block">{errors.income.message}</span>
                  )}
                </div>

                <div className="form-group">
                  <label>City *</label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="e.g. Indore"
                    {...register("city")}
                  />
                  {errors.city && (
                    <span className="text-red-500 text-xs mt-1 block">{errors.city.message}</span>
                  )}
                </div>
              </div>

              <button type="submit" className="btn btn-gold btn-block btn-lg" disabled={submitted}>
                <Send className="w-4 h-4 inline mr-1" /> Get Instant Loan Quotes
              </button>
              <div className="secure-note">
                <Lock className="w-3.5 h-3.5 inline mr-1" /> Your data is 100% private and protected.
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
