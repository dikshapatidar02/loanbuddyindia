"use client";

import React, { useState } from "react";
import { Briefcase, UserCog, IndianRupee, ArrowRight, FileText, Send } from "lucide-react";
import { JOB_OPENINGS } from "@/lib/loanData";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";

const careerSchema = z.object({
  fullName: z.string().min(2, "Full name is required"),
  mobile: z.string().regex(/^[6-9]\d{9}$/, "Enter valid 10 digit Indian mobile number"),
  email: z.string().email("Enter valid email address"),
  city: z.string().min(2, "City is required"),
  position: z.string().min(1, "Select position applied for"),
  experience: z.string().min(1, "Select experience level"),
  resume: z.any().optional(),
});

type CareerFormData = z.infer<typeof careerSchema>;

export default function Careers() {
  const [selectedPosition, setSelectedPosition] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors },
  } = useForm<CareerFormData>({
    resolver: zodResolver(careerSchema),
    defaultValues: {
      fullName: "",
      mobile: "",
      email: "",
      city: "Indore",
      position: "",
      experience: "",
    },
  });

  const handleApplyClick = (jobTitle: string) => {
    setSelectedPosition(jobTitle);
    setValue("position", jobTitle);
    const formElement = document.getElementById("careerFormCard");
    if (formElement) {
      formElement.scrollIntoView({ behavior: "smooth" });
    }
  };

  const onSubmit = (data: CareerFormData) => {
    setSubmitted(true);
    setTimeout(() => {
      alert(`Job Application Submitted Successfully for ${data.fullName} (${data.position})!\nWe will review your resume.`);
      reset();
      setSubmitted(false);
    }, 400);
  };

  return (
    <section className="careers-section section-padding" id="careers">
      <div className="container">
        <div className="section-title">
          <span className="sub-title">
            <Briefcase className="w-4 h-4 inline mr-1" /> Join Our Team
          </span>
          <h2>Careers at Loan Buddy India</h2>
          <p>
            Build a rewarding career in financial advisory, DSA channel management, and credit operations in Indore.
          </p>
        </div>

        {/* Job Openings Grid */}
        <div className="jobs-grid">
          {JOB_OPENINGS.map((job) => (
            <div className="job-card" key={job.id}>
              <div>
                <span className="job-badge">{job.badge}</span>
                <h3>{job.title}</h3>
                <p>{job.description}</p>
                <div className="job-meta">
                  <span>
                    <UserCog className="w-4 h-4 inline mr-1 text-slate-600" /> {job.experience}
                  </span>
                  <span>
                    <IndianRupee className="w-4 h-4 inline mr-1 text-emerald-600" /> {job.ctc}
                  </span>
                </div>
              </div>
              <button
                className="btn btn-outline btn-block"
                onClick={() => handleApplyClick(job.title)}
              >
                Apply For Position <ArrowRight className="w-4 h-4 ml-1" />
              </button>
            </div>
          ))}
        </div>

        {/* Application Form Wrapper */}
        <div className="career-form-wrapper mt-12" id="careerFormCard">
          <div className="career-form-card">
            <div className="form-title-head">
              <h3>Job Application Form</h3>
              <p>Submit your resume and contact details to join our growing financial team</p>
            </div>

            <form id="careerForm" onSubmit={handleSubmit(onSubmit)}>
              <div className="form-grid-2">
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
              </div>

              <div className="form-grid-2">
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

                <div className="form-group">
                  <label>Current City *</label>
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

              <div className="form-grid-2">
                <div className="form-group">
                  <label>Position Applied For *</label>
                  <select className="form-control" {...register("position")}>
                    <option value="">Select Position</option>
                    <option value="Senior Loan Relationship Manager">Senior Loan Relationship Manager</option>
                    <option value="DSA Channel Sales Lead">DSA Channel Sales Lead</option>
                    <option value="Credit Risk & Documentation Officer">Credit Risk & Documentation Officer</option>
                    <option value="Telecalling Executive">Telecalling & Customer Advisor</option>
                    <option value="Other / General Application">Other / General Application</option>
                  </select>
                  {errors.position && (
                    <span className="text-red-500 text-xs mt-1 block">{errors.position.message}</span>
                  )}
                </div>

                <div className="form-group">
                  <label>Experience (Years) *</label>
                  <select className="form-control" {...register("experience")}>
                    <option value="">Select Experience</option>
                    <option value="0-1 Year (Fresher)">Fresher / 0-1 Year</option>
                    <option value="1-3 Years">1 - 3 Years</option>
                    <option value="3-5 Years">3 - 5 Years</option>
                    <option value="5+ Years">5+ Years</option>
                  </select>
                  {errors.experience && (
                    <span className="text-red-500 text-xs mt-1 block">{errors.experience.message}</span>
                  )}
                </div>
              </div>

              <div className="form-group">
                <label className="flex items-center gap-1.5">
                  <FileText className="w-4 h-4 text-amber-500" /> Upload Resume (PDF / DOC) *
                </label>
                <input
                  type="file"
                  className="form-control"
                  accept=".pdf,.doc,.docx"
                  {...register("resume")}
                />
                <small className="text-muted block text-xs text-slate-500 mt-1">
                  Maximum file size 5MB (.pdf, .doc, .docx supported)
                </small>
              </div>

              <button type="submit" className="btn btn-gold btn-block btn-lg" disabled={submitted}>
                <Send className="w-4 h-4 inline mr-1" /> Submit Career Application
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
