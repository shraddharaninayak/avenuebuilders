// EMI = P * r * (1+r)^n / ((1+r)^n - 1); r = annual rate / 12 / 100, n = years * 12.
export function calcLoan({ principal, annualRate, years }) {
  const n = Math.round(years * 12);
  const r = annualRate / 12 / 100;
  if (!(principal > 0) || !(n > 0)) return { emi: 0, totalPayment: 0, totalInterest: 0, n, r, schedule: [] };
  const emi = r === 0 ? principal / n : (principal * r * (1 + r) ** n) / ((1 + r) ** n - 1);
  const totalPayment = emi * n;
  let balance = principal;
  const schedule = [];
  for (let y = 0; y < Math.ceil(n / 12); y += 1) {
    let interest = 0; let paid = 0;
    for (let m = 0; m < 12 && y * 12 + m < n; m += 1) {
      const i = balance * r; const p = emi - i;
      interest += i; paid += p; balance -= p;
    }
    schedule.push({ year: y + 1, principal: paid, interest, balance: Math.max(0, balance) });
  }
  return { emi, totalPayment, totalInterest: totalPayment - principal, n, r, schedule };
}

const inr = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 });
export const formatINR = (v) => inr.format(Math.round(v));
export const formatINRShort = (v) => {
  if (v >= 1e7) return `₹${(v / 1e7).toFixed(2).replace(/\.?0+$/, '')} Cr`;
  if (v >= 1e5) return `₹${(v / 1e5).toFixed(2).replace(/\.?0+$/, '')} L`;
  return formatINR(v);
};
