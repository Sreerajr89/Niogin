// Official EMI Chart Data & Calculation Matrix
// 0.5% Monthly Interest (Amounts in INR, EMI rounded to nearest rupee)

export const MONTHLY_INTEREST_RATE = 0.5; // 0.5% per month

// All 14 available loan amounts from the EMI chart
export const EMI_CHART_AMOUNTS = [
  100000,
  150000,
  200000,
  250000,
  300000,
  350000,
  400000,
  450000,
  500000,
  600000,
  700000,
  800000,
  900000,
  1000000,
];

// All 14 tenure options across the EMI chart columns (in months)
export const EMI_CHART_TENURES = [
  12, 18, 24, 30, 36, 42, 48, 54, 58, 60, 66, 72, 78, 84
];

// Exact allowed tenures per loan amount as specified in official schedule (Images 2, 3, 4)
export const ALLOWED_TENURES_MAP = {
  100000: [12, 18, 24],
  150000: [12, 18, 24, 30, 36],
  200000: [12, 18, 24, 30, 36, 42, 48],
  250000: [12, 18, 24, 30, 36, 42, 48],
  300000: [12, 18, 24, 30, 36, 42, 48],
  350000: [12, 18, 24, 30, 36, 42, 48],
  400000: [12, 18, 24, 30, 36, 42, 48],
  450000: [12, 18, 24, 30, 36, 42, 48],
  500000: [12, 18, 24, 30, 36, 42, 48],
  600000: [18, 24, 30, 36, 42, 48, 54, 58, 60],
  700000: [24, 30, 36, 42, 48, 54, 58, 60, 66],
  800000: [24, 30, 36, 42, 48, 54, 58, 60, 66, 72],
  900000: [24, 30, 36, 42, 48, 54, 58, 60, 66, 72, 78],
  1000000: [24, 30, 36, 42, 48, 54, 58, 60, 66, 72, 78, 84],
};

/**
 * Standard Reducing Balance EMI calculation rounded to nearest rupee
 * P * r * (1+r)^n / ((1+r)^n - 1) where r = monthlyRate / 100
 */
export const calculateEMI = (principal, months, monthlyRatePercent = MONTHLY_INTEREST_RATE) => {
  if (!principal || !months || months <= 0) return 0;
  const r = monthlyRatePercent / 100;
  const factor = Math.pow(1 + r, months);
  return Math.round((principal * r * factor) / (factor - 1));
};

/**
 * Find the closest allowed loan amount to a given number
 */
export const getClosestAmount = (amount) => {
  if (!amount) return EMI_CHART_AMOUNTS[0];
  return EMI_CHART_AMOUNTS.reduce((prev, curr) =>
    Math.abs(curr - amount) < Math.abs(prev - amount) ? curr : prev
  );
};

/**
 * Ensure the tenure is allowed for the chosen amount, or return the closest valid tenure
 */
export const getValidTenure = (amount, desiredTenure) => {
  const allowed = ALLOWED_TENURES_MAP[amount] || ALLOWED_TENURES_MAP[getClosestAmount(amount)];
  if (!allowed || allowed.length === 0) return 24;
  if (allowed.includes(desiredTenure)) return desiredTenure;
  
  // Find the closest allowed tenure
  return allowed.reduce((prev, curr) =>
    Math.abs(curr - desiredTenure) < Math.abs(prev - desiredTenure) ? curr : prev
  );
};

/**
 * Helper to format Indian Rupee currency strings
 */
export const formatINR = (val) => {
  if (val === null || val === undefined) return "—";
  return `₹ ${Number(val).toLocaleString("en-IN")}`;
};

/**
 * Complete pre-computed matrix matching the official EMI chart
 */
export const EMI_TABLE_MATRIX = EMI_CHART_AMOUNTS.map((amount) => {
  const allowed = ALLOWED_TENURES_MAP[amount] || [];
  const tenures = {};
  EMI_CHART_TENURES.forEach((tenure) => {
    if (allowed.includes(tenure)) {
      tenures[tenure] = calculateEMI(amount, tenure, MONTHLY_INTEREST_RATE);
    } else {
      tenures[tenure] = null;
    }
  });
  return {
    loanAmount: amount,
    tenures,
  };
});
