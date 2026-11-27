// P = price minus down payment, r = annual rate / 12 / 100, n = months
export function calculateEMI(P: number, annualRate: number = 10.5, n: number = 36) {
  const r = annualRate / 12 / 100;
  const emi = r === 0 ? Math.round(P / n) : Math.round((P * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1));
  const totalPayable = emi * n;
  const totalInterest = totalPayable - P;

  return {
    monthlyPayment: emi,
    totalPayable,
    totalInterest,
    principal: P,
  };
}

export function formatBDT(amount: number) {
  return new Intl.NumberFormat("en-BD", {
    style: "currency",
    currency: "BDT",
    maximumFractionDigits: 0,
  }).format(amount).replace("BDT", "৳");
}
