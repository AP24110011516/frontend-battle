import { useSyncExternalStore } from 'react';

// Isolated state using PubSub
class PricingStore {
  constructor() {
    this.state = {
      currency: 'USD',
      billing: 'monthly', // 'monthly' | 'annual'
    };
    this.listeners = new Set();
  }

  subscribe = (listener) => {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  };

  getState = () => {
    return this.state;
  };

  setState = (newState) => {
    this.state = { ...this.state, ...newState };
    this.listeners.forEach((listener) => listener());
  };
}

export const pricingStore = new PricingStore();

export function usePricingState() {
  return useSyncExternalStore(
    pricingStore.subscribe,
    pricingStore.getState
  );
}
