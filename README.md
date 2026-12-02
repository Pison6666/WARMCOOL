# WarmCool

เว็บร้านจำลอง: ผ้าคลุมสองด้าน (เย็น/อุ่น) แสดงสินค้าเป็นโมเดล 3D

## รันในเครื่อง
ดับเบิลคลิก `start.bat` (ต้องมี Python) หรือรัน `python -m http.server 8000` แล้วเปิด http://localhost:8000
เปิด `index.html` ตรงๆ ไม่ได้ เพราะเบราว์เซอร์ไม่โหลดไฟล์ `.glb` จาก `file://`

## เก็บข้อมูลลูกค้าลง Google Sheet
1. สร้าง Google Sheet ใหม่ แล้วเปิด Extensions > Apps Script
2. วางโค้ดจาก `apps-script/Code.gs` ลงไป แล้วกดบันทึก
3. เลือกฟังก์ชัน `test` แล้วกด Run (ครั้งแรกจะขออนุญาต) ควรมีแท็บ `Orders` พร้อมแถวทดสอบเกิดขึ้น
4. Deploy > New deployment > ชนิด Web app
   - Execute as: **Me**
   - Who has access: **Anyone**
5. คัดลอก URL ที่ลงท้ายด้วย `/exec` ไปใส่ที่ `const SHEET_URL=""` ใน `index.html`
6. ถ้าแก้โค้ด Apps Script ภายหลัง ต้อง Deploy > Manage deployments > แก้เป็น version ใหม่ URL จะคงเดิม

ข้อจำกัด: URL นี้ใครเปิดดูโค้ดเว็บก็เห็นและส่งข้อมูลเข้ามาได้ ฝั่ง script จึงตรวจรูปแบบและคำนวณยอดใหม่ให้
แต่ไม่ได้กันสแปมได้ทั้งหมด

## เผยแพร่ด้วย GitHub Pages
Settings > Pages > Source: branch `main`, โฟลเดอร์ `/ (root)`

รูปสินค้าและโลโก้: `logo.png` และโมเดลใน `3d/` ต้องอยู่ข้าง `index.html`
