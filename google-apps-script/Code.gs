/**
 * Google Apps Script dùng làm backend miễn phí cho Hộp thư lời chúc HPBD-DH.
 * Cách cài đặt:
 * 1. Tạo 1 Google Sheet mới tại https://sheets.new
 * 2. Vào menu Tiện ích mở rộng (Extensions) -> Apps Script
 * 3. Xóa code mặc định, dán toàn bộ file này vào rồi Lưu
 * 4. Bấm Triển khai (Deploy) -> Tùy chọn triển khai mới (New deployment) -> Loại: Ứng dụng web (Web app)
 *    - Thực thi dưới dạng (Execute as): Tôi (Me)
 *    - Người có quyền truy cập (Who has access): Bất kỳ ai (Anyone)
 * 5. Cấp quyền, copy URL Web app (.../exec) và dán vào wishesEndpoint trong config.js
 */

function getTargetSheet_() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheets()[0];
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(["Name", "Message", "Date"]);
  }
  return sheet;
}

function jsonResponse_(payload) {
  return ContentService.createTextOutput(JSON.stringify(payload)).setMimeType(
    ContentService.MimeType.JSON
  );
}

function doGet() {
  var sheet = getTargetSheet_();
  var lastRow = sheet.getLastRow();
  if (lastRow <= 1) {
    return jsonResponse_([]);
  }

  var values = sheet.getRange(2, 1, lastRow - 1, 3).getValues();
  var wishes = [];

  for (var i = values.length - 1; i >= 0; i--) {
    var name = String(values[i][0] || "").trim();
    var message = String(values[i][1] || "").trim();
    var date = String(values[i][2] || "").trim();
    if (name && message) {
      wishes.push({ name: name, message: message, date: date });
    }
  }

  return jsonResponse_(wishes);
}

function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.waitLock(10000);

  try {
    var body = e && e.postData && e.postData.contents ? JSON.parse(e.postData.contents) : {};
    var name = String(body.name || "").trim().slice(0, 50);
    var message = String(body.message || "").trim().slice(0, 300);
    var date =
      String(body.date || "").trim() ||
      Utilities.formatDate(new Date(), "Asia/Ho_Chi_Minh", "dd/MM/yyyy • HH:mm");

    if (!name || !message) {
      return jsonResponse_({ ok: false, error: "Missing name or message" });
    }

    var sheet = getTargetSheet_();
    sheet.appendRow([name, message, date]);

    return jsonResponse_({ ok: true });
  } catch (err) {
    return jsonResponse_({ ok: false, error: String(err) });
  } finally {
    lock.releaseLock();
  }
}
