"use client";

import React, { useState } from "react";
import { ArrowRight, X } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";

const modalSchema = z.object({
  fullName: z.string().min(2, "Full name is required"),
  mobile: z.string().regex(/^[6-9]\d{9}$/, "Enter valid 10 digit Indian mobile number"),
  city: z.string().min(2, "City is required"),
});

type ModalFormData = z.infer<typeof modalSchema>;

interface ApplyModalProps {
  isOpen: boolean;
  title: string;
  onClose: () => void;
}

export default function ApplyModal({ isOpen, title, onClose }: ApplyModalProps) {
  const [submitted, setSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ModalFormData>({
    resolver: zodResolver(modalSchema),
    defaultValues: {
      fullName: "",
      mobile: "",
      city: "Indore",
    },
  });

  if (!isOpen) return null;

  const onSubmit = (data: ModalFormData) => {
    setSubmitted(true);
    setTimeout(() => {
      alert(`Application Submitted Successfully for ${data.fullName} (${title})!\nOur advisor will call you shortly.`);
      reset();
      setSubmitted(false);
      onClose();
    }, 400);
  };

  return (
    <div className="modal-overlay" id="applyModal">
      <div className="modal-box">
        <button className="modal-close" onClick={onClose} aria-label="Close Modal">
          <X className="w-6 h-6" />
        </button>
        <h3 id="modalTitle">{title || "Apply For Quick Loan"}</h3>
        <p className="text-sm text-slate-600">Get instant offers from 35+ top Banks & NBFCs</p>

        <form onSubmit={handleSubmit(onSubmit)} className="mt-4">
          <div className="form-group">
            <label>Full Name</label>
            <input
              type="text"
              className="form-control"
              placeholder="Your full name"
              {...register("fullName")}
            />
            {errors.fullName && (
              <span className="text-red-500 text-xs mt-1 block">{errors.fullName.message}</span>
            )}
          </div>

          <div className="form-group">
            <label>Mobile Number</label>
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
            <label>City</label>
            <input type="text" className="form-control" {...register("city")} />
            {errors.city && (
              <span className="text-red-500 text-xs mt-1 block">{errors.city.message}</span>
            )}
          </div>

          <button type="submit" className="btn btn-gold btn-block mt-2" disabled={submitted}>
            Get Pre-Approved <ArrowRight className="w-4 h-4 ml-1 inline" />
          </button>
        </form>
      </div>
    </div>
  );
}
