"use server";

import { createHash, timingSafeEqual } from "node:crypto";
import { redirect } from "next/navigation";
import { createSupabaseServer } from "@/lib/supabase/server";
import { createSupabaseAdmin } from "@/lib/supabase/admin";
import { OWNER_EMAIL } from "@/lib/env";
import { requestMeta } from "@/lib/session";

export type LoginState = { error?: string; info?: string };

const GENERIC = "E-mail ou senha inválidos.";

function sameSecret(a: string, b: string) {
  const ha = createHash("sha256").update(a).digest();
  const hb = createHash("sha256").update(b).digest();
  return timingSafeEqual(ha, hb);
}

export async function login(_prev: LoginState, form: FormData): Promise<LoginState> {
  const email = String(form.get("email") ?? "").trim().toLowerCase();
  const password = String(form.get("password") ?? "");
  if (!email || !password || password.length > 256) return { error: GENERIC };

  const supabase = await createSupabaseServer();
  const { ip, ua } = await requestMeta();

  const { data: allowed, error: guardError } = await supabase.rpc("login_guard", { p_ip: ip });
  if (guardError) return { error: "Não foi possível validar o acesso. Tente novamente." };
  if (allowed === false) {
    return { error: "Muitas tentativas. Aguarde 15 minutos." };
  }

  const fail = async (reason: string) => {
    await supabase.rpc("record_auth_event", { p_action: "auth.login_failed", p_ip: ip, p_ua: ua, p_details: { reason } });
    return { error: GENERIC };
  };

  if (email !== OWNER_EMAIL) return fail("email_not_owner");

  // First access: create the single owner account using the server-only Auth Admin API.
  const { data: exists, error: ownerCheckError } = await supabase.rpc("owner_exists");
  if (ownerCheckError) return { error: "Não foi possível verificar o primeiro acesso. Tente novamente." };

  if (exists === false) {
    const initial = process.env.OWNER_INITIAL_PASSWORD;
    if (!initial) return { error: "Acesso inicial não configurado: defina OWNER_INITIAL_PASSWORD na Railway." };
    if (!sameSecret(password, initial)) return fail("bad_initial_password");

    let admin: ReturnType<typeof createSupabaseAdmin>;
    try {
      admin = createSupabaseAdmin();
    } catch {
      return { error: "Acesso inicial não configurado: confira SUPABASE_SERVICE_ROLE_KEY na Railway." };
    }

    const { error: createError } = await admin.auth.admin.createUser({
      email,
      password,
      email_confirm: true,
    });

    // If another request created the owner at the same time, continue to password sign-in.
    // Never reset or overwrite an existing account's password here.
    if (createError && !/already registered|already exists/i.test(createError.message)) {
      // Keep the user-facing message generic; emit only Supabase's diagnostic metadata to
      // Railway runtime logs so configuration errors can be fixed without exposing secrets.
      console.error("[GoMoney] first-owner provisioning failed", {
        name: createError.name,
        status: createError.status,
        code: createError.code,
        message: createError.message,
      });
      return { error: "Não foi possível criar o acesso inicial. Confira a configuração privada do Supabase na Railway." };
    }

    if (!createError) {
      await supabase.rpc("record_auth_event", {
        p_action: "auth.signup_requested",
        p_ip: ip,
        p_ua: ua,
        p_details: { method: "admin_create_user_email_confirmed" },
      });
    }
  }

  // Use the regular cookie-backed client for the actual owner session.
  const { error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) return fail("bad_credentials");

  await supabase.rpc("record_auth_event", { p_action: "auth.login", p_ip: ip, p_ua: ua, p_details: {} });
  redirect("/mfa");
}
