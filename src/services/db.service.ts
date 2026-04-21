import { supabaseAdmin } from '../lib/supabase';

export const DBService = {
  /**
   * Sync user profile from Auth provider to Database
   */
  async syncUser(userId: string, data: { email: string; name?: string }) {
    if (!supabaseAdmin) throw new Error('Supabase Admin not initialized');

    const { error } = await supabaseAdmin
      .from('profiles')
      .upsert({
        id: userId,
        email: data.email,
        full_name: data.name,
        updated_at: new Date().toISOString(),
      });

    if (error) throw error;
  },

  /**
   * Update user subscription status
   */
  async updateSubscription(userId: string, status: 'active' | 'trialing' | 'past_due' | 'canceled') {
    if (!supabaseAdmin) throw new Error('Supabase Admin not initialized');

    const { error } = await supabaseAdmin
      .from('profiles')
      .update({ subscription_status: status })
      .eq('id', userId);

    if (error) throw error;
  },

  /**
   * Get user profile
   */
  async getProfile(userId: string) {
    if (!supabaseAdmin) throw new Error('Supabase Admin not initialized');

    const { data, error } = await supabaseAdmin
      .from('profiles')
      .select('*')
      .eq('id', userId)
      .single();

    if (error) throw error;
    return data;
  }
};
