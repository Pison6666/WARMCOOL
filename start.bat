@echo off
rem ต้องเปิดผ่านเซิร์ฟเวอร์ เพราะเบราว์เซอร์ไม่ยอมโหลดไฟล์ .glb จาก file://
start "" http://localhost:8000/index.html
python -m http.server 8000
