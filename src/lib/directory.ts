// Read-only access to the existing Supabase tables (places is RLS-limited to published rows).
// Never throws: if Supabase is not configured/reachable the UI shows the professional empty state.
export type Source = { source_name: string; source_url: string | null; verified_at: string | null; note: string | null; reviewer?: string | null };
export type Place = {
  slug: string; name_th: string; name_en: string | null; description_th: string | null; address_th: string | null;
  lat: number | null; lng: number | null; phone: string | null; status: string; updated_at: string | null;
  category: { slug: string; name_th: string } | null; district: { slug: string; name_th: string } | null; sources: Source[];
};
export const STATUS_LABEL: Record<string, string> = {
  verified: 'Verified', updated_from_source: 'Updated from Source',
  pending_verification: 'Pending Verification', community_submitted: 'Community Submitted',
};
const SELECT = 'slug,name_th,name_en,description_th,address_th,lat,lng,phone,status,updated_at,category:categories(slug,name_th),district:districts(slug,name_th),sources:place_sources(*)';

export async function fetchPlaces(slug?: string): Promise<{ places: Place[]; ok: boolean }> {
  try {
    if (!import.meta.env.PUBLIC_SUPABASE_URL || !import.meta.env.PUBLIC_SUPABASE_PUBLISHABLE_KEY) return { places: [], ok: false };
    const { supabase } = await import('./supabase');
    let q = supabase.from('places').select(SELECT).eq('is_published', true);
    if (slug) q = q.eq('slug', slug); else q = q.order('name_th').limit(300);
    const { data, error } = await q;
    if (error) return { places: [], ok: false };
    return { places: (data ?? []) as unknown as Place[], ok: true };
  } catch { return { places: [], ok: false }; }
}
export const safeUrl = (u: string | null | undefined) => (u && /^https?:\/\//i.test(u) ? u : null);
export function el<K extends keyof HTMLElementTagNameMap>(tag: K, cls?: string, text?: string) {
  const n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n;
}
export function badge(status: string) {
  return el('span', `badge ${STATUS_LABEL[status] ? status : 'pending_verification'}`, STATUS_LABEL[status] ?? 'Pending Verification');
}
