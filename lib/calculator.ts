export function formatINR(amount: number): string {
  if (isNaN(amount) || amount === null || amount === undefined) return "₹0";
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function calculateEMI(principal: number, annualRate: number, tenureYears: number) {
  if (!principal || !annualRate || !tenureYears) {
    return {
      monthlyEmi: 0,
      totalInterest: 0,
      totalPayable: 0,
      principalPercent: 50,
      interestPercent: 50,
    };
  }

  const monthlyRate = annualRate / 12 / 100;
  const totalMonths = tenureYears * 12;

  const emi =
    (principal * monthlyRate * Math.pow(1 + monthlyRate, totalMonths)) /
    (Math.pow(1 + monthlyRate, totalMonths) - 1);

  const monthlyEmi = Math.round(emi);
  const totalPayable = Math.round(monthlyEmi * totalMonths);
  const totalInterest = Math.max(0, totalPayable - principal);

  const principalPercent = Math.round((principal / totalPayable) * 100);
  const interestPercent = 100 - principalPercent;

  return {
    monthlyEmi,
    totalInterest,
    totalPayable,
    principalPercent,
    interestPercent,
  };
}

export function calculateFOIRLimit(
  monthlyIncome: number,
  existingEmi: number,
  annualRate: number,
  tenureYears: number
) {
  const maxEmiCapacity = Math.max(0, Math.round(monthlyIncome * 0.55 - existingEmi));

  if (maxEmiCapacity <= 0) {
    return {
      maxLoanAmount: 0,
      maxEmiCapacity: 0,
      scoreText: "Low (Existing EMIs High)",
    };
  }

  const monthlyRate = annualRate / 12 / 100;
  const totalMonths = tenureYears * 12;

  const pvFactor =
    (Math.pow(1 + monthlyRate, totalMonths) - 1) /
    (monthlyRate * Math.pow(1 + monthlyRate, totalMonths));

  const maxLoanAmount = Math.round(maxEmiCapacity * pvFactor);

  let scoreText = "High (94%)";
  if (existingEmi > monthlyIncome * 0.4) {
    scoreText = "Moderate (75%)";
  }

  return {
    maxLoanAmount,
    maxEmiCapacity,
    scoreText,
  };
}
