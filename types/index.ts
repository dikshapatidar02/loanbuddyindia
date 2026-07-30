export type LoanTypeKey =
  | "personal"
  | "business"
  | "home"
  | "lap"
  | "balance_transfer"
  | "working_capital"
  | "used_car";

export interface LoanProductData {
  key: LoanTypeKey;
  name: string;
  badgeTag: string;
  interestRate: string;
  maxAmount: string;
  maxTenure: string;
  collateral: string;
  processingTime: string;
  bestFor: string;
  features: string[];
}

export interface Testimonial {
  id: number;
  rating: number;
  quote: string;
  name: string;
  role: string;
  loanTypeTag: string;
}

export interface JobOpening {
  id: string;
  title: string;
  badge: string;
  description: string;
  experience: string;
  ctc: string;
}

export interface LegalContent {
  title: string;
  content: string;
}
