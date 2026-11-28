// Supabase Edge Function: emails a member that their membership application was approved.
// Sends through the Hostinger business mailbox over SMTP (port 465, SSL).
//
// The caller sends only the application id, never an email address. The function looks the row up itself and
// sends only when status = 'approved' and no approval email has gone out yet, so it cannot be used to mail
// arbitrary addresses or to send the same member repeated emails.
//
// Needs:    supabase/membership-email.sql run in the SQL Editor (adds approval_email_sent_at)
// Deploy:   supabase functions deploy send-approval-email --no-verify-jwt --project-ref elmaqqzednccgkdrxarr
// Secrets:  see .env.example in this folder

import { createClient } from 'npm:@supabase/supabase-js@2';
import nodemailer from 'npm:nodemailer@6';

const cors = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { ...cors, 'Content-Type': 'application/json' } });

const env = (name: string, fallback = '') => Deno.env.get(name) || fallback;

// Service role: bypasses RLS, only ever available inside the function.
const db = createClient(env('SUPABASE_URL'), env('SUPABASE_SERVICE_ROLE_KEY'), { auth: { persistSession: false } });

const smtpPort = Number(env('SMTP_PORT', '465'));
const mailer = nodemailer.createTransport({
  host: env('SMTP_HOST', 'smtp.hostinger.com'),
  port: smtpPort,
  secure: smtpPort === 465,
  auth: { user: env('SMTP_USER'), pass: env('SMTP_PASS') },
});

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: cors });
  if (req.method !== 'POST') return json({ error: 'Method not allowed' }, 405);

  if (!env('SMTP_USER') || !env('SMTP_PASS')) {
    return json({ error: 'Email is not configured: set the SMTP_USER and SMTP_PASS secrets.' }, 500);
  }

  let id: unknown;
  try { ({ id } = await req.json()); } catch { /* handled below */ }
  if (typeof id !== 'string' || !UUID.test(id)) return json({ error: 'Bad request' }, 400);

  // Claim the row: only succeeds once per approval, even if Approve is pressed twice at the same time.
  const { data: claimed, error: claimError } = await db.from('membership_applications')
    .update({ approval_email_sent_at: new Date().toISOString() })
    .eq('id', id).eq('status', 'approved').is('approval_email_sent_at', null)
    .select('name, email');
  if (claimError) return json({ error: claimError.message }, 500);

  if (!claimed?.length) {
    const { data: row } = await db.from('membership_applications')
      .select('status, approval_email_sent_at').eq('id', id).maybeSingle();
    if (row?.status === 'approved' && row.approval_email_sent_at) return json({ sent: false, reason: 'already_sent' });
    return json({ error: 'This application is not approved.' }, 409);
  }

  const { name, email } = claimed[0] as { name: string; email: string };
  const fromName = env('MAIL_FROM_NAME', 'Beyond The Boardroom');
  const siteUrl = env('SITE_URL', 'https://beyondtheboardroom.com').replace(/\/+$/, '');

  try {
    await mailer.sendMail({
      from: { name: fromName, address: env('SMTP_USER') },
      replyTo: env('MAIL_REPLY_TO') || env('SMTP_USER'),
      to: { name, address: email },
      subject: `Welcome to ${fromName}: your membership is approved`,
      text: textBody(name, fromName, siteUrl),
      html: htmlBody(name, fromName, siteUrl),
    });
  } catch (e) {
    // Release the claim so the admin can try again.
    await db.from('membership_applications').update({ approval_email_sent_at: null }).eq('id', id);
    console.error('SMTP send failed:', e);
    return json({ error: 'The email could not be sent: ' + (e instanceof Error ? e.message : String(e)) }, 502);
  }

  return json({ sent: true });
});

function esc(s: string): string {
  return s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);
}

function firstName(name: string): string {
  return name.trim().split(/\s+/)[0] || name;
}

function textBody(name: string, brand: string, site: string): string {
  return [
    `Dear ${firstName(name)},`,
    '',
    `Your application to join ${brand} has been approved. Welcome to the community.`,
    '',
    'As a member you can now download every issue of our magazine using this email address:',
    `${site}/e-magazine`,
    '',
    'If you have any questions, simply reply to this email.',
    '',
    'Warm regards,',
    `The ${brand} team`,
  ].join('\n');
}

function htmlBody(name: string, brand: string, site: string): string {
  const n = esc(firstName(name));
  const b = esc(brand);
  const link = esc(`${site}/e-magazine`);
  return `<!doctype html>
<html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${b}</title></head>
<body style="margin:0;padding:0;background:#f4f1ea;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f4f1ea;padding:32px 12px;">
  <tr><td align="center">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;background:#ffffff;border-radius:8px;overflow:hidden;font-family:Georgia,'Times New Roman',serif;color:#1c1c1c;">
      <tr><td style="background:#111111;padding:28px 32px;text-align:center;">
        <div style="color:#c9a14a;font-size:22px;letter-spacing:2px;text-transform:uppercase;">${b}</div>
      </td></tr>
      <tr><td style="padding:36px 32px 8px;">
        <h1 style="margin:0 0 18px;font-size:24px;font-weight:normal;">Your membership is approved</h1>
        <p style="margin:0 0 14px;font-size:16px;line-height:1.6;">Dear ${n},</p>
        <p style="margin:0 0 14px;font-size:16px;line-height:1.6;">Your application to join <strong>${b}</strong> has been approved. Welcome to the community.</p>
        <p style="margin:0 0 26px;font-size:16px;line-height:1.6;">As a member you can now download every issue of our magazine using this email address.</p>
        <table role="presentation" cellpadding="0" cellspacing="0" style="margin:0 0 28px;"><tr><td style="background:#c9a14a;border-radius:4px;">
          <a href="${link}" style="display:inline-block;padding:13px 28px;color:#111111;font-family:Arial,Helvetica,sans-serif;font-size:15px;font-weight:bold;text-decoration:none;">Read the magazine</a>
        </td></tr></table>
        <p style="margin:0 0 6px;font-size:15px;line-height:1.6;color:#555555;">If you have any questions, simply reply to this email.</p>
        <p style="margin:18px 0 32px;font-size:16px;line-height:1.6;">Warm regards,<br>The ${b} team</p>
      </td></tr>
      <tr><td style="background:#f8f6f1;padding:18px 32px;text-align:center;font-family:Arial,Helvetica,sans-serif;font-size:12px;color:#888888;">
        You are receiving this because you applied for membership at ${b}.
      </td></tr>
    </table>
  </td></tr>
</table>
</body></html>`;
}
