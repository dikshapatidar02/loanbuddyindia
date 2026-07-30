"use client";

import React from "react";
import { X } from "lucide-react";
import { LEGAL_DOCUMENTS } from "@/lib/loanData";

interface LegalModalProps {
  isOpen: boolean;
  type: "privacy" | "terms" | "disclaimer" | null;
  onClose: () => void;
}

export default function LegalModal({ isOpen, type, onClose }: LegalModalProps) {
  if (!isOpen || !type) return null;

  const doc = LEGAL_DOCUMENTS[type] || LEGAL_DOCUMENTS.privacy;

  return (
    <div className="modal-overlay" id="legalModal">
      <div className="modal-box legal-modal-box">
        <button className="modal-close" onClick={onClose} aria-label="Close Legal Modal">
          <X className="w-6 h-6" />
        </button>
        <h3 id="legalModalTitle">{doc.title}</h3>
        <div
          id="legalModalContent"
          className="legal-modal-body"
          dangerouslySetInnerHTML={{ __html: doc.content }}
        />
      </div>
    </div>
  );
}
