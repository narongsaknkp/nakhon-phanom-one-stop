# NAKHON PHANOM ONE STOP DESTINATION — V3

Discover • Connect • Promote • Grow. Premium business-discovery platform for Nakhon Phanom.
Astro (static) + Tailwind v4 + Supabase (read-only, existing project) — zero-cost stack, no paid APIs.

## คำสั่ง
| คำสั่ง | ทำอะไร |
|---|---|
| `npm install` | ติดตั้ง |
| `npm run build` | **Production** — ใช้เฉพาะภาพที่ Cleared + ภาพประกอบต้นฉบับ, รัน License Guard |
| `npm run dev` | พัฒนาในเครื่อง (โหมด Preview: แสดงภาพ License Pending ถ้ามีโฟลเดอร์ `pending-license/`) |
| `npm run dev:production` | พัฒนาโดยจำลอง Production |
| `npm run build:preview` | build สำหรับดูภาพถ่ายจริงเท่านั้น **ห้าม Deploy** |

ENV: คัดลอก `.env.example` → `.env` (ค่าเดิม ไม่เปลี่ยน). ห้ามตั้ง `PUBLIC_IMAGE_MODE=preview` บน Production.

## ระบบภาพ
- `src/data/image-manifest.json` = แหล่งข้อมูลภาพทั้งหมด (สถานที่ สิทธิ์ เครดิต การใช้งาน)
- ภาพที่ `license_status != "Cleared"` จะ **ไม่ถูกอ้างอิง/ไม่ถูกคัดลอก** ลง Production — ใช้ `public/images/placeholders/*.svg` (งานต้นฉบับ สร้างด้วย `scripts/make-placeholders.py`)
- ดู `docs/PENDING-LICENSE-LIST.md` สำหรับขั้นตอนเปลี่ยนภาพเป็นใช้งานจริง

## เอกสาร
`docs/IMAGE-USAGE-REPORT.md` · `PENDING-LICENSE-LIST.md` · `FILES-CHANGED.md` · `TEST-REPORT.md` · `DEPLOY.md` · `OPEN-ITEMS.md`

## ฐานข้อมูล
`supabase/schema.sql` ไม่เปลี่ยน (อ่านอย่างเดียวจากเว็บ; เฉพาะ `is_published = true`). ไม่มีบริการเสียเงิน ไม่มี service-role key ใน repo.
