import { DBService } from '../../services/db.service';
import { config } from '../../config';
import crypto from 'crypto';

/**
 * Verify Dodo Payments webhook signature
 */
const verifySignature = (payload: string, signature: string, secret: string) => {
  const hmac = crypto.createHmac('sha256', secret);
  const digest = hmac.update(payload).digest('hex');
  return digest === signature;
};

export async function POST(req: Request) {
  const payload = await req.text();
  const signature = req.headers.get('x-dodo-signature');

  if (!signature || !verifySignature(payload, signature, config.payments.webhookSecret!)) {
    return new Response('Invalid signature', { status: 401 });
  }

  const event = JSON.parse(payload);

  try {
    switch (event.type) {
      case 'checkout.succeeded': {
        const { external_id } = event.data.customer;
        // Fulfillment: Update DB to 'active'
        await DBService.updateSubscription(external_id, 'active');
        break;
      }
      case 'subscription.cancelled': {
        const { external_id } = event.data.customer;
        await DBService.updateSubscription(external_id, 'canceled');
        break;
      }
      // Add more cases as needed (e.g. payment.failed)
      default:
        console.log(`Unhandled event type: ${event.type}`);
    }

    return new Response(JSON.stringify({ received: true }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (error: any) {
    console.error(`Webhook Error: ${error.message}`);
    return new Response(`Webhook Error: ${error.message}`, { status: 400 });
  }
}
