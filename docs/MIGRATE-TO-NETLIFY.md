# คู่มือย้ายเว็บ NAKHON PHANOM ONE STOP จาก Cloudflare ไป Netlify (ใช้ Supabase เดิม)

เว็บนี้เป็น **Astro static site** ดึงข้อมูลจาก Supabase **ผ่านเบราว์เซอร์ของผู้เข้าชม** (ไม่ใช่ตอน build)
ดังนั้น: **ไม่ต้องย้ายฐานข้อมูลเลย** — ย้ายเฉพาะที่โฮสต์เว็บ และตั้งค่า Environment Variables ใหม่ให้ Netlify

| ส่วน | ก่อน | หลัง |
|---|---|---|
| Hosting | Cloudflare Workers (`*.workers.dev`) | Netlify (`*.netlify.app` หรือโดเมนของคุณ) |
| Database | Supabase (เดิม) | **Supabase (เดิม ไม่แตะต้อง)** |
| Build | `npm run build` → `dist` | เหมือนเดิม (กำหนดใน `netlify.toml`) |
| ไฟล์ที่เลิกใช้ | `wrangler.jsonc` | ไม่ต้องมี |

> URL จะเปลี่ยน: `nakhon-phanom-one-stop.narongsaknkp.workers.dev` → `ชื่อใหม่.netlify.app`
> (ตั้งชื่อ site เองได้ที่ Site configuration → Change site name; ถ้ามีโดเมนของตัวเองให้ผูกในขั้นที่ 7)

---
## ขั้นที่ 0 — เตรียมของ (5 นาที)
1. สมัคร/ล็อกอิน https://app.netlify.com (ล็อกอินด้วย GitHub สะดวกที่สุด)
2. เตรียมค่าจาก Supabase (Dashboard → Project Settings → API / API Keys):
   - `PUBLIC_SUPABASE_URL` = `https://jrkjlofarxgpyvgyrphc.supabase.co`
   - `PUBLIC_SUPABASE_PUBLISHABLE_KEY` = คีย์ `sb_publishable_...` (ตัวเดียวกับที่ใช้บน Cloudflare)
   - ⚠️ ห้ามใช้ `service_role` / secret key / รหัสผ่าน DB ในโปรเจกต์นี้
3. เปิดหน้า Cloudflare → Workers & Pages → โปรเจกต์เดิม → Settings → Variables จดค่า 2 ตัวข้างบนไว้เทียบ (ยังไม่ต้องลบอะไร)

## ขั้นที่ 1 — ใส่ไฟล์ชุดใหม่ลง GitHub repo
ใช้ `nakhon-phanom-netlify-source.zip` (มี `netlify.toml`, `.nvmrc`, `public/_headers`, `src/pages/404.astro` เพิ่มจาก v3)
1. แตก zip → ได้โฟลเดอร์ `np/`
2. นำไฟล์ทั้งหมดไปทับใน repo เดิม (หรือสร้าง repo ใหม่ — แนะนำ **Private** ระหว่างที่ภาพ License ยังไม่เคลียร์)
3. ลบ `wrangler.jsonc` ออกจาก repo ถ้ายังมี
4. ตรวจว่า `.gitignore` มี `node_modules`, `dist`, `.env`, `pending-license/` (มีให้แล้ว)
5. `git add . && git commit -m "Migrate to Netlify" && git push`
6. (ถ้าใช้ workflow keepalive) ที่ GitHub repo → Settings → Secrets and variables → Actions → **Variables** ต้องมี `SUPABASE_URL` และ `SUPABASE_PUBLISHABLE_KEY` เหมือนเดิม

## ขั้นที่ 2 — สร้าง Site บน Netlify
1. Netlify → **Add new site → Import an existing project → GitHub** → เลือก repo
2. หน้า build settings ควรอ่านค่าจาก `netlify.toml` อัตโนมัติ:
   - Build command: `npm run build`
   - Publish directory: `dist`
   - ถ้า repo มีโฟลเดอร์ `np/` ซ้อนอยู่ ให้ตั้ง **Base directory = `np`**
3. **ยังไม่กด Deploy** — ไปขั้นที่ 3 ก่อน

## ขั้นที่ 3 — ตั้ง Environment Variables (สำคัญที่สุด)
ค่า `PUBLIC_*` ถูกฝังลงไฟล์ JS ตอน build ถ้าไม่ตั้งก่อน เว็บจะขึ้น "ไม่มีข้อมูล" (empty state)
1. ในหน้า setup กด **Add environment variables** (หรือ Site configuration → Environment variables)
2. เพิ่ม 2 ตัว (Scopes: Builds, ติ๊กทุก deploy context):
   - `PUBLIC_SUPABASE_URL`
   - `PUBLIC_SUPABASE_PUBLISHABLE_KEY`
3. **ห้ามเพิ่ม** `PUBLIC_IMAGE_MODE=preview` (จะทำให้ภาพ License Pending หลุดขึ้นเว็บจริง; build จะ fail ด้วย LICENSE GUARD)
4. กด **Deploy**

## ขั้นที่ 4 — ตรวจ Build
- Deploys → ดู log ต้องเห็น `14 page(s) built` (รวมหน้า 404) และ `✔ License guard: no License-Pending photos in dist/.`
- ถ้า fail: ดู "Troubleshooting" ท้ายคู่มือ

## ขั้นที่ 5 — ทดสอบก่อนสลับ (ใช้ URL `*.netlify.app`)
- [ ] หน้าแรกโหลด Hero + ป้าย "ภาพประกอบชั่วคราว"
- [ ] หน้า /about/ /business/ /report/ /contact/ /privacy/ /terms/ /image-credits/ เปิดได้
- [ ] /places/phra-that-phanom/ ฯลฯ ทั้ง 5 หน้าเปิดได้
- [ ] พิมพ์ URL มั่ว → เห็นหน้า 404 ภาษาไทย
- [ ] เปิด DevTools → Network: มี request ไป `jrkjlofarxgpyvgyrphc.supabase.co/rest/v1/places` และตอบ 200
- [ ] ไม่มี request ไป `/_preview/` หรือไฟล์ `nkp-pic*`, `*-sunrise*.webp`
- [ ] ผลลัพธ์เทียบเท่าเว็บ Cloudflare เดิม (เปิดคู่กัน)

## ขั้นที่ 6 — ตั้งค่าฝั่ง Supabase (ส่วนใหญ่ไม่ต้องทำอะไร)
- ข้อมูล, ตาราง, RLS, key **คงเดิม ไม่ต้อง migrate**
- เว็บนี้ยังไม่มีระบบ Login → ไม่ต้องเพิ่ม Redirect URL
  (ถ้าอนาคตเพิ่ม Auth: Supabase → Authentication → URL Configuration → เพิ่ม Site URL / Redirect URLs เป็นโดเมน Netlify)
- ถ้าเคยจำกัด CORS/allowed origins ไว้เอง ให้เพิ่มโดเมน Netlify ใหม่ (ค่าปกติของ Supabase REST ไม่จำกัด)

## ขั้นที่ 7 — ผูกโดเมน (ถ้ามี)
1. Netlify → Domain management → Add a domain
2. ตั้ง DNS ตามที่ Netlify แจ้ง (CNAME ไป `ชื่อsite.netlify.app` หรือใช้ Netlify DNS)
3. รอ HTTPS (Let's Encrypt) ออกให้อัตโนมัติ แล้วเปิด "Force HTTPS"
4. ถ้าเดิมโดเมนอยู่ที่ Cloudflare ให้ลดค่า TTL ล่วงหน้า แล้วเปลี่ยน record ตอนสลับ
(ถ้าใช้แค่ `*.workers.dev` เดิม ไม่มีโดเมนของตัวเอง ข้ามขั้นนี้ได้)

## ขั้นที่ 8 — สลับใช้งานจริง และปลดของเก่า
1. ประกาศ/แก้ลิงก์เดิมที่ชี้ไป workers.dev ให้เป็น URL Netlify ใหม่ (โซเชียล, QR, Google Business ฯลฯ)
2. **อย่าเพิ่งลบ Cloudflare** — เก็บไว้ 3–7 วันเป็น rollback
3. ที่ Cloudflare โปรเจกต์เดิม: Settings → Builds → **Disconnect** Git (กัน deploy ซ้ำสองที่)
4. เมื่อมั่นใจแล้วค่อยลบ Worker/Pages เดิม

## Rollback
ย้อนง่ายมาก: Cloudflare ยังอยู่ → ชี้ลิงก์/DNS กลับ ได้ทันที (Supabase ไม่ถูกแตะ)
ใน Netlify ย้อนเวอร์ชันได้ที่ Deploys → เลือก deploy เก่า → **Publish deploy**

---
## วิธีสำรอง: ไม่ใช้ GitHub (Drag & Drop)
ใช้ `nakhon-phanom-netlify-dist.zip` (build สำเร็จรูป ฝัง Supabase URL/Key เดิมแล้ว)
1. แตก zip → ได้โฟลเดอร์ `dist/`
2. Netlify → Sites → **Add new site → Deploy manually** → ลากโฟลเดอร์ `dist` ไปวาง
3. ข้อเสีย: ทุกครั้งที่แก้เว็บต้อง build เองแล้วลากใหม่ ไม่มี auto-deploy

## วิธีสำรอง: Netlify CLI
```bash
npm i -g netlify-cli
netlify login
npm ci && npm run build
netlify deploy --dir=dist            # ทดสอบ (draft URL)
netlify deploy --dir=dist --prod     # ขึ้นจริง
```

## Troubleshooting
| อาการ | สาเหตุ / วิธีแก้ |
|---|---|
| เว็บขึ้นแต่ไม่มีข้อมูลธุรกิจ | ไม่ได้ตั้ง `PUBLIC_SUPABASE_*` ก่อน build → ตั้งค่าแล้ว Deploys → **Trigger deploy → Clear cache and deploy site** |
| Build fail "LICENSE GUARD FAILED" | มีภาพ pending หลุดเข้า repo/`public/` → ลบ `pending-license/`, `public/_preview/` แล้ว push ใหม่ |
| Build fail: node version / `astro: not found` | ตรวจ `NODE_VERSION=22` ใน `netlify.toml`, มี `package-lock.json`, Base directory ถูกต้อง |
| 404 ทุกหน้ายกเว้นหน้าแรก | Publish directory ผิด ต้องเป็น `dist` (ภายใต้ Base directory) |
| Supabase ตอบ 401/permission | ใช้คีย์ผิด หรือ RLS — ต้องเป็น publishable key และตาราง `places` เปิด policy เฉพาะ `is_published = true` |
| Supabase project ถูก pause (Free) | เปิด workflow keepalive ใน GitHub (ping ทุกวัน) หรือกด Restore ใน Supabase |

## หมายเหตุสำคัญ
- ภาพถ่ายจริง 8 ไฟล์ยัง **License Pending** — ชุดนี้ build แบบ production ใช้ภาพประกอบเท่านั้น (เหมือนเดิม) อย่า commit `pending-license/`
- การเปลี่ยนข้อมูลธุรกิจใน Supabase **ไม่ต้อง rebuild** (เบราว์เซอร์ดึงสด); ต้อง rebuild เฉพาะเมื่อแก้โค้ด/หน้า static (เช่น 5 หน้าสถานที่)
