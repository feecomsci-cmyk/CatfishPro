# CatfishPro — ระบบบริหารจัดการฟาร์มปลาดุก

เว็บแอปพลิเคชันบริหารจัดการฟาร์มปลาดุกเชิงพาณิชย์ (รองรับมือถือ, PWA ติดตั้งลงหน้าจอโฮม, และโหมดออฟไลน์) พร้อมอัปโหลดขึ้น GitHub และ Deploy บน Cloudflare ได้ทันที

## โครงสร้างไฟล์
- `public/index.html` — หน้าเว็บแอปหลักครบทั้ง 7 โมดูล
- `public/manifest.json` — ไฟล์ตั้งค่า PWA สำหรับติดตั้งบนมือถือ
- `public/sw.js` — Service Worker สำหรับแคชหน้าเว็บใช้งานออฟไลน์
- `public/icon.svg` — ไอคอนแอป CatfishPro
- `public/_headers` — ตั้งค่า Header ความปลอดภัยและแคชสำหรับ Cloudflare Pages
- `wrangler.jsonc` — ไฟล์ตั้งค่าสำหรับ Deploy บน Cloudflare Workers (Static Assets)
- `package.json` — สคริปต์รันทดสอบและ Deploy

## ขั้นตอนที่ 1: นำขึ้น GitHub ด้วย GitHub Desktop (บน Mac)
1. แตกไฟล์ `catfishpro-github-cloudflare.zip` จะได้โฟลเดอร์ `catfishpro`
2. เปิดโปรแกรม **GitHub Desktop**
3. ไปที่เมนู **File → Add Local Repository...** แล้วเลือกโฟลเดอร์ `catfishpro`
   - หากมีข้อความว่ายังไม่ใช่ Git Repository ให้คลิก **create a repository** แล้วกด **Create Repository**
4. กดปุ่ม **Publish repository** ด้านบนขวา ตั้งชื่อ (เช่น `catfishpro-farm`) แล้วกดยืนยันเพื่ออัปขึ้น GitHub

## ขั้นตอนที่ 2: Deploy ขึ้น Cloudflare (เลือกวิธีใดวิธีหนึ่ง)

### วิธีที่ A: Cloudflare Pages (แนะนำ — อัปเดตอัตโนมัติทุกครั้งที่ Push)
1. เข้า [Cloudflare Dashboard](https://dash.cloudflare.com) → เมนู **Workers & Pages** → กด **Create**
2. เลือกแท็บ **Pages** → **Connect to Git** → เลือก Repository `catfishpro-farm`
3. ตั้งค่า Build ดังนี้:
   - **Framework preset**: `None`
   - **Build command**: *(เว้นว่างไว้)*
   - **Build output directory**: `public`
4. กด **Save and Deploy** รอประมาณ 30 วินาทีก็จะได้ลิงก์เว็บใช้งานจริงทันที

### วิธีที่ B: Cloudflare Workers ผ่าน Terminal บน Mac
1. ใน GitHub Desktop เลือกเมนู **Repository → Open in Terminal**
2. รันคำสั่ง:
   ```bash
   npx wrangler login
   npx wrangler deploy
   ```
