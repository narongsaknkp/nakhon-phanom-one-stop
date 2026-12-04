# ไฟล์ที่แก้ไขและไฟล์ที่เพิ่ม (เทียบกับ v2 `nakhon-phanom-premium-ab-v2`)

## ไม่แตะต้อง (ระบบเดิมคงอยู่ครบ)
`supabase/schema.sql`, `src/lib/supabase.ts`, `src/data/taxonomy.ts`, `.github/workflows/keepalive.yml`, `astro.config.mjs`, `tsconfig.json`, `.env.example` — ไม่เปลี่ยน URL, ไม่แตะ Supabase project/ตาราง/Auth/Environment Variables

## แก้ไข
- `src/pages/index.astro` — เขียนใหม่ (Hero ภาพจริง, ค้นหา+ตัวกรอง, สถานที่แนะนำ, หมวดหมู่, อำเภอ, Trust, Owner)
- `src/styles/global.css` — เขียนใหม่ (Premium Mekong Editorial, Mobile-first)
- `package.json` — เปลี่ยนเฉพาะ scripts (`build` ผ่าน License Guard) + version 0.3.0; **ไม่เพิ่ม dependency**
- `README.md` — อัปเดตสำหรับ V3
- `.gitignore` — เพิ่ม `public/_preview`, `pending-license/`

## เพิ่ม
- Layout/Components: `src/layouts/Base.astro`, `src/components/Img.astro`, `src/components/PageHero.astro`
- ข้อมูล: `src/data/image-manifest.json`, `images.ts`, `featured-places.ts`, `category-meta.ts`
- Logic: `src/lib/directory.ts`, `src/scripts/discovery.ts`
- หน้าใหม่: `about`, `contact`, `privacy`, `terms`, `report`, `image-credits`, `business` (รายละเอียดธุรกิจจาก Supabase), `places/[slug]` (5 สถานที่)
- Scripts: `scripts/run.mjs`, `scripts/verify-dist.mjs`, `scripts/make-placeholders.py`
- Assets: `public/images/placeholders/*.svg` (ภาพประกอบต้นฉบับ 8 ไฟล์), `public/images/{hero,landmarks,districts,categories,mekong,local-lifestyle,unidentified}/` (ว่าง รอภาพที่ Cleared), `favicon.svg`, `robots.txt`
- `pending-license/` (แยก ZIP ต่างหาก — ไม่อยู่ในแพ็ก Deploy)
- `docs/*`
