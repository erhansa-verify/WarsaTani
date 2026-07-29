// =====================================================================
// LANDING SERVICE
// Semua operasi CRUD ke Supabase (PostgreSQL + Storage) untuk konten
// landing page WarsaTani. Dipakai oleh admin/dashboard.js.
//
// Setiap section landing page = 1 tabel single-row (id selalu 1).
// getSectionContent()/updateSectionContent() generik dipakai untuk
// semua section; field khusus Hero & About tetap punya nama fungsi
// sendiri supaya kode di dashboard.js tetap jelas dibaca.
//
// Skema lengkap tabel ada di supabase/schema.sql.
// =====================================================================
import { supabase, STORAGE_BUCKET } from './supabase.js';

const SINGLETON_ID = 1;

export const TABLES = {
  HERO: 'landing_hero',
  ABOUT: 'landing_about',
  PROBLEM: 'landing_problem',
  HOW: 'landing_how',
  FEATURES: 'landing_features',
  LOCAL: 'landing_local',
  PRICING: 'landing_pricing',
  CTA: 'landing_cta',
  FOOTER: 'landing_footer',
};

function handleError(context, error) {
  if (error) {
    console.error(`[landingService] ${context}:`, error.message);
    throw new Error(`${context}: ${error.message}`);
  }
}

/* ------------------------------------------------------------------ */
/* GENERIC CRUD — dipakai untuk semua tabel single-row landing_*       */
/* ------------------------------------------------------------------ */

export async function getSectionContent(table) {
  const { data, error } = await supabase
    .from(table)
    .select('*')
    .eq('id', SINGLETON_ID)
    .maybeSingle();

  handleError(`getSectionContent(${table})`, error);
  return data;
}

export async function updateSectionContent(table, payload) {
  const { data, error } = await supabase
    .from(table)
    .upsert({ id: SINGLETON_ID, ...payload, updated_at: new Date().toISOString() })
    .select()
    .single();

  handleError(`updateSectionContent(${table})`, error);
  return data;
}

/* ------------------------------------------------------------------ */
/* HERO SECTION                                                        */
/* ------------------------------------------------------------------ */
export const getHeroContent = () => getSectionContent(TABLES.HERO);
export const updateHeroContent = (payload) => updateSectionContent(TABLES.HERO, payload);

/* ------------------------------------------------------------------ */
/* ABOUT SECTION                                                       */
/* ------------------------------------------------------------------ */
export const getAboutContent = () => getSectionContent(TABLES.ABOUT);
export const updateAboutContent = (payload) => updateSectionContent(TABLES.ABOUT, payload);

/* ------------------------------------------------------------------ */
/* PROBLEM SECTION                                                     */
/* ------------------------------------------------------------------ */
export const getProblemContent = () => getSectionContent(TABLES.PROBLEM);
export const updateProblemContent = (payload) => updateSectionContent(TABLES.PROBLEM, payload);

/* ------------------------------------------------------------------ */
/* HOW IT WORKS SECTION                                                */
/* ------------------------------------------------------------------ */
export const getHowContent = () => getSectionContent(TABLES.HOW);
export const updateHowContent = (payload) => updateSectionContent(TABLES.HOW, payload);

/* ------------------------------------------------------------------ */
/* FEATURES SECTION                                                    */
/* ------------------------------------------------------------------ */
export const getFeaturesContent = () => getSectionContent(TABLES.FEATURES);
export const updateFeaturesContent = (payload) => updateSectionContent(TABLES.FEATURES, payload);

/* ------------------------------------------------------------------ */
/* LOCAL WISDOM SECTION                                                */
/* ------------------------------------------------------------------ */
export const getLocalContent = () => getSectionContent(TABLES.LOCAL);
export const updateLocalContent = (payload) => updateSectionContent(TABLES.LOCAL, payload);

/* ------------------------------------------------------------------ */
/* PRICING SECTION                                                     */
/* ------------------------------------------------------------------ */
export const getPricingContent = () => getSectionContent(TABLES.PRICING);
export const updatePricingContent = (payload) => updateSectionContent(TABLES.PRICING, payload);

/* ------------------------------------------------------------------ */
/* CTA SECTION                                                         */
/* ------------------------------------------------------------------ */
export const getCtaContent = () => getSectionContent(TABLES.CTA);
export const updateCtaContent = (payload) => updateSectionContent(TABLES.CTA, payload);

/* ------------------------------------------------------------------ */
/* FOOTER                                                               */
/* ------------------------------------------------------------------ */
export const getFooterContent = () => getSectionContent(TABLES.FOOTER);
export const updateFooterContent = (payload) => updateSectionContent(TABLES.FOOTER, payload);

/* ------------------------------------------------------------------ */
/* STORAGE — Upload gambar (dipakai About Section, bisa dipakai bagian */
/* lain di masa depan)                                                 */
/* ------------------------------------------------------------------ */

export async function uploadImage(file, folder = 'about') {
  const ext = file.name.split('.').pop();
  const fileName = `${folder}/${Date.now()}.${ext}`;

  const { error: uploadError } = await supabase.storage
    .from(STORAGE_BUCKET)
    .upload(fileName, file, { cacheControl: '3600', upsert: false });

  handleError('uploadImage', uploadError);

  const { data } = supabase.storage.from(STORAGE_BUCKET).getPublicUrl(fileName);
  return data.publicUrl;
}

/* ------------------------------------------------------------------ */
/* AUTH HELPERS — dipakai dashboard.js                                 */
/* ------------------------------------------------------------------ */

export async function signIn(email, password) {
  const { data, error } = await supabase.auth.signInWithPassword({ email, password });
  handleError('signIn', error);
  return data;
}

export async function signOut() {
  const { error } = await supabase.auth.signOut();
  handleError('signOut', error);
}

export async function getSession() {
  const { data, error } = await supabase.auth.getSession();
  handleError('getSession', error);
  return data.session;
}

export function onAuthChange(callback) {
  return supabase.auth.onAuthStateChange((_event, session) => callback(session));
}
