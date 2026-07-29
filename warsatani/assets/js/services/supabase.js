// =====================================================================
// SUPABASE CLIENT
// Diimpor via ESM CDN agar bisa langsung dipakai di browser (<script type="module">)
// tanpa perlu build step / bundler.
//
// GANTI dua nilai di bawah dengan kredensial project Supabase kamu:
// Project Settings → API → Project URL & anon public key
// =====================================================================
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

const SUPABASE_URL = 'https://wqpjopexmtcohwhgeqqy.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_lA8yrw3KAKXPh76JMNlb4Q_MHzlX5Kc';

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
  },
});

export const TABLES = {
  HERO: 'landing_hero',
  ABOUT: 'landing_about',
};

export const STORAGE_BUCKET = 'landing-assets';