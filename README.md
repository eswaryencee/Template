# SaaS Integration Framework

This is a production-ready integration framework for a modern SaaS stack.

## Tech Stack
- **Auth:** [Clerk](https://clerk.com)
- **Database:** [Supabase](https://supabase.com)
- **Payments:** [Dodo Payments](https://dodopayments.com)

## Getting Started

1. **Environment Setup:**
   - Copy `.env.example` to `.env.local`.
   - Fill in the keys from your respective dashboards.

2. **Database Schema:**
   Ensure your Supabase `profiles` table has the following columns:
   - `id` (uuid or text, primary key)
   - `email` (text)
   - `full_name` (text, optional)
   - `subscription_status` (text) - default: 'inactive'
   - `updated_at` (timestamp)

3. **Usage:**
   - Use `AuthService` for session and user management.
   - Use `DBService` for any database operations (server-side).
   - Use `PaymentService` to initiate checkout flows.

4. **Webhooks:**
   - The endpoint `/api/webhooks/dodo` is configured to handle payment events and update the database automatically.
   - For local development, use [ngrok](https://ngrok.com) to expose your local server:
     ```bash
     ngrok http 3000
     ```
   - Set the webhook URL in Dodo Dashboard to `https://[your-ngrok-url]/api/webhooks/dodo`.

## Directory Structure
- `src/config`: Centralized config & validation.
- `src/lib`: SDK initializations.
- `src/services`: Business logic abstraction (The "Service Layer").
- `src/api`: API routes and Webhook handlers.
