import { createClient } from '@supabase/supabase-js';
// Publishable key only. NEVER put secret / service_role keys or the DB password in this repo.
export const supabase = createClient(
  import.meta.env.PUBLIC_SUPABASE_URL,
  import.meta.env.PUBLIC_SUPABASE_PUBLISHABLE_KEY,
);
