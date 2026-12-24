/**
 * Ezy China Sourcing: visitors, quote requests and email alerts.
 *
 * What it does
 *  - "Visitors" tab: one row per visit, city and country in the first two columns.
 *  - "Enquiries" tab: one row per form submission, visitor city and country first.
 *  - Sends an email for every new submission, with photos attached.
 *
 * Set up (about 5 minutes)
 *  1. Create a Google Sheet, then Extensions > Apps Script. Delete what is there and paste this file.
 *  2. Choose "setup" in the function list, press Run and allow access. You get a test email.
 *  3. Deploy > New deployment > Web app. Execute as: Me. Who has access: Anyone. Deploy.
 *  4. Copy the web app link (it ends in /exec) into source/src/config.js and config.js, as "endpoint".
 *
 * After changing this file: Deploy > Manage deployments > Edit > Version: New version. The link stays the same.
 */

var CONFIG = {
  ALERT_EMAIL: 'ezychinasourcing@gmail.com', // several addresses: 'a@x.com,b@y.com'
  TIMEZONE: 'Asia/Karachi',
  PHOTO_FOLDER: 'Ezy China Sourcing enquiry photos',
  MAX_ENQUIRIES_PER_HOUR: 60,
  MAX_VISITS_PER_MINUTE: 120
};

var VISITORS = {
  name: 'Visitors',
  head: ['City', 'Country', 'Date and time', 'Region', 'First page', 'Pages viewed', 'Pages in order', 'Time on site (seconds)', 'Came from', 'Campaign', 'Device', 'Browser', 'System', 'Language', 'Time zone', 'Contact clicks', 'Sent an enquiry', 'Visit ID']
};
var ENQUIRIES = {
  name: 'Enquiries',
  head: ['Visitor city', 'Visitor country', 'Date and time', 'Name', 'Email', 'WhatsApp or phone', 'Company', 'Product', 'Product link', 'Quantity', 'Target price', 'Branding', 'Destination country', 'Destination city', 'Shipping method', 'Needed by', 'Notes', 'Photos', 'Page', 'Email alert', 'Status', 'Visit ID', 'Request ID']
};

/** Run this once. It makes the two tabs and sends a test email. */
function setup() {
  var ss = SpreadsheetApp.getActiveSpreadsheet() || SpreadsheetApp.create('Ezy China Sourcing website');
  PropertiesService.getScriptProperties().setProperty('SHEET_ID', ss.getId());
  ss.setSpreadsheetTimeZone(CONFIG.TIMEZONE);
  tab_(ss, VISITORS);
  tab_(ss, ENQUIRIES);
  photoFolder_();
  MailApp.sendEmail(CONFIG.ALERT_EMAIL, 'Test: website alerts are working', 'You will get an email like this for every new request from the website.\n\nSheet: ' + ss.getUrl());
  Logger.log('Ready. Sheet: ' + ss.getUrl());
}

/** Opening the web app link in a browser shows this line. */
function doGet() {
  return ContentService.createTextOutput('Ezy China Sourcing script is running.');
}

function doPost(e) {
  try {
    var data = JSON.parse(e.postData.contents);
    return json_(data.kind === 'visit' ? saveVisit_(data.visit || {}) : saveEnquiry_(data));
  } catch (err) {
    console.error(err && err.stack || err);
    return json_({ ok: false, error: 'Could not save this request.' });
  }
}

/* ---------- Visitors ---------- */

function saveVisit_(v) {
  if (!validId_(v.id)) return { ok: false, error: 'Bad visit.' };
  if (overLimit_('visits', CONFIG.MAX_VISITS_PER_MINUTE, 60)) return { ok: false, error: 'Busy.' };
  return locked_(function () {
    var sheet = tab_(book_(), VISITORS), row = findRow_(sheet, VISITORS, 'Visit ID', v.id), c = column_(VISITORS);
    var pages = Math.min(500, Number(v.pages) || 1), seconds = Math.min(86400, Number(v.seconds) || 0);
    if (!row) {
      sheet.appendRow([v.city || 'Unknown', v.country || 'Unknown', new Date(), v.region, v.page, pages, v.path, seconds, v.source || 'Direct', v.campaign, v.device, v.browser, v.system, v.language, v.timezone, v.clicks, 'No', v.id].map(clean_));
      return { ok: true };
    }
    // Later pages and the time on site update the same row. Messages can arrive out of order, so numbers only go up.
    var old = sheet.getRange(row, 1, 1, VISITORS.head.length).getValues()[0];
    if (pages >= Number(old[c['Pages viewed'] - 1] || 0)) {
      old[c['Pages viewed'] - 1] = pages;
      if (v.path) old[c['Pages in order'] - 1] = v.path;
    }
    old[c['Time on site (seconds)'] - 1] = Math.max(seconds, Number(old[c['Time on site (seconds)'] - 1]) || 0);
    if (v.clicks) old[c['Contact clicks'] - 1] = v.clicks;
    if (old[0] === 'Unknown' && v.city) old[0] = v.city;
    if (old[1] === 'Unknown' && v.country) old[1] = v.country;
    sheet.getRange(row, 1, 1, old.length).setValues([old.map(clean_)]);
    return { ok: true };
  });
}

/* ---------- Quote requests ---------- */

function saveEnquiry_(data) {
  if (data.trap) return { ok: true }; // a hidden field that only bots fill in
  var f = data.fields || {}, visit = data.visit || {};
  var email = String(f.email || '').trim();
  if (/\+whatsapp@/i.test(email)) email = ''; // stand-in address used when the buyer left only a WhatsApp number
  var phone = String(f.phone || '').trim(), product = String(f.product || '').trim();
  if (!validId_(data.id) || !String(f.name || '').trim() || !(email || phone) || !(product || f.product_url || (data.images || []).length)) return { ok: false, error: 'Missing details.' };

  var q = {
    id: data.id, city: visit.city || 'Unknown', country: visit.country || 'Unknown', name: f.name, email: email, phone: phone, company: f.company,
    product: product, link: f.product_url, quantity: f.quantity, price: f.target_price, branding: f.branding,
    toCountry: f.destination_country || f.destination, toCity: f.destination_city, shipping: f.shipping_method, needed: f.needed_by, notes: String(f.notes || ''), page: data.page
  };
  // Requests written in Arabic script get an English copy in the notes and in the email
  var text = [q.product, q.notes].filter(String).join('\n');
  if (/[\u0600-\u06FF]/.test(text)) {
    try { q.notes = [q.notes, 'In English: ' + LanguageApp.translate(text.slice(0, 4000), '', 'en')].filter(String).join('\n\n'); } catch (err) { console.warn(err.message); }
  }
  var c = column_(ENQUIRIES);
  var saved = locked_(function () {
    var ss = book_(), sheet = tab_(ss, ENQUIRIES);
    if (findRow_(sheet, ENQUIRIES, 'Request ID', q.id)) return { duplicate: true };
    if (overLimit_('enquiries', CONFIG.MAX_ENQUIRIES_PER_HOUR, 3600)) return { busy: true };
    sheet.appendRow([q.city, q.country, new Date(), q.name, q.email, q.phone, q.company, q.product, q.link, q.quantity, q.price, q.branding, q.toCountry, q.toCity, q.shipping, q.needed, q.notes, '', q.page, 'Sending', 'New', visit.id, q.id].map(clean_));
    if (validId_(visit.id)) {
      var visitors = tab_(ss, VISITORS), row = findRow_(visitors, VISITORS, 'Visit ID', visit.id);
      if (row) visitors.getRange(row, column_(VISITORS)['Sent an enquiry']).setValue('Yes');
    }
    return { row: sheet.getLastRow(), url: ss.getUrl() };
  });
  if (saved.duplicate) return { ok: true };
  if (saved.busy) return { ok: false, error: 'Busy.' };

  // The request is already safe in the sheet. A problem with photos or email is noted there and never loses it.
  var photos = { blobs: [], links: [] }, photoNote = '', mailNote = 'Sent';
  try { photos = savePhotos_(data.images || [], q); photoNote = photos.links.join('\n'); } catch (err) { photoNote = 'Photos could not be saved: ' + err.message; }
  try { sendAlert_(q, photos, saved.url); } catch (err) { mailNote = 'Failed: ' + err.message; }
  locked_(function () {
    var sheet = tab_(book_(), ENQUIRIES), row = findRow_(sheet, ENQUIRIES, 'Request ID', q.id);
    if (row) { sheet.getRange(row, c['Photos']).setValue(clean_(photoNote)); sheet.getRange(row, c['Email alert']).setValue(clean_(mailNote)); }
  });
  return { ok: true };
}

function savePhotos_(images, q) {
  var out = { blobs: [], links: [] };
  if (!images.length) return out;
  var folder = photoFolder_(), day = Utilities.formatDate(new Date(), CONFIG.TIMEZONE, 'yyyy-MM-dd');
  images.slice(0, 8).forEach(function (im, i) {
    var name = day + ' ' + String(q.name).replace(/[^\w \-]/g, '').slice(0, 40) + ' ' + (i + 1) + '.jpg';
    var blob = Utilities.newBlob(Utilities.base64Decode(im.data), 'image/jpeg', name);
    out.blobs.push(blob);
    out.links.push(folder.createFile(blob).getUrl());
  });
  return out;
}

function sendAlert_(q, photos, sheetUrl) {
  var rows = [
    ['Name', q.name], ['Company', q.company], ['Email', q.email], ['WhatsApp or phone', q.phone], ['Product', q.product], ['Product link', q.link],
    ['Quantity', q.quantity], ['Target price', q.price], ['Branding', q.branding], ['Ship to', [q.toCity, q.toCountry].filter(String).join(', ')],
    ['Shipping method', q.shipping], ['Needed by', q.needed], ['Notes', q.notes], ['Visitor location', q.city + ', ' + q.country], ['Page', q.page]
  ].filter(function (r) { return r[1]; });
  var digits = String(q.phone).replace(/\D/g, '');
  var html = '<h2 style="font-family:Arial">New sourcing request</h2><table style="border-collapse:collapse;font-family:Arial;font-size:14px">' +
    rows.map(function (r) { return '<tr><td style="padding:8px 14px 8px 0;border-bottom:1px solid #ddd;color:#555;vertical-align:top">' + r[0] + '</td><td style="padding:8px 0;border-bottom:1px solid #ddd">' + html_(r[1]).replace(/\n/g, '<br>') + '</td></tr>'; }).join('') +
    '</table><p style="font-family:Arial;font-size:14px">' + (digits.length > 7 ? '<a href="https://wa.me/' + digits + '">Reply on WhatsApp</a> &nbsp; ' : '') + '<a href="' + sheetUrl + '">Open the sheet</a></p>' +
    (q.email ? '<p style="font-family:Arial;font-size:13px;color:#555">Press Reply to answer the buyer by email.</p>' : '');
  var mail = {
    to: CONFIG.ALERT_EMAIL, name: 'Ezy China Sourcing website',
    subject: ('New request: ' + String(q.product || q.link || 'photos').replace(/\s+/g, ' ').slice(0, 60) + ' | ' + q.name + ', ' + (q.toCountry || q.country)).replace(/[\r\n]+/g, ' ').slice(0, 200),
    body: rows.map(function (r) { return r[0] + ': ' + r[1]; }).join('\n') + '\n\nSheet: ' + sheetUrl,
    htmlBody: html, attachments: photos.blobs
  };
  if (/^[^\s@,<>]+@[^\s@,<>]+\.[^\s@,<>]+$/.test(q.email)) mail.replyTo = q.email;
  MailApp.sendEmail(mail);
}

/* ---------- Helpers ---------- */

function book_() {
  var id = PropertiesService.getScriptProperties().getProperty('SHEET_ID');
  return id ? SpreadsheetApp.openById(id) : SpreadsheetApp.getActiveSpreadsheet();
}

function tab_(ss, def) {
  var sheet = ss.getSheetByName(def.name);
  if (sheet) return sheet;
  sheet = ss.insertSheet(def.name);
  sheet.appendRow(def.head);
  sheet.getRange(1, 1, 1, def.head.length).setFontWeight('bold').setBackground('#F47B20').setFontColor('#1B0C02');
  sheet.setFrozenRows(1);
  sheet.setFrozenColumns(2);
  sheet.getRange(2, 3, sheet.getMaxRows() - 1, 1).setNumberFormat('d mmm yyyy, h:mm am/pm');
  return sheet;
}

function photoFolder_() {
  var found = DriveApp.getFoldersByName(CONFIG.PHOTO_FOLDER);
  return found.hasNext() ? found.next() : DriveApp.createFolder(CONFIG.PHOTO_FOLDER);
}

/** Column number of each heading. Keep the headings and their order as they are. */
function column_(def) {
  var out = {};
  def.head.forEach(function (h, i) { out[h] = i + 1; });
  return out;
}

function findRow_(sheet, def, heading, value) {
  var last = sheet.getLastRow();
  if (last < 2) return 0;
  var cell = sheet.getRange(2, column_(def)[heading], last - 1, 1).createTextFinder(String(value)).matchEntireCell(true).findNext();
  return cell ? cell.getRow() : 0;
}

function locked_(fn) {
  var lock = LockService.getScriptLock();
  lock.waitLock(25000);
  try { var out = fn(); SpreadsheetApp.flush(); return out; } finally { lock.releaseLock(); }
}

function overLimit_(name, max, seconds) {
  var cache = CacheService.getScriptCache(), key = name + Math.floor(Date.now() / 1000 / seconds), n = Number(cache.get(key) || 0) + 1;
  cache.put(key, String(n), Math.min(21600, seconds * 2));
  return n > max;
}

function validId_(id) { return /^[a-z0-9-]{8,40}$/.test(String(id || '')); }

/** Text from the web is cut to length and can never run as a formula. */
function clean_(v) {
  if (v === null || v === undefined) return '';
  if (typeof v === 'number' || v instanceof Date) return v;
  v = String(v).slice(0, 5000);
  return /^[=+\-@\t\r]/.test(v) ? "'" + v : v;
}

function html_(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function json_(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}
