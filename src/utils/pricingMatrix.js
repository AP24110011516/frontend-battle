export const pricingMatrix = {
  currencies: {
    USD: { symbol: '$', rate: 1 },
    INR: { symbol: '₹', rate: 83 },
    EUR: { symbol: '€', rate: 0.92 }
  },
  billing: {
    monthly: { multiplier: 1, discount: 0 },
    annual: { multiplier: 12, discount: 0.20 }
  },
  plans: {
    starter: { baseRate: 29 },
    professional: { baseRate: 79 },
    enterprise: { baseRate: 199 }
  }
};

export const calculatePrice = (planKey, currency, billing) => {
  const baseRate = pricingMatrix.plans[planKey].baseRate;
  const currencyRate = pricingMatrix.currencies[currency].rate;
  const { multiplier, discount } = pricingMatrix.billing[billing];
  
  const price = (baseRate * currencyRate * multiplier) * (1 - discount);
  return Math.round(price); // Round to avoid weird decimals
};
