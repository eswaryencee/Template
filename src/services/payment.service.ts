import { dodoFetch } from '../lib/dodo';
import { config } from '../config';

export const PaymentService = {
  /**
   * Create a checkout session for a specific product/plan
   */
  async createCheckoutSession(userId: string, userEmail: string, productId: string) {
    return await dodoFetch('/checkouts', {
      method: 'POST',
      body: JSON.stringify({
        product_id: productId,
        customer: {
          email: userEmail,
          external_id: userId, // Link to our DB userId
        },
        return_url: `${config.app.url}/dashboard?status=success`,
        cancel_url: `${config.app.url}/pricing?status=cancelled`,
      }),
    });
  },

  /**
   * Get customer portal link (if supported by provider)
   */
  async getPortalLink(customerId: string) {
    // Note: Dodo might have a different way to handle portal, 
    // this is a placeholder for the pattern.
    return await dodoFetch(`/customers/${customerId}/portal`, {
      method: 'POST'
    });
  }
};
