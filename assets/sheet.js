/* Google Sheets link. Paste your Apps Script Web app URL between the quotes, e.g. "https://script.google.com/macros/s/XXXX/exec". Leave empty to keep enquiries WhatsApp-only. */
window.AV_SHEET_URL = "";
window.avSave = function (o) {
  var u = window.AV_SHEET_URL;
  if (!u) return;
  var m = { city: "location", pin: "pincode", req: "requirement", l: "location", n: "name", p: "phone", a: "area", m: "message" };
  var d = { source: location.pathname, page_time: new Date().toISOString() };
  for (var k in o) d[m[k] || k] = o[k];
  try { fetch(u, { method: "POST", mode: "no-cors", body: JSON.stringify(d) }); } catch (e) {}
};

/* Google reviews widget (home page). Paste the embed code from your reviews-widget provider (Elfsight, EmbedSocial, etc.) or an iframe URL between the quotes. Leave empty to show the "Write a review" buttons only. Use only widgets that show your real reviews. */
window.AV_REVIEWS_EMBED = "";
