import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-plus-jakarta",
});

export const metadata: Metadata = {
  title: "Loan Buddy India | Premier Financial Advisory & Loans in Indore & Pan-India",
  description: "Loan Buddy India offers Personal Loans, Business Loans, Home Loans, LAP, & Working Capital with lowest interest rates from 35+ Banks & NBFCs in Indore and across India.",
  keywords: [
    "Loan Buddy India",
    "Personal Loan Indore",
    "Business Loan Indore",
    "Home Loan Indore",
    "EMI Calculator",
    "Become a Loan Partner",
    "Loan Eligibility Checker",
    "Sachchidanand Dwivedi",
    "Pankaj Jain"
  ],
  authors: [{ name: "Loan Buddy India" }],
  openGraph: {
    title: "Loan Buddy India | Premier Financial Advisory & Loans in Indore & Pan-India",
    description: "Loan Buddy India offers Personal Loans, Business Loans, Home Loans, LAP, & Working Capital with lowest interest rates from 35+ Banks & NBFCs in Indore and across India.",
    url: "https://loanbuddyindia.com/",
    siteName: "Loan Buddy India",
    locale: "en_IN",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={plusJakartaSans.variable}>
      <body>
        {children}
      </body>
    </html>
  );
}
