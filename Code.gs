// Google Apps Script: nagpapadala ng email na MAY ATTACHMENT na photo mula sa Gmail mo.
function doPost(e) {
  try {
    var d = JSON.parse(e.postData.contents);
    if (!d.to || !d.image) throw new Error('Kulang ang email o photo');
    var bytes = Utilities.base64Decode(d.image.split(',')[1]);
    var blob = Utilities.newBlob(bytes, 'image/jpeg', 'photobooth-' + Date.now() + '.jpg');
    GmailApp.sendEmail(d.to, 'Your photo from ' + d.event + ' 🏁',
      'Thank you for celebrating with us! Your photo booth print is attached.',
      { attachments: [blob], name: 'Aeirryz Kai Photo Booth',
        htmlBody: '<h2>Thank you for celebrating with us! 🏁</h2><p>Your photo booth print is attached.</p>' });
    return out({ ok: true });
  } catch (err) {
    return out({ ok: false, error: String(err) });
  }
}
function out(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
