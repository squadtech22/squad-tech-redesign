const esc = (s = '') =>
  String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]))

export function newsletterWelcomeEmail({ linkedinUrl, siteUrl }) {
  return `<!DOCTYPE html>
<html lang="en">
<head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>You're subscribed to Squad Tech notes</title></head>
<body style="margin:0;padding:0;background:#f4f4f4;font-family:'Helvetica Neue',Helvetica,Arial,sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background:#f4f4f4;padding:32px 0;">
    <tr><td align="center">
      <table width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;">
        <tr><td style="background:linear-gradient(135deg,#e73103,#f58e1e);border-radius:12px 12px 0 0;padding:36px 40px;text-align:center;">
          <p style="margin:0 0 6px;font-size:11px;font-weight:700;letter-spacing:3px;text-transform:uppercase;color:rgba(255,255,255,0.7);">Squad Tech Solution</p>
          <h1 style="margin:0;font-size:26px;font-weight:700;color:#ffffff;">You're on the list 🎉</h1>
        </td></tr>
        <tr><td style="background:#ffffff;padding:40px;border-left:1px solid #e8e8e8;border-right:1px solid #e8e8e8;">
          <p style="margin:0 0 18px;font-size:15px;color:#444;line-height:1.7;">Thanks for subscribing to <strong style="color:#e73103;">Squad Tech notes</strong>. Once a month you'll get:</p>
          <table width="100%" cellpadding="0" cellspacing="0" style="margin:0 0 24px;">
            ${['What we shipped for clients, and what worked', 'Free downloadable reports, checklists and templates', 'One practical growth or AI tip you can use the same day']
              .map((t) => `<tr><td style="padding:5px 0;font-size:14px;color:#444;line-height:1.5;"><span style="color:#e73103;font-weight:700;">→</span>&nbsp; ${t}</td></tr>`)
              .join('')}
          </table>
          <table width="100%" cellpadding="0" cellspacing="0" style="margin-bottom:28px;">
            <tr><td align="center">
              <a href="${siteUrl}/resources" style="display:inline-block;background:linear-gradient(135deg,#e73103,#f58e1e);color:#ffffff;font-size:15px;font-weight:700;text-decoration:none;padding:15px 36px;border-radius:9px;">Browse free resources →</a>
            </td></tr>
          </table>
          <p style="margin:0 0 8px;font-size:14px;color:#555;line-height:1.6;">Prefer LinkedIn? You can also <a href="${linkedinUrl}" style="color:#0A66C2;font-weight:600;text-decoration:none;">follow our newsletter on LinkedIn</a>.</p>
        </td></tr>
        <tr><td style="background:#fafafa;border:1px solid #e8e8e8;border-top:none;border-radius:0 0 12px 12px;padding:22px 40px;text-align:center;">
          <p style="margin:0;font-size:12px;color:#999;line-height:1.6;">You're receiving this because you subscribed on squadtechsol.com.<br>Don't want these emails? Just reply with "unsubscribe" and we'll remove you.</p>
        </td></tr>
      </table>
    </td></tr>
  </table>
</body>
</html>`
}

export function newsletterSignupNotification({ email, source, consentText, timestamp, storedIn }) {
  return `<!DOCTYPE html>
<html lang="en"><head><meta charset="UTF-8"><title>New newsletter subscriber</title></head>
<body style="margin:0;padding:24px;background:#f4f4f4;font-family:'Helvetica Neue',Helvetica,Arial,sans-serif;">
  <table width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;background:#fff;border:1px solid #e8e8e8;border-radius:12px;">
    <tr><td style="padding:28px 32px;">
      <p style="margin:0 0 4px;font-size:11px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:#e73103;">Newsletter</p>
      <h2 style="margin:0 0 18px;font-size:20px;color:#1a1a1a;">New subscriber</h2>
      <table cellpadding="6" cellspacing="0" style="font-size:14px;color:#333;">
        <tr><td style="color:#888;">Email</td><td><strong>${esc(email)}</strong></td></tr>
        <tr><td style="color:#888;">Signed up on</td><td>${esc(source)}</td></tr>
        <tr><td style="color:#888;">Time (UTC)</td><td>${esc(timestamp)}</td></tr>
        <tr><td style="color:#888;">Saved to</td><td>${esc(storedIn)}</td></tr>
      </table>
      <p style="margin:18px 0 6px;font-size:12px;font-weight:700;color:#888;text-transform:uppercase;letter-spacing:1px;">Consent given (checkbox ticked)</p>
      <p style="margin:0;font-size:13px;color:#444;line-height:1.6;background:#fafafa;border:1px solid #eee;border-radius:8px;padding:12px 14px;">${esc(consentText)}</p>
    </td></tr>
  </table>
</body></html>`
}
