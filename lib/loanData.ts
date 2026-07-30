import { LoanProductData, Testimonial, JobOpening } from "@/types";

export const LOAN_PRODUCTS: Record<string, LoanProductData> = {
  personal: {
    key: "personal",
    name: "Personal Loan",
    badgeTag: "10.25% - 15.5% p.a.",
    interestRate: "10.25% - 15.5% p.a.",
    maxAmount: "Up to ₹50 Lakhs",
    maxTenure: "1 to 5 Years",
    collateral: "Zero Collateral Required",
    processingTime: "24 to 48 Hours",
    bestFor: "Salaried & Self-Employed professionals for urgent cash, travel, wedding, medical debt",
    features: [
      "100% Unsecured & Collateral-Free",
      "Minimal Documentation with instant bank login",
      "Flexible repayment options without pre-closure penalty (in select banks)",
    ],
  },
  business: {
    key: "business",
    name: "Business Loan",
    badgeTag: "12.5% - 18.0% p.a.",
    interestRate: "12.5% - 18.0% p.a.",
    maxAmount: "Up to ₹1 Crore",
    maxTenure: "1 to 5 Years",
    collateral: "Unsecured / No Property Needed",
    processingTime: "48 to 72 Hours",
    bestFor: "MSMEs, Retailers, Manufacturers, Traders, Doctors & CAs needing working funds",
    features: [
      "Special discounts on GST-registered businesses",
      "Overdraft & Term Loan options available",
      "No collateral or asset mortgage required",
    ],
  },
  home: {
    key: "home",
    name: "Home Loan",
    badgeTag: "8.35% - 9.50% p.a.",
    interestRate: "8.35% - 9.50% p.a.",
    maxAmount: "Up to ₹10 Crores",
    maxTenure: "Up to 30 Years",
    collateral: "Residential / Commercial Property",
    processingTime: "3 to 7 Days",
    bestFor: "Buying ready flat, plot construction, house renovation or balance transfer",
    features: [
      "Up to 90% property valuation funding",
      "Longest tenure up to 30 years for lowest monthly EMI",
      "PMAY subsidy support & tax benefits under Sec 80C & 24B",
    ],
  },
  lap: {
    key: "lap",
    name: "Loan Against Property",
    badgeTag: "9.25% - 11.5% p.a.",
    interestRate: "9.25% - 11.5% p.a.",
    maxAmount: "Up to ₹15 Crores",
    maxTenure: "Up to 15 Years",
    collateral: "Residential, Commercial, Industrial",
    processingTime: "5 to 7 Days",
    bestFor: "High-value business expansion, debt consolidation or commercial needs",
    features: [
      "Up to 75% LTV (Loan to Value) ratio funding",
      "Significantly lower interest rate than unsecured loans",
      "Flexible EMI & Dropline Overdraft facility",
    ],
  },
  balance_transfer: {
    key: "balance_transfer",
    name: "Balance Transfer & Top-Up",
    badgeTag: "Save up to 2.5% Interest",
    interestRate: "8.35% - 10.5% p.a.",
    maxAmount: "100% Outstanding + Top-Up",
    maxTenure: "Matching original loan tenure",
    collateral: "Existing mortgaged property / active loan",
    processingTime: "3 to 5 Days",
    bestFor: "Reducing monthly EMI burden on existing Home, Personal, or LAP loans",
    features: [
      "Slash existing high monthly EMI immediately",
      "Instant top-up cash available at home loan rates",
      "Zero prepayment penalty & doorstep transfer assistance",
    ],
  },
  working_capital: {
    key: "working_capital",
    name: "Working Capital & CC/OD",
    badgeTag: "8.75% - 12.0% p.a.",
    interestRate: "8.75% - 12.0% p.a.",
    maxAmount: "Up to ₹25 Crores",
    maxTenure: "1 Year (Renewable Annually)",
    collateral: "Stocks, Receivables, Property, Fixed Assets",
    processingTime: "5 to 10 Days",
    bestFor: "Manufacturers, Wholesalers & Importers needing continuous revolving credit",
    features: [
      "Pay interest strictly on utilized amount, not total limit",
      "Cash Credit (CC), Overdraft (OD), Bank Guarantee & Letter of Credit",
      "Fast annual renewals with minimal documentation",
    ],
  },
  used_car: {
    key: "used_car",
    name: "Used Car / Vehicle Loan",
    badgeTag: "11.0% - 14.5% p.a.",
    interestRate: "11.0% - 14.5% p.a.",
    maxAmount: "Up to 85% of Car Valuation",
    maxTenure: "1 to 5 Years",
    collateral: "Hypothecation of Vehicle",
    processingTime: "24 to 48 Hours",
    bestFor: "Buying pre-owned luxury or utility cars with instant finance",
    features: [
      "Up to 85% valuation loan sanction",
      "Quick inspection & doorstep document pickup",
      "Flexible tenure options with hassle-free RTO transfer support",
    ],
  },
};

export const PARTNER_BANKS = [
  "HDFC Bank",
  "State Bank of India",
  "ICICI Bank",
  "Axis Bank",
  "Bajaj Finserv",
  "Tata Capital",
  "Kotak Mahindra Bank",
  "IDFC FIRST Bank",
  "Bank of Baroda",
  "IndusInd Bank",
  "PNB Housing",
  "Aditya Birla Finance",
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 1,
    rating: 5,
    quote: '"Loan Buddy India processed my ₹35 Lakh Business Loan without any property collateral within 48 hours! Sachchidanand Ji and the team handled all doorstep documents seamlessly."',
    name: "Vikram S. Agrawal",
    role: "Manufacturer • Sanwer Road, Indore",
    loanTypeTag: "₹35 Lakh Unsecured Business Loan",
  },
  {
    id: 2,
    rating: 5,
    quote: '"Saved over ₹2,400 per month on my existing Home Loan EMI through their Balance Transfer service! Pankaj Ji got me an interest rate reduction from 9.8% down to 8.4%."',
    name: "Dr. Rajesh Sharma",
    role: "Senior Physician • Vijay Nagar, Indore",
    loanTypeTag: "Home Loan Balance Transfer + Top-Up",
  },
  {
    id: 3,
    rating: 5,
    quote: '"As a DSA partner, Loan Buddy India gives the highest commission payouts in Indore and zero delay in account settlement. Highly professional team!"',
    name: "Neha Choudhary",
    role: "Financial Consultant • Indore",
    loanTypeTag: "Active Loan Partner / DSA",
  },
];

export const JOB_OPENINGS: JobOpening[] = [
  {
    id: "srm",
    title: "Senior Loan Relationship Manager",
    badge: "Full-Time • Indore",
    description: "Drive customer loan applications for Personal, Business, and Home Loans with bank tie-ups.",
    experience: "Exp: 2-5 Years",
    ctc: "CTC: Competitive + Incentives",
  },
  {
    id: "dsa",
    title: "DSA Channel Sales Lead",
    badge: "Full-Time • Indore",
    description: "Onboard and manage partner agents, CAs, and real estate consultants across MP and India.",
    experience: "Exp: 3+ Years",
    ctc: "CTC: Industry Best",
  },
  {
    id: "credit",
    title: "Credit Risk & Documentation Officer",
    badge: "Full-Time • Indore",
    description: "Inspect financial statements, IT Returns, GST filings, and coordinate bank login operations.",
    experience: "Exp: 1-4 Years",
    ctc: "CTC: Attractive Salary",
  },
];

export const FAQS = [
  {
    question: "Why should I apply through Loan Buddy India instead of directly visiting a bank?",
    answer: "Visiting one bank limits you to only their rates. Loan Buddy India compares deals across 35+ Banks & NBFCs, negotiates the lowest interest rate, handles doorstep documentation, and provides 100% free service!",
  },
  {
    question: "Does Loan Buddy India charge any upfront consultant fee?",
    answer: "No! Our service is 100% FREE for clients. We are authorized direct selling agents (DSA) of partner banks.",
  },
  {
    question: "What minimum CIBIL score is required for fast loan approval?",
    answer: "A CIBIL score of 700+ gets instant approval & best rates. However, if your score is lower, our NBFC partners can still approve loans based on bank turnover and income statements.",
  },
  {
    question: "How can I become a Loan Partner / DSA with Loan Buddy India?",
    answer: "Simply fill out our 'Become a Loan Partner' form above. Our partner onboarding manager will reach out to explain the commission structure and register you with zero upfront cost.",
  },
  {
    question: "Do you serve clients outside Indore?",
    answer: "Yes! We serve clients across All India through our digital paperless loan processing system.",
  },
];

export const LEGAL_DOCUMENTS: Record<string, { title: string; content: string }> = {
  privacy: {
    title: "Privacy Policy",
    content: `
      <h4>1. Information Collection</h4>
      <p>Loan Buddy India collects personal details (Name, Mobile, Email, Income, Desired Loan Amount) submitted voluntarily by users for loan evaluation and banking application purposes.</p>
      <h4>2. Data Security & Confidentiality</h4>
      <p>Your data is strictly confidential. We do not sell, rent, or trade customer information to un-authorized third parties. Information is shared only with partner Banks and NBFCs for credit assessment.</p>
      <h4>3. No Credit Score Impact</h4>
      <p>Initial rate comparisons and eligibility inquiries done via Loan Buddy India do not result in hard credit pulls on CIBIL.</p>
    `,
  },
  terms: {
    title: "Terms & Conditions",
    content: `
      <h4>1. Advisory Services</h4>
      <p>Loan Buddy India acts as a Direct Selling Agent (DSA) and financial advisory consultancy. Loan sanction and interest rates are subject to final approval by lending institutions.</p>
      <h4>2. Zero Upfront Fee Guarantee</h4>
      <p>We do not charge any upfront service or consulting fees from loan applicants. If anyone asks for cash payments in the name of Loan Buddy India, please report to loanbuddy.indore@gmail.com.</p>
      <h4>3. Document Accuracy</h4>
      <p>Applicants are responsible for providing authentic income statements, identity proofs, and business documentation.</p>
    `,
  },
  disclaimer: {
    title: "Disclaimer",
    content: `
      <h4>1. Lender Approval</h4>
      <p>All loan approvals, interest rates, tenure, and disbursals are at the sole discretion of the respective partner Banks and NBFCs, governed by RBI guidelines.</p>
      <h4>2. Content Usage</h4>
      <p>The information and interest rates displayed on loanbuddyindia.com are indicative and subject to market updates by financial institutions.</p>
    `,
  },
};
