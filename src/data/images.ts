// Image resolver. License-Pending photos are only ever referenced in PREVIEW mode.
// In production they fall back to original, licence-free placeholder artwork.
import manifest from './image-manifest.json';

export const IMAGE_MODE: 'preview' | 'production' =
  import.meta.env.PUBLIC_IMAGE_MODE === 'preview' ? 'preview' : 'production';
export const isPreview = IMAGE_MODE === 'preview';

type Entry = (typeof manifest.images)[number];
export type Resolved = {
  kind: 'photo' | 'placeholder';
  id: string;
  alt: string;
  src: string;
  srcset?: string;
  width: number;
  height: number;
  pending: boolean; // true when a License-Pending photo is being shown (preview only)
  credit?: string;
};

const entries = new Map<string, Entry>(manifest.images.map((i) => [i.id, i]));
export const getEntry = (id: string) => entries.get(id);

function base(e: Entry): string | null {
  if (e.license_status === 'Cleared') return '/images/';
  if (isPreview) return '/_preview/images/';
  return null;
}

export function resolveImage(id: string, placeholderAlt = 'ภาพประกอบชั่วคราว'): Resolved {
  const e = entries.get(id);
  if (!e) throw new Error(`Unknown image id: ${id}`);
  const b = base(e);
  const ws = e.variants.w, hs = e.variants.h;
  if (b && ws.length) {
    const map = e.variants.map as Record<string, string>;
    const last = ws.length - 1;
    return {
      kind: 'photo', id, alt: e.alt_th, pending: e.license_status !== 'Cleared',
      src: b + map[String(ws[Math.min(1, last)])],
      srcset: ws.map((w) => `${b}${map[String(w)]} ${w}w`).join(', '),
      width: ws[last], height: hs[last], credit: e.photographer_credit,
    };
  }
  const [rw, rh] = e.aspect === '16:9' ? [1600, 900] : [1600, 1067];
  return { kind: 'placeholder', id, alt: placeholderAlt, src: e.placeholder, width: rw, height: rh, pending: false };
}

export function resolveHero() {
  const h = manifest.hero as any;
  const e = entries.get(h.image_id)!;
  const b = base(e);
  if (b) return { kind: 'photo' as const, pending: e.license_status !== 'Cleared', alt: e.alt_th,
    desktop: b + h.desktop, mobile: b + h.mobile, dw: h.desktop_size[0], dh: h.desktop_size[1], mw: h.mobile_size[0], mh: h.mobile_size[1] };
  return { kind: 'placeholder' as const, pending: false, alt: 'ภาพประกอบริมแม่น้ำโขงยามรุ่งอรุณ',
    desktop: h.placeholder_desktop, mobile: h.placeholder_mobile, dw: h.desktop_size[0], dh: h.desktop_size[1], mw: h.mobile_size[0], mh: h.mobile_size[1] };
}

/** Images actually cleared for publication (shown on the Image Credits page). */
export const clearedImages = manifest.images.filter((i) => i.license_status === 'Cleared');
export const pendingCount = manifest.images.filter((i) => i.license_status !== 'Cleared').length;
