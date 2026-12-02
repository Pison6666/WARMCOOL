// วางไฟล์นี้ใน Apps Script ที่ผูกกับ Google Sheet (Extensions > Apps Script)
// แล้ว Deploy > New deployment > Web app > Execute as: Me, Who has access: Anyone
const SHEET = 'Orders';
const HEAD = ['เวลา', 'ชื่อ', 'เบอร์โทร', 'ที่อยู่', 'รายการ', 'ยอดรวม (บาท)'];

// กันสูตรใน Sheet: ข้อความที่ขึ้นต้นด้วย = + - @ จะถูกบังคับเป็นข้อความ, จำกัดความยาว
const clean = (s, n) => {
  s = String(s == null ? '' : s).slice(0, n);
  return /^[=+\-@]/.test(s) ? "'" + s : s;
};

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const d = JSON.parse(e.postData.contents);
    const ok = d && d.name && /^0\d{9}$/.test(d.phone) && d.address &&
      Array.isArray(d.items) && d.items.length > 0 && d.items.length <= 20;
    if (!ok) return out({ ok: false, error: 'invalid' });

    const items = d.items.map(i => ({
      name: clean(i.name, 80), size: clean(i.size, 30),
      qty: Math.max(1, Math.min(99, parseInt(i.qty, 10) || 1)),
      price: Math.max(0, Number(i.price) || 0),
    }));
    const total = items.reduce((s, i) => s + i.price * i.qty, 0); // คำนวณใหม่ ไม่เชื่อยอดจากหน้าเว็บ

    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const sh = ss.getSheetByName(SHEET) || ss.insertSheet(SHEET);
    if (sh.getLastRow() === 0) sh.appendRow(HEAD);
    sh.appendRow([
      new Date(), clean(d.name, 100), '', clean(d.address, 300),
      items.map(i => i.name + ' (' + i.size + ') x' + i.qty).join('\n'), total,
    ]);
    // เบอร์โทรเก็บเป็นข้อความ ไม่ให้เลข 0 นำหน้าหาย
    sh.getRange(sh.getLastRow(), 3).setNumberFormat('@').setValue(d.phone);
    return out({ ok: true });
  } catch (err) {
    return out({ ok: false, error: String(err) });
  } finally {
    lock.releaseLock();
  }
}

const out = o => ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);

// รันฟังก์ชันนี้ครั้งเดียวในตัวแก้ไขเพื่อทดสอบว่าเขียนลง Sheet ได้ (จะเด้งขออนุญาตครั้งแรก)
function test() {
  doPost({ postData: { contents: JSON.stringify({
    name: 'ทดสอบ', phone: '0812345678', address: 'บ้านทดสอบ',
    items: [{ name: 'ผ้าคลุมสองด้าน ผู้ใหญ่ ลายเรียบ', size: 'ฟรีไซซ์', qty: 1, price: 590 }],
  }) } });
}
