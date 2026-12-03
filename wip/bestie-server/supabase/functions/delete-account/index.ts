// Delete account: Optional's server piece for "Delete account" in Settings.
// Runs on Supabase, never in the app. It checks who is asking, erases their
// saved data, then removes their login. It only ever deletes the person asking.
// Uses Supabase's built-in server key. You never paste a secret here.
import { createClient } from "npm:@supabase/supabase-js@2";

// Newer projects call the built-in key SUPABASE_SECRET_KEYS (a list), older ones SUPABASE_SERVICE_ROLE_KEY.
function serverKey(): string {
  const list = Deno.env.get("SUPABASE_SECRET_KEYS");
  if (list) {
    try {
      const keys = JSON.parse(list);
      const first = typeof keys === "object" && keys !== null ? (keys.default ?? Object.values(keys)[0]) : null;
      if (typeof first === "string" && first) return first;
    } catch { /* fall through */ }
  }
  return Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? "";
}

const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, apikey, content-type, x-client-info",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};
const reply = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { ...cors, "Content-Type": "application/json" } });

// Everything tied to a person. Tables that don't exist yet (like pins, before its setup) are skipped.
const TABLES = ["entries", "pin_reports", "pins", "reminder_times", "push_subscriptions", "bestie_usage", "profiles"];

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors });
  if (req.method !== "POST") return reply({ error: "method" }, 405);

  // 1. Who is asking? (must be logged in)
  const jwt = (req.headers.get("Authorization") ?? "").replace("Bearer ", "");
  const admin = createClient(Deno.env.get("SUPABASE_URL")!, serverKey());
  const { data: who, error: whoErr } = await admin.auth.getUser(jwt);
  if (whoErr || !who?.user) return reply({ error: "login" }, 401);
  const id = who.user.id;

  // 2. Erase their saved data
  for (const t of TABLES) {
    const { error } = await admin.from(t).delete().eq("user_id", id);
    if (error && error.code !== "42P01" && error.code !== "PGRST205") {   // 42P01 / PGRST205 = table doesn't exist
      return reply({ error: "server", table: t }, 500);
    }
  }

  // 3. Remove the login itself
  const { error: delErr } = await admin.auth.admin.deleteUser(id);
  if (delErr) return reply({ error: "server" }, 500);
  return reply({ ok: true });
});
