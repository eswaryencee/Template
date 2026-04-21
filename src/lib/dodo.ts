import { config } from '../config';

const DODO_API_BASE = 'https://api.dodopayments.com/v1';

export const dodoFetch = async (endpoint: string, options: RequestInit = {}) => {
  const response = await fetch(`${DODO_API_BASE}${endpoint}`, {
    ...options,
    headers: {
      'Authorization': `Bearer ${config.payments.apiKey}`,
      'Content-Type': 'application/json',
      ...options.headers,
    },
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(`Dodo API Error: ${error.message || response.statusText}`);
  }

  return response.json();
};
