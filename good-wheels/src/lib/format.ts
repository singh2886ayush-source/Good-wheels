export function formatINR(amount: number, compact = false): string {
  if (compact) {
    if (amount >= 10000000) {
      const cr = amount / 10000000;
      return `₹${cr.toFixed(cr >= 10 ? 1 : 2)} Cr`;
    }
    if (amount >= 100000) {
      const l = amount / 100000;
      return `₹${l.toFixed(l >= 10 ? 1 : 2)} L`;
    }
  }
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function calculateEMI(
  principal: number,
  annualRatePct: number,
  tenureMonths: number
): { emi: number; totalPayment: number; totalInterest: number } {
  const safePrincipal = Math.max(0, principal);
  const safeMonths = Math.max(1, tenureMonths);
  const monthlyRate = annualRatePct / 12 / 100;

  if (monthlyRate === 0) {
    return {
      emi: safePrincipal / safeMonths,
      totalPayment: safePrincipal,
      totalInterest: 0,
    };
  }

  const factor = Math.pow(1 + monthlyRate, safeMonths);
  const emi = (safePrincipal * monthlyRate * factor) / (factor - 1);
  const totalPayment = emi * safeMonths;
  const totalInterest = totalPayment - safePrincipal;

  return { emi, totalPayment, totalInterest };
}

export function calculateOwnershipCost(params: {
  vehiclePrice: number;
  years: number;
  annualKm: number;
  isElectric: boolean;
}) {
  const { vehiclePrice, years, annualKm, isElectric } = params;
  const roadTaxEstimate = vehiclePrice * (isElectric ? 0.04 : 0.14);
  const annualInsurance = vehiclePrice * 0.024;
  const annualService = isElectric ? 55000 : 145000;
  const annualEnergy = isElectric
    ? (annualKm / 4.8) * 10
    : (annualKm / 7.5) * 106;
  const estimatedResalePct = isElectric ? Math.max(0.38, 0.72 - years * 0.075) : Math.max(0.46, 0.8 - years * 0.065);
  const depreciation = vehiclePrice * (1 - estimatedResalePct);

  const totalInsurance = annualInsurance * years;
  const totalService = annualService * years;
  const totalEnergy = annualEnergy * years;
  const totalOutOfPocket =
    roadTaxEstimate + totalInsurance + totalService + totalEnergy;
  const totalCostOfOwnership = totalOutOfPocket + depreciation;

  return {
    roadTaxEstimate,
    totalInsurance,
    totalService,
    totalEnergy,
    depreciation,
    totalOutOfPocket,
    totalCostOfOwnership,
    monthlyEffective: totalOutOfPocket / (years * 12),
  };
}
