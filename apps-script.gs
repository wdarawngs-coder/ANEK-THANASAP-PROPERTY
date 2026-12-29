// ใช้กับชีตแยกต่างหากสำหรับเก็บรายชื่อลูกค้า (ห้ามเผยแพร่ชีตนี้)
const NOTIFY_EMAIL = "you@example.com"; // อีเมลรับแจ้งเตือน

function doPost(e) {
  const p = e.parameter;
  if (p.website) return reply(true); // ดักบอต
  if (!p.name || !p.phone) return reply(false);
  // ใส่ ' นำหน้า กันข้อความถูกตีความเป็นสูตร และรักษาเลข 0 ของเบอร์โทร
  const clean = v => "'" + String(v || "").slice(0, 1000);
  SpreadsheetApp.getActiveSpreadsheet().getSheets()[0]
    .appendRow([new Date(), clean(p.name), clean(p.phone), clean(p.message)]);
  MailApp.sendEmail(NOTIFY_EMAIL, "มีลูกค้าติดต่อจากเว็บไซต์",
    "ชื่อ: " + p.name + "\nโทร: " + p.phone + "\n" + (p.message || ""));
  return reply(true);
}

function reply(ok) {
  return ContentService.createTextOutput(JSON.stringify({ ok: ok }))
    .setMimeType(ContentService.MimeType.JSON);
}
