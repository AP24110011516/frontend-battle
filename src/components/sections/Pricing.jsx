import React, { memo } from 'react';
import Container from '../common/Container';
import Button from '../common/Button';
import { pricingStore, usePricingState } from '../../utils/pricingStore';
import { calculatePrice, pricingMatrix } from '../../utils/pricingMatrix';
import { useInView } from '../../hooks/useInView';

// 1. Static Layout Components
const PricingHeader = memo(function PricingHeader({ isInView }) {
  return (
    <div className={`text-center mb-12 reveal ${isInView ? 'visible' : ''}`}>
      <h2 className="text-4xl md:text-5xl font-bold text-[var(--color-arctic-powder)] mb-4">
        Transparent Pricing
      </h2>
      <p className="text-xl text-[var(--color-mystic-mint)] opacity-90 max-w-2xl mx-auto">
        Scale your AI infrastructure without hidden fees.
      </p>
    </div>
  );
});

// 2. The Controls (triggers setState on store but does not hold React state directly for re-rendering parents)
function PricingControls() {
  const { currency, billing } = usePricingState();
  
  return (
    <div className="flex flex-col sm:flex-row items-center justify-center gap-6 mb-16">
      {/* Billing Toggle */}
      <div className="flex items-center bg-[var(--color-nocturnal-expedition)] rounded-full p-1 border border-[var(--color-mystic-mint)]/20">
        <button
          onClick={() => pricingStore.setState({ billing: 'monthly' })}
          className={`px-6 py-3 rounded-full text-sm font-medium transition-all duration-200 ${billing === 'monthly' ? 'bg-[var(--color-forsythia)] text-[var(--color-oceanic-noir)] shadow-md' : 'text-[var(--color-arctic-powder)] hover:text-white'}`}
        >
          Monthly
        </button>
        <button
          onClick={() => pricingStore.setState({ billing: 'annual' })}
          className={`px-6 py-3 rounded-full text-sm font-medium transition-all duration-200 ${billing === 'annual' ? 'bg-[var(--color-forsythia)] text-[var(--color-oceanic-noir)] shadow-md' : 'text-[var(--color-arctic-powder)] hover:text-white'}`}
        >
          Annual (Save 20%)
        </button>
      </div>

      {/* Currency Select */}
      <div className="relative">
        <select
          value={currency}
          onChange={(e) => pricingStore.setState({ currency: e.target.value })}
          className="appearance-none bg-[var(--color-nocturnal-expedition)] border border-[var(--color-mystic-mint)]/20 text-[var(--color-arctic-powder)] text-sm font-medium rounded-full px-6 py-3 pr-10 focus:outline-none focus:ring-2 focus:ring-[var(--color-forsythia)] cursor-pointer hover:bg-[var(--color-oceanic-noir)] transition-colors"
        >
          {Object.keys(pricingMatrix.currencies).map(c => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
        <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-[var(--color-mystic-mint)]">
          <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
        </div>
      </div>
    </div>
  );
}

// 3. The specific Text Node that consumes state (Isolated State Component)
function PriceDisplay({ planKey }) {
  const { currency, billing } = usePricingState();
  const price = calculatePrice(planKey, currency, billing);
  const symbol = pricingMatrix.currencies[currency].symbol;
  
  return (
    <div className="my-8">
      <span className="text-5xl font-bold text-[var(--color-forsythia)] transition-all duration-300">
        {symbol}{price}
      </span>
      <span className="text-lg text-[var(--color-mystic-mint)] opacity-80 ml-2">
        /{billing === 'monthly' ? 'mo' : 'yr'}
      </span>
    </div>
  );
}

// 4. Static Card Layout
const PricingCard = memo(function PricingCard({ plan, isPopular, index, isInView }) {
  return (
    <div className={`relative bg-[var(--color-nocturnal-expedition)] rounded-2xl p-8 border hover:shadow-[0_0_40px_rgba(255,200,1,0.15)] ${isPopular ? 'border-[var(--color-forsythia)] shadow-[0_0_30px_rgba(255,200,1,0.1)] transform scale-105 z-10' : 'border-[var(--color-mystic-mint)]/20'} reveal ${isInView ? 'visible' : ''} stagger-${index + 1}`}>
      {isPopular && (
        <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2">
          <span className="bg-[var(--color-deep-saffron)] text-white text-xs font-bold uppercase tracking-wider py-1.5 px-4 rounded-full animate-pulse">
            Most Popular
          </span>
        </div>
      )}
      <h3 className="text-2xl font-bold text-[var(--color-arctic-powder)]">{plan.name}</h3>
      <p className="text-[var(--color-mystic-mint)] opacity-80 mt-2 h-12">{plan.description}</p>
      
      <PriceDisplay planKey={plan.key} />
      
      <Button variant={isPopular ? 'primary' : 'outline'} className={`w-full mb-8 ${!isPopular && 'border-2 border-[var(--color-mystic-mint)]/30 text-[var(--color-arctic-powder)] hover:bg-[var(--color-mystic-mint)]/10 hover:border-[var(--color-mystic-mint)]'}`}>
        Get Started
      </Button>
      
      <ul className="space-y-4">
        {plan.features.map((feature, i) => (
          <li key={i} className="flex items-start">
            <svg className="h-6 w-6 text-[var(--color-mystic-mint)] mr-3 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
            <span className="text-[var(--color-arctic-powder)] opacity-90">{feature}</span>
          </li>
        ))}
      </ul>
    </div>
  );
});

// 5. Main Pricing Section
export default function Pricing() {
  const plans = [
    { key: 'starter', name: 'Starter', description: 'Perfect for small teams and startups.', features: ['Up to 10k API calls/mo', 'Basic analytics', 'Community support'] },
    { key: 'professional', name: 'Professional', description: 'Advanced features for scaling businesses.', isPopular: true, features: ['Up to 100k API calls/mo', 'Real-time analytics', 'Priority email support', 'Custom models'] },
    { key: 'enterprise', name: 'Enterprise', description: 'Unlimited power for large enterprises.', features: ['Unlimited API calls', 'Dedicated account manager', '24/7 phone support', 'On-premise deployment'] },
  ];
  
  const [ref, isInView] = useInView();

  return (
    <section id="pricing" className="py-32 bg-[var(--color-oceanic-noir)] relative border-t border-[var(--color-nocturnal-expedition)]" ref={ref}>
      <Container>
        <PricingHeader isInView={isInView} />
        <div className={`reveal ${isInView ? 'visible' : ''}`} style={{ transitionDelay: '100ms' }}>
          <PricingControls />
        </div>
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto items-center mt-4">
          {plans.map((plan, index) => (
            <PricingCard key={plan.key} plan={plan} isPopular={plan.isPopular} index={index} isInView={isInView} />
          ))}
        </div>
      </Container>
    </section>
  );
}
