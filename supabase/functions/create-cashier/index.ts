// Contoh Edge Function — create-cashier
// Deploy dengan Supabase CLI. Jangan pernah memanggil Admin API dari browser.
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

Deno.serve(async (req) => {
  if (req.method !== "POST") return new Response("Method not allowed", { status: 405 });
  const url = Deno.env.get("SUPABASE_URL")!;
  const anon = Deno.env.get("SUPABASE_ANON_KEY")!;
  const service = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
  const authHeader = req.headers.get("Authorization") || "";
  const caller = createClient(url, anon, { global: { headers: { Authorization: authHeader } } });
  const { data: { user } } = await caller.auth.getUser();
  if (!user) return Response.json({ error: "Unauthorized" }, { status: 401 });

  const admin = createClient(url, service);
  const { data: profile } = await admin.from("profiles").select("role,active").eq("id", user.id).single();
  if (!profile || profile.role !== "manager" || !profile.active)
    return Response.json({ error: "Manager only" }, { status: 403 });

  const { email, password, display_name } = await req.json();
  if (!email || !password || password.length < 10 || !display_name)
    return Response.json({ error: "Email, nama, dan password minimal 10 karakter wajib diisi" }, { status: 400 });

  const { data, error } = await admin.auth.admin.createUser({ email, password, email_confirm: true });
  if (error) return Response.json({ error: error.message }, { status: 400 });
  const { error: profileError } = await admin.from("profiles").insert({
    id: data.user.id, display_name, role: "cashier", active: true
  });
  if (profileError) {
    await admin.auth.admin.deleteUser(data.user.id);
    return Response.json({ error: profileError.message }, { status: 500 });
  }
  return Response.json({ success: true, user_id: data.user.id });
});
