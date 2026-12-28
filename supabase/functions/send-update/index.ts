// Elite Group Official: send shipment update email through SMTP settings
// saved in public.site_settings (id=1). Admin JWT required.
import { SMTPClient } from "https://deno.land/x/denomailer@1.6.0/mod.ts";

const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, apikey, content-type",
};

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors });
  const json = (body: unknown, status = 200) =>
    new Response(JSON.stringify(body), {
      status,
      headers: { ...cors, "Content-Type": "application/json" },
    });
  try {
    const url = Deno.env.get("SUPABASE_URL")!;
    const serviceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
    const anonKey = Deno.env.get("SUPABASE_ANON_KEY")!;
    const auth = req.headers.get("Authorization") || "";

    // Require a signed-in admin
    const userRes = await fetch(`${url}/auth/v1/user`, {
      headers: { apikey: anonKey, Authorization: auth },
    });
    if (!userRes.ok) return json({ error: "not signed in" }, 401);

    const { to, subject, html } = await req.json();
    if (!to || !subject || !html) return json({ error: "missing to/subject/html" }, 400);

    const setRes = await fetch(`${url}/rest/v1/site_settings?id=eq.1&select=data`, {
      headers: { apikey: serviceKey, Authorization: `Bearer ${serviceKey}` },
    });
    const rows = await setRes.json();
    const s = rows?.[0]?.data || {};
    if (!s.smtpHost || !s.smtpUser || !s.smtpPass) {
      return json({ error: "SMTP settings not filled in admin Settings" }, 400);
    }

    const port = Number(s.smtpPort || 465);
    const client = new SMTPClient({
      connection: {
        hostname: s.smtpHost,
        port,
        tls: s.smtpSecure === "SSL",
        auth: { username: s.smtpUser, password: s.smtpPass },
      },
    });
    await client.send({
      from: `${s.fromName || "Elite Group Official"} <${s.fromEmail || s.smtpUser}>`,
      to,
      subject,
      html,
    });
    await client.close();
    return json({ ok: true });
  } catch (e) {
    return json({ error: String(e?.message || e) }, 500);
  }
});
