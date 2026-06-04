const ADMIN_EMAIL = "kibali@gmail.com";
const ADMIN_PASSWORD = "blessed";

/**
 * Ensures the single Kibali admin account exists with the canonical password
 * and an admin role assigned. Server-only — call from API routes, not the client bundle.
 */
export async function bootstrapKibaliAdmin(): Promise<{ ok: true }> {
  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");

  let userId: string | undefined;
  let page = 1;
  while (!userId) {
    const { data, error } = await supabaseAdmin.auth.admin.listUsers({ page, perPage: 200 });
    if (error) throw new Error(error.message);
    userId = data.users.find((u) => u.email?.toLowerCase() === ADMIN_EMAIL)?.id;
    if (userId || data.users.length < 200) break;
    page += 1;
    if (page > 25) break;
  }

  if (!userId) {
    const { data, error } = await supabaseAdmin.auth.admin.createUser({
      email: ADMIN_EMAIL,
      password: ADMIN_PASSWORD,
      email_confirm: true,
    });
    if (error) throw new Error(error.message);
    userId = data.user?.id;
  } else {
    await supabaseAdmin.auth.admin.updateUserById(userId, {
      password: ADMIN_PASSWORD,
      email_confirm: true,
    });
  }

  if (!userId) throw new Error("Failed to provision admin user");

  const { error: roleErr } = await supabaseAdmin
    .from("user_roles")
    .upsert({ user_id: userId, role: "admin" }, { onConflict: "user_id,role" });
  if (roleErr) throw new Error(roleErr.message);

  return { ok: true };
}
