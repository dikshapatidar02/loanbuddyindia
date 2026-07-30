"use client";

import React, { useState } from "react";
import { Handshake, Coins, Building2, Headset, Ban } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";

const partnerSchema = z.object({
  fullName: z.string().min(2, "Full name is required"),
  mobile: z.string().regex(/^[6-9]\d{9}$/, "Enter valid 10 digit Indian mobile number"),
  email: z.string().email("Enter valid email address"),
  city: z.string().min(2, "City is required"),
  profession: z.string().min(1, "Select profession"),
  experience: z.string().min(1, "Select experience level"),
  message: z.string().optional(),
});

type PartnerFormData = z.infer<typeof partnerSchema>;

export default function Partner() {
  const [submitted, setSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<PartnerFormData>({
    resolver: zodResolver(partnerSchema),
    defaultValues: {
      fullName: "",
      mobile: "",
      email: "",
      city: "Indore",
      profession: "",
      experience: "",
      message: "",
    },
  });

  const onSubmit = (data: PartnerFormData) => {
    setSubmitted(true);
    setTimeout(() => {
      alert(`Partner Registration Successful for ${data.fullName}!\nOur partner onboarding manager will reach out shortly.`);
      reset();
      setSubmitted(false);
    }, 400);
  };

  return (
    <section className="partner-section section-padding" id="partner">
      <div className="container">
        <div className="partner-card">
          <div className="partner-info">
            <span className="sub-title text-gold">
              <Handshake className="w-4 h-4 inline mr-1" /> Growth Opportunity
            </span>
            <h2>Become a Loan Partner</h2>
            <p>
              Join Loan Buddy India's Partner & Direct Selling Agent (DSA) Network. Earn high commission payouts by referring loans for personal, business, home, LAP, and working capital needs.
            </p>

            <div className="partner-benefits">
              <div className="p-benefit-item">
                <Coins className="w-6 h-6 text-amber-400" />
                <div>
                  <h4>Highest Commission Payouts</h4>
                  <p>Attractive referral incentives paid directly to your bank account upon loan disbursal.</p>
                </div>
              </div>

              <div className="p-benefit-item">
                <Building2 className="w-6 h-6 text-amber-400" />
                <div>
                  <h4>35+ Bank Products</h4>
                  <p>Access to top public & private banks plus NBFCs under one single umbrella.</p>
                </div>
              </div>

              <div className="p-benefit-item">
                <Headset className="w-6 h-6 text-amber-400" />
                <div>
                  <h4>Dedicated Partner Desk</h4>
                  <p>Our experienced loan managers handle document pickup & bank logins for you.</p>
                </div>
              </div>

              <div className="p-benefit-item">
                <Ban className="w-6 h-6 text-amber-400" />
                <div>
                  <h4>Zero Investment Required</h4>
                  <p>Start immediately with zero registration fee or office overheads.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="partner-form-col">
            <form id="partnerForm" onSubmit={handleSubmit(onSubmit)}>
              <h3>Partner Registration Form</h3>
              <p className="form-subtext">Register today and start earning high commissions!</p>

              <div className="form-group">
                <label>Full Name *</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Enter full name"
                  {...register("fullName")}
                />
                {errors.fullName && (
                  <span className="text-red-500 text-xs mt-1 block">{errors.fullName.message}</span>
                )}
              </div>

              <div className="form-grid-2">
                <div className="form-group">
                  <label>Mobile Number *</label>
                  <input
                    type="tel"
                    className="form-control"
                    maxLength={10}
                    placeholder="10 digit number"
                    {...register("mobile")}
                  />
                  {errors.mobile && (
                    <span className="text-red-500 text-xs mt-1 block">{errors.mobile.message}</span>
                  )}
                </div>

                <div className="form-group">
                  <label>Email Address *</label>
                  <input
                    type="email"
                    className="form-control"
                    placeholder="name@email.com"
                    {...register("email")}
                  />
                  {errors.email && (
                    <span className="text-red-500 text-xs mt-1 block">{errors.email.message}</span>
                  )}
                </div>
              </div>

              <div className="form-grid-2">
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

                <div className="form-group">
                  <label>Profession *</label>
                  <select className="form-control" {...register("profession")}>
                    <option value="">Select Profession</option>
                    <option value="Direct Selling Agent (DSA)">Direct Selling Agent (DSA)</option>
                    <option value="Financial Advisor">Financial Advisor / Consultant</option>
                    <option value="Chartered Accountant (CA)">Chartered Accountant (CA)</option>
                    <option value="Real Estate Consultant">Real Estate Broker / Agent</option>
                    <option value="Insurance Agent">Insurance Agent</option>
                    <option value="Freelancer / Working Professional">Freelancer / Employee</option>
                    <option value="Other">Other</option>
                  </select>
                  {errors.profession && (
                    <span className="text-red-500 text-xs mt-1 block">{errors.profession.message}</span>
                  )}
                </div>
              </div>

              <div className="form-group">
                <label>Experience Level *</label>
                <select className="form-control" {...register("experience")}>
                  <option value="">Select Experience</option>
                  <option value="Fresher / < 1 Year">Fresher / Less than 1 Year</option>
                  <option value="1 - 3 Years">1 to 3 Years</option>
                  <option value="3 - 5 Years">3 to 5 Years</option>
                  <option value="5+ Years">5+ Years</option>
                </select>
                {errors.experience && (
                  <span className="text-red-500 text-xs mt-1 block">{errors.experience.message}</span>
                )}
              </div>

              <div className="form-group">
                <label>Message / Additional Detail</label>
                <textarea
                  className="form-control"
                  rows={3}
                  placeholder="Tell us briefly about your client network or background..."
                  {...register("message")}
                ></textarea>
              </div>

              <button type="submit" className="btn btn-gold btn-block btn-lg" disabled={submitted}>
                <Handshake className="w-4 h-4 inline mr-1" /> Become a Partner
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
