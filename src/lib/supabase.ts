import { createClient } from '@supabase/supabase-js';
import { config } from '../config';

if (!config.db.url || !config.db.anonKey) {
  throw new Error('Missing Supabase configuration');
}

// Client for frontend (Public Anon Key)
export const supabase = createClient(config.db.url, config.db.anonKey);

// Client for backend (Service Role Key - bypasses RLS)
export const supabaseAdmin = config.db.serviceRoleKey 
  ? createClient(config.db.url, config.db.serviceRoleKey)
  : null;
