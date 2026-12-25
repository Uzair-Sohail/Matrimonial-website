// One-off CLI: creates (or promotes) an admin user. Run locally only.
// Usage (PowerShell):
//   $env:SUPABASE_SERVICE_ROLE_KEY="..."; $env:ADMIN_PASSWORD="..."
//   node --env-file=.env.local scripts/create-admin.mjs you@example.com
// The service-role key is read from your shell only; never put it in .env files or the app.
import { createClient } from "@supabase/supabase-js";

const email = process.argv[2];
const password = process.env.ADMIN_PASSWORD;
const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
if (!email || !password || !url || !key) {
  console.error("Need: email arg, ADMIN_PASSWORD, SUPABASE_SERVICE_ROLE_KEY and NEXT_PUBLIC_SUPABASE_URL.");
  process.exit(1);
}
if (password.length < 8) { console.error("Use a password of at least 8 characters."); process.exit(1); }

const db = createClient(url, key, { auth: { persistSession: false } });
let { data, error } = await db.auth.admin.createUser({ email, password, email_confirm: true });
if (error) {
  if (!/already|registered|exists/i.test(error.message)) { console.error(error.message); process.exit(1); }
  const { data: list } = await db.auth.admin.listUsers({ perPage: 1000 });
  const u = list.users.find((x) => x.email?.toLowerCase() === email.toLowerCase());
  if (!u) { console.error("User exists but could not be found."); process.exit(1); }
  await db.auth.admin.updateUserById(u.id, { password });
  data = { user: u };
}
const { error: e2 } = await db.from("admin_users").upsert({ user_id: data.user.id });
if (e2) { console.error(e2.message); process.exit(1); }
console.log(`Admin ready: ${email}`);
