# ขั้นตอน Deploy บนระบบเดิม (Cloudflare — nakhon-phanom-one-stop.narongsaknkp.workers.dev)

ไม่เปลี่ยน URL / Supabase / Environment Variables / Authentication

## ทางเลือก A — Deploy ผ่าน Git (ถ้า Cloudflare เชื่อมกับ repo อยู่แล้ว)
1. แตก `nakhon-phanom-v3-source.zip` ทับโฟลเดอร์ `np/` ใน repo (ไฟล์ชื่อเดิมจะถูกแทนที่)
2. **อย่า commit โฟลเดอร์ `pending-license/`** (อยู่ใน .gitignore แล้ว) และห้ามตั้ง `PUBLIC_IMAGE_MODE=preview` บน Cloudflare
3. Push — Cloudflare จะรันคำสั่งเดิม: Build command `npm run build`, Output directory `dist`
4. Environment Variables เดิม (`PUBLIC_SUPABASE_URL`, `PUBLIC_SUPABASE_PUBLISHABLE_KEY`) ให้คงไว้ตามเดิม
5. ถ้า build ขึ้น "LICENSE GUARD FAILED" แปลว่ามีภาพ Pending หลุดเข้า dist — build จะหยุดเอง

## ทางเลือก B — อัปโหลดโฟลเดอร์สำเร็จรูป
แตก `nakhon-phanom-v3-deploy-dist.zip` แล้วอัปโหลดเนื้อหาเป็น static assets ของ Worker/Pages ตามวิธีที่ใช้อยู่เดิม (เช่น `wrangler deploy` / Direct Upload)

## ตรวจหลัง Deploy
- เปิดหน้าแรก: Hero แสดงภาพประกอบ + ป้าย "ภาพประกอบชั่วคราว"
- ไม่มี request ไปที่ `/_preview/` หรือไฟล์ `nkp-pic*` / `*-sunrise*.webp`
- หน้า /image-credits/ ระบุว่าใช้ภาพประกอบต้นฉบับ

## ดู Preview ภาพถ่ายจริงในเครื่อง (ไม่ใช่ Production)
แตก `nkp-pending-license-images.zip` ที่รากโปรเจกต์ → `npm install` → `npm run dev` (หรือ `npm run build:preview` + `npm run preview`) — จะมีแถบแดง "PREVIEW BUILD" ทุกหน้า
