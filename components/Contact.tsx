"use client";

import React, { useState } from "react";
import { PhoneCall, Mail, MessageCircle, MapPin, Send } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";

const contactSchema = z.object({
  fullName: z.string().min(2, "Full name is required"),
  mobile: z.string().regex(/^[6-9]\d{9}$/, "Enter valid 10 digit Indian mobile number"),
  email: z.string().email("Enter valid email").or(z.literal("")),
  category: z.string().optional(),
  message: z.string().optional(),
});

type ContactFormData = z.infer<typeof contactSchema>;

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      fullName: "",
      mobile: "",
      email: "",
      category: "Personal Loan",
      message: "",
    },
  });

  const onSubmit = (data: ContactFormData) => {
    setSubmitted(true);
    setTimeout(() => {
      alert(`Message Sent Successfully!\nThank you ${data.fullName}, our Indore team will contact you soon.`);
      reset();
      setSubmitted(false);
    }, 400);
  };

  return (
    <section className="contact-section section-padding" id="contact">
      <div className="container">
        <div className="section-title">
          <span className="sub-title">Get In Touch</span>
          <h2>Contact Loan Buddy India</h2>
        </div>

        <div className="contact-grid">
          {/* Info Column */}
          <div className="contact-info">
            <div className="info-card">
              <PhoneCall className="w-6 h-6 text-amber-500 shrink-0" />
              <div>
                <h4>Phone Support (Call Now)</h4>
                <p>
                  <a href="tel:+919907704049">+91 9907704049</a>
                </p>
                <p>
                  <a href="tel:+919111112914">+91 9111112914</a>
                </p>
              </div>
            </div>

            <div className="info-card">
              <Mail className="w-6 h-6 text-amber-500 shrink-0" />
              <div>
                <h4>Official Business Emails</h4>
                <p>
                  <a href="mailto:loanbuddy.indore@gmail.com">loanbuddy.indore@gmail.com</a>
                </p>
              </div>
            </div>

            <div className="info-card">
              <MessageCircle className="w-6 h-6 text-amber-500 shrink-0" />
              <div>
                <h4>WhatsApp Support</h4>
                <p>
                  <a
                    href="https://wa.me/919111112914?text=Hi%20Loan%20Buddy%20India,%20I%20have%20an%20enquiry."
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    +91 9111112914
                  </a>
                </p>
              </div>
            </div>

            <div className="info-card">
              <MapPin className="w-6 h-6 text-amber-500 shrink-0" />
              <div>
                <h4>Corporate Office Address</h4>
                <p>308 Sterling Arcade, Front of Abhay Prashal, Indore 452001 (Serving All India)</p>
              </div>
            </div>
          </div>

          {/* Form Column */}
          <div className="contact-form-card">
            <h3>Send Inquiry Message</h3>
            <form id="contactForm" onSubmit={handleSubmit(onSubmit)}>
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

              <div className="form-group">
                <label>Email Address</label>
                <input
                  type="email"
                  className="form-control"
                  placeholder="name@email.com"
                  {...register("email")}
                />
              </div>

              <div className="form-group">
                <label>Loan Category / Subject</label>
                <select className="form-control" {...register("category")}>
                  <option value="Personal Loan">Personal Loan</option>
                  <option value="Business Loan">Business Loan</option>
                  <option value="Home Loan">Home Loan</option>
                  <option value="Loan Against Property">Loan Against Property</option>
                  <option value="Balance Transfer">Balance Transfer</option>
                  <option value="Working Capital">Working Capital</option>
                  <option value="Partner / Career Enquiry">Partner / Career Enquiry</option>
                </select>
              </div>

              <div className="form-group">
                <label>Your Message</label>
                <textarea
                  className="form-control"
                  rows={3}
                  placeholder="How can we help you?"
                  {...register("message")}
                ></textarea>
              </div>

              <button type="submit" className="btn btn-gold btn-block" disabled={submitted}>
                Submit Application <Send className="w-4 h-4 ml-1 inline" />
              </button>
            </form>
          </div>
        </div>

        {/* Map Location */}
        <div className="map-container">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3680.124578168589!2d75.88241511540307!3d22.723594833139364!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3962fd442ad68bf7%3A0x6b4c95f6f4d0a322!2sSterling%20Arcade%2C20Square%2C%20Indore%2C%20Madhya%20Pradesh%20452001!5e0!3m2!1sen!2sin!4v1690000000000!5m2!1sen!2sin"
            width="100%"
            height="320"
            style={{ border: 0 }}
            allowFullScreen={false}
            loading="lazy"
            title="Loan Buddy Office Map"
          ></iframe>
        </div>
      </div>
    </section>
  );
}
