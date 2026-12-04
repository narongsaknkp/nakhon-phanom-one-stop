# ผลการทดสอบ (V3) — 3 ธ.ค. 2569

## Build
- `npm run build` (Production): **ผ่าน** — 13 หน้า (หน้าแรก, about, contact, privacy, terms, report, image-credits, business, places × 5)
- **License Guard**: ✔ ไม่มีภาพ License Pending / โฟลเดอร์ `_preview` / ชื่อไฟล์ `nkp-pic*` ใน `dist/`
- `npm run build:preview`: ผ่าน (ใช้ดูภาพถ่ายจริงในเครื่องเท่านั้น มีแถบแดงเตือน)
- ขนาด `dist/` Production ≈ 712K (ภาพประกอบ SVG เบามาก; ฟอนต์ self-host จาก fontsource)

## Responsive (Playwright / Chromium) — Mobile 390, Tablet 820, Desktop 1440
- 23 รอบ (หน้า × ขนาดจอ × โหมด Production/Preview)
- หน้าจอล้นแนวนอน: **0** · ภาพเสีย (Broken Image): **0** · รูปที่ไม่มี width/height: **0** · Console error/warning/request ล้มเหลว: **0**
- ครอบคลุมหน้า: / , /about , /contact , /privacy , /terms , /report , /image-credits , /business?slug=x , /places/phra-that-phanom , /places/third-friendship-bridge

## ฟังก์ชัน (Mobile)
- เมนูแฮมเบอร์เกอร์เปิด/ปิด + นำทางไปยังหมวดหมู่ ✔
- คลิกการ์ดหมวดหมู่ → ตั้งตัวกรองหมวดหมู่ + ไฮไลต์ + เลื่อนไปยังส่วนค้นหา ✔
- พิมพ์ "ธาตุ" → เหลือเฉพาะอำเภอธาตุพนม ✔; พิมพ์ไม่ตรง → ข้อความ "ไม่พบหมวดหมู่" ✔
- Empty State "ระบบกำลังเปิดรับข้อมูลธุรกิจ" แสดงเมื่อไม่มีข้อมูล ✔; หน้า /business ไม่พบข้อมูล → Empty State + ปุ่มกลับ ✔
- ลิงก์ภายในที่พบในหน้าแรก 19 ลิงก์ → ไม่มีลิงก์เสีย ✔

## ที่ตรวจด้วยสายตา (Screenshot)
Hero (ภาพประกอบ / ภาพถ่ายใน Preview), ช่องค้นหา, การ์ดสถานที่, หมวดหมู่ 12 ใบขนาดเท่ากัน, อำเภอ 12 ใบ, Trust, Owner Portal (Coming Soon ไม่มีปุ่มที่กดได้), Footer

## ไม่ได้ทดสอบ / ข้อจำกัด
- ไม่ได้รัน Lighthouse และไม่ได้ทดสอบกับ Supabase จริง (ไม่มี network จาก sandbox)
- Alt text: ภาพถ่ายมี alt ภาษาไทยจาก manifest; ภาพประกอบเป็น decorative (alt ว่าง + ป้าย "ภาพประกอบชั่วคราว")
- ไม่ได้ทดสอบบน Safari/Firefox จริง (ใช้ Chromium)
